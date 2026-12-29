// awai-arb read-only public-GET price-difference observer (AWAI-4735 / AWAI-4565 / JUN-1525 / AWAI-4571).
//
// Typed TypeScript (.mts) migration from the retired 21mbp macOS launchd job
// (network.awai.arb-observe.plist.retired-JUN-1525). Uses erasable TypeScript
// syntax only so it runs directly under Node 22.23.3 (gad) as well as Node 24/26.
//
// Read-only public HTTPS GET only: zero API keys, zero secrets (ADR-0093), zero
// orders/trades, zero public feeds/notifications/emails, zero port 8788 touch,
// zero *.gftd.* writes. Missing or failed prices stay null / error honestly.

import { lookup as dnsLookup } from "node:dns/promises";
import { appendFileSync, existsSync, mkdirSync, openSync, closeSync, readFileSync, readdirSync, renameSync, statSync, unlinkSync, writeFileSync, createReadStream, createWriteStream } from "node:fs";
import { isIP } from "node:net";
import os from "node:os";
import path from "node:path";
import { pipeline } from "node:stream/promises";
import { pathToFileURL } from "node:url";
import { createGzip } from "node:zlib";

export const SCHEMA = "awai-arb.price-observation.v1" as const;
export const OBSERVER_ID = "scripts/arb-observe.mts" as const;
export const USER_AGENT = "awai-arb/0.2 (+https://itonami.cloud)" as const;
export const ALLOWED_CATEGORIES: ReadonlySet<string> = new Set(["crypto-spot", "non-financial"]);
export const ALLOWED_HOSTS: ReadonlySet<string> = new Set([
  "api.coinbase.com",
  "api.kraken.com",
  "x402.nexus",
  "api.murakumo.cloud",
]);

export const OBSERVER_GUARDRAILS = Object.freeze({
  executionEnabled: false,
  execution: "none" as const,
  requiresOwner: true,
  complianceFrameworks: Object.freeze(["NoExecution", "EducationalOnly"] as const),
  readOnlyPublicGetOnly: true,
  secretsRequired: false,
  liveRailEnabled: false,
  publicFeedPublished: false,
  notificationsSent: false,
});

export const TICK_GUARDRAILS = Object.freeze({
  executionEnabled: false,
  execution: "none" as const,
  requiresOwner: true,
  complianceFrameworks: Object.freeze(["NoExecution", "EducationalOnly"] as const),
});

export const LABEL = "価格差の観測データ (price-difference observation data)";
export const DISCLAIMER =
  "投資助言ではありません。売買の提案や推奨でもありません。表示する差は、手数料・送金時間・" +
  "スリッページを含みません。各価格は記録した取得時刻の値です。 / Not investment advice, " +
  "not a proposal or recommendation. Differences exclude fees, transfer time and slippage. " +
  "Each price is as of its recorded fetch time.";

// Freshness and sanity bounds matching itonami/profiles/awai-arb/scripts/arb_measure.py.
export const MAX_FETCH_S = 10;
export const MAX_CLOCK_SKEW_S = 60;
export const MAX_FETCH_SKEW_MS = 5000;
export const SUSPECT_BPS = 500;
export const BASE_INTERVAL_S = 60;
export const MAX_INTERVAL_S = 600;
export const STORE_LIMIT_BYTES = 1024 * 1024 * 1024; // 1 GiB
export const DEFAULT_TIMEOUT_MS = 15_000;
export const TICK_DEADLINE_MS = 55_000;
export const LOCK_STALE_BUFFER_MS = 15_000;
export const MACOS_EXTREME_SSD_ROOT = "/Volumes/Extreme SSD";
export const MACOS_DEFAULT_DATA_DIR = "/Volumes/Extreme SSD/261201-development/awai-arb/price-observation";

// Removed 2026-11-22 (AWAI-3207, Legal memo awai-3207-arb-advice.md §2-3).
export const EXCLUDED = Object.freeze([
  Object.freeze({
    source: "torihiki-devnet /head /book",
    category: "derivative",
    reason: "perpetual order book (margin, funding, liquidation; kotoba-lang/torihiki README)",
  }),
]);

export const GAP_INSTRUMENTS: readonly string[] = Object.freeze(["BTC-USD", "ETH-USD", "USDC-USD"]);

const KRAKEN_MAP: Readonly<Record<string, string>> = {
  XXBTZUSD: "BTC-USD",
  XETHZUSD: "ETH-USD",
  USDCUSD: "USDC-USD",
};

export interface PricePoint {
  instrument: string;
  price: number | null;
  unit: string;
  quote?: string;
  bid?: number;
  ask?: number;
  last?: number;
  settlement_asset?: unknown;
  free?: unknown;
  pricing?: unknown;
  withheld?: unknown;
}

export interface SourceSpec {
  source: string;
  category: string;
  url: string;
  parse: (body: unknown) => PricePoint[];
}

export interface SourceResult {
  source: string;
  category: string;
  url: string;
  fetched_at: string;
  ok: boolean;
  fresh: boolean;
  prices: PricePoint[] | null;
  elapsed_ms: number;
  server_date?: string;
  clock_skew_s?: number;
  not_fresh_reasons?: string[];
  http_status?: number;
  error?: string;
  skipped?: "backoff";
  backoff_interval_s?: number;
  backoff_until?: string;
}

interface InternalSourceResult extends SourceResult {
  _t: number;
}

export interface GapRecord {
  comparable: boolean;
  excluded?: string[];
  instrument: string;
  low: { source: string; price: number };
  high: { source: string; price: number };
  diff_abs: number;
  diff_bps: number | null;
  fetch_skew_ms: number;
}

export interface TickRecord {
  schema: typeof SCHEMA;
  label: string;
  disclaimer: string;
  started_at: string;
  finished_at: string;
  interval_s: number;
  observer: typeof OBSERVER_ID;
  guardrails: {
    executionEnabled: false;
    execution: "none";
    requiresOwner: true;
    complianceFrameworks: readonly ["NoExecution", "EducationalOnly"];
  };
  sources: SourceResult[];
  gaps: GapRecord[];
}

export interface BackoffEntry {
  interval_s: number;
  next_at: number;
  last_status: number;
  since: string;
}

