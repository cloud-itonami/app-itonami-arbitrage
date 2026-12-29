// Offline unit tests for scripts/arb-observe.mts (AWAI-4735 / AWAI-4565 / JUN-1525).
// All prices below are synthetic test fixtures, never observed market prices.
// Uses erasable TypeScript syntax only for Node 22/24/26 compatibility.

import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { gunzipSync } from "node:zlib";
import {
  ALLOWED_CATEGORIES,
  ALLOWED_HOSTS,
  MACOS_DEFAULT_DATA_DIR,
  OBSERVER_GUARDRAILS,
  SCHEMA,
  SOURCES,
  assertPublicDns,
  checkScope,
  compressOldDailyFiles,
  computeGaps,
  evaluateFreshness,
  isDisallowedIp,
  parseCliArgs,
  resolveDefaultDataDir,
  runObserver,
  validateSourceUrl,
  type FetchFn,
  type FetchResponseLike,
  type LookupFn,
  type SourceSpec,
} from "../scripts/arb-observe.mts";

const repoRoot = fileURLToPath(new URL("../", import.meta.url));
const summaryScript = path.join(repoRoot, "itonami", "profiles", "awai-arb", "scripts", "arb_summary.py");

function makeJsonResponse(body: unknown, opts: { status?: number; date?: string | null } = {}): FetchResponseLike {
  const status = opts.status ?? 200;
  const dateHeader = opts.date === undefined ? new Date(1_800_000_000_000).toUTCString() : opts.date;
  return {
    ok: status >= 200 && status < 300,
    status,
    headers: {
      get(name: string): string | null {
        if (name.toLowerCase() === "date") return dateHeader;
        return null;
      },
    },
    async json(): Promise<unknown> {
      return body;
    },
    async text(): Promise<string> {
      return JSON.stringify(body);
    },
  };
}

function fixtureBody(url: string): unknown {
  const u = new URL(url);
  if (u.hostname === "api.coinbase.com") {
    const pair = u.pathname.split("/").at(-2) ?? "";
    const amounts: Record<string, string> = { "BTC-USD": "1000.6", "ETH-USD": "200", "USDC-USD": "1.0001" };
    return { data: { amount: amounts[pair] } };
  }
  if (u.hostname === "api.kraken.com") {
    return {
      error: [],
      result: {
        XXBTZUSD: { a: ["1000.1"], b: ["999.9"], c: ["1000"] },
        XETHZUSD: { a: ["200"], b: ["200"], c: ["200"] },
        USDCUSD: { a: ["0.9999"], b: ["0.9999"], c: ["0.9999"] },
      },
    };
  }
  if (u.hostname === "x402.nexus") {
    return {
      items: [{ seller: "s", method: "GET", "path-prefix": "/x", price: { usd: "0.01", asset: "USDC" } }],
    };
  }
  if (u.hostname === "api.murakumo.cloud") {
    return {
      data: [
        { id: "free-model", free: true, pricing: null },
        { id: "paid-model", free: false, pricing: { prompt: "0.001" }, murakumo: { withheld: true } },
      ],
    };
  }
  throw new Error(`Unexpected fixture URL: ${url}`);
}

const publicLookup: LookupFn = async () => [{ address: "93.184.216.34", family: 4 }];

function withTempDir(fn: (dir: string) => Promise<void> | void): Promise<void> {
  const dir = mkdtempSync(path.join(os.tmpdir(), "arb-observe-test-"));
  return Promise.resolve()
    .then(() => fn(dir))
    .finally(() => rmSync(dir, { recursive: true, force: true }));
}

test("guardrails keep execution disabled and sources stay spot or non-financial only", () => {
  assert.equal(OBSERVER_GUARDRAILS.executionEnabled, false);
  assert.equal(OBSERVER_GUARDRAILS.execution, "none");
  assert.equal(OBSERVER_GUARDRAILS.requiresOwner, true);
  assert.deepEqual(OBSERVER_GUARDRAILS.complianceFrameworks, ["NoExecution", "EducationalOnly"]);
  assert.equal(OBSERVER_GUARDRAILS.readOnlyPublicGetOnly, true);
  assert.equal(OBSERVER_GUARDRAILS.secretsRequired, false);

  const hosts = checkScope(SOURCES, ALLOWED_HOSTS);
  assert.deepEqual([...hosts].sort(), ["api.coinbase.com", "api.kraken.com", "api.murakumo.cloud", "x402.nexus"]);
  for (const s of SOURCES) {
    assert.ok(ALLOWED_CATEGORIES.has(s.category));
  }
  assert.ok(!hosts.has("torihiki-node.04-feasts-minded.workers.dev"));
});

