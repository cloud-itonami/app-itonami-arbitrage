// Domain bridge for the Yataverse arbitrage-trade ontology reflected in
// osdk/ontology.mts. This module contains design and observation mappings only.
// It never submits orders, calls a broker, signs, or moves funds.

import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import {
  ARBITRAGE_ALLOCATION_PURPOSES,
  ARBITRAGE_COMPLIANCE_FRAMEWORKS,
  ARBITRAGE_EXECUTION,
  ARBITRAGE_GUARDRAILS,
  ARBITRAGE_PAPER_PNL_LABEL,
  ARBITRAGE_PHASE_B_ALLOWLIST_STATUSES,
  ARBITRAGE_PHASE_B_CAP_POLICY_STATUSES,
  ARBITRAGE_PHASE_B_GATE_SCHEMA,
  ARBITRAGE_PHASE_B_GATE_STATUSES,
  ARBITRAGE_PHASE_B_GATES,
  ARBITRAGE_PHASE_B_GUARDRAILS,
  ARBITRAGE_PHASE_B_KILL_SWITCH_STATES,
  ARBITRAGE_PHASE_B_VERDICTS,
  ARBITRAGE_PRICE_OBSERVATION_SCHEMA,
} from "./arbitrage-trade-policy.mts";

export {
  ARBITRAGE_ALLOCATION_PURPOSES,
  ARBITRAGE_COMPLIANCE_FRAMEWORKS,
  ARBITRAGE_EXECUTION,
  ARBITRAGE_GUARDRAILS,
  ARBITRAGE_PAPER_PNL_LABEL,
  ARBITRAGE_PHASE_B_ALLOWLIST_STATUSES,
  ARBITRAGE_PHASE_B_CAP_POLICY_STATUSES,
  ARBITRAGE_PHASE_B_GATE_SCHEMA,
  ARBITRAGE_PHASE_B_GATE_STATUSES,
  ARBITRAGE_PHASE_B_GATES,
  ARBITRAGE_PHASE_B_GUARDRAILS,
  ARBITRAGE_PHASE_B_KILL_SWITCH_STATES,
  ARBITRAGE_PHASE_B_VERDICTS,
  ARBITRAGE_PRICE_OBSERVATION_SCHEMA,
};

export const ARBITRAGE_TRADE_ACTION_NAMES = Object.freeze([
  "register-arbitrage-opportunity",
  "record-price-observation",
  "publish-arbitrage-signal",
  "create-trade-design-draft",
  "review-trade-design-draft",
  "record-donation-intake",
  "allocate-revenue",
  "record-gate-evaluation",
  "define-cap-policy",
  "register-allowlist-entry",
  "record-kill-switch",
  "request-activation",
] as const);

export const ARBITRAGE_TRADE_LOCAL_OBJECTS = Object.freeze([
  "ArbitrageOpportunity",
  "PriceObservation",
  "ArbitrageSignal",
  "TradeDesign",
  "DonationIntake",
  "RevenueAllocation",
  "GateEvaluation",
  "CapPolicy",
  "AllowlistEntry",
  "KillSwitch",
  "ActivationRequest",
] as const);

export const ARBITRAGE_TRADE_IMPORTED_OBJECTS = Object.freeze(["Market", "VenueStatus"] as const);