export type BackoffState = Record<string, BackoffEntry>;

export interface LookupAddress {
  address: string;
  family?: number;
}

export type LookupFn = (hostname: string, options: { all: true }) => Promise<LookupAddress[]>;

export interface FetchResponseLike {
  ok: boolean;
  status: number;
  headers: { get(name: string): string | null };
  json(): Promise<unknown>;
  text(): Promise<string>;
}

export type FetchFn = (url: string, init: RequestInit) => Promise<FetchResponseLike>;

export interface ObserverOptions {
  dataDir?: string;
  ticks?: number;
  intervalS?: number;
  timeoutMs?: number;
  dryRun?: boolean;
  auditNet?: boolean;
  json?: boolean;
  sources?: readonly SourceSpec[];
  allowedHosts?: ReadonlySet<string>;
}

export interface ObserverDeps {
  fetchImpl?: FetchFn;
  lookupImpl?: LookupFn;
  nowMs?: () => number;
  sleepMs?: (ms: number) => Promise<void>;
  platform?: NodeJS.Platform;
  env?: NodeJS.ProcessEnv;
  homedir?: string;
  volumeExists?: (p: string) => boolean;
  stdout?: (line: string) => void;
  stderr?: (line: string) => void;
}

export interface ObserverSummary {
  exitCode: number;
  ticks: TickRecord[];
  outputFiles: string[];
  compressedFiles: string[];
  storeBytes: number | null;
  dryRun: boolean;
  busy: boolean;
}

class HttpStatusError extends Error {
  readonly status: number;
  constructor(status: number) {
    super(`HTTP ${status}`);
    this.name = "HttpStatusError";
    this.status = status;
  }
}

class DeadlineError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "DeadlineError";
  }
}

