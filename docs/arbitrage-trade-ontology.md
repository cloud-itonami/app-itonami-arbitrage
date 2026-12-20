# Arbitrage-trade ontology (ADR 0033 Phase A)

`cloud-itonami/app-itonami-arbitrage` now carries the arbitrage-trade ontology
reflected from `network-awai/app-itonami-yataverse` PR #456, merge commit
`c0fe68341d36c4244d17bfce272945db996dc726`. The source is
`ontology/arbitrage-trade/ontology.mts`; the reflection lives in
[`osdk/ontology.mts`](../osdk/ontology.mts) and follows this repository's OSDK
generation conventions. `osdk/arbitrage-trade-provenance.json` records the
source path, SHA-256, PR, and merge commit.

## Boundary

This is design and observation ontology only: `executionEnabled=false`,
`execution=none`, `NoExecution`, and `EducationalOnly`. There is no broker
binding, signing key, order route, wallet, settlement rail, or live money
movement. Paper PnL is labelled `estimation`; missing prices remain `null`;
there is no guaranteed yield or investment-advice wording. All reflected
actions are `VALIDATE_ONLY` and keep owner, execution, rail, and compliance
guards outside caller parameters.

The 2026-11-22 private observation constraint (AWAI-3207) remains: spot
crypto-assets and non-financial prices only, with no securities, futures, or
FX sources, and no public posting or mail from the bot. The disabled
`awai-arb-propose-post` and `awai-arb-ossekai-report` crons and
`propose_trade` are not re-enabled.

## Local objects and imported references

Local reflected objects: `ArbitrageOpportunity`, `PriceObservation`,
`ArbitrageSignal`, `TradeDesign`, `DonationIntake`, and `RevenueAllocation`.
The existing observation-domain objects `BotProfile`, `CronJob`,
`MeasurementRun`, `EvidenceArtifact`, and `WorkerFacade` remain in the same
ontology. `PriceObservation` uses the Yataverse apiName and
`awai-arb.price-observation.v1` field set, so the previous measurement-local
projection is unified with the reflected observation object.

`Market` and `VenueStatus` are imported foreign references owned by
`cloud-itonami/app-itonami-torihiki`; they are not duplicated local
definitions. The ontology contains the eight Yataverse source link
declarations (16 directional link sides) plus the repository's existing
profile, measurement, evidence, worker, and governance links.

## Actions and read-only functions

Seven reflected actions are present: `register-arbitrage-opportunity`,
`record-price-observation`, `publish-arbitrage-signal`,
`create-trade-design-draft`, `review-trade-design-draft`,
`record-donation-intake`, and `allocate-revenue`. None is an execution action.

Yataverse Ontology SQL remains the SQL home. This repository carries the same
object, link, and action model definitions and the TypeScript candidate
selection logic (`findArbitrageSignalCandidates`) for fresh, comparable
observations at or above a bps threshold. The four Yataverse read-only SQL
function contracts are named in `ARBITRAGE_TRADE_FUNCTION_NAMES`; this repo
does not expose a SQL execution runtime.

## Domain wiring

`src/domain/feed.ts` continues to enforce the `arb-` id prefix, the
information / goods / procedural / social kinds, non-empty evidence and
proposal, and duplicate rejection. Rejected items remain validation outcomes
and are never shown as opportunities. `osdk/arbitrage-trade.mts` provides the
matching validation and mapping to `register-arbitrage-opportunity`.

`arb_measure.py` records under `awai-arb.price-observation.v1` map to
`PriceObservation` and `record-price-observation` through
`tickToPriceObservations` / `quoteToPriceObservation`. Missing bid, ask, mid,
last, spot, or spread values stay `null`; non-fresh records stay
non-comparable with an unknown reason.

The Tauri app remains local-only: `operations: []`, no Android `INTERNET`
permission, local storage only, and no network calls, posting, or mailing.

Live trading or a live rail requires a separate owner-approved ADR and
mainnet key custody; it is not part of this ontology.

## Phase B activation gates (ADR 0057 / AWAI-4556)

Phase B adds gate definitions only; execution remains `none` and
`executionEnabled=false`. Objects: `GateEvaluation`, `CapPolicy`,
`AllowlistEntry`, `KillSwitch`, `ActivationRequest`. Links:
`activation-gate-evaluations`, `activation-cap-policy`,
`activation-kill-switch`. Actions (all `VALIDATE_ONLY`, guards static):
`record-gate-evaluation`, `define-cap-policy`, `register-allowlist-entry`,
`record-kill-switch`, `request-activation`.

`osdk/arbitrage-trade.mts` exposes the read-only `evaluatePhaseBActivation`
mirror and `assertPhaseBGuardrails`. `evaluatePhaseBActivation` returns
`not-ready` when any prerequisite is missing, unknown or inactive, `unknown`
when `requiresOwner` is unknown, and `ready-for-owner` only when all are
satisfied. A `ready-for-owner` verdict is an input for an owner decision, never
execution permission. Yataverse Ontology SQL remains the SQL home; this repo
carries the same definitions and semantics.

Readiness checklist and remaining owner decisions:
[arbitrage-trade-phase-b-readiness.md](arbitrage-trade-phase-b-readiness.md).
