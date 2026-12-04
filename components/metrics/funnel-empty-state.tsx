import { translations } from "@/infrastructure/i18n/translations";
import { EmptyState } from "@/components/ui/empty-state";

export interface FunnelEmptyStateProps {
  message?: string;
  className?: string;
}

export function FunnelEmptyState({
  message = translations.metrics.empty,
  className = "",
}: FunnelEmptyStateProps) {
  return (
    <EmptyState
      title={message}
      hint={translations.metrics.emptyHint}
      className={className}
      data-testid="funnel-empty-state"
    />
  );
}