function asFiniteNumberOrNull(raw: unknown): number | null {
  if (raw === null || raw === undefined || raw === "") return null;
  const n = Number(raw);
  return Number.isFinite(n) ? n : null;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function parseCoinbase(pair: string): (body: unknown) => PricePoint[] {
  return (body: unknown): PricePoint[] => {
    if (!isRecord(body) || !isRecord(body.data)) {
      throw new Error("coinbase response missing data object");
    }
    const price = asFiniteNumberOrNull(body.data.amount);
    if (price === null) {
      throw new Error(`coinbase ${pair} missing finite amount`);
    }
    return [{ instrument: pair, price, unit: "USD", quote: "coinbase /v2 spot" }];
  };
}

function parseKraken(body: unknown): PricePoint[] {
  if (!isRecord(body)) {
    throw new Error("kraken response is not an object");
  }
  if (Array.isArray(body.error) && body.error.length > 0) {
    throw new Error(`kraken error ${JSON.stringify(body.error)}`);
  }
  const result = isRecord(body.result) ? body.result : {};
  const out: PricePoint[] = [];
  for (const [k, rawTicker] of Object.entries(result)) {
    const instrument = KRAKEN_MAP[k];
    if (!instrument || !isRecord(rawTicker)) continue;
    const bidArr = Array.isArray(rawTicker.b) ? rawTicker.b : [];
    const askArr = Array.isArray(rawTicker.a) ? rawTicker.a : [];
    const lastArr = Array.isArray(rawTicker.c) ? rawTicker.c : [];
    const bid = asFiniteNumberOrNull(bidArr[0]);
    const ask = asFiniteNumberOrNull(askArr[0]);
    const last = asFiniteNumberOrNull(lastArr[0]);
    const price = bid !== null && ask !== null ? (bid + ask) / 2 : null;
    const point: PricePoint = {
      instrument,
      price,
      unit: "USD",
      quote: "kraken ticker mid",
    };
    if (bid !== null) point.bid = bid;
    if (ask !== null) point.ask = ask;
    if (last !== null) point.last = last;
    out.push(point);
  }
  return out;
}

function parseX402(body: unknown): PricePoint[] {
  if (!isRecord(body)) {
    throw new Error("x402 response is not an object");
  }
  const items = Array.isArray(body.items) ? body.items : [];
  const out: PricePoint[] = [];
  for (const rawItem of items) {
    if (!isRecord(rawItem)) continue;
    const p = isRecord(rawItem.price) ? rawItem.price : null;
    if (!p || p.usd === null || p.usd === undefined) continue;
    const usd = asFiniteNumberOrNull(p.usd);
    if (usd === null) continue;
    out.push({
      instrument: `x402:${String(rawItem.seller ?? "")}:${String(rawItem.method ?? "")} ${String(rawItem["path-prefix"] ?? "")}`,
      price: usd,
      unit: "USD/call",
      settlement_asset: p.asset,
    });
  }
  return out;
}

function parseMurakumo(body: unknown): PricePoint[] {
  if (!isRecord(body)) {
    throw new Error("murakumo response is not an object");
  }
  const models = Array.isArray(body.data) ? body.data : [];
  const out: PricePoint[] = [];
  for (const rawModel of models) {
    if (!isRecord(rawModel)) continue;
    const meta = isRecord(rawModel.murakumo) ? rawModel.murakumo : {};
    out.push({
      instrument: `murakumo:${String(rawModel.id ?? "")}`,
      unit: "pricing-object",
      free: rawModel.free,
      pricing: rawModel.pricing,
      withheld: meta.withheld,
      price: rawModel.free === true ? 0.0 : null,
    });
  }
  return out;
}

export const SOURCES: readonly SourceSpec[] = Object.freeze([
  ...["BTC-USD", "ETH-USD", "USDC-USD"].map((pair) => ({
    source: "coinbase",
    category: "crypto-spot",
    url: `https://api.coinbase.com/v2/prices/${pair}/spot`,
    parse: parseCoinbase(pair),
  })),
  {
    source: "kraken",
    category: "crypto-spot",
    url: "https://api.kraken.com/0/public/Ticker?pair=XBTUSD,ETHUSD,USDCUSD",
    parse: parseKraken,
  },
  {
    source: "x402.nexus",
    category: "non-financial",
    url: "https://x402.nexus/catalog",
    parse: parseX402,
  },
  {
    source: "murakumo",
    category: "non-financial",
    url: "https://api.murakumo.cloud/v1/models",
    parse: parseMurakumo,
  },
]);

function isDisallowedIpv4Octets(a: number, b: number, _c: number, _d: number): boolean {
  if (a === 0) return true; // 0.0.0.0/8
  if (a === 10) return true; // 10.0.0.0/8
  if (a === 100 && b >= 64 && b <= 127) return true; // 100.64.0.0/10 (CGNAT / Tailscale)
  if (a === 127) return true; // 127.0.0.0/8 loopback
  if (a === 169 && b === 254) return true; // 169.254.0.0/16 link-local / cloud metadata
  if (a === 172 && b >= 16 && b <= 31) return true; // 172.16.0.0/12 private
  if (a === 192 && b === 168) return true; // 192.168.0.0/16 private
  if (a >= 224) return true; // multicast & reserved (224.0.0.0/4, 240.0.0.0/4)
  return false;
}

function parseIpv4Octets(ip: string): [number, number, number, number] | null {
  const parts = ip.split(".");
  if (parts.length !== 4) return null;
  const nums: number[] = [];
  for (const part of parts) {
    if (!/^\d{1,3}$/.test(part)) return null;
    const n = Number(part);
    if (!Number.isInteger(n) || n < 0 || n > 255) return null;
    nums.push(n);
  }
  return [nums[0], nums[1], nums[2], nums[3]];
}

function expandIpv6Groups(raw: string): number[] | null {
  // Handle zone IDs (e.g., fe80::1%eth0) as disallowed elsewhere; strip only if verifying structure.
  const withoutZone = raw.split("%")[0];
  let ip = withoutZone.toLowerCase();

  // Convert trailing dotted-quad IPv4 to two 16-bit hex groups.
  const lastColon = ip.lastIndexOf(":");
  if (lastColon >= 0 && ip.slice(lastColon + 1).includes(".")) {
    const octets = parseIpv4Octets(ip.slice(lastColon + 1));
    if (!octets) return null;
    const g1 = ((octets[0] << 8) | octets[1]).toString(16);
    const g2 = ((octets[2] << 8) | octets[3]).toString(16);
    ip = `${ip.slice(0, lastColon + 1)}${g1}:${g2}`;
  }

  const halves = ip.split("::");
  if (halves.length > 2) return null;
  const left = halves[0] ? halves[0].split(":") : [];
  const right = halves.length === 2 && halves[1] ? halves[1].split(":") : [];
  const missing = 8 - (left.length + right.length);
  if (halves.length === 1 && missing !== 0) return null;
  if (halves.length === 2 && missing < 1) return null;
  const full = [...left, ...Array.from({ length: Math.max(0, missing) }, () => "0"), ...right];
  if (full.length !== 8) return null;
  const groups: number[] = [];
  for (const g of full) {
    if (!/^[0-9a-f]{1,4}$/.test(g)) return null;
    groups.push(Number.parseInt(g, 16));
  }
  return groups;
}

/** Fail-closed IP check: returns true if the IP is loopback, private, link-local, CGNAT, multicast, reserved, or unparseable. */
export function isDisallowedIp(rawIp: string): boolean {
  const ip = rawIp.trim();
  if (!ip || ip.includes("%")) return true;
  const family = isIP(ip);
  if (family === 4) {
    const octets = parseIpv4Octets(ip);
    if (!octets) return true;
    return isDisallowedIpv4Octets(octets[0], octets[1], octets[2], octets[3]);
  }
  if (family === 6) {
    const groups = expandIpv6Groups(ip);
    if (!groups) return true;
    const allZeroPrefix = groups.slice(0, 7).every((g) => g === 0);
    if (allZeroPrefix && (groups[7] === 0 || groups[7] === 1)) return true; // :: or ::1
    if ((groups[0] & 0xfe00) === 0xfc00) return true; // fc00::/7 unique local
    if ((groups[0] & 0xffc0) === 0xfe80) return true; // fe80::/10 link-local
    if ((groups[0] & 0xff00) === 0xff00) return true; // ff00::/8 multicast
    // IPv4-mapped IPv6 ::ffff:a.b.c.d (including hex form ::ffff:7f00:0001)
    const isIpv4Mapped =
      groups[0] === 0 &&
      groups[1] === 0 &&
      groups[2] === 0 &&
      groups[3] === 0 &&
      groups[4] === 0 &&
      groups[5] === 0xffff;
    if (isIpv4Mapped) {
      const a = (groups[6] >> 8) & 0xff;
      const b = groups[6] & 0xff;
      const c = (groups[7] >> 8) & 0xff;
      const d = groups[7] & 0xff;
      return isDisallowedIpv4Octets(a, b, c, d);
    }
    return false;
  }
  return true;
}

/** Fail-closed URL validation: HTTPS-only, no credentials, no non-443 ports, no IP literals, no *.gftd.* or local names, allowlist enforced. */
export function validateSourceUrl(
  rawUrl: string,
  allowedHosts: ReadonlySet<string> = ALLOWED_HOSTS,
): URL {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    throw new Error(`REFUSE invalid URL: ${rawUrl}`);
  }
  if (parsed.protocol !== "https:") {
    throw new Error(`REFUSE non-HTTPS URL: ${rawUrl}`);
  }
  if (parsed.username || parsed.password) {
    throw new Error(`REFUSE URL with embedded credentials: ${parsed.hostname}`);
  }
  if (parsed.port !== "" && parsed.port !== "443") {
    throw new Error(`REFUSE disallowed port "${parsed.port}" on ${parsed.hostname}`);
  }
  const hostname = parsed.hostname.toLowerCase().replace(/\.$/, "");
  if (!hostname) {
    throw new Error(`REFUSE URL with empty hostname: ${rawUrl}`);
  }
  const bareHost = hostname.startsWith("[") && hostname.endsWith("]") ? hostname.slice(1, -1) : hostname;
  if (isIP(bareHost) !== 0) {
    throw new Error(`REFUSE IP-literal hostname: ${hostname}`);
  }
  if (
    hostname === "localhost" ||
    hostname.endsWith(".localhost") ||
    hostname.endsWith(".local") ||
    hostname.endsWith(".internal") ||
    hostname === "gftd.co.jp" ||
    hostname.endsWith(".gftd.co.jp") ||
    hostname.includes(".gftd.")
  ) {
    throw new Error(`REFUSE forbidden hostname: ${hostname}`);
  }
  if (!allowedHosts.has(hostname)) {
    throw new Error(`REFUSE hostname not on allowlist: ${hostname}`);
  }
  return parsed;
}

