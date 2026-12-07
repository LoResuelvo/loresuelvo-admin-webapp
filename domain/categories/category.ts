export const CATEGORY_DESCRIPTION_MAX_LENGTH = 120;

export type CategoryDraft = Readonly<{
  name: string;
  icon: string;
  description: string;
}>;

export type Category = Readonly<{
  id: number;
  name: string;
  icon: string;
  description: string;
  enabled?: boolean;
  /** Create responses do not include a version; list and edit responses do. */
  version?: number;
}>;

export function trimDraft(draft: CategoryDraft): CategoryDraft {
  return { name: draft.name.trim(), icon: draft.icon.trim(), description: draft.description.trim() };
}
