import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import OperationDetailPage from "@/app/(dashboard)/operaciones/[id]/page";

describe("OperationDetailPage", () => {
  it("renders the heading and leaves the id to the operation header", async () => {
    const page = await OperationDetailPage({
      params: Promise.resolve({ id: "op-1" }),
    });
    render(page);

    expect(screen.getByRole("heading", { name: "Ficha de operación" })).toBeInTheDocument();
    expect(screen.queryByText("op-1")).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: /volver/i })).toHaveAttribute("href", "/operaciones");
  });
});
