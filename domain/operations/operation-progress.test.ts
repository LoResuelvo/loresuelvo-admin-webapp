import { describe, expect, it } from "vitest";
import { OPERATION_PROGRESS_STEPS, operationProgress } from "./operation-progress";

describe("operationProgress", () => {
  it("places each stage on the hiring milestones", () => {
    expect(operationProgress("request_pending").step).toBe(1);
    expect(operationProgress("proposal_pending").step).toBe(2);
    expect(operationProgress("work_order_scheduled").step).toBe(3);
    expect(operationProgress("work_order_awaiting_payment").step).toBe(4);
    expect(operationProgress("work_order_paid")).toEqual({ step: OPERATION_PROGRESS_STEPS, interrupted: false });
  });

  it("marks a rejected proposal as interrupted at the proposal step", () => {
    expect(operationProgress("proposal_rejected")).toEqual({ step: 2, interrupted: true });
  });
});
