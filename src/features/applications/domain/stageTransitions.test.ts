import { describe, expect, it } from "vitest";
import { getAllowedNextStages, isTerminalStage } from "./stageTransitions";

describe("stageTransitions", () => {
  it("returns only valid next stages for active applications", () => {
    expect(getAllowedNextStages("Applied")).toEqual(["Screening", "Rejected"]);
    expect(getAllowedNextStages("Offer")).toEqual(["Hired", "Rejected"]);
  });

  it("treats hired and rejected as terminal stages", () => {
    expect(isTerminalStage("Hired")).toBe(true);
    expect(isTerminalStage("Rejected")).toBe(true);
    expect(isTerminalStage("Screening")).toBe(false);
  });
});