export function checkScope(
  sources: readonly SourceSpec[],
  allowedHosts: ReadonlySet<string> = ALLOWED_HOSTS,
): Set<string> {
  const hosts = new Set<string>();
  for (const s of sources) {
    if (!ALLOWED_CATEGORIES.has(s.category)) {
      throw new Error(`REFUSE\t${s.source}\tcategory ${s.category} is out of scope`);
    }
    const parsed = validateSourceUrl(s.url, allowedHosts);
    hosts.add(parsed.hostname.toLowerCase());
  }
  return hosts;
}

export async function assertPublicDns(
  hostname: string,
  lookupImpl: LookupFn = (host, opts) => dnsLookup(host, opts),
): Promise<string[]> {
  const records = await lookupImpl(hostname, { all: true });
  if (!Array.isArray(records) || records.length === 0) {
    throw new Error(`SSRF block: DNS returned no addresses for ${hostname}`);
  }
  const addrs: string[] = [];
  for (const rec of records) {
    if (!rec || typeof rec.address !== "string" || isDisallowedIp(rec.address)) {
      throw new Error(`SSRF block: disallowed IP ${String(rec?.address)} for ${hostname}`);
    }
    addrs.push(rec.address);
  }
  return addrs;
}

export function formatUtcIso(epochMs: number): string {
  // Match Python datetime.now(timezone.utc).isoformat(timespec="milliseconds") -> "+00:00"
  return new Date(epochMs).toISOString().replace(/Z$/, "+00:00");
}

function formatUtcDay(epochMs: number): string {
  return new Date(epochMs).toISOString().slice(0, 10);
}

function formatUtcIsoSeconds(epochMs: number): string {
  return new Date(epochMs).toISOString().replace(/\.\d{3}Z$/, "+00:00");
}

export function dayFilePath(dataDir: string, epochMs: number): string {
  return path.join(dataDir, `price_observations-${formatUtcDay(epochMs)}.jsonl`);
}

function appendNetAudit(auditPath: string, entry: Record<string, unknown>, nowMs: () => number): void {
  appendFileSync(auditPath, JSON.stringify({ ...entry, ts: formatUtcIso(nowMs()) }) + "\n", "utf8");
}

function buildCombinedSignal(timeoutMs: number, remainingMs: number): AbortSignal {
  const bounded = Math.max(1, Math.min(timeoutMs, remainingMs));
  return AbortSignal.timeout(bounded);
}

async function fetchPublicJson(
  rawUrl: string,
  options: {
    allowedHosts: ReadonlySet<string>;
    timeoutMs: number;
    deadlineAtMs: number;
    fetchImpl: FetchFn;
    lookupImpl: LookupFn;
    nowMs: () => number;
    auditPath: string | null;
  },
): Promise<{ body: unknown; serverDate: string | null }> {
  const parsed = validateSourceUrl(rawUrl, options.allowedHosts);
  const hostname = parsed.hostname.toLowerCase();
  const remainingBeforeDns = options.deadlineAtMs - options.nowMs();
  if (remainingBeforeDns <= 0) {
    throw new DeadlineError("tick deadline exceeded before DNS lookup");
  }
  const addresses = await assertPublicDns(hostname, options.lookupImpl);
  if (options.auditPath) {
    appendNetAudit(
      options.auditPath,
      { event: "dns.lookup", host: hostname, addresses, allowed: options.allowedHosts.has(hostname) },
      options.nowMs,
    );
  }
  const remainingBeforeFetch = options.deadlineAtMs - options.nowMs();
  if (remainingBeforeFetch <= 0) {
    throw new DeadlineError("tick deadline exceeded before HTTP GET");
  }
  if (options.auditPath) {
    appendNetAudit(
      options.auditPath,
      { event: "http.get", url: parsed.href, method: "GET", has_body: false, allowed: options.allowedHosts.has(hostname) },
      options.nowMs,
    );
  }
  const response = await options.fetchImpl(parsed.href, {
    method: "GET",
    redirect: "error",
    headers: {
      "User-Agent": USER_AGENT,
      Accept: "application/json",
      "Cache-Control": "no-cache",
    },
    signal: buildCombinedSignal(options.timeoutMs, remainingBeforeFetch),
  });
  const serverDate = response.headers.get("date");
  if (!response.ok) {
    throw new HttpStatusError(response.status);
  }
  const body = await response.json();
  return { body, serverDate };
}

export function evaluateFreshness(
  rec: Pick<SourceResult, "category" | "elapsed_ms" | "prices" | "server_date" | "clock_skew_s" | "fresh" | "not_fresh_reasons">,
  serverDate: string | null,
  fetchedEpochMs: number,
): void {
  const reasons: string[] = [];
  if (rec.elapsed_ms > MAX_FETCH_S * 1000) {
    reasons.push(`slow answer ${rec.elapsed_ms} ms`);
  }
  if (serverDate) {
    const parsedMs = Date.parse(serverDate);
    if (Number.isFinite(parsedMs)) {
      const skewS = (parsedMs - fetchedEpochMs) / 1000;
      rec.server_date = serverDate;
      rec.clock_skew_s = Math.round(skewS * 10) / 10;
      if (Math.abs(skewS) > MAX_CLOCK_SKEW_S) {
        reasons.push(`server Date ${skewS >= 0 ? "+" : ""}${Math.round(skewS)} s from local clock`);
      }
    } else {
      reasons.push("unparseable server Date");
    }
  } else {
    reasons.push("no server Date header");
  }
  for (const p of rec.prices ?? []) {
    const v = p.price;
    if (v === null && rec.category === "crypto-spot") {
      reasons.push(`bad price ${p.instrument}=null`);
    } else if (v !== null && (!Number.isFinite(v) || v < 0 || (v === 0 && rec.category === "crypto-spot"))) {
      reasons.push(`bad price ${p.instrument}=${v}`);
    }
  }
  rec.fresh = reasons.length === 0;
  if (reasons.length > 0) {
    rec.not_fresh_reasons = reasons;
  } else {
    delete rec.not_fresh_reasons;
  }
}

