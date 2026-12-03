"use client";

import type { ReviewListFilter } from "@/domain/reviews/review-moderation";
import { translations } from "@/infrastructure/i18n/translations";

export interface ReviewStatusTabsProps {
  currentStatus?: ReviewListFilter;
  onStatusChange: (status?: ReviewListFilter) => void;
  className?: string;
}

type TabOption = {
  value: ReviewListFilter | undefined;
  label: string;
};

export function ReviewStatusTabs({
  currentStatus,
  onStatusChange,
  className = "",
}: ReviewStatusTabsProps) {
  const copy = translations.moderation.filters;

  const tabs: TabOption[] = [
    { value: "reported", label: copy.reported },
    { value: undefined, label: copy.all },
    { value: "hidden", label: copy.hidden },
    { value: "visible", label: copy.visible },
  ];

  return (
    <nav
      role="tablist"
      aria-label={copy.title}
      className={`flex flex-wrap gap-6 border-b border-brand-primary/10 ${className}`.trim()}
    >
      {tabs.map((tab) => {
        const isSelected = currentStatus === tab.value;
        return (
          <button
            key={tab.value ?? "all"}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() => onStatusChange(tab.value)}
            className={`border-b-2 px-1 pb-3 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-secondary ${
              isSelected
                ? "border-brand-secondary text-brand-secondary"
                : "border-transparent text-brand-muted hover:border-brand-primary/20 hover:text-brand-primary"
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </nav>
  );
}
