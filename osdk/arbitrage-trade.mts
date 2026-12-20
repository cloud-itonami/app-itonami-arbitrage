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
  ARBITRAGE_PRICE_OBSERVATION_SCHEMA,
} from "./arbitrage-trade-policy.mts";

export {
  ARBITRAGE_ALLOCATION_PURPOSES,
  ARBITRAGE_COMPLIANCE_FRAMEWORKS,
  ARBITRAGE_EXECUTION,
  ARBITRAGE_GUARDRAILS,
  ARBITRAGE_PAPER_PNL_LABEL,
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
] as const);

export const ARBITRAGE_TRADE_LOCAL_OBJECTS = Object.freeze([
  "ArbitrageOpportunity",
  "PriceObservation",
  "ArbitrageSignal",
  "TradeDesign",
  "DonationIntake",
  "RevenueAllocation",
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