export function computeGaps(results: readonly InternalSourceResult[]): GapRecord[] {
  const byInst = new Map<string, Array<{ source: string; price: number; fetched_at: string; t: number }>>();
  for (const r of results) {
    if (!(r.ok && r.fresh && Array.isArray(r.prices))) continue;
    for (const p of r.prices) {
      if (GAP_INSTRUMENTS.includes(p.instrument) && typeof p.price === "number" && Number.isFinite(p.price)) {
        const list = byInst.get(p.instrument) ?? [];
        list.push({ source: r.source, price: p.price, fetched_at: r.fetched_at, t: r._t });
        byInst.set(p.instrument, list);
      }
    }
  }
  const out: GapRecord[] = [];
  for (const inst of [...byInst.keys()].sort()) {
    const rows = byInst.get(inst) ?? [];
    if (new Set(rows.map((x) => x.source)).size < 2) continue;
    rows.sort((a, b) => a.price - b.price);
    const lo = rows[0];
    let hi = rows[rows.length - 1];
    for (let i = rows.length - 1; i >= 0; i--) {
      if (rows[i].source !== lo.source) {
        hi = rows[i];
        break;
      }
    }
    const mid = (lo.price + hi.price) / 2;
    const bps = mid ? ((hi.price - lo.price) / mid) * 1e4 : null;
    const skewMs = Math.round(Math.abs(hi.t - lo.t));
    const excluded: string[] = [];
    if (skewMs > MAX_FETCH_SKEW_MS) {
      excluded.push(`fetched ${skewMs} ms apart`);
    }
    if (bps === null || bps > SUSPECT_BPS) {
      excluded.push(`difference ${bps} bps above ${SUSPECT_BPS}: probable bad price`);
    }
    const record: GapRecord = {
      comparable: excluded.length === 0,
      ...(excluded.length > 0 ? { excluded } : {}),
      instrument: inst,
      low: { source: lo.source, price: lo.price },
      high: { source: hi.source, price: hi.price },
      diff_abs: hi.price - lo.price,
      diff_bps: bps,
      fetch_skew_ms: skewMs,
    };
    out.push(record);
  }
  return out;
}

function isRetryableStatus(status: number): boolean {
  return status === 429 || (status >= 500 && status <= 599);
}

function loadBackoffState(statePath: string): BackoffState {
  try {
    const raw = JSON.parse(readFileSync(statePath, "utf8"));
    return isRecord(raw) ? (raw as BackoffState) : {};
  } catch {
    return {};
  }
}

function saveBackoffState(statePath: string, state: BackoffState): void {
  const tmpPath = `${statePath}.tmp`;
  writeFileSync(tmpPath, JSON.stringify(state, null, 2) + "\n", "utf8");
  renameSync(tmpPath, statePath);
}

function applyBackoff(state: BackoffState, source: string, nowEpochMs: number, baseIntervalS: number, status: number): void {
  const prev = state[source];
  const cur = prev?.interval_s ?? baseIntervalS;
  const nextIntervalS = Math.min(Math.max(cur * 2, baseIntervalS * 2), MAX_INTERVAL_S);
  state[source] = {
    interval_s: nextIntervalS,
    next_at: nowEpochMs / 1000 + nextIntervalS,
    last_status: status,
    since: prev?.since ?? formatUtcIso(nowEpochMs),
  };
}

export async function compressOldDailyFiles(
  dataDir: string,
  limitBytes: number = STORE_LIMIT_BYTES,
  todayBasename?: string,
): Promise<{ compressed: string[]; totalBytes: number }> {
  const today = todayBasename ?? path.basename(dayFilePath(dataDir, Date.now()));
  const entries = readdirSync(dataDir)
    .filter((name) => name.startsWith("price_observations-") && (name.endsWith(".jsonl") || name.endsWith(".jsonl.gz")))
    .sort();
  let totalBytes = 0;
  for (const name of entries) {
    totalBytes += statSync(path.join(dataDir, name)).size;
  }
  const compressed: string[] = [];
  for (const name of entries) {
    if (totalBytes <= limitBytes) break;
    if (name.endsWith(".gz") || name === today) continue;
    const srcPath = path.join(dataDir, name);
    const gzName = `${name}.gz`;
    const gzPath = path.join(dataDir, gzName);
    const tmpPath = `${gzPath}.tmp`;
    const before = statSync(srcPath).size;
    await pipeline(createReadStream(srcPath), createGzip(), createWriteStream(tmpPath));
    renameSync(tmpPath, gzPath);
    unlinkSync(srcPath);
    const after = statSync(gzPath).size;
    totalBytes += after - before;
    compressed.push(gzName);
  }
  return { compressed, totalBytes };
}

function isPidAlive(pid: number): boolean {
  if (!Number.isInteger(pid) || pid <= 0) return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch (err) {
    const code = (err as NodeJS.ErrnoException).code;
    return code === "EPERM";
  }
}

function acquireLock(dataDir: string, nowMs: () => number): { lockPath: string } | null {
  const lockPath = path.join(dataDir, ".tick.lock");
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const fd = openSync(lockPath, "wx");
      writeFileSync(fd, JSON.stringify({ pid: process.pid, started_at: formatUtcIso(nowMs()), started_ms: nowMs() }) + "\n");
      closeSync(fd);
      return { lockPath };
    } catch (err) {
      if ((err as NodeJS.ErrnoException).code !== "EEXIST") throw err;
      let stale = false;
      try {
        const raw = JSON.parse(readFileSync(lockPath, "utf8")) as { pid?: number; started_ms?: number };
        const ageMs = typeof raw.started_ms === "number" ? nowMs() - raw.started_ms : nowMs() - statSync(lockPath).mtimeMs;
        if (ageMs > TICK_DEADLINE_MS + LOCK_STALE_BUFFER_MS || (typeof raw.pid === "number" && !isPidAlive(raw.pid))) {
          stale = true;
        }
      } catch {
        try {
          if (nowMs() - statSync(lockPath).mtimeMs > TICK_DEADLINE_MS + LOCK_STALE_BUFFER_MS) stale = true;
        } catch {
          stale = true;
        }
      }
      if (!stale) return null;
      try {
        unlinkSync(lockPath);
      } catch {
        return null;
      }
    }
  }
  return null;
}

