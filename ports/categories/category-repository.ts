import type { Category, CategoryDraft } from "@/domain/categories/category";
import type { CategoryImpact } from "@/domain/categories/category-impact";

export interface CategoryRepository {
  getAll(token: string): Promise<Category[]>;
  create(token: string, draft: CategoryDraft): Promise<Category>;
  update(token: string, id: number, draft: CategoryDraft, expectedVersion: number): Promise<Category>;
  getImpact(token: string, id: number): Promise<CategoryImpact>;
  deactivate(
    token: string,
    id: number,
    expectedVersion: number,
    confirmOngoingOrders: boolean,
  ): Promise<Category>;
}


