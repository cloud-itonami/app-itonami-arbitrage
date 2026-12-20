// ADR 0033 Phase A boundary reflected from network-awai/app-itonami-yataverse
// PR #456 (merge commit c0fe68341d36c4244d17bfce272945db996dc726).
//
// This is a design and observation policy only. It has no broker binding,
// signing key, order route, wallet, settlement rail, or trade execution path.

export const ARBITRAGE_EXECUTION = "none" as const;
export const ARBITRAGE_PAPER_PNL_LABEL = "estimation" as const;
export const ARBITRAGE_PRICE_OBSERVATION_SCHEMA = "awai-arb.price-observation.v1" as const;
export const ARBITRAGE_COMPLIANCE_FRAMEWORKS = Object.freeze(["NoExecution", "EducationalOnly"] as const);
export const ARBITRAGE_ALLOCATION_PURPOSES = Object.freeze(["runningCost", "reliefPool"] as const);
export const ARBITRAGE_GUARDRAILS = Object.freeze({
  executionEnabled: false,
  execution: ARBITRAGE_EXECUTION,
  complianceFrameworks: ARBITRAGE_COMPLIANCE_FRAMEWORKS,
  noInvestmentAdvice: true,
  noGuaranteedYield: true,
  paperPnlIsEstimation: true,
  unknownPricesStayNull: true,
  liveRailEnabled: false,
  activationRequiresOwner: true,
  actionMode: "VALIDATE_ONLY",
  allocationPurposes: ARBITRAGE_ALLOCATION_PURPOSES,
  disclaimers: Object.freeze([
    "price observation data",
    "not investment advice",
    "fees and slippage are assumptions",
    "no guaranteed yield",
  ] as const),
} as const);
