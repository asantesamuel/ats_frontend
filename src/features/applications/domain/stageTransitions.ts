import type { ApplicationStage } from "../types";

const transitions: Record<ApplicationStage, ApplicationStage[]> = {
  Applied: ["Screening", "Rejected"],
  Screening: ["Interview", "Rejected"],
  Interview: ["Offer", "Rejected"],
  Offer: ["Hired", "Rejected"],
  Hired: [],
  Rejected: [],
};

export function getAllowedNextStages(stage: ApplicationStage) {
  return transitions[stage];
}

export function isTerminalStage(stage: ApplicationStage) {
  return getAllowedNextStages(stage).length === 0;
}
