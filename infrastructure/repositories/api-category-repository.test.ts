import { afterEach, describe, expect, it, vi } from "vitest";
import { CategoryError } from "@/domain/categories/category-error";
import { apiCategoryRepository } from "./api-category-repository";

describe("apiCategoryRepository", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it("requests all admin categories with bearer token and returns versions", async () => {
    vi.stubEnv("API_URL", "https://api.example.com");
    const sampleData = [
      { id: 2, name: "Electricidad", enabled: false, version: 3 },
      { id: 1, name: "Albañilería", enabled: true, version: 2 },
    ];
    const fetcher = vi.fn().mockResolvedValue(new Response(JSON.stringify(sampleData)));
    vi.stubGlobal("fetch", fetcher);

    const result = await apiCategoryRepository.getAll("test-token");

    expect(fetcher).toHaveBeenCalledWith(
      "https://api.example.com/categories?include_disabled=true",
      expect.objectContaining({
        cache: "no-store",
        headers: {
          Authorization: "Bearer test-token",
          Accept: "application/json",
        },
        signal: expect.any(AbortSignal),
      }),
    );
    expect(result).toEqual([
      { id: 1, name: "Albañilería", icon: "", description: "", enabled: true, version: 2 },
      { id: 2, name: "Electricidad", icon: "", description: "", enabled: false, version: 3 },
    ]);
  });

  it("throws error if API_URL is not configured", async () => {
    vi.stubEnv("API_URL", "");
    await expect(apiCategoryRepository.getAll("token")).rejects.toThrow("API_URL is not configured");
  });

  it("throws error if HTTP response is not ok", async () => {
    vi.stubEnv("API_URL", "https://api.example.com");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("Internal error", { status: 500 })));
    await expect(apiCategoryRepository.getAll("token")).rejects.toThrow("Failed to fetch categories: 500");
  });

  describe("create", () => {
    it("posts /categories with bearer token and body and returns mapped category", async () => {
      vi.stubEnv("API_URL", "https://api.example.com");
      const createdData = { id: 10, name: "Plomería", normalized_name: "plomeria" };
      const fetcher = vi.fn().mockResolvedValue(new Response(JSON.stringify(createdData), { status: 201 }));
      vi.stubGlobal("fetch", fetcher);

      const result = await apiCategoryRepository.create("test-token", { name: "Plomería", icon: "droplet", description: "Pérdidas" });

      expect(fetcher).toHaveBeenCalledWith(
        "https://api.example.com/categories",
        expect.objectContaining({
          method: "POST",
          headers: {
            Authorization: "Bearer test-token",
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ name: "Plomería", icon: "droplet", description: "Pérdidas" }),
        }),
      );
      expect(result).toEqual({ id: 10, name: "Plomería", icon: "", description: "", enabled: true });
    });

    it("throws error if API_URL is not configured for create", async () => {
      vi.stubEnv("API_URL", "");
      await expect(apiCategoryRepository.create("token", { name: "Plomería", icon: "", description: "" })).rejects.toThrow("API_URL is not configured");
    });

    it("throws CategoryError with duplicate code on 409 Conflict", async () => {
      vi.stubEnv("API_URL", "https://api.example.com");
      vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({ error: "category already exists" }), { status: 409 })));
      await expect(apiCategoryRepository.create("token", { name: "Plomería", icon: "", description: "" })).rejects.toSatisfy(
        (err) => err instanceof CategoryError && err.code === "duplicate",
      );
    });

    it("throws CategoryError with forbidden code on 403 Forbidden", async () => {
      vi.stubEnv("API_URL", "https://api.example.com");
      vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("Forbidden", { status: 403 })));
      await expect(apiCategoryRepository.create("token", { name: "Plomería", icon: "", description: "" })).rejects.toSatisfy(
        (err) => err instanceof CategoryError && err.code === "forbidden",
      );
    });

    it("throws CategoryError with unavailable code on 500 Server Error", async () => {
      vi.stubEnv("API_URL", "https://api.example.com");
      vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("Internal error", { status: 500 })));
      await expect(apiCategoryRepository.create("token", { name: "Plomería", icon: "", description: "" })).rejects.toSatisfy(
        (err) => err instanceof CategoryError && err.code === "unavailable",
      );
    });

    it("throws error if HTTP response is not ok (e.g. 400)", async () => {
      vi.stubEnv("API_URL", "https://api.example.com");
      vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("Bad request", { status: 400 })));
      await expect(apiCategoryRepository.create("token", { name: "Plomería", icon: "", description: "" })).rejects.toThrow("Invalid category request: 400");
    });
  });

  describe("update", () => {
    it("patches /categories/:id with bearer token and body and returns mapped category", async () => {
      vi.stubEnv("API_URL", "https://api.example.com");
      const updatedData = { id: 1, name: "Instalaciones Sanitarias", enabled: true, version: 2 };
      const fetcher = vi.fn().mockResolvedValue(new Response(JSON.stringify(updatedData), { status: 200 }));
      vi.stubGlobal("fetch", fetcher);

      const result = await apiCategoryRepository.update("test-token", 1, { name: "Instalaciones Sanitarias", icon: "", description: "" }, 1);

      expect(fetcher).toHaveBeenCalledWith(
        "https://api.example.com/categories/1",
        expect.objectContaining({
          method: "PATCH",
          headers: {
            Authorization: "Bearer test-token",
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ name: "Instalaciones Sanitarias", icon: "", description: "", expected_version: 1 }),
        }),
      );
      expect(result).toEqual({ id: 1, name: "Instalaciones Sanitarias", icon: "", description: "", enabled: true, version: 2 });
    });

    it("throws error if API_URL is not configured for update", async () => {
      vi.stubEnv("API_URL", "");
      await expect(apiCategoryRepository.update("token", 1, { name: "Plomería", icon: "", description: "" }, 1)).rejects.toThrow("API_URL is not configured");
    });

    it("throws CategoryError with duplicate code on 409 Conflict", async () => {
      vi.stubEnv("API_URL", "https://api.example.com");
      vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({ error: "category already exists" }), { status: 409 })));
      await expect(apiCategoryRepository.update("token", 1, { name: "Gasista", icon: "", description: "" }, 1)).rejects.toSatisfy(
        (err) => err instanceof CategoryError && err.code === "duplicate",
      );
    });

    it("throws CategoryError with forbidden code on 403 Forbidden", async () => {
      vi.stubEnv("API_URL", "https://api.example.com");
      vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("Forbidden", { status: 403 })));
      await expect(apiCategoryRepository.update("token", 1, { name: "Plomería", icon: "", description: "" }, 1)).rejects.toSatisfy(
        (err) => err instanceof CategoryError && err.code === "forbidden",
      );
    });

    it("throws CategoryError with unavailable code on 500 Server Error", async () => {
      vi.stubEnv("API_URL", "https://api.example.com");
      vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("Internal error", { status: 500 })));
      await expect(apiCategoryRepository.update("token", 1, { name: "Plomería", icon: "", description: "" }, 1)).rejects.toSatisfy(
        (err) => err instanceof CategoryError && err.code === "unavailable",
      );
    });

    it("throws error if HTTP response is not ok (e.g. 400)", async () => {
      vi.stubEnv("API_URL", "https://api.example.com");
      vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("Bad request", { status: 400 })));
      await expect(apiCategoryRepository.update("token", 1, { name: "Plomería", icon: "", description: "" }, 1)).rejects.toThrow("Invalid category request: 400");
    });
  });

  describe("getImpact", () => {
    it("requests /admin/categories/:id/impact and returns mapped impact", async () => {
      vi.stubEnv("API_URL", "https://api.example.com");
      const impactData = {
        category: { id: 1, name: "Cerrajería", enabled: true, version: 2 },
        observed_at: "2026-10-15T12:00:00Z",
        counts: {
          assigned_providers: 3,
          pending_requests: 0,
          accepted_requests_without_proposal: 0,
          pending_proposals: 0,
          scheduled_orders: 0,
          awaiting_payment_orders: 0,
        },
        has_ongoing_orders: false,
        requires_confirmation: false,
        existing_operations_can_continue: true,
      };
      const fetcher = vi.fn().mockResolvedValue(new Response(JSON.stringify(impactData), { status: 200 }));
      vi.stubGlobal("fetch", fetcher);

      const result = await apiCategoryRepository.getImpact("test-token", 1);

      expect(fetcher).toHaveBeenCalledWith(
        "https://api.example.com/admin/categories/1/impact",
        expect.objectContaining({
          headers: { Authorization: "Bearer test-token", Accept: "application/json" },
        }),
      );
      expect(result).toEqual({
        categoryId: 1,
        categoryName: "Cerrajería",
        observedAt: "2026-10-15T12:00:00Z",
        counts: {
          assignedProviders: 3,
          pendingRequests: 0,
          acceptedRequestsWithoutProposal: 0,
          pendingProposals: 0,
          scheduledOrders: 0,
          awaitingPaymentOrders: 0,
        },
        hasOngoingOrders: false,
        requiresConfirmation: false,
        existingOperationsCanContinue: true,
        providerCount: 3,
        activeOrdersCount: 0,
      });
    });

    it("throws error if response is not ok for getImpact", async () => {
      vi.stubEnv("API_URL", "https://api.example.com");
      vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("Server error", { status: 500 })));
      await expect(apiCategoryRepository.getImpact("token", 1)).rejects.toThrow("Failed to fetch category impact: 500");
    });
  });

  describe("deactivate", () => {
    it("patches /categories/:id with version, reason and explicit order confirmation", async () => {
      vi.stubEnv("API_URL", "https://api.example.com");
      const deactivatedData = { id: 1, name: "Cerrajería", enabled: false, version: 3 };
      const fetcher = vi.fn().mockResolvedValue(new Response(JSON.stringify(deactivatedData), { status: 200 }));
      vi.stubGlobal("fetch", fetcher);

      const result = await apiCategoryRepository.deactivate("test-token", 1, 2, true);

      expect(fetcher).toHaveBeenCalledWith(
        "https://api.example.com/categories/1",
        expect.objectContaining({
          method: "PATCH",
          body: JSON.stringify({
            enabled: false,
            expected_version: 2,
            confirm_ongoing_orders: true,
          }),
        }),
      );
      expect(result).toEqual({ id: 1, name: "Cerrajería", icon: "", description: "", enabled: false, version: 3 });
    });

    it("throws error if response is not ok for deactivate", async () => {
      vi.stubEnv("API_URL", "https://api.example.com");
      vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("Forbidden", { status: 403 })));
      await expect(apiCategoryRepository.deactivate("token", 1, 1, false)).rejects.toThrow("Forbidden");
    });
  });

});


