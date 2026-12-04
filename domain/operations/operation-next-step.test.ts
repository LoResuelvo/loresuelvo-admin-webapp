import { describe, expect, it } from "vitest";
import { operationNextStep } from "./operation-next-step";

describe("operationNextStep", () => {
  it("names the most specific cause but keeps the severity of every alert", () => {
    expect(operationNextStep({ alerts: ["stalled", "request_pending_over_24h"], nextActionBy: "provider" })).toEqual({
      kind: "alert",
      alert: "request_pending_over_24h",
      severity: "blocking",
      owner: "provider",
    });
    expect(operationNextStep({ alerts: ["stalled", "booking_deadline_passed"], nextActionBy: null })).toMatchObject({
      alert: "booking_deadline_passed",
      severity: "blocking",
    });
    expect(operationNextStep({ alerts: ["stalled", "delayed"], nextActionBy: "provider" })).toMatchObject({ alert: "delayed" });
    expect(operationNextStep({ alerts: ["stalled"], nextActionBy: "consumer" })).toMatchObject({ alert: "stalled", severity: "blocking" });
  });

  it("treats slow replies and an expired deposit as late, not blocking", () => {
    expect(operationNextStep({ alerts: ["booking_deadline_passed"], nextActionBy: null })).toEqual({
      kind: "alert",
      alert: "booking_deadline_passed",
      severity: "late",
      owner: "booking_expired",
    });
  });

  it("reports who acts next when nothing is wrong", () => {
    expect(operationNextStep({ alerts: [], nextActionBy: "consumer" })).toEqual({ kind: "on_track", owner: "consumer" });
    expect(operationNextStep({ nextActionBy: null })).toEqual({ kind: "on_track", owner: null });
  });
});
