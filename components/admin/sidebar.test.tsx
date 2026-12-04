import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Sidebar } from "./sidebar";

vi.mock("next/navigation", () => ({
  usePathname: () => "/admin",
}));

describe("Sidebar", () => {
  it("renders the banner with brand and area indicator, without exposing the operator identity", () => {
    render(<Sidebar />);

    const banner = screen.getByRole("banner");
    expect(within(banner).getByText("LoResuelvo")).toBeVisible();
    expect(within(banner).getByText("Administración")).toBeVisible();
    expect(within(banner).queryByText(/@/)).not.toBeInTheDocument();
  });

  it("renders the compact navigation links", () => {
    render(<Sidebar />);

    const usersLink = screen.getByRole("link", { name: "Usuarios" });
    const categoriesLink = screen.getByRole("link", { name: "Rubros" });
    const operationsLink = screen.getByRole("link", { name: "Operaciones" });
    const paymentsLink = screen.getByRole("link", { name: "Pagos" });
    const moderationLink = screen.getByRole("link", { name: "Moderación" });

    expect(usersLink).toBeVisible();
    expect(usersLink).toHaveAttribute("href", "/usuarios");
    expect(categoriesLink).toBeVisible();
    expect(categoriesLink).toHaveAttribute("href", "/rubros");
    expect(operationsLink).toBeVisible();
    expect(operationsLink).toHaveAttribute("href", "/operaciones");
    expect(paymentsLink).toBeVisible();
    expect(paymentsLink).toHaveAttribute("href", "/pagos");
    expect(moderationLink).toBeVisible();
    expect(moderationLink).toHaveAttribute("href", "/moderacion");
  });


  it("renders the logout option pointing to the logout route", () => {
    render(<Sidebar />);

    const logoutOption = screen.getByRole("link", { name: "Cerrar sesión" });
    expect(logoutOption).toBeVisible();
    expect(logoutOption).toHaveAttribute("href", "/auth/logout");
  });
});
