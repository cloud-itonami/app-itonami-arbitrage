// ADR 0057 (AWAI-4556) boundary checks: Phase B adds gate definitions only.
// The Tauri app stays local-only, disabled crons stay disabled, and the
// 2026-11-22 private observation scope is unchanged.
import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";

const root = fileURLToPath(new URL("../", import.meta.url));
const read = (p: string) => readFile(resolve(root, p), "utf8");

test("Tauri stays local-only with operations [] and no Android INTERNET permission", async () => {
  const descriptor = JSON.parse(await read("dist/descriptor.json"));
  assert.deepEqual(descriptor.operations, []);
  assert.deepEqual(descriptor.workers, []);
  const manifest = await read("src-tauri/gen/android/app/src/main/AndroidManifest.xml");
  assert.doesNotMatch(manifest, /android\.permission\.INTERNET/);
  assert.doesNotMatch(manifest, /<uses-permission/);
});

test("disabled observation crons stay disabled", async () => {
  const jobs = JSON.parse(await read("itonami/profiles/awai-arb/cron/jobs.json"));
  const byName = Object.fromEntries(jobs.jobs.map((job: { name: string; enabled: boolean }) => [job.name, job.enabled]));
  assert.equal(byName["awai-arb-ossekai-report"], false);
  assert.equal(byName["awai-arb-propose-post"], false);
});

test("private observation scope stays spot crypto and non-financial only", async () => {
  const doc = await read("docs/private-price-observation-20261122.md");
  assert.match(doc, /現物の暗号資産/);
  assert.match(doc, /有価証券/);
  assert.match(doc, /金融商品/);
  assert.match(doc, /awai-arb-ossekai-report/);
  assert.match(doc, /awai-arb-propose-post/);
});

test("Phase B readiness note exists and keeps execution disabled", async () => {
  const note = await read("docs/arbitrage-trade-phase-b-readiness.md");
  assert.match(note, /executionEnabled=false/);
  assert.match(note, /execution=none/);
  assert.match(note, /requiresOwner=true/);
  assert.match(note, /0057-donation-arbitrage-phase-b-execution-gates\.md/);
  assert.match(note, /PR #456/);
  assert.match(note, /#20/);
  for (const gate of ["G0", "G1", "G2", "G3", "G4", "G5"]) assert.match(note, new RegExp(gate));
  assert.match(note, /S3/);
  assert.match(note, /owner/i);
});