export const ARBITRAGE_TRADE_LINKS = Object.freeze([
  { apiName: "opportunity-observations", sourceType: "ArbitrageOpportunity", targetType: "PriceObservation", foreignKeyProperty: "opportunityId" },
  { apiName: "signal-opportunity", sourceType: "ArbitrageSignal", targetType: "ArbitrageOpportunity", foreignKeyProperty: "opportunityId" },
  { apiName: "signal-observations", sourceType: "ArbitrageSignal", targetType: "PriceObservation", foreignKeyProperty: "signalId" },
  { apiName: "observation-venue", sourceType: "PriceObservation", targetType: "VenueStatus", foreignKeyProperty: "venueId" },
  { apiName: "trade-design-signal", sourceType: "TradeDesign", targetType: "ArbitrageSignal", foreignKeyProperty: "signalId" },
  { apiName: "trade-design-market", sourceType: "TradeDesign", targetType: "Market", foreignKeyProperty: "marketId" },
  { apiName: "trade-design-venue", sourceType: "TradeDesign", targetType: "VenueStatus", foreignKeyProperty: "venueId" },
  { apiName: "allocation-intake", sourceType: "RevenueAllocation", targetType: "DonationIntake", foreignKeyProperty: "intakeId" },
  { apiName: "activation-gate-evaluations", sourceType: "ActivationRequest", targetType: "GateEvaluation", foreignKeyProperty: "activationRequestId" },
  { apiName: "activation-cap-policy", sourceType: "ActivationRequest", targetType: "CapPolicy", foreignKeyProperty: "capPolicyId" },
  { apiName: "activation-kill-switch", sourceType: "ActivationRequest", targetType: "KillSwitch", foreignKeyProperty: "killSwitchId" },
] as const);

export const ARBITRAGE_TRADE_FUNCTION_NAMES = Object.freeze([
  "findArbitrageSignalCandidates",
  "summarizeSpreadDuration",
  "forecastPaperPnl",
  "checkRevenueLoop",
] as const);

export type ProposalKind = "information" | "goods" | "procedural" | "social";

export interface RegisterOpportunityPayload {
  opportunityId: string;
  title: string;
  kind: ProposalKind;
  severity: "low" | "mid" | "high" | "critical";
  scope: string;
  topicCategory: string;
  status: "observed" | "proposed";
  evidenceRefs: string;
  generatedAt: string;
  createdAt: string;
  executionEnabled: false;
  requiresOwner: true;
  complianceFrameworks: "NoExecution,EducationalOnly";
}

export interface FeedProposalInput {
  id: string;
  kind: ProposalKind;
  evidence: string;
  proposal: string;
}

export interface FeedValidationOutcome {
  accepted: boolean;
  proposal?: FeedProposalInput;
  reason?: string;
}

function feedText(value: unknown): string {
  if (typeof value === "string") return value.trim();
  if (value === null || value === undefined) return "";
  try {
    return JSON.stringify(value, null, 2);
  } catch {
    return "";
  }
}

function feedEmpty(value: unknown): boolean {
  if (value === null || value === undefined || value === false) return true;
  if (typeof value === "string") return value.trim() === "";
  if (Array.isArray(value)) return value.length === 0;
  if (typeof value === "object") return Object.keys(value as object).length === 0;
  return false;
}

/** Feed-side alignment with register-arbitrage-opportunity; rejections are outcomes, never opportunities. */
export function validateFeedProposal(raw: unknown): FeedValidationOutcome {
  if (raw === null || typeof raw !== "object" || Array.isArray(raw)) return { accepted: false, reason: "not an object" };
  const candidate = raw as Record<string, unknown>;
  const id = typeof candidate.id === "string" ? candidate.id : null;
  if (!id || !id.startsWith("arb-")) return { accepted: false, reason: "id must start with arb-" };
  if (!["information", "goods", "procedural", "social"].includes(String(candidate.kind))) {
    return { accepted: false, reason: "kind must be one of information, goods, procedural, social" };
  }
  if (feedEmpty(candidate.evidence)) return { accepted: false, reason: "evidence is missing" };
  if (feedEmpty(candidate.proposal)) return { accepted: false, reason: "proposal is missing" };
  return {
    accepted: true,
    proposal: {
      id,
      kind: candidate.kind as ProposalKind,
      evidence: feedText(candidate.evidence),
      proposal: feedText(candidate.proposal),
    },
  };
}

