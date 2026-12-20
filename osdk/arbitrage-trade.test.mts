import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import { parseFeed } from "../src/domain/feed.ts";
import {
  ARBITRAGE_COMPLIANCE_FRAMEWORKS,
  ARBITRAGE_EXECUTION,
  ARBITRAGE_GUARDRAILS,
  ARBITRAGE_PAPER_PNL_LABEL,
  ARBITRAGE_PRICE_OBSERVATION_SCHEMA,
  ARBITRAGE_TRADE_ACTION_NAMES,
  ARBITRAGE_TRADE_FUNCTION_NAMES,
  ARBITRAGE_TRADE_IMPORTED_OBJECTS,
  ARBITRAGE_TRADE_LINKS,
  ARBITRAGE_TRADE_LOCAL_OBJECTS,
  findArbitrageSignalCandidates,
  proposalToOpportunity,
  tickToPriceObservations,
  validateFeedProposal,
} from "./arbitrage-trade.mts";

const osdkDir = import.meta.dirname;
const compiled = JSON.parse(readFileSync(join(osdkDir, "ontology.json"), "utf8")) as {
  ontology: {
    objectTypes: Record<string, { objectType: { propertyTypes: Record<string, unknown> } }>;
    actionTypes: Record<string, { actionType: { actionTypeLogic: { logic: { rules: Array<Record<string, any>> }; validation: { parameterValidations: Record<string, unknown> } } } }>;
    linkTypes: Record<string, unknown>;
  };
  importedOntology: { objectTypes: Record<string, unknown> };
};
const metadata = JSON.parse(readFileSync(join(osdkDir, "ontology-metadata.json"), "utf8")) as {
  objectTypes: Record<string, unknown>;
  actionTypes: Record<string, unknown>;
};

const action = (name: string) => compiled.ontology.actionTypes[name].actionType;
const body = (name: string) => {
  const rule = action(name).actionTypeLogic.logic.rules[0];
  return (rule.addObjectRule ?? rule.modifyObjectRule) as { propertyValues: Record<string, any> };
};

