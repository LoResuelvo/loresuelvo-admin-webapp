import type { NextActionOwner } from "@/domain/operations/operation-summary";
import type { OperationNextStep } from "@/domain/operations/operation-next-step";
import { translations } from "@/infrastructure/i18n/translations";
import { EmptyValue } from "@/components/ui/empty-value";

const copy = translations.operations.nextStep;

function ownerSentence(owner: NextActionOwner | null): string | null {
  if (owner === null || owner === "booking_expired") return null;
  return copy.owner[owner];
}

/** The problem, phrased so it already says who is stuck when the alert implies it. */
function alertSentence(step: Extract<OperationNextStep, { kind: "alert" }>): { text: string; namesOwner: boolean } {
  if (step.alert === "stalled") {
    if (step.owner === "provider" || step.owner === "consumer") {
      return { text: copy.alerts.stalled[step.owner], namesOwner: true };
    }
    return { text: copy.alerts.stalled.other, namesOwner: false };
  }
  return {
    text: copy.alerts[step.alert],
    namesOwner: step.alert === "request_pending_over_24h",
  };
}

export function OperationNextStepCell({ step }: { step: OperationNextStep }) {
  if (step.kind === "on_track") {
    const owner = ownerSentence(step.owner);
    return (
      <p data-testid="operation-next-step" className="text-sm text-brand-muted">
        {owner ?? <EmptyValue label={translations.operations.unavailable} />}
      </p>
    );
  }

  const { text, namesOwner } = alertSentence(step);
  const owner = namesOwner ? null : ownerSentence(step.owner);
  return (
    <div data-testid="operation-next-step" data-severity={step.severity}>
      <p className="text-sm font-medium text-brand-primary">{text}</p>
      {owner && <p className="mt-0.5 text-xs text-brand-muted">{owner}</p>}
    </div>
  );
}