/** Map an accepted feed proposal to the register action. Rejected proposals are never mapped. */
export function proposalToOpportunity(proposal: FeedProposalInput, now = new Date().toISOString()): RegisterOpportunityPayload {
  if (!proposal.id.startsWith("arb-")) throw new Error("arbitrage opportunity id must start with arb-");
  if (!["information", "goods", "procedural", "social"].includes(proposal.kind)) throw new Error("unknown arbitrage opportunity kind");
  if (!proposal.evidence.trim()) throw new Error("evidence is missing");
  if (!proposal.proposal.trim()) throw new Error("proposal is missing");
  return {
    opportunityId: proposal.id,
    title: proposal.id,
    kind: proposal.kind,
    severity: "mid",
    scope: "observation",
    topicCategory: proposal.kind === "goods" ? "goods" : "non-financial",
    status: "proposed",
    evidenceRefs: proposal.evidence,
    generatedAt: now,
    createdAt: now,
    executionEnabled: false,
    requiresOwner: true,
    complianceFrameworks: "NoExecution,EducationalOnly",
  };
}

export interface RawPriceTick {
  schema?: string;
  started_at?: string;
  finished_at?: string;
  sources?: Array<{
    source?: string;
    category?: string;
    url?: string;
    fetched_at?: string;
    fresh?: boolean;
    prices?: Array<{
      instrument?: string;
      price?: number | null;
      bid?: number | null;
      ask?: number | null;
      last?: number | null;
      spot?: number | null;
      unit?: string;
    }>;
  }>;
  gaps?: Array<{
    instrument?: string;
    comparable?: boolean;
    diff_bps?: number | null;
    low?: { source?: string; price?: number | null };
    high?: { source?: string; price?: number | null };
  }>;
}

export interface PriceObservationPayload {
  observationId: string;
  opportunityId: string;
  signalId: string;
  venue: string;
  venueId: string;
  asset: string;
  marketId: string;
  bid: number | null;
  ask: number | null;
  mid: number | null;
  last: number | null;
  spot: number | null;
  fetchedAt: string | null;
  fresh: boolean;
  comparable: boolean;
  spreadBps: number | null;
  schemaVersion: string;
  sourceUrl: string;
  evidenceCid: string;
  unknownReason: string | null;
}

