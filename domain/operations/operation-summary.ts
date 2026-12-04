export type BottleneckType =
  | "request_pending_over_24h"
  | "booking_deadline_passed"
  | "scheduled_today"
  | "delayed"
  | "pending_final_payment"
  | "stalled"
  | "none";

export type ActionResponsible = "consumer" | "provider" | "platform" | "none";

export type OperationStage = "request_pending" | "request_accepted" | "proposal_pending" | "proposal_accepted" | "proposal_rejected" | "work_order_scheduled" | "work_order_awaiting_payment" | "work_order_paid";
export type OperationAlert = "request_pending_over_24h" | "booking_deadline_passed" | "delayed" | "stalled";
export interface OperationPage { readonly operations: OperationSummary[]; readonly nextCursor: string | null; }

export type OperationStatus = OperationStage | "requested" | "quoted" | "in_progress" | "completed" | "cancelled";

export interface OperationParty {
  readonly id: number;
  readonly name: string;
  readonly surname: string;
  readonly email?: string | null;
}

export interface OperationSummary {
  readonly id: string;
  readonly jobRequestId?: number;
  readonly serviceProposalId?: number;
  readonly workOrderId?: number;
  readonly consumer: OperationParty;
  readonly provider: OperationParty;
  readonly category: { readonly id: number; readonly name: string } | null;
  readonly status: OperationStatus;
  readonly bottleneck?: BottleneckType;
  readonly nextActionBy: ActionResponsible | null;
  readonly createdAt: string;
  readonly updatedAt: string | null;
  readonly alerts?: readonly OperationAlert[];
}

/**
 * Who has to act next, as shown to the admin. The API leaves the owner empty on
 * purpose once the deposit deadline passed, because the next step cannot be deduced.
 */
export type NextActionOwner = ActionResponsible | "booking_expired";

export function resolveNextActionOwner(
  operation: Pick<OperationSummary, "nextActionBy" | "alerts">,
): NextActionOwner | null {
  if (operation.nextActionBy !== null) return operation.nextActionBy;
  return operation.alerts?.includes("booking_deadline_passed") ? "booking_expired" : null;
}

const ALERT_SEVERITY: Record<OperationAlert, number> = {
  delayed: 2,
  stalled: 2,
  request_pending_over_24h: 1,
  booking_deadline_passed: 1,
};

/** 2 = blocking problem, 1 = needs a nudge, 0 = on track. */
export function operationUrgency(operation: Pick<OperationSummary, "alerts">): number {
  return Math.max(0, ...(operation.alerts ?? []).map((alert) => ALERT_SEVERITY[alert] ?? 0));
}

/** Most urgent first; keeps the API order (newest first) within the same urgency. */
export function sortByUrgency<T extends Pick<OperationSummary, "alerts">>(operations: readonly T[]): T[] {
  return [...operations].sort((a, b) => operationUrgency(b) - operationUrgency(a));
}

/** Last time the hiring moved forward, or when it started if it never did. */
export function lastActivityOn(operation: Pick<OperationSummary, "createdAt" | "updatedAt">): string {
  return operation.updatedAt ?? operation.createdAt;
}
