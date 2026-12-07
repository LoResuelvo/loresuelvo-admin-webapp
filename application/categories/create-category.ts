import { trimDraft, type Category, type CategoryDraft } from "@/domain/categories/category";
import type { CategoryRepository } from "@/ports/categories/category-repository";

export async function createCategory(
  token: string,
  categoryRepository: CategoryRepository,
  draft: CategoryDraft,
): Promise<Category>;
export async function createCategory(
  categoryRepository: CategoryRepository,
  token: string,
  draft: CategoryDraft,
): Promise<Category>;
export async function createCategory(
  first: string | CategoryRepository,
  second: string | CategoryRepository,
  draft: CategoryDraft,
): Promise<Category> {
  if (typeof first === "string") {
    const token = first;
    const repo = second as CategoryRepository;
    return repo.create(token, trimDraft(draft));
  }
  const repo = first;
  const token = second as string;
  return repo.create(token, trimDraft(draft));
}
