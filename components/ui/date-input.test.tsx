import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { DateInput } from "./date-input";

describe("DateInput", () => {
  it("shows an ISO value as dd/mm/aaaa", () => {
    render(<DateInput aria-label="Fecha" value="2026-10-18" onValueChange={vi.fn()} />);
    expect(screen.getByLabelText("Fecha")).toHaveValue("18/10/2026");
  });

  it("masks typed digits and emits YYYY-MM-DD once the date is complete", async () => {
    const onValueChange = vi.fn();
    const user = userEvent.setup();
    render(<DateInput aria-label="Fecha" value="" onValueChange={onValueChange} />);

    await user.type(screen.getByLabelText("Fecha"), "05092026");

    expect(screen.getByLabelText("Fecha")).toHaveValue("05/09/2026");
    expect(onValueChange).toHaveBeenCalledTimes(1);
    expect(onValueChange).toHaveBeenCalledWith("2026-09-05");
  });

  it("accepts a pasted ISO date and ignores impossible dates", () => {
    const onValueChange = vi.fn();
    render(<DateInput aria-label="Fecha" value="" onValueChange={onValueChange} />);
    const input = screen.getByLabelText("Fecha");

    fireEvent.change(input, { target: { value: "31/02/2026" } });
    expect(onValueChange).not.toHaveBeenCalled();

    fireEvent.change(input, { target: { value: "2026-03-01" } });
    expect(input).toHaveValue("01/03/2026");
    expect(onValueChange).toHaveBeenCalledWith("2026-03-01");
  });
});
