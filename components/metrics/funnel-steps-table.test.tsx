import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { FunnelStepsTable } from "./funnel-steps-table";
import type { FunnelStepData } from "./types";

const firstStep: FunnelStepData = {
  stepName: "ai_diagnostics",
  label: "Diagnósticos IA",
  count: 250,
  conversionFromStart: 1.0,
  conversionFromPrevious: null,
  avgDurationMinutes: null,
};

const proposalsStep: FunnelStepData = {
  stepName: "proposals_sent",
  label: "Propuestas comerciales",
  count: 140,
  conversionFromStart: 0.56,
  conversionFromPrevious: { rate: 0.77, numerator: 140, denominator: 180 },
  avgDurationMinutes: 240,
};

describe("FunnelStepsTable", () => {
  it("renders one row per stage with cases, base share, conversion and delay", () => {
    render(<FunnelStepsTable steps={[firstStep, proposalsStep]} />);

    expect(screen.getByRole("columnheader", { name: "Etapa" })).toBeInTheDocument();
    const row = screen.getByTestId("funnel-step-proposals_sent");
    expect(within(row).getByRole("rowheader", { name: "Propuestas comerciales" })).toBeInTheDocument();
    expect(within(row).getByText("140")).toBeInTheDocument();
    expect(within(row).getByText("56%")).toBeInTheDocument();
    expect(screen.getByTestId("retention-proposals_sent")).toHaveTextContent("77% (140 de 180)");
    expect(screen.getByTestId("funnel-step-progress-proposals_sent")).toHaveAttribute("aria-valuenow", "56");
    expect(screen.getByTestId("duration-proposals_sent")).toHaveTextContent("4 h");
    expect(screen.queryByText(/Paso \d de/)).not.toBeInTheDocument();
  });

  it("shows an em dash with an accessible label when the first stage has no previous transition or delay", () => {
    render(<FunnelStepsTable steps={[firstStep]} />);

    const retention = screen.getByTestId("retention-ai_diagnostics");
    expect(retention).toHaveTextContent("—");
    expect(retention).toHaveTextContent("No disponible");
    expect(screen.getByTestId("duration-ai_diagnostics")).toHaveTextContent("—");
  });
});