test("SSRF and URL validation reject non-HTTPS, non-allowlisted hosts, bad ports, creds, and private IPs", async () => {
  const badUrls = [
    "http://api.coinbase.com/v2/prices/BTC-USD/spot",
    "https://example.com/prices",
    "https://api.gftd.co.jp/v1/prices",
    "https://sub.gftd.ai/api",
    "https://torihiki-node.04-feasts-minded.workers.dev/book",
    "https://api.coinbase.com:8788/v2/prices/BTC-USD/spot",
    "https://api.coinbase.com:8443/v2/prices/BTC-USD/spot",
    "https://user:pass@api.coinbase.com/v2/prices/BTC-USD/spot",
    "https://127.0.0.1/prices",
    "https://localhost/prices",
    "https://[::1]/prices",
  ];
  for (const raw of badUrls) {
    assert.throws(() => validateSourceUrl(raw, ALLOWED_HOSTS), /REFUSE/, `expected refusal for ${raw}`);
  }
  assert.equal(validateSourceUrl("https://api.coinbase.com/v2/prices/BTC-USD/spot", ALLOWED_HOSTS).hostname, "api.coinbase.com");
  assert.equal(validateSourceUrl("https://api.coinbase.com:443/v2/prices/BTC-USD/spot", ALLOWED_HOSTS).hostname, "api.coinbase.com");

  const outOfScope: SourceSpec = {
    source: "bad",
    category: "derivative",
    url: "https://api.coinbase.com/v2/prices/BTC-USD/spot",
    parse: () => [],
  };
  assert.throws(() => checkScope([outOfScope], ALLOWED_HOSTS), /REFUSE/);

  const disallowedIps = [
    "127.0.0.1",
    "10.0.0.1",
    "172.16.0.1",
    "192.168.1.1",
    "169.254.169.254",
    "100.82.98.110",
    "0.0.0.0",
    "224.0.0.1",
    "::",
    "::1",
    "fc00::1",
    "fd12:3456::1",
    "fe80::1",
    "ff02::1",
    "::ffff:127.0.0.1",
    "::ffff:7f00:0001",
    "::ffff:169.254.169.254",
    "not-an-ip",
  ];
  for (const ip of disallowedIps) {
    assert.equal(isDisallowedIp(ip), true, `expected disallowed IP: ${ip}`);
    await assert.rejects(
      () => assertPublicDns("api.coinbase.com", async () => [{ address: ip }]),
      /SSRF block/,
    );
  }
  assert.equal(isDisallowedIp("93.184.216.34"), false);
  assert.equal(isDisallowedIp("2606:2800:220:1:248:1893:25c8:1946"), false);
  assert.deepEqual(await assertPublicDns("api.coinbase.com", publicLookup), ["93.184.216.34"]);
});

