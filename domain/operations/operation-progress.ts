import type { OperationStatus } from "./operation-summary";

/** Milestones a hiring goes through: request, proposal, schedule, final payment, closed. */
export const OPERATION_PROGRESS_STEPS = 5;

export interface OperationProgress {
  /** Milestones reached, from 1 to OPERATION_PROGRESS_STEPS. */
  readonly step: number;
  /** The hiring stopped at this step (for example, a rejected proposal). */
  readonly interrupted: boolean;
}

const progressByStatus: Record<OperationStatus, OperationProgress> = {
  request_pending: { step: 1, interrupted: false },
  requested: { step: 1, interrupted: false },
  request_accepted: { step: 1, interrupted: false },
  proposal_pending: { step: 2, interrupted: false },
  quoted: { step: 2, interrupted: false },
  proposal_rejected: { step: 2, interrupted: true },
  proposal_accepted: { step: 3, interrupted: false },
  work_order_scheduled: { step: 3, interrupted: false },
  in_progress: { step: 3, interrupted: false },
  work_order_awaiting_payment: { step: 4, interrupted: false },
  work_order_paid: { step: 5, interrupted: false },
  completed: { step: 5, interrupted: false },
  cancelled: { step: 1, interrupted: true },
};

export function operationProgress(status: OperationStatus): OperationProgress {
  return progressByStatus[status] ?? { step: 1, interrupted: false };
}
