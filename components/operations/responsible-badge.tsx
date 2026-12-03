import { translations } from "@/infrastructure/i18n/translations";
import type { ActionResponsible, NextActionOwner } from "@/domain/operations/operation-summary";
import { EmptyValue } from "@/components/ui/empty-value";

export type { ActionResponsible };

export interface ResponsibleBadgeProps {
  owner: NextActionOwner | null;
  className?: string;
}

export function ResponsibleBadge({ owner, className = "" }: ResponsibleBadgeProps) {
  return (
    <span
      data-testid="responsible-badge"
      className={`inline-flex items-center text-xs font-medium text-brand-muted ${className}`.trim()}
    >
      {owner === null ? (
        <EmptyValue label={translations.operations.unavailable} />
      ) : (
        translations.operations.responsible[owner]
      )}
    </span>
  );
}