test("successful tick writes compatible JSONL, gaps, null murakumo prices, and passes arb_summary.py", async () => {
  await withTempDir(async (dir) => {
    const calls: string[] = [];
    const now = 1_800_000_000_000;
    const fetchImpl: FetchFn = async (url, init) => {
      assert.equal(init.method, "GET");
      assert.equal(init.redirect, "error");
      const headers = init.headers as Record<string, string>;
      assert.equal("authorization" in headers, false);
      assert.equal("Authorization" in headers, false);
      calls.push(url);
      return makeJsonResponse(fixtureBody(url), { date: new Date(now).toUTCString() });
    };

    const summary = await runObserver(
      { dataDir: dir, ticks: 1, intervalS: 60 },
      { fetchImpl, lookupImpl: publicLookup, nowMs: () => now, stdout: () => {}, stderr: () => {} },
    );

    assert.equal(summary.exitCode, 0);
    assert.equal(calls.length, SOURCES.length);
    assert.equal(summary.outputFiles.length, 1);
    const lines = readFileSync(summary.outputFiles[0], "utf8").trim().split("\n");
    assert.equal(lines.length, 1);
    const tick = JSON.parse(lines[0]);
    assert.equal(tick.schema, SCHEMA);
    assert.match(tick.started_at, /\+00:00$/);
    assert.equal(tick.guardrails.executionEnabled, false);
    assert.equal(tick.guardrails.execution, "none");
    assert.equal(tick.guardrails.requiresOwner, true);
    assert.deepEqual(tick.guardrails.complianceFrameworks, ["NoExecution", "EducationalOnly"]);
    assert.match(tick.label, /価格差の観測データ/);
    assert.match(tick.disclaimer, /手数料・送金時間・スリッページを含みません/);
    assert.ok(tick.sources.every((s: { ok: boolean; fresh: boolean }) => s.ok && s.fresh));

    const murakumo = tick.sources.find((s: { source: string }) => s.source === "murakumo");
    const paid = murakumo.prices.find((p: { instrument: string }) => p.instrument === "murakumo:paid-model");
    const free = murakumo.prices.find((p: { instrument: string }) => p.instrument === "murakumo:free-model");
    assert.equal(paid.price, null);
    assert.equal(free.price, 0);

    const btc = tick.gaps.find((g: { instrument: string }) => g.instrument === "BTC-USD");
    assert.equal(btc.comparable, true);
    assert.equal(btc.low.source, "kraken");
    assert.equal(btc.high.source, "coinbase");
    assert.ok(Math.abs(btc.diff_bps - (0.6 / 1000.3) * 1e4) < 1e-6);

    const pyOut = execFileSync("python3", [summaryScript, "--data-dir", dir, "--json"], { encoding: "utf8" });
    const parsedSummary = JSON.parse(pyOut);
    assert.equal(parsedSummary.ticks, 1);
    assert.equal(parsedSummary.instruments["BTC-USD"].usable, 1);
    assert.equal(parsedSummary.instruments["ETH-USD"].usable, 1);
    assert.equal(parsedSummary.instruments["USDC-USD"].usable, 1);
  });
});

test("freshness marks slow responses, stale/missing Date, bad prices, and gap outliers honestly", () => {
  const baseMs = 1_800_000_000_000;

  const slow = {
    category: "non-financial",
    elapsed_ms: 10_500,
    prices: [{ instrument: "murakumo:m", price: 0, unit: "pricing-object" }],
    fresh: false,
  };
  evaluateFreshness(slow, new Date(baseMs).toUTCString(), baseMs);
  assert.equal(slow.fresh, false);
  assert.match(slow.not_fresh_reasons?.[0] ?? "", /slow answer/);

  const stale = {
    category: "crypto-spot",
    elapsed_ms: 100,
    prices: [{ instrument: "BTC-USD", price: 1000, unit: "USD" }],
    fresh: false,
  };
  evaluateFreshness(stale, new Date(baseMs - 3_600_000).toUTCString(), baseMs);
  assert.equal(stale.fresh, false);
  assert.match(stale.not_fresh_reasons?.[0] ?? "", /server Date/);

  const badZero = {
    category: "crypto-spot",
    elapsed_ms: 100,
    prices: [{ instrument: "BTC-USD", price: 0, unit: "USD" }],
    fresh: false,
  };
  evaluateFreshness(badZero, null, baseMs);
  assert.equal(badZero.fresh, false);
  assert.equal(badZero.not_fresh_reasons?.length, 2);

  const mk = (source: string, price: number, t: number, fresh = true) => ({
    source,
    category: "crypto-spot",
    url: `https://api.${source}.com/`,
    fetched_at: "2026-12-27T00:00:00.000+00:00",
    ok: true,
    fresh,
    prices: [{ instrument: "BTC-USD", price, unit: "USD" }],
    elapsed_ms: 50,
    _t: t,
  });

  assert.deepEqual(computeGaps([mk("coinbase", 1000, 0), mk("kraken", 1001, 0, false)]), []);

  const [outlier] = computeGaps([mk("coinbase", 1000, 0), mk("kraken", 1100, 0)]);
  assert.equal(outlier.comparable, false);
  assert.match(outlier.excluded?.[0] ?? "", /probable bad price/);

  const [skewed] = computeGaps([mk("coinbase", 1000, 0), mk("kraken", 1000.2, 6000)]);
  assert.equal(skewed.comparable, false);
  assert.match(skewed.excluded?.[0] ?? "", /fetched 6000 ms apart/);
});

