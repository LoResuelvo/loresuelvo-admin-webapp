import { expect, it, vi } from "vitest";

vi.mock("next/font/google", () => ({
  Manrope: () => ({ variable: "font-manrope" }),
  Bricolage_Grotesque: () => ({ variable: "font-bricolage" }),
}));

const { metadata } = await import("./layout");

it("describes the administrator entry in Spanish", () => {
  expect(metadata.title).toBe("LoResuelvo · Administración");
  expect(metadata.description).toBe("Accedé al espacio de administración de LoResuelvo.");
});
