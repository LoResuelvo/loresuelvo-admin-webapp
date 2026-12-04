import { describe, expect, it } from "vitest";
import { resolveNextActionOwner, sortByUrgency } from "./operation-summary";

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

describe("sortByUrgency", () => {
  it("puts blocking problems first, then nudges, keeping the original order otherwise", () => {
    const ops = [
      { id: "ok", alerts: [] },
      { id: "nudge", alerts: ["request_pending_over_24h"] as const },
      { id: "ok2", alerts: undefined },
      { id: "blocked", alerts: ["booking_deadline_passed", "stalled"] as const },
    ];
    expect(sortByUrgency(ops).map((op) => op.id)).toEqual(["blocked", "nudge", "ok", "ok2"]);
  });
});
