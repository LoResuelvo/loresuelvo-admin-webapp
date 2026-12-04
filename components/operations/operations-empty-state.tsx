import { translations } from "@/infrastructure/i18n/translations";
import { EmptyState } from "@/components/ui/empty-state";

export interface OperationsEmptyStateProps {
  title?: string;
  message?: string;
  className?: string;
}

export function OperationsEmptyState({
  title = translations.operations.empty.title,
  message = translations.operations.empty.message,
  className = "",
}: OperationsEmptyStateProps) {
  return <EmptyState title={title} hint={message} className={className} data-testid="operations-empty-state" />;
}
