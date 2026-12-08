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
export function OperationStageProgress({ status, size = "sm" }: { status: OperationStatus; size?: "sm" | "lg" }) {
  const { step, interrupted } = operationProgress(status);
  const progressLabel = translations.operations.progress(step, OPERATION_PROGRESS_STEPS);
  const large = size === "lg";

  return (
    <div data-testid="operation-stage-progress" className="min-w-0 space-y-1.5" title={progressLabel}>
      <p className={large ? "text-lg font-semibold text-brand-primary" : "truncate text-sm font-medium text-brand-primary"}>
        {translations.operations.status[status] ?? translations.operations.unavailable}
        <span className="sr-only"> · {progressLabel}</span>
      </p>
      <div className="flex items-center gap-3">
        <div aria-hidden="true" className={large ? "flex w-48 gap-1" : "flex w-28 gap-0.5"}>
          {steps.map((segment) => (
            <span key={segment} className={`${large ? "h-1.5" : "h-1"} flex-1 rounded-full ${segmentClass(segment, step, interrupted)}`} />
          ))}
        </div>
        {large && <span aria-hidden="true" className="text-xs text-brand-muted">{progressLabel}</span>}
      </div>
    </div>
  );
}
