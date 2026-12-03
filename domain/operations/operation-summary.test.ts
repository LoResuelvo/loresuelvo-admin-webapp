import { describe, expect, it } from "vitest";
import { resolveNextActionOwner } from "./operation-summary";

describe("resolveNextActionOwner", () => {
  it("keeps the owner reported by the API", () => {
    expect(resolveNextActionOwner({ nextActionBy: "consumer", alerts: [] })).toBe("consumer");
  });

  it("flags an expired deposit deadline instead of an unknown owner", () => {
    expect(resolveNextActionOwner({ nextActionBy: null, alerts: ["booking_deadline_passed", "stalled"] })).toBe(
      "booking_expired",
    );
  });

  it("stays unknown when the API gives no owner for another reason", () => {
    expect(resolveNextActionOwner({ nextActionBy: null, alerts: ["stalled"] })).toBeNull();
  });
});
