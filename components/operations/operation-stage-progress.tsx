import type { OperationStatus } from "@/domain/operations/operation-summary";
import { OPERATION_PROGRESS_STEPS, operationProgress } from "@/domain/operations/operation-progress";
import { translations } from "@/infrastructure/i18n/translations";

const steps = Array.from({ length: OPERATION_PROGRESS_STEPS }, (_, index) => index + 1);

function segmentClass(segment: number, step: number, interrupted: boolean): string {
  if (segment > step) return "bg-brand-primary/10";
  if (segment === step && interrupted) return "bg-brand-danger";
  return "bg-brand-secondary";
}

/** Current stage of a hiring, with how far it went along its milestones. */
export function OperationStageProgress({ status }: { status: OperationStatus }) {
  const { step, interrupted } = operationProgress(status);
  const progressLabel = translations.operations.progress(step, OPERATION_PROGRESS_STEPS);

  return (
    <div data-testid="operation-stage-progress" className="min-w-0 space-y-1.5" title={progressLabel}>
      <p className="truncate text-sm font-medium text-brand-primary">
        {translations.operations.status[status] ?? translations.operations.unavailable}
        <span className="sr-only"> · {progressLabel}</span>
      </p>
      <div aria-hidden="true" className="flex w-28 gap-0.5">
        {steps.map((segment) => (
          <span key={segment} className={`h-1 flex-1 rounded-full ${segmentClass(segment, step, interrupted)}`} />
        ))}
      </div>
    </div>
  );
}