function finiteOrNull(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

/** Map one arb_measure.py source quote to a record-price-observation payload. */
export function quoteToPriceObservation(
  tick: RawPriceTick,
  sourceIndex: number,
  priceIndex: number,
): PriceObservationPayload {
  const source = tick.sources?.[sourceIndex] ?? {};
  const price = source.prices?.[priceIndex] ?? {};
  const venue = String(source.source ?? "unknown");
  const asset = String(price.instrument ?? "unknown");
  const fetchedAt = typeof source.fetched_at === "string" ? source.fetched_at : null;
  const gap = (tick.gaps ?? []).find((item) => item.instrument === asset);
  const bid = finiteOrNull(price.bid);
  const ask = finiteOrNull(price.ask);
  const mid = finiteOrNull(price.price);
  const last = finiteOrNull(price.last);
  const spot = finiteOrNull(price.spot);
  const fresh = source.fresh === true;
  const comparable = fresh && gap?.comparable === true;
  const unknownReason = fresh ? null : "source-not-fresh";
  return {
    observationId: `${venue}:${asset}:${fetchedAt ?? tick.started_at ?? "unknown"}`,
    opportunityId: "",
    signalId: "",
    venue,
    venueId: venue,
    asset,
    marketId: `${asset}@${venue}`,
    bid,
    ask,
    mid,
    last,
    spot,
    fetchedAt,
    fresh,
    comparable,
    spreadBps: gap ? finiteOrNull(gap.diff_bps) : null,
    schemaVersion: ARBITRAGE_PRICE_OBSERVATION_SCHEMA,
    sourceUrl: typeof source.url === "string" ? source.url : "",
    evidenceCid: `sha256:${createHash("sha256").update(JSON.stringify(price)).digest("hex")}`,
    unknownReason,
  };
}

/** Map every source price in a documented arb_measure.py tick. */
export function tickToPriceObservations(tick: RawPriceTick): PriceObservationPayload[] {
  if (tick.schema !== ARBITRAGE_PRICE_OBSERVATION_SCHEMA) return [];
  const rows: PriceObservationPayload[] = [];
  (tick.sources ?? []).forEach((source, sourceIndex) => {
    (source.prices ?? []).forEach((_price, priceIndex) => {
      rows.push(quoteToPriceObservation(tick, sourceIndex, priceIndex));
    });
  });
  return rows;
}

export interface CandidateObservation {
  observationId: string;
  fresh: boolean;
  comparable: boolean;
  spreadBps: number | null;
  venue?: string;
  asset?: string;
}

/** Mirrors findArbitrageSignalCandidates: fresh, comparable, non-null bps at/above threshold. */
export function findArbitrageSignalCandidates(
  observations: readonly CandidateObservation[],
  minSpreadBps = 0,
): CandidateObservation[] {
  return observations
    .filter((row) => row.fresh === true && row.comparable === true && row.spreadBps !== null && row.spreadBps >= minSpreadBps)
    .sort((a, b) => (b.spreadBps! - a.spreadBps!) || a.observationId.localeCompare(b.observationId));
}

export function arbitrageTradeModel(): {
  ontology?: { objectTypes?: Record<string, unknown>; actionTypes?: Record<string, unknown>; linkTypes?: Record<string, unknown> };
} {
  return JSON.parse(readFileSync(new URL("./ontology.json", import.meta.url), "utf8"));
}


// ADR 0057 (AWAI-4556) Phase B gate evaluation, mirrored with identical
// semantics to Yataverse evaluatePhaseBActivation. It is read-only: it returns a
// verdict string and never enables execution. Missing or unknown evidence is
// not-ready or unknown, never ready. ready-for-owner is an input for an owner
// decision, not execution permission.
export interface PhaseBGateEvaluation {
  gate: string;
  status: string | null;
  evidenceRef?: string | null;
  evidenceDigest?: string | null;
}

export interface PhaseBCapPolicy {
  capPolicyId: string;
  status: string | null;
  perTradeLimit: number | null;
  dailyLimit: number | null;
  totalExposureLimit: number | null;
}

export interface PhaseBAllowlistEntry {
  kind: string;
  venueId?: string | null;
  asset?: string | null;
  status: string | null;
}

export interface PhaseBKillSwitch {
  killSwitchId: string;
  state: string | null;
}

export interface PhaseBActivationInput {
  activationRequestId: string;
  requiresOwner: boolean | null;
  execution: string | null;
  executionEnabled: boolean | null;
  adrApprovalRef: string | null;
  adrApprovalDigest: string | null;
  s3GateReceiptRef: string | null;
  s3GateReceiptDigest: string | null;
  legalReviewRef: string | null;
  legalReviewDigest: string | null;
  venueId: string | null;
  asset: string | null;
  capPolicyId: string | null;
  killSwitchId: string | null;
  gateEvaluations: readonly PhaseBGateEvaluation[];
  capPolicies: readonly PhaseBCapPolicy[];
  allowlistEntries: readonly PhaseBAllowlistEntry[];
  killSwitches: readonly PhaseBKillSwitch[];
}

function nonBlank(value: string | null | undefined): boolean {
  return typeof value === "string" && value.trim().length > 0;
}

function positiveFinite(value: number | null | undefined): boolean {
  return typeof value === "number" && Number.isFinite(value) && value > 0;
}

/** Mirrors Yataverse evaluatePhaseBActivation (ADR 0057). Never returns ready; ready-for-owner only. */
export function evaluatePhaseBActivation(input: PhaseBActivationInput): "not-ready" | "unknown" | "ready-for-owner" {
  if (!input.activationRequestId || input.requiresOwner === null || input.requiresOwner === undefined) return "unknown";
  if (input.requiresOwner !== true || input.execution !== "none" || input.executionEnabled !== false) return "not-ready";
  if (!nonBlank(input.adrApprovalRef) || !nonBlank(input.adrApprovalDigest)) return "not-ready";
  if (!nonBlank(input.s3GateReceiptRef) || !nonBlank(input.s3GateReceiptDigest)) return "not-ready";
  if (!nonBlank(input.legalReviewRef) || !nonBlank(input.legalReviewDigest)) return "not-ready";
  const s3 = input.gateEvaluations.some((gate) => gate.gate === "S3" && gate.status === "satisfied" && gate.evidenceDigest === input.s3GateReceiptDigest);
  if (!s3) return "not-ready";
  const cap = input.capPolicies.find((policy) => policy.capPolicyId === input.capPolicyId && policy.status === "active");
  if (!cap || !positiveFinite(cap.perTradeLimit) || !positiveFinite(cap.dailyLimit) || !positiveFinite(cap.totalExposureLimit)) return "not-ready";
  const venueAllowed = input.allowlistEntries.some((entry) => entry.kind === "venue" && entry.status === "active" && entry.venueId === input.venueId);
  const assetAllowed = input.allowlistEntries.some((entry) => entry.kind === "asset" && entry.status === "active" && entry.asset === input.asset);
  if (!venueAllowed || !assetAllowed) return "not-ready";
  const killSwitch = input.killSwitches.find((entry) => entry.killSwitchId === input.killSwitchId);
  if (!killSwitch || killSwitch.state !== "released") return "not-ready";
  return "ready-for-owner";
}

/** ADR 0057 static guard check on the compiled mirror model. */
export function assertPhaseBGuardrails(model = arbitrageTradeModel()): void {
  if (ARBITRAGE_PHASE_B_GUARDRAILS.executionEnabled !== false || ARBITRAGE_PHASE_B_GUARDRAILS.execution !== "none") {
    throw new Error("arbitrage-trade: Phase B execution must remain disabled");
  }
  if (ARBITRAGE_PHASE_B_GUARDRAILS.activationRequiresOwner !== true || ARBITRAGE_PHASE_B_GUARDRAILS.killSwitchDefault !== "engaged" || ARBITRAGE_PHASE_B_GUARDRAILS.killSwitchReleaseRequiresOwner !== true) {
    throw new Error("arbitrage-trade: Phase B owner and kill switch guards drifted");
  }
  if (ARBITRAGE_PHASE_B_GATES.join(",") !== "G0,G1,G2,G3,G4,G5,S3") throw new Error("arbitrage-trade: Phase B gates drifted");
  if (ARBITRAGE_PHASE_B_VERDICTS.join(",") !== "not-ready,unknown,ready-for-owner") throw new Error("arbitrage-trade: Phase B verdicts drifted");
  const actionTypes = (model.ontology?.actionTypes ?? {}) as Record<string, { actionType?: { actionTypeLogic?: { validation?: { parameterValidations?: Record<string, unknown> }; logic?: { rules?: Array<{ addObjectRule?: { propertyValues?: Record<string, { staticValue?: { boolean?: boolean; string?: string } }> } }> } } } }>;
  for (const name of ["record-gate-evaluation", "define-cap-policy", "register-allowlist-entry", "record-kill-switch", "request-activation"]) {
    const action = actionTypes[name]?.actionType;
    if (!action) throw new Error(`arbitrage-trade: Phase B action ${name} is missing`);
    const params = action.actionTypeLogic?.validation?.parameterValidations ?? {};
    for (const guard of ["execution", "executionEnabled", "requiresOwner"]) {
      if (params[guard] !== undefined) throw new Error(`arbitrage-trade: ${name} exposes ${guard} as an override parameter`);
    }
  }
  const activation = actionTypes["request-activation"]?.actionType?.actionTypeLogic?.logic?.rules?.[0]?.addObjectRule?.propertyValues;
  if (!activation) throw new Error("arbitrage-trade: request-activation rule is missing");
  if (activation.requiresOwner?.staticValue?.boolean !== true) throw new Error("arbitrage-trade: request-activation requiresOwner must be static true");
  if (activation.execution?.staticValue?.string !== "none") throw new Error("arbitrage-trade: request-activation execution must be static none");
  if (activation.executionEnabled?.staticValue?.boolean !== false) throw new Error("arbitrage-trade: request-activation executionEnabled must be static false");
}