test("401/403/404 and timeouts record null prices and errors without backoff; 429/5xx backs off that venue only", async () => {
  await withTempDir(async (dir) => {
    let clock = 1_800_000_000_000;
    let statusByHost: Record<string, number | "timeout"> = {
      "api.kraken.com": 403,
      "x402.nexus": 404,
      "api.murakumo.cloud": "timeout",
    };
    const seenHosts: string[] = [];

    const fetchImpl: FetchFn = async (url) => {
      const host = new URL(url).hostname;
      seenHosts.push(host);
      const mode = statusByHost[host];
      if (mode === "timeout") throw new DOMException("timed out", "TimeoutError");
      if (typeof mode === "number") return makeJsonResponse({}, { status: mode, date: new Date(clock).toUTCString() });
      return makeJsonResponse(fixtureBody(url), { date: new Date(clock).toUTCString() });
    };

    const first = await runObserver(
      { dataDir: dir, intervalS: 60 },
      { fetchImpl, lookupImpl: publicLookup, nowMs: () => clock, stdout: () => {}, stderr: () => {} },
    );
    assert.equal(first.exitCode, 0);
    const s = first.ticks[0].sources;
    const kraken = s.find((r) => r.source === "kraken");
    const x402 = s.find((r) => r.source === "x402.nexus");
    const murakumo = s.find((r) => r.source === "murakumo");
    assert.equal(kraken?.ok, false);
    assert.equal(kraken?.fresh, false);
    assert.equal(kraken?.prices, null);
    assert.equal(kraken?.http_status, 403);
    assert.equal(x402?.http_status, 404);
    assert.equal(murakumo?.ok, false);
    assert.match(murakumo?.error ?? "", /TimeoutError/);
    assert.deepEqual(JSON.parse(readFileSync(path.join(dir, "backoff_state.json"), "utf8")), {});

    // 502 on coinbase skips its remaining pairs in the same tick
    seenHosts.length = 0;
    statusByHost = { "api.coinbase.com": 502 };
    await runObserver(
      { dataDir: dir, intervalS: 60 },
      { fetchImpl, lookupImpl: publicLookup, nowMs: () => clock, stdout: () => {}, stderr: () => {} },
    );
    assert.equal(seenHosts.filter((h) => h === "api.coinbase.com").length, 1);
    const afterCoinbase502 = JSON.parse(readFileSync(path.join(dir, "backoff_state.json"), "utf8"));
    assert.equal(afterCoinbase502.coinbase.interval_s, 120);

    // 429 on kraken doubles up to ceiling 600s and resets on success
    clock += 601_000;
    statusByHost = { "api.kraken.com": 429 };
    await runObserver(
      { dataDir: dir, intervalS: 60 },
      { fetchImpl, lookupImpl: publicLookup, nowMs: () => clock, stdout: () => {}, stderr: () => {} },
    );
    assert.equal(JSON.parse(readFileSync(path.join(dir, "backoff_state.json"), "utf8")).kraken.interval_s, 120);

    clock += 60_000;
    seenHosts.length = 0;
    await runObserver(
      { dataDir: dir, intervalS: 60 },
      { fetchImpl, lookupImpl: publicLookup, nowMs: () => clock, stdout: () => {}, stderr: () => {} },
    );
    assert.equal(seenHosts.includes("api.kraken.com"), false);
    assert.equal(seenHosts.includes("api.coinbase.com"), true);

    for (const expectInterval of [240, 480, 600, 600]) {
      clock += 601_000;
      statusByHost = { "api.kraken.com": 503 };
      await runObserver(
        { dataDir: dir, intervalS: 60 },
        { fetchImpl, lookupImpl: publicLookup, nowMs: () => clock, stdout: () => {}, stderr: () => {} },
      );
      assert.equal(JSON.parse(readFileSync(path.join(dir, "backoff_state.json"), "utf8")).kraken.interval_s, expectInterval);
    }

    clock += 601_000;
    statusByHost = {};
    await runObserver(
      { dataDir: dir, intervalS: 60 },
      { fetchImpl, lookupImpl: publicLookup, nowMs: () => clock, stdout: () => {}, stderr: () => {} },
    );
    assert.deepEqual(JSON.parse(readFileSync(path.join(dir, "backoff_state.json"), "utf8")), {});
  });
});

