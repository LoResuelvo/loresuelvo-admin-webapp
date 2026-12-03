import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { OperationalConditionsPanel } from "./operational-conditions-panel";

describe("OperationalConditionsPanel", () => {
  const defaultProps = {
    identityVerification: {
      status: "approved",
      verifiedAt: "2026-09-15T12:00:00-03:00",
    },
    paymentConnection: {
      isConnected: true,
      accountId: "mp-acc-8812",
      canReceivePayments: true,
    },
    coverageZones: [
      { id: 6, name: "Comuna 6", isActive: true },
      { id: 14, name: "Comuna 14", isActive: false },
    ],
    calendarConnection: {
      status: "connected",
    },
  };

  it("renders all four operational condition cards", () => {
    render(<OperationalConditionsPanel {...defaultProps} />);

    expect(screen.getByTestId("operational-conditions-panel")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: /condiciones operativas/i })).toBeInTheDocument();
    expect(screen.getByText("Identidad")).toBeInTheDocument();
    expect(screen.getByText("Cobros")).toBeInTheDocument();
    expect(screen.getByText("Zonas")).toBeInTheDocument();
    expect(screen.getByText("Calendario")).toBeInTheDocument();
  });

  it("displays connected payment status with account id", () => {
    render(<OperationalConditionsPanel {...defaultProps} />);

    expect(screen.getAllByText("Conectado").length).toBeGreaterThan(0);
    expect(screen.getByText("mp-acc-8812")).toBeInTheDocument();
    expect(screen.getByText("Habilitado para recibir cobros")).toBeInTheDocument();
  });

  it("displays disconnected payment status and warning when disconnected", () => {
    render(
      <OperationalConditionsPanel
        {...defaultProps}
        paymentConnection={{
          isConnected: false,
          canReceivePayments: false,
        }}
      />,
    );

    expect(screen.getByText("Desconectado")).toBeInTheDocument();
    const alerts = screen.getAllByText("No puede recibir señas ni pagos");
    expect(alerts.length).toBeGreaterThan(0);
  });

  it("shows payment connection and receiving eligibility independently", () => {
    const { rerender } = render(
      <OperationalConditionsPanel
        {...defaultProps}
        paymentConnection={{
          isConnected: true,
          accountId: "mp-acc-8812",
          canReceivePayments: false,
        }}
      />,
    );

    let paymentCard = screen.getByTestId("payments-condition-card");
    expect(within(paymentCard).getByText("Conectado")).toBeInTheDocument();
    expect(within(paymentCard).getByText("No puede recibir señas ni pagos")).toBeInTheDocument();
    expect(within(paymentCard).getByText("mp-acc-8812")).toBeInTheDocument();
    expect(within(paymentCard).queryByText("Habilitado para recibir cobros")).not.toBeInTheDocument();

    rerender(
      <OperationalConditionsPanel
        {...defaultProps}
        paymentConnection={{
          isConnected: false,
          canReceivePayments: true,
        }}
      />,
    );

    paymentCard = screen.getByTestId("payments-condition-card");
    expect(within(paymentCard).getByText("Desconectado")).toBeInTheDocument();
    expect(within(paymentCard).getByText("Habilitado para recibir cobros")).toBeInTheDocument();
  });

  it("displays active coverage zones count, zone items and enablement badges", () => {
    render(<OperationalConditionsPanel {...defaultProps} />);

    const zonesCard = screen.getByTestId("zones-condition-card");
    expect(zonesCard).toBeInTheDocument();
    expect(screen.getByText("1 activa")).toBeInTheDocument();
    expect(screen.getByText("Comuna 6")).toBeInTheDocument();
    expect(screen.getByText("Comuna 14")).toBeInTheDocument();
    expect(screen.getByText("Activa")).toBeInTheDocument();
    expect(screen.getByText("Inactiva")).toBeInTheDocument();
  });

  it("displays in_review identity status without inferring suspension", () => {
    render(
      <OperationalConditionsPanel
        {...defaultProps}
        identityVerification={{
          status: "in_review",
        }}
      />,
    );

    expect(screen.getByText("En revisión")).toBeInTheDocument();
    expect(screen.getByText("Esperá el resultado de la revisión")).toBeInTheDocument();
    expect(screen.queryByText(/suspendid/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/inhabilitad/i)).not.toBeInTheDocument();
  });
});