function releaseLock(lock: { lockPath: string } | null): void {
  if (!lock) return;
  try {
    unlinkSync(lock.lockPath);
  } catch {
    // ignore cleanup failure
  }
}

export function resolveDefaultDataDir(
  explicitDataDir?: string,
  deps: {
    platform?: NodeJS.Platform;
    env?: NodeJS.ProcessEnv;
    homedir?: string;
    volumeExists?: (p: string) => boolean;
  } = {},
): string {
  if (explicitDataDir) return path.resolve(explicitDataDir);
  const env = deps.env ?? process.env;
  if (env.AWAI_ARB_DATA_DIR && env.AWAI_ARB_DATA_DIR.trim() !== "") {
    return path.resolve(env.AWAI_ARB_DATA_DIR);
  }
  const platform = deps.platform ?? process.platform;
  if (platform === "darwin") {
    const checkExists = deps.volumeExists ?? existsSync;
    if (!checkExists(MACOS_EXTREME_SSD_ROOT)) {
      throw new Error(
        `Extreme SSD is not mounted at ${MACOS_EXTREME_SSD_ROOT}; refusing to fall back to internal APFS /`,
      );
    }
    return MACOS_DEFAULT_DATA_DIR;
  }
  const home = deps.homedir ?? os.homedir();
  return path.join(home, ".local", "state", "awai-arb", "price-observation");
}

function formatErrorMessage(err: unknown): string {
  if (err instanceof HttpStatusError) return err.message;
  if (err instanceof Error) return `${err.name}: ${err.message}`.slice(0, 300);
  return String(err).slice(0, 300);
}

function formatStatusLines(tick: TickRecord, storeBytes: number | null, compressed: string[]): string[] {
  const okCount = tick.sources.filter((r) => r.ok).length;
  const freshCount = tick.sources.filter((r) => r.fresh).length;
  const skippedCount = tick.sources.filter((r) => r.skipped === "backoff").length;
  const failedCount = tick.sources.length - okCount - skippedCount;
  const storePart = storeBytes === null ? "STORE dry-run" : `STORE ${storeBytes} B`;
  const compressedPart = compressed.length > 0 ? `\tCOMPRESSED ${compressed.join(",")}` : "";
  const lines = [
    `${tick.started_at}\tOK ${okCount}\tFRESH ${freshCount}\tSKIPPED ${skippedCount}\tFAILED ${failedCount}\t${storePart}${compressedPart}`,
  ];
  for (const r of tick.sources) {
    if (r.ok && !r.fresh) {
      lines.push(`  NOT_FRESH\t${r.source}\t${(r.not_fresh_reasons ?? []).join("; ")}`);
    } else if (r.error) {
      const backoffSuffix = r.backoff_interval_s ? `\tbackoff ${Math.round(r.backoff_interval_s)}s` : "";
      lines.push(`  FAILED\t${r.source}\t${r.error}${backoffSuffix}`);
    }
  }
  for (const g of tick.gaps) {
    const bpsText = g.diff_bps === null ? "null" : g.diff_bps.toFixed(2);
    lines.push(`  ${g.comparable ? "OBSERVED" : "EXCLUDED"}\t${g.instrument}\t${bpsText} bps\t${g.low.source}<${g.high.source}\tskew ${g.fetch_skew_ms} ms`);
  }
  return lines;
}

