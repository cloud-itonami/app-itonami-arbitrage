<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-arbitrage — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-arbitrage-v1`
- **Display Name**: Awai Arbitrage Observation Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `awaiArbitrageObservationToRepositoryAnchor` -> `gov.RepositoryAnchor`, `awaiArbitrageObservationToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 8 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `BotProfile` (PK: `entityId`) — The awai-arb agent profile that defines the resident bot's identity, skills, and scheduled jobs.
- `CronJob` (PK: `entityId`) — A scheduled task within the bot profile that triggers measurement runs or summary generation.
- `MeasurementRun` (PK: `entityId`) — A single execution of the arb_measure script that captures price data across exchanges.
- `PriceObservation` (PK: `entityId`) — A single recorded price point for a spot asset on a specific exchange at a specific time.
- `EvidenceArtifact` (PK: `entityId`) — A file artifact (screenshot, log, or data dump) that serves as proof of a measurement or system state.
- `WorkerFacade` (PK: `entityId`) — The Tauri-based worker process that orchestrates measurement runs and enforces invariants.
