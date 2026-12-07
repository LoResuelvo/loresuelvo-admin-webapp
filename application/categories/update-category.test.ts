import { describe, expect, it, vi } from "vitest";
import type { CategoryRepository } from "@/ports/categories/category-repository";
import { updateCategory } from "./update-category";

describe("updateCategory usecase", () => {
  it("delegates to categoryRepository and returns updated category (token, repo, id, name)", async () => {
    const updatedCategory = { id: 1, name: "Instalaciones Sanitarias", enabled: true, version: 2 };
    const mockRepo: CategoryRepository = {
      getAll: vi.fn(),
      create: vi.fn(),
      update: vi.fn().mockResolvedValue(updatedCategory),
      getImpact: vi.fn(),
      deactivate: vi.fn(),
    };

    const result = await updateCategory("valid-token", mockRepo, 1, { name: "Instalaciones Sanitarias", icon: "", description: "" }, 1);

    expect(mockRepo.update).toHaveBeenCalledWith("valid-token", 1, { name: "Instalaciones Sanitarias", icon: "", description: "" }, 1);
    expect(result).toEqual(updatedCategory);
  });

  it("supports (repo, token, id, name) signature", async () => {
    const updatedCategory = { id: 1, name: "Instalaciones Sanitarias", enabled: true, version: 2 };
    const mockRepo: CategoryRepository = {
      getAll: vi.fn(),
      create: vi.fn(),
      update: vi.fn().mockResolvedValue(updatedCategory),
      getImpact: vi.fn(),
      deactivate: vi.fn(),
    };

    const result = await updateCategory(mockRepo, "valid-token", 1, { name: "Instalaciones Sanitarias", icon: "", description: "" }, 1);

    expect(mockRepo.update).toHaveBeenCalledWith("valid-token", 1, { name: "Instalaciones Sanitarias", icon: "", description: "" }, 1);
    expect(result).toEqual(updatedCategory);
  });

  it("validates required name and rejects empty or whitespace name", async () => {
    const mockRepo: CategoryRepository = {
      getAll: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      getImpact: vi.fn(),
      deactivate: vi.fn(),
    };

    await expect(updateCategory("valid-token", mockRepo, 1, { name: "", icon: "", description: "" }, 1)).rejects.toThrow(
      "El nombre es obligatorio",
    );
    await expect(updateCategory("valid-token", mockRepo, 1, { name: "   ", icon: "", description: "" }, 1)).rejects.toThrow(
      "El nombre es obligatorio",
    );
    expect(mockRepo.update).not.toHaveBeenCalled();
  });

  it("trims the draft before passing it to the repository", async () => {
    const updatedCategory = { id: 1, name: "Instalaciones Sanitarias", enabled: true, version: 2 };
    const mockRepo: CategoryRepository = {
      getAll: vi.fn(),
      create: vi.fn(),
      update: vi.fn().mockResolvedValue(updatedCategory),
      getImpact: vi.fn(),
      deactivate: vi.fn(),
    };

    await updateCategory("valid-token", mockRepo, 1, { name: "  Instalaciones Sanitarias  ", icon: " droplet ", description: "  Pérdidas  " }, 4);

    expect(mockRepo.update).toHaveBeenCalledWith("valid-token", 1, { name: "Instalaciones Sanitarias", icon: "droplet", description: "Pérdidas" }, 4);
  });

  it("propagates repository errors", async () => {
    const mockRepo: CategoryRepository = {
      getAll: vi.fn(),
      create: vi.fn(),
      update: vi.fn().mockRejectedValue(new Error("Conflict: already exists")),
      getImpact: vi.fn(),
      deactivate: vi.fn(),
    };

    await expect(updateCategory("valid-token", mockRepo, 1, { name: "Plomería", icon: "", description: "" }, 1)).rejects.toThrow(
      "Conflict: already exists",
    );
  });
});