test("dry-run writes zero files, multi-tick appends lines, and compression gzips oldest files first", async () => {
  await withTempDir(async (dir) => {
    const dryDir = path.join(dir, "dry-target");
    let clock = 1_800_000_000_000;
    const fetchImpl: FetchFn = async (url) => makeJsonResponse(fixtureBody(url), { date: new Date(clock).toUTCString() });

    const dry = await runObserver(
      { dataDir: dryDir, dryRun: true, ticks: 1, intervalS: 10 },
      { fetchImpl, lookupImpl: publicLookup, nowMs: () => clock, stdout: () => {}, stderr: () => {} },
    );
    assert.equal(dry.exitCode, 0);
    assert.equal(existsSync(dryDir), false);

    const multiDir = path.join(dir, "multi");
    const sleeps: number[] = [];
    const multi = await runObserver(
      { dataDir: multiDir, ticks: 2, intervalS: 1 },
      {
        fetchImpl,
        lookupImpl: publicLookup,
        nowMs: () => clock,
        sleepMs: async (ms) => {
          sleeps.push(ms);
          clock += ms;
        },
        stdout: () => {},
        stderr: () => {},
      },
    );
    assert.equal(multi.exitCode, 0);
    assert.deepEqual(sleeps, [1000]);
    const written = readFileSync(multi.outputFiles[0], "utf8").trim().split("\n");
    assert.equal(written.length, 2);
    assert.equal(readdirSync(multiDir).some((n) => n === ".tick.lock"), false);

    const storeDir = path.join(dir, "store");
    const { mkdirSync } = await import("node:fs");
    mkdirSync(storeDir, { recursive: true });
    for (const day of ["2026-11-20", "2026-11-21", "2026-11-22"]) {
      const line = JSON.stringify({ started_at: `${day}T00:00:00+00:00`, gaps: [] }) + "\n";
      writeFileSync(path.join(storeDir, `price_observations-${day}.jsonl`), line.repeat(2000), "utf8");
    }
    const todaySize = statSync(path.join(storeDir, "price_observations-2026-11-22.jsonl")).size;
    const firstPass = await compressOldDailyFiles(storeDir, Math.floor(todaySize * 2.5), "price_observations-2026-11-22.jsonl");
    assert.deepEqual(firstPass.compressed, ["price_observations-2026-11-20.jsonl.gz"]);
    assert.equal(existsSync(path.join(storeDir, "price_observations-2026-11-22.jsonl")), true);
    const unzipped = gunzipSync(readFileSync(path.join(storeDir, "price_observations-2026-11-20.jsonl.gz"))).toString("utf8");
    assert.equal(unzipped.trim().split("\n").length, 2000);
  });
});

test("default data-dir uses Extreme SSD on darwin and fails closed when unmounted", () => {
  assert.equal(
    resolveDefaultDataDir(undefined, { platform: "darwin", env: {}, volumeExists: () => true }),
    MACOS_DEFAULT_DATA_DIR,
  );
  assert.throws(
    () => resolveDefaultDataDir(undefined, { platform: "darwin", env: {}, volumeExists: () => false }),
    /Extreme SSD is not mounted/,
  );
  assert.equal(
    resolveDefaultDataDir(undefined, { platform: "linux", env: {}, homedir: "/home/gad" }),
    "/home/gad/.local/state/awai-arb/price-observation",
  );
  assert.equal(
    resolveDefaultDataDir(undefined, { platform: "darwin", env: { AWAI_ARB_DATA_DIR: "/custom/path" } }),
    "/custom/path",
  );
  assert.throws(() => parseCliArgs(["--once", "--ticks", "3"]), /Cannot combine/);
  assert.deepEqual(parseCliArgs(["--ticks", "3", "--interval-s", "10", "--dry-run", "--json"]).ticks, 3);
});
