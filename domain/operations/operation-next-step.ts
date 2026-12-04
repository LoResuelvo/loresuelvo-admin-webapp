import type { NextActionOwner, OperationAlert, OperationSummary } from "./operation-summary";
import { operationUrgency, resolveNextActionOwner } from "./operation-summary";

/**
 * Most specific cause first. "stalled" only says nothing moved, so it is shown
 * when no other alert explains why.
 */
const ALERT_PRIORITY: readonly OperationAlert[] = [
  "delayed",
  "booking_deadline_passed",
  "request_pending_over_24h",
  "stalled",
];

export type AlertSeverity = "blocking" | "late";

/**
 * What the admin needs to know about a hiring in one line: the cause of the
 * problem (if any), how serious the whole situation is, and who has to move it.
 */
export type OperationNextStep =
  | { readonly kind: "alert"; readonly alert: OperationAlert; readonly severity: AlertSeverity; readonly owner: NextActionOwner | null }
  | { readonly kind: "on_track"; readonly owner: NextActionOwner | null };

export function operationNextStep(
  operation: Pick<OperationSummary, "alerts" | "nextActionBy">,
): OperationNextStep {
  const owner = resolveNextActionOwner(operation);
  const alert = ALERT_PRIORITY.find((candidate) => operation.alerts?.includes(candidate));
  if (!alert) return { kind: "on_track", owner };

  const severity: AlertSeverity = operationUrgency(operation) >= 2 ? "blocking" : "late";
  return { kind: "alert", alert, severity, owner };
}