describe("reflected arbitrage-trade ontology", () => {
  it("compiles the Yataverse model with the local observation domain and foreign Torihiki references", () => {
    for (const name of ARBITRAGE_TRADE_LOCAL_OBJECTS) assert.ok(compiled.ontology.objectTypes[name], name);
    for (const name of ["BotProfile", "CronJob", "MeasurementRun", "EvidenceArtifact", "WorkerFacade"]) {
      assert.ok(compiled.ontology.objectTypes[name], name);
    }
    for (const name of ARBITRAGE_TRADE_IMPORTED_OBJECTS) assert.ok(compiled.importedOntology.objectTypes[name], name);
    assert.ok(compiled.importedOntology.objectTypes["gov.RepositoryAnchor"]);
    assert.ok(compiled.importedOntology.objectTypes["oac.SekaiShushuDomain"]);
    assert.deepEqual(ARBITRAGE_TRADE_LINKS.map((link) => link.apiName).sort(), [
      "allocation-intake", "observation-venue", "opportunity-observations", "signal-observations",
      "signal-opportunity", "trade-design-market", "trade-design-signal", "trade-design-venue",
    ]);
    for (const link of ARBITRAGE_TRADE_LINKS) assert.ok(compiled.ontology.linkTypes[link.apiName], link.apiName);
    for (const name of ARBITRAGE_TRADE_ACTION_NAMES) assert.ok(compiled.ontology.actionTypes[name], name);
    assert.deepEqual(metadata.actionTypes && Object.keys(metadata.actionTypes).sort(), Object.keys(compiled.ontology.actionTypes).sort());
  });

  it("keeps execution, owner, rail, and compliance guards outside caller parameters", () => {
    assert.equal(ARBITRAGE_GUARDRAILS.executionEnabled, false);
    assert.equal(ARBITRAGE_GUARDRAILS.execution, "none");
    assert.deepEqual([...ARBITRAGE_COMPLIANCE_FRAMEWORKS], ["NoExecution", "EducationalOnly"]);
    assert.equal(ARBITRAGE_EXECUTION, "none");
    assert.equal(ARBITRAGE_PAPER_PNL_LABEL, "estimation");
    assert.equal(ARBITRAGE_PRICE_OBSERVATION_SCHEMA, "awai-arb.price-observation.v1");
    for (const name of ARBITRAGE_TRADE_ACTION_NAMES) {
      const params = action(name).actionTypeLogic.validation.parameterValidations;
      for (const guard of ["execution", "executionEnabled", "requiresOwner", "complianceFrameworks", "liveRail"]) {
        assert.equal(params[guard], undefined, `${name}.${guard} must not be a caller parameter`);
      }
      assert.equal(Object.keys(params).some((key) => /submit|execute/.test(key)), false, name);
    }
    const draft = body("create-trade-design-draft").propertyValues;
    assert.equal(draft.execution.staticValue.string, "none");
    assert.equal(draft.executionEnabled.staticValue.boolean, false);
    assert.equal(draft.requiresOwner.staticValue.boolean, true);
    assert.equal(draft.killSwitch.staticValue.boolean, false);
    const review = body("review-trade-design-draft").propertyValues;
    assert.equal(review.requiresOwner.staticValue.boolean, true);
    assert.equal(review.executionEnabled.staticValue.boolean, false);
    for (const name of ["record-donation-intake", "allocate-revenue"]) {
      const guards = body(name).propertyValues;
      assert.equal(guards.liveRail.staticValue.boolean, false, name);
      assert.equal(guards.requiresOwner.staticValue.boolean, true, name);
      assert.equal(guards.executionEnabled.staticValue.boolean, false, name);
    }
  });

  it("keeps feed parsing aligned with register-arbitrage-opportunity and excludes rejected proposals", () => {
    const good = validateFeedProposal({ id: "arb-20261220-goods", kind: "goods", evidence: "tick evidence", proposal: "compare two quotes" });
    assert.equal(good.accepted, true);
    assert.equal(good.proposal?.kind, "goods");
    const mapped = proposalToOpportunity(good.proposal!, "2026-12-20T00:00:00.000Z");
    assert.equal(mapped.kind, "goods");
    assert.equal(mapped.executionEnabled, false);
    assert.equal(mapped.requiresOwner, true);
    assert.equal(mapped.complianceFrameworks, "NoExecution,EducationalOnly");
    assert.equal(mapped.status, "proposed");
    for (const [raw, reason] of [
      [{ id: "x-1", kind: "goods", evidence: "e", proposal: "p" }, "id must start with arb-"],
      [{ id: "arb-1", kind: "stocks", evidence: "e", proposal: "p" }, "kind must be one of information, goods, procedural, social"],
      [{ id: "arb-2", kind: "goods", evidence: "", proposal: "p" }, "evidence is missing"],
      [{ id: "arb-3", kind: "goods", evidence: "e", proposal: "  " }, "proposal is missing"],
    ] as const) {
      const result = validateFeedProposal(raw);
      assert.equal(result.accepted, false);
      assert.equal(result.reason, reason);
      assert.equal(result.proposal, undefined);
    }
    const kinds = action("register-arbitrage-opportunity").actionTypeLogic.validation.parameterValidations.kind as any;
    assert.deepEqual(
      kinds.defaultValidation.validation.allowedValues.oneOf.oneOf.labelledValues.map((entry: any) => entry.value.string),
      ["information", "goods", "procedural", "social"],
    );
    const actual = parseFeed(JSON.stringify({
      status: "PENDING_POST",
      proposals: [
        { id: "arb-20261220-structured", kind: "information", evidence: { tick: 1 }, proposal: "compare" },
        { id: "bad-id", kind: "goods", evidence: "tick", proposal: "compare" },
        { id: "arb-20261220-structured", kind: "goods", evidence: "tick", proposal: "duplicate" },
      ],
    }));
    assert.equal(actual.proposals.length, 1);
    assert.equal(actual.proposals[0].id, "arb-20261220-structured");
    assert.match(actual.proposals[0].evidence, /"tick": 1/);
    assert.deepEqual(actual.rejected.map((entry) => entry.reason), ["id must start with arb-", "duplicate id"]);
    const mappedActual = proposalToOpportunity(actual.proposals[0]);
    assert.equal(mappedActual.opportunityId, actual.proposals[0].id);
    assert.equal(mappedActual.kind, "information");
    assert.match(mappedActual.evidenceRefs, /"tick": 1/);
  });

  it("maps arb_measure.py quote records to the Yataverse PriceObservation schema without zero-fill", () => {
    const tick = {
      schema: ARBITRAGE_PRICE_OBSERVATION_SCHEMA,
      started_at: "2026-12-20T00:00:00Z",
      sources: [
        {
          source: "coinbase", category: "crypto-spot", url: "https://api.coinbase.com/v2/prices/BTC-USD/spot",
          fetched_at: "2026-12-20T00:00:01Z", fresh: true,
          prices: [{ instrument: "BTC-USD", price: 100.5, unit: "USD" }],
        },
        {
          source: "kraken", category: "crypto-spot", url: "https://api.kraken.com/0/public/Ticker",
          fetched_at: "2026-12-20T00:00:02Z", fresh: false,
          prices: [{ instrument: "BTC-USD", price: null, bid: null, ask: null, last: null, unit: "USD" }],
        },
      ],
      gaps: [{ instrument: "BTC-USD", comparable: true, diff_bps: 12.5 }],
    };
    const rows = tickToPriceObservations(tick);
    assert.equal(rows.length, 2);
    assert.equal(rows[0].schemaVersion, "awai-arb.price-observation.v1");
    assert.equal(rows[0].venue, "coinbase");
    assert.equal(rows[0].asset, "BTC-USD");
    assert.equal(rows[0].mid, 100.5);
    assert.equal(rows[0].bid, null);
    assert.equal(rows[0].ask, null);
    assert.equal(rows[0].last, null);
    assert.equal(rows[0].spot, null);
    assert.equal(rows[0].fresh, true);
    assert.equal(rows[0].comparable, true);
    assert.equal(rows[0].spreadBps, 12.5);
    assert.equal(rows[1].fresh, false);
    assert.equal(rows[1].comparable, false);
    assert.equal(rows[1].mid, null);
    assert.equal(rows[1].unknownReason, "source-not-fresh");
    const priceProps = Object.keys(compiled.ontology.objectTypes.PriceObservation.objectType.propertyTypes);
    for (const field of ["venue", "asset", "bid", "ask", "mid", "last", "spot", "fetchedAt", "fresh", "comparable", "spreadBps", "schemaVersion"]) {
      assert.ok(priceProps.includes(field), field);
    }
  });

  it("selects only fresh comparable observations at or above the bps threshold", () => {
    const rows = [
      { observationId: "fresh", fresh: true, comparable: true, spreadBps: 12.5 },
      { observationId: "stale", fresh: false, comparable: true, spreadBps: 100 },
      { observationId: "incomparable", fresh: true, comparable: false, spreadBps: 100 },
      { observationId: "unknown", fresh: true, comparable: true, spreadBps: null },
      { observationId: "below", fresh: true, comparable: true, spreadBps: 9.9 },
      { observationId: "equal", fresh: true, comparable: true, spreadBps: 10 },
    ];
    assert.deepEqual(findArbitrageSignalCandidates(rows, 10).map((row) => row.observationId), ["fresh", "equal"]);
    assert.equal(findArbitrageSignalCandidates(rows, 100).length, 0);
    assert.deepEqual([...ARBITRAGE_TRADE_FUNCTION_NAMES], [
      "findArbitrageSignalCandidates", "summarizeSpreadDuration", "forecastPaperPnl", "checkRevenueLoop",
    ]);
  });

  it("records provenance for Yataverse PR #456 and keeps worker compliance aligned", () => {
    const provenance = JSON.parse(readFileSync(join(osdkDir, "arbitrage-trade-provenance.json"), "utf8")) as {
      source: { pullRequest: number; mergeCommit: string };
    };
    assert.equal(provenance.source.pullRequest, 456);
    assert.equal(provenance.source.mergeCommit, "c0fe68341d36c4244d17bfce272945db996dc726");
    const kotodama = JSON.parse(readFileSync(join(osdkDir, "../worker/kotodama.jsonld"), "utf8")) as {
      governance: { complianceFrameworks: string[] };
    };
    assert.deepEqual(kotodama.governance.complianceFrameworks, [...ARBITRAGE_COMPLIANCE_FRAMEWORKS]);
  });
});
