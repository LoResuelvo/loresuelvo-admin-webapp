import type { TimelineMilestone } from "./unified-operation-detail";
import type { OperationStatus } from "./operation-summary";
import { OPERATION_PROGRESS_STEPS, operationProgress } from "./operation-progress";

const JOURNEY_ORDER = [
  "job_request_created",
  "service_proposal_created",
  "payment_intent_created",
  "work_order_accepted",
  "completion_reported",
  "balance_paid",
] as const;

const EXPECTED_STEPS = [
  "service_proposal_created",
  "work_order_accepted",
  "completion_reported",
  "balance_paid",
] as const;

export type JourneyStep =
  | { readonly reached: true; readonly type: string; readonly title: string; readonly timestamp: string }
  | { readonly reached: false; readonly type: string };

function journeyRank(type: string): number {
  const rank = JOURNEY_ORDER.indexOf(type as (typeof JOURNEY_ORDER)[number]);
  return rank === -1 ? JOURNEY_ORDER.length : rank;
}

function byJourneyOrder(left: TimelineMilestone, right: TimelineMilestone): number {
  const byTime = new Date(left.timestamp).getTime() - new Date(right.timestamp).getTime();
  return byTime !== 0 ? byTime : journeyRank(left.type) - journeyRank(right.type);
}

export function operationJourney(
  milestones: readonly TimelineMilestone[],
  status: OperationStatus | null,
): JourneyStep[] {
  const reached: JourneyStep[] = [...milestones]
    .sort(byJourneyOrder)
    .map((milestone) => ({ reached: true, ...milestone }));

  if (!status) return reached;
  const progress = operationProgress(status);
  if (progress.interrupted || progress.step >= OPERATION_PROGRESS_STEPS) return reached;

  const furthestRank = Math.max(-1, ...milestones.map((milestone) => journeyRank(milestone.type)));
  const upcoming: JourneyStep[] = EXPECTED_STEPS
    .filter((type) => journeyRank(type) > furthestRank)
    .map((type) => ({ reached: false, type }));

  return [...reached, ...upcoming];
}
