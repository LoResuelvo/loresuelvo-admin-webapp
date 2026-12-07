import type { Category } from "@/domain/categories/category";
import { translations } from "@/infrastructure/i18n/translations";
import { StatusText } from "@/components/ui/status-text";
import { categoryIcon } from "./category-icons";

function EditIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-4 shrink-0"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"
      />
    </svg>
  );
}

function DeactivateIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-4 shrink-0"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M18.364 18.364A9 9 0 0 0 5.636 5.636m12.728 12.728A9 9 0 0 1 5.636 5.636m12.728 12.728L5.636 5.636"
      />
    </svg>
  );
}

function CategoryTableHeader() {
  const copy = translations.categories;
  return (
    <thead className="admin-table-heading">
      <tr>
        <th scope="col" className="px-6 py-4">
          {copy.columns.name}
        </th>
        <th scope="col" className="px-6 py-4 w-32">
          {copy.columns.status}
        </th>
        <th scope="col" className="px-6 py-4 text-right w-28">
          <span className="sr-only">{copy.actions.label}</span>
        </th>
      </tr>
    </thead>
  );
}

interface CategoryRowProps {
  category: Category;
  onEditCategory?: (category: Category) => void;
  onDeactivateCategory?: (category: Category) => void;
}

function CategoryRow({ category, onEditCategory, onDeactivateCategory }: CategoryRowProps) {
  const copy = translations.categories;
  const isActive = category.enabled !== false;
  const Icon = categoryIcon(category.icon);

  return (
    <tr className="transition-colors hover:bg-brand-row-hover">
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-secondary/10 text-brand-secondary">
            <Icon className="size-4" />
          </span>
          <div className="min-w-0">
            <p className="font-medium text-brand-primary">{category.name}</p>
            {category.description && <p className="truncate text-xs text-brand-primary/60">{category.description}</p>}
          </div>
        </div>
      </td>
      <td className="whitespace-nowrap px-6 py-4">
        <StatusText tone={isActive ? "info" : "neutral"}>
          {isActive ? copy.status.active : copy.status.inactive}
        </StatusText>
      </td>
      <td className="whitespace-nowrap px-6 py-4 text-right">
        <div className="inline-flex items-center justify-end gap-1">
          <button
            type="button"
            onClick={() => onEditCategory?.(category)}
            aria-label={copy.actions.editTooltip(category.name)}
            title={copy.actions.editTooltip(category.name)}
            className="inline-flex size-10 items-center justify-center rounded-lg text-brand-primary/60 transition-colors hover:bg-brand-neutral hover:text-brand-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-secondary"
          >
            <EditIcon />
          </button>
          {isActive && (
            <button
              type="button"
              onClick={() => onDeactivateCategory?.(category)}
              aria-label={copy.actions.deactivateTooltip(category.name)}
              title={copy.actions.deactivateTooltip(category.name)}
              className="inline-flex size-10 items-center justify-center rounded-lg text-brand-primary/60 transition-colors hover:bg-brand-danger-soft hover:text-brand-danger focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-danger"
            >
              <DeactivateIcon />
            </button>
          )}
        </div>
      </td>
    </tr>
  );
}

export interface CategoriesTableProps {
  categories: readonly Category[];
  onEditCategory?: (category: Category) => void;
  onDeactivateCategory?: (category: Category) => void;
}

export function CategoriesTable({
  categories,
  onEditCategory,
  onDeactivateCategory,
}: CategoriesTableProps) {
  return (
    <div className="admin-table-frame">
      <table className="w-full text-left text-sm text-brand-primary">
        <CategoryTableHeader />
        <tbody className="divide-y divide-brand-divider">
          {categories.map((category) => (
            <CategoryRow
              key={category.id}
              category={category}
              onEditCategory={onEditCategory}
              onDeactivateCategory={onDeactivateCategory}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}