async function runSingleTick(params: {
  sources: readonly SourceSpec[];
  allowedHosts: ReadonlySet<string>;
  intervalS: number;
  timeoutMs: number;
  dataDir: string | null;
  dryRun: boolean;
  auditNet: boolean;
  fetchImpl: FetchFn;
  lookupImpl: LookupFn;
  nowMs: () => number;
  stdout: (line: string) => void;
  stderr: (line: string) => void;
  json: boolean;
}): Promise<{ tick: TickRecord; outputFile: string | null; compressed: string[]; storeBytes: number | null; exitCode: number }> {
  const startedMs = params.nowMs();
  const startedAt = formatUtcIso(startedMs);
  const deadlineAtMs = startedMs + TICK_DEADLINE_MS;
  const statePath = params.dataDir ? path.join(params.dataDir, "backoff_state.json") : null;
  const auditPath = !params.dryRun && params.auditNet && params.dataDir ? path.join(params.dataDir, "net_audit.jsonl") : null;
  const state: BackoffState = !params.dryRun && statePath ? loadBackoffState(statePath) : {};

  const results: InternalSourceResult[] = [];
  for (const s of params.sources) {
    const tMs = params.nowMs();
    const fetchedAt = formatUtcIso(tMs);
    const rec: InternalSourceResult = {
      source: s.source,
      category: s.category,
      url: s.url,
      fetched_at: fetchedAt,
      _t: tMs,
      ok: false,
      fresh: false,
      prices: null,
      elapsed_ms: 0,
    };

    const backoff = state[s.source];
    if (backoff && backoff.next_at > tMs / 1000) {
      rec.skipped = "backoff";
      rec.backoff_interval_s = backoff.interval_s;
      rec.backoff_until = formatUtcIsoSeconds(backoff.next_at * 1000);
      results.push(rec);
      continue;
    }

    if (params.nowMs() >= deadlineAtMs) {
      params.stderr(`DEADLINE\ttick did not finish in ${TICK_DEADLINE_MS / 1000} s`);
      return {
        tick: {
          schema: SCHEMA,
          label: LABEL,
          disclaimer: DISCLAIMER,
          started_at: startedAt,
          finished_at: formatUtcIso(params.nowMs()),
          interval_s: params.intervalS,
          observer: OBSERVER_ID,
          guardrails: {
            executionEnabled: false,
            execution: "none",
            requiresOwner: true,
            complianceFrameworks: [...OBSERVER_GUARDRAILS.complianceFrameworks] as ["NoExecution", "EducationalOnly"],
          },
          sources: results.map(({ _t: _ignored, ...rest }) => rest),
          gaps: [],
        },
        outputFile: null,
        compressed: [],
        storeBytes: null,
        exitCode: 4,
      };
    }

    let serverDate: string | null = null;
    try {
      const res = await fetchPublicJson(s.url, {
        allowedHosts: params.allowedHosts,
        timeoutMs: params.timeoutMs,
        deadlineAtMs,
        fetchImpl: params.fetchImpl,
        lookupImpl: params.lookupImpl,
        nowMs: params.nowMs,
        auditPath,
      });
      serverDate = res.serverDate;
      rec.prices = s.parse(res.body);
      rec.ok = true;
    } catch (err) {
      if (err instanceof DeadlineError) {
        params.stderr(`DEADLINE\t${err.message}`);
        return {
          tick: {
            schema: SCHEMA,
            label: LABEL,
            disclaimer: DISCLAIMER,
            started_at: startedAt,
            finished_at: formatUtcIso(params.nowMs()),
            interval_s: params.intervalS,
            observer: OBSERVER_ID,
            guardrails: {
              executionEnabled: false,
              execution: "none",
              requiresOwner: true,
              complianceFrameworks: [...OBSERVER_GUARDRAILS.complianceFrameworks] as ["NoExecution", "EducationalOnly"],
            },
            sources: results.map(({ _t: _ignored, ...rest }) => rest),
            gaps: [],
          },
          outputFile: null,
          compressed: [],
          storeBytes: null,
          exitCode: 4,
        };
      }
      rec.ok = false;
      rec.fresh = false;
      rec.prices = null;
      rec.error = formatErrorMessage(err);
      if (err instanceof HttpStatusError) {
        rec.http_status = err.status;
        if (isRetryableStatus(err.status)) {
          applyBackoff(state, s.source, tMs, params.intervalS, err.status);
          rec.backoff_interval_s = state[s.source].interval_s;
        }
      }
    }

    rec.elapsed_ms = Math.max(0, Math.round(params.nowMs() - tMs));
    if (rec.ok) {
      evaluateFreshness(rec, serverDate, tMs);
      const hadHttpFailureThisTick = results.some((prev) => prev.source === s.source && typeof prev.http_status === "number");
      if (state[s.source] && !hadHttpFailureThisTick) {
        delete state[s.source];
      }
    }
    results.push(rec);
  }

  const finishedMs = params.nowMs();
  const tick: TickRecord = {
    schema: SCHEMA,
    label: LABEL,
    disclaimer: DISCLAIMER,
    started_at: startedAt,
    finished_at: formatUtcIso(finishedMs),
    interval_s: params.intervalS,
    observer: OBSERVER_ID,
    guardrails: {
      executionEnabled: false,
      execution: "none",
      requiresOwner: true,
      complianceFrameworks: [...OBSERVER_GUARDRAILS.complianceFrameworks] as ["NoExecution", "EducationalOnly"],
    },
    sources: results.map(({ _t: _ignored, ...rest }) => rest),
    gaps: computeGaps(results),
  };

  let outputFile: string | null = null;
  let compressed: string[] = [];
  let storeBytes: number | null = null;

  if (!params.dryRun && params.dataDir && statePath) {
    saveBackoffState(statePath, state);
    outputFile = dayFilePath(params.dataDir, finishedMs);
    appendFileSync(outputFile, JSON.stringify(tick) + "\n", "utf8");
    const comp = await compressOldDailyFiles(params.dataDir, STORE_LIMIT_BYTES, path.basename(outputFile));
    compressed = comp.compressed;
    storeBytes = comp.totalBytes;
  }

  const okCount = tick.sources.filter((r) => r.ok).length;
  const skippedCount = tick.sources.filter((r) => r.skipped === "backoff").length;
  const exitCode = okCount > 0 || skippedCount > 0 ? 0 : 3;

  if (!params.json) {
    for (const line of formatStatusLines(tick, storeBytes, compressed)) {
      params.stdout(line);
    }
  }

  return { tick, outputFile, compressed, storeBytes, exitCode };
}

export async function runObserver(options: ObserverOptions = {}, deps: ObserverDeps = {}): Promise<ObserverSummary> {
  const sources = options.sources ?? SOURCES;
  const allowedHosts = options.allowedHosts ?? ALLOWED_HOSTS;
  const scopedHosts = checkScope(sources, allowedHosts);
  const dryRun = Boolean(options.dryRun);
  const auditNet = Boolean(options.auditNet);
  const json = Boolean(options.json);
  const tickCount = options.ticks ?? 1;
  const intervalS = options.intervalS ?? BASE_INTERVAL_S;
  const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;

  if (!Number.isInteger(tickCount) || tickCount < 1) {
    throw new Error(`Invalid --ticks value: ${String(tickCount)}`);
  }
  if (!Number.isFinite(intervalS) || intervalS <= 0) {
    throw new Error(`Invalid --interval-s value: ${String(intervalS)}`);
  }
  if (!Number.isFinite(timeoutMs) || timeoutMs <= 0) {
    throw new Error(`Invalid --timeout-ms value: ${String(timeoutMs)}`);
  }

  const nowMs = deps.nowMs ?? (() => Date.now());
  const sleepMs = deps.sleepMs ?? ((ms: number) => new Promise((resolve) => setTimeout(resolve, ms)));
  const fetchImpl: FetchFn = deps.fetchImpl ?? ((url, init) => fetch(url, init));
  const lookupImpl: LookupFn = deps.lookupImpl ?? ((hostname, opts) => dnsLookup(hostname, opts));
  const stdout = deps.stdout ?? ((line: string) => process.stdout.write(line + "\n"));
  const stderr = deps.stderr ?? ((line: string) => process.stderr.write(line + "\n"));

  let dataDir: string | null = null;
  let lock: { lockPath: string } | null = null;
  if (!dryRun) {
    dataDir = resolveDefaultDataDir(options.dataDir, {
      platform: deps.platform,
      env: deps.env,
      homedir: deps.homedir,
      volumeExists: deps.volumeExists,
    });
    mkdirSync(dataDir, { recursive: true });
    lock = acquireLock(dataDir, nowMs);
    if (!lock) {
      if (json) {
        stdout(JSON.stringify({ status: "BUSY", reason: "another tick holds the lock", guardrails: TICK_GUARDRAILS }));
      } else {
        stdout("BUSY\tanother tick holds the lock");
      }
      return { exitCode: 0, ticks: [], outputFiles: [], compressedFiles: [], storeBytes: null, dryRun, busy: true };
    }
  }

  const ticks: TickRecord[] = [];
  const outputFiles = new Set<string>();
  const compressedFiles: string[] = [];
  let storeBytes: number | null = null;
  let finalExitCode = 0;

  try {
    for (let i = 0; i < tickCount; i++) {
      const res = await runSingleTick({
        sources,
        allowedHosts: scopedHosts,
        intervalS,
        timeoutMs,
        dataDir,
        dryRun,
        auditNet,
        fetchImpl,
        lookupImpl,
        nowMs,
        stdout,
        stderr,
        json,
      });
      ticks.push(res.tick);
      if (res.outputFile) outputFiles.add(res.outputFile);
      compressedFiles.push(...res.compressed);
      if (res.storeBytes !== null) storeBytes = res.storeBytes;
      if (res.exitCode !== 0) finalExitCode = res.exitCode;
      if (i + 1 < tickCount) {
        await sleepMs(intervalS * 1000);
      }
    }
  } finally {
    releaseLock(lock);
  }

  const summary: ObserverSummary = {
    exitCode: finalExitCode,
    ticks,
    outputFiles: [...outputFiles],
    compressedFiles,
    storeBytes,
    dryRun,
    busy: false,
  };

  if (json) {
    stdout(
      JSON.stringify(
        {
          schema: SCHEMA,
          observer: OBSERVER_ID,
          dryRun,
          exitCode: finalExitCode,
          outputFiles: summary.outputFiles,
          compressedFiles: summary.compressedFiles,
          storeBytes: summary.storeBytes,
          guardrails: TICK_GUARDRAILS,
          tickCount: ticks.length,
          ticks,
        },
        null,
        2,
      ),
    );
  }

  return summary;
}

