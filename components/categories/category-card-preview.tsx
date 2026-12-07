import { translations } from "@/infrastructure/i18n/translations";
import { categoryIcon } from "./category-icons";

const copy = translations.categories.presentation;

interface CategoryCardPreviewProps {
  name: string;
  icon: string;
  description: string;
}

export function CategoryCardPreview({ name, icon, description }: CategoryCardPreviewProps) {
  const Icon = categoryIcon(icon);
  const trimmedName = name.trim();
  const trimmedDescription = description.trim();

  return (
    <section aria-label={copy.previewTitle} className="rounded-lg bg-brand-neutral p-3">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-brand-primary/60">{copy.previewTitle}</p>
      <div className="flex items-start gap-3 rounded-xl border border-brand-primary/10 bg-white p-3">
        <span aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-secondary/10 text-brand-secondary">
          <Icon className="size-5" />
        </span>
        <span className="min-w-0 flex-1">
          <span className={`block break-words font-semibold ${trimmedName ? "text-brand-primary" : "text-brand-primary/40"}`}>
            {trimmedName || copy.previewNameFallback}
          </span>
          <span className={`block break-words text-sm ${trimmedDescription ? "text-brand-primary/70" : "italic text-brand-primary/40"}`}>
            {trimmedDescription || copy.previewDescriptionFallback}
          </span>
        </span>
      </div>
    </section>
  );
}
