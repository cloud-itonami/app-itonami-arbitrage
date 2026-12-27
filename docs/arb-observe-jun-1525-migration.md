# `awai-arb-observe` Migration off `21mbp` `launchd` (AWAI-4735 / AWAI-4565 / JUN-1525)

Migrates the retired `21mbp` macOS `launchd` observer
(`network.awai.arb-observe.plist.retired-JUN-1525`) to a typed TypeScript (`.mts`)
read-only public-GET observer running on **Extreme SSD** (bounded manual capture)
and **`gad` `systemd --user`** (scheduled 60-second timer).

> 投資助言ではありません。売買の提案や推奨でもありません。表示する差は、手数料・送金時間・
> スリッページを含みません。各価格は記録した取得時刻の値です。

## Guardrails

- **Retired `launchd` stays retired (`JUN-1525`)**: `~/Library/LaunchAgents/network.awai.arb-observe.plist.retired-JUN-1525` is NOT copied, re-enabled, or bootstrapped.
- **Zero new `.sh` / `.mjs` scripts**: implemented solely as erasable TypeScript in [`scripts/arb-observe.mts`](../scripts/arb-observe.mts) (runs directly on Node `v22.23.3` on `gad` as well as Node 24/26).
- **Read-only public HTTPS `GET` only**:
  - Allowlisted hosts: `api.coinbase.com`, `api.kraken.com`, `x402.nexus`, `api.murakumo.cloud`.
  - Categories: `crypto-spot` and `non-financial` only (`torihiki-devnet` derivatives stay excluded).
  - SSRF protection (fail-closed): rejects non-HTTPS, embedded credentials, non-443 ports (including `8788`), IP-literal hostnames, `localhost`/`*.local`/`*.internal`/`*.gftd.*`, and any DNS result resolving to loopback, private, link-local/metadata, CGNAT/Tailscale (`100.64.0.0/10`), multicast, reserved, or IPv4-mapped private IPv6 ranges.
  - `redirect: "error"`, zero API keys, zero cookies, zero secrets (`ADR-0093`).
- **Execution boundary**: `executionEnabled=false`, `execution=none`, `requiresOwner=true`, `complianceFrameworks=["NoExecution","EducationalOnly"]`. No orders, live rails, public feeds, notifications, or emails.
- **Honest missing data**: HTTP errors (`401`/`403`/`404`/`429`/`5xx`), timeouts, and slow answers (`>10s`) never fabricate or zero-fill prices; they record `null`, `error`, and/or `fresh: false` directly in the tick record. HTTP `429`/`5xx` applies per-venue exponential backoff (`120s..600s`) persisted in `backoff_state.json`.

## Usage (`scripts/arb-observe.mts`)

```text
node scripts/arb-observe.mts [options]
  --once                Run a single tick (default)
  --ticks <n>           Run n sequential ticks
  --interval-s <sec>    Nominal interval between ticks in seconds (default: 60)
  --timeout-ms <ms>     Per-request timeout in ms (default: 15000)
  --data-dir <dir>      Output directory (default: $AWAI_ARB_DATA_DIR,
                        /Volumes/Extreme SSD/261201-development/awai-arb/price-observation on macOS,
                        ~/.local/state/awai-arb/price-observation on Linux)
  --dry-run             Fetch and print without writing any files
  --audit-net           Append DNS/HTTP GET audit lines to net_audit.jsonl
  --json                Emit structured JSON summary to stdout
```

On macOS (`darwin`), if `/Volumes/Extreme SSD` is not mounted, the observer fails closed instead of falling back to internal APFS `/`.

## Schema Compatibility

Daily append-only JSONL files follow `price_observations-YYYY-MM-DD.jsonl` (UTC date) with schema `awai-arb.price-observation.v1`, matching both:
- `itonami/profiles/awai-arb/scripts/arb_summary.py`
- `network-awai/app-itonami-yataverse` `scripts/import-arbitrage-observations.mts`

When total daily store size exceeds 1 GiB, oldest files (never today's) are gzipped in place atomically (`.jsonl.gz`).

## `gad` `systemd --user` Deployment & Rollback

Declarative manifests live in:
- [`ops/gad/awai-arb-observe.service`](../ops/gad/awai-arb-observe.service)
- [`ops/gad/awai-arb-observe.timer`](../ops/gad/awai-arb-observe.timer)
- [`ops/gad/schedule-descriptor.json`](../ops/gad/schedule-descriptor.json)

Install (as user `gad`, zero system service edits, zero changes to existing `dapp:*` or `itonami-*` timers):

```text
install -d -m 0755 ~/.local/share/awai-arb-observe
install -d -m 0700 ~/.local/state/awai-arb/price-observation
install -m 0644 scripts/arb-observe.mts ~/.local/share/awai-arb-observe/arb-observe.mts
install -m 0644 ops/gad/awai-arb-observe.service ~/.config/systemd/user/awai-arb-observe.service
install -m 0644 ops/gad/awai-arb-observe.timer ~/.config/systemd/user/awai-arb-observe.timer
/home/gad/.local/bin/node ~/.local/share/awai-arb-observe/arb-observe.mts --dry-run --json
systemctl --user daemon-reload
systemctl --user enable --now awai-arb-observe.timer
```

Rollback (preserves recorded JSONL data):

```text
systemctl --user disable --now awai-arb-observe.timer
rm -f ~/.config/systemd/user/awai-arb-observe.service ~/.config/systemd/user/awai-arb-observe.timer
systemctl --user daemon-reload
```

## Historical Host Data Note

As of 2026-12-28 on `21mbp`, the legacy directory `~/github/workspaces/awai-arb/price-observation` (historical 2026-11-21..2026-12-21 ticks referenced in `docs/private-price-observation-20261122.md`) is absent. No historical ticks were fabricated or backfilled. New observations are written solely to Extreme SSD (`/Volumes/Extreme SSD/261201-development/awai-arb/price-observation`) and `gad` (`~/.local/state/awai-arb/price-observation`).

`docs/private-price-observation-20261122.md` is left unchanged to preserve its pinned SHA-256 in `osdk/docs-manifest.oac.kotoba` and existing boundary test assertions.