export interface ParsedCliArgs {
  dataDir?: string;
  ticks: number;
  intervalS: number;
  timeoutMs: number;
  dryRun: boolean;
  auditNet: boolean;
  json: boolean;
  help: boolean;
}

export function parseCliArgs(argv: readonly string[]): ParsedCliArgs {
  const out: ParsedCliArgs = {
    ticks: 1,
    intervalS: BASE_INTERVAL_S,
    timeoutMs: DEFAULT_TIMEOUT_MS,
    dryRun: false,
    auditNet: false,
    json: false,
    help: false,
  };
  let seenOnce = false;
  let seenTicks = false;

  const needValue = (flag: string, idx: number): string => {
    const val = argv[idx + 1];
    if (val === undefined || val.startsWith("--")) {
      throw new Error(`Missing value for ${flag}`);
    }
    return val;
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--help" || arg === "-h") {
      out.help = true;
    } else if (arg === "--once") {
      seenOnce = true;
      out.ticks = 1;
    } else if (arg === "--dry-run") {
      out.dryRun = true;
    } else if (arg === "--audit-net") {
      out.auditNet = true;
    } else if (arg === "--json") {
      out.json = true;
    } else if (arg === "--data-dir") {
      out.dataDir = needValue(arg, i++);
    } else if (arg === "--ticks") {
      seenTicks = true;
      const raw = needValue(arg, i++);
      const n = Number(raw);
      if (!Number.isInteger(n) || n < 1) throw new Error(`Invalid --ticks value: ${raw}`);
      out.ticks = n;
    } else if (arg === "--interval-s") {
      const raw = needValue(arg, i++);
      const n = Number(raw);
      if (!Number.isFinite(n) || n <= 0) throw new Error(`Invalid --interval-s value: ${raw}`);
      out.intervalS = n;
    } else if (arg === "--timeout-ms") {
      const raw = needValue(arg, i++);
      const n = Number(raw);
      if (!Number.isFinite(n) || n <= 0) throw new Error(`Invalid --timeout-ms value: ${raw}`);
      out.timeoutMs = n;
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }
  if (seenOnce && seenTicks && out.ticks !== 1) {
    throw new Error("Cannot combine --once with --ticks > 1");
  }
  return out;
}

const HELP_TEXT = `Usage: node scripts/arb-observe.mts [options]

Read-only public HTTPS GET arbitrage price-difference observer (AWAI-4735 / JUN-1525).
executionEnabled=false execution=none requiresOwner=true

Options:
  --once                Run a single tick (default)
  --ticks <n>           Run n sequential ticks
  --interval-s <sec>    Nominal interval between ticks in seconds (default: ${BASE_INTERVAL_S})
  --timeout-ms <ms>     Per-request timeout in ms (default: ${DEFAULT_TIMEOUT_MS})
  --data-dir <dir>      Output directory (default: $AWAI_ARB_DATA_DIR, Extreme SSD on macOS, ~/.local/state/awai-arb/price-observation on Linux)
  --dry-run             Fetch and print without writing any files
  --audit-net           Append DNS/HTTP GET audit lines to net_audit.jsonl
  --json                Emit structured JSON summary to stdout
  --help                Show this help
`;

export async function main(argv: readonly string[] = process.argv.slice(2)): Promise<number> {
  let args: ParsedCliArgs;
  try {
    args = parseCliArgs(argv);
  } catch (err) {
    process.stderr.write(`${err instanceof Error ? err.message : String(err)}\n`);
    return 2;
  }
  if (args.help) {
    process.stdout.write(HELP_TEXT);
    return 0;
  }
  try {
    const summary = await runObserver({
      dataDir: args.dataDir,
      ticks: args.ticks,
      intervalS: args.intervalS,
      timeoutMs: args.timeoutMs,
      dryRun: args.dryRun,
      auditNet: args.auditNet,
      json: args.json,
    });
    return summary.exitCode;
  } catch (err) {
    process.stderr.write(`${err instanceof Error ? err.message : String(err)}\n`);
    return 2;
  }
}

const isEntrypoint = process.argv[1] ? import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href : false;
if (isEntrypoint) {
  main().then((code) => {
    process.exitCode = code;
  });
}
