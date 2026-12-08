import { describe, expect, it } from "vitest";
import { operationJourney } from "./operation-journey";

const at = (type: string, timestamp: string) => ({ type, title: type, timestamp });

describe("operationJourney", () => {
  it("orders milestones that share a timestamp by their place in the journey", () => {
    const steps = operationJourney([
      at("payment_intent_created", "2026-12-07T14:01:00Z"),
      at("service_proposal_created", "2026-12-07T14:01:00Z"),
      at("job_request_created", "2026-12-07T06:44:00Z"),
    ], "proposal_pending");

    expect(steps.filter((step) => step.reached).map((step) => step.type)).toEqual([
      "job_request_created", "service_proposal_created", "payment_intent_created",
    ]);
  });

  it("shows the steps still ahead of an open operation", () => {
    const steps = operationJourney([at("job_request_created", "2026-12-08T17:59:00Z")], "request_pending");

    expect(steps.filter((step) => !step.reached).map((step) => step.type)).toEqual([
      "service_proposal_created", "work_order_accepted", "completion_reported", "balance_paid",
    ]);
  });

  it("does not announce upcoming steps for interrupted or finished operations", () => {
    const milestones = [at("job_request_created", "2026-12-08T17:59:00Z")];

    expect(operationJourney(milestones, "cancelled").every((step) => step.reached)).toBe(true);
    expect(operationJourney(milestones, "completed").every((step) => step.reached)).toBe(true);
  });
});
