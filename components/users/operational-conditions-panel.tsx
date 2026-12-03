import type { ReactNode } from "react";
import { translations } from "@/infrastructure/i18n/translations";
import { statusBadgeBaseClass, statusToneBadgeClass, type StatusTone } from "@/components/ui/status-tone";
import { formatDate } from "@/lib/date-format";

export interface OperationalConditionsPanelProps {
  identityVerification: { status: string; verifiedAt?: string };
  paymentConnection: { isConnected: boolean; accountId?: string; canReceivePayments: boolean | null };
  coverageZones: Array<{ id: number; name: string; isActive: boolean }>;
  calendarConnection: { status: "connected" | "disconnected" | string };
}

type IdentityNextStep = keyof typeof translations.users.diagnostic.conditions.identity.nextStep;

const identityNextSteps: Record<string, { step: IdentityNextStep; tone: StatusTone }> = {
  approved: { step: "approved", tone: "success" },
  in_review: { step: "inReview", tone: "pending" },
  pending: { step: "inReview", tone: "pending" },
  in_progress: { step: "inProgress", tone: "info" },
  resubmitted: { step: "inProgress", tone: "pending" },
  awaiting_user: { step: "start", tone: "pending" },
  not_started: { step: "start", tone: "neutral" },
  unverified: { step: "start", tone: "neutral" },
  declined: { step: "retry", tone: "danger" },
  rejected: { step: "retry", tone: "danger" },
  abandoned: { step: "retry", tone: "neutral" },
  expired: { step: "retry", tone: "danger" },
  kyc_expired: { step: "retry", tone: "danger" },
};

function ConditionCardTitle({ children }: { children: string }) {
  return <span className="text-xs font-medium text-brand-muted">{children}</span>;
}

function ConditionBadge({ tone, children }: { tone: StatusTone; children: ReactNode }) {
  return <span className={`${statusBadgeBaseClass} ${statusToneBadgeClass[tone]}`}>{children}</span>;
}

function IdentityConditionCard({
  status,
  verifiedAt,
}: {
  status: string;
  verifiedAt?: string;
}) {
  const copy = translations.users.diagnostic.conditions.identity;
  const label =
    status in copy.status
      ? copy.status[status as keyof typeof copy.status]
      : status;
  const { step, tone } = identityNextSteps[status] ?? { step: "start", tone: "neutral" };

  return (
    <div className="flex flex-col justify-between rounded-lg border border-brand-primary/10 bg-white p-5">
      <div>
        <div className="flex items-center justify-between">
          <ConditionCardTitle>{copy.title}</ConditionCardTitle>
          <ConditionBadge tone={tone}>{label}</ConditionBadge>
        </div>
        <p className="mt-3 text-sm font-semibold text-brand-primary">
          {copy.nextStep[step]}
        </p>
      </div>
      {verifiedAt && (
        <span className="mt-4 text-xs text-brand-muted">
          {copy.verifiedAtLabel}: {formatDate(verifiedAt)}
        </span>
      )}
    </div>
  );
}

function PaymentConditionCard({
  paymentConnection,
}: {
  paymentConnection: OperationalConditionsPanelProps["paymentConnection"];
}) {
  const copy = translations.users.diagnostic.conditions.payments;
  const { isConnected, canReceivePayments, accountId } = paymentConnection;

  return (
    <div
      data-testid="payments-condition-card"
      className={`flex flex-col justify-between rounded-lg border p-5 ${
        isConnected
          ? "border-brand-primary/10 bg-white"
          : "border-red-200 bg-red-50/50"
      }`}
    >
      <div>
        <div className="flex items-center justify-between">
          <ConditionCardTitle>{copy.title}</ConditionCardTitle>
          <ConditionBadge tone={isConnected ? "success" : "danger"}>
            {isConnected ? copy.connected : copy.disconnected}
          </ConditionBadge>
        </div>

        <p
          className={`mt-3 text-sm font-semibold ${
            canReceivePayments !== false ? "text-brand-primary" : "text-red-700"
          }`}
        >
          {canReceivePayments === null ? copy.capacityUnknown : canReceivePayments ? copy.canReceivePayments : copy.cannotReceivePayments}
        </p>
      </div>

      <div className="mt-4 text-xs text-brand-muted">
        {isConnected && accountId ? (
          <span>
            {copy.accountLabel}: <strong className="font-mono">{accountId}</strong>
          </span>
        ) : null}
      </div>
    </div>
  );
}

function ZonesConditionCard({
  coverageZones,
}: {
  coverageZones: OperationalConditionsPanelProps["coverageZones"];
}) {
  const copy = translations.users.diagnostic.conditions.zones;
  const activeCount = coverageZones.filter((z) => z.isActive).length;
  const totalCount = coverageZones.length;

  return (
    <div
      data-testid="zones-condition-card"
      className="flex flex-col justify-between rounded-lg border border-brand-primary/10 bg-white p-5"
    >
      <div>
        <div className="flex items-center justify-between">
          <ConditionCardTitle>{copy.title}</ConditionCardTitle>
          <ConditionBadge tone={activeCount > 0 ? "success" : "neutral"}>
            {activeCount} {copy.active.toLowerCase()}
            {activeCount !== 1 ? "s" : ""}
          </ConditionBadge>
        </div>
        <p className="mt-3 text-sm font-semibold text-brand-primary">
          {totalCount > 0 ? copy.receivesIn(activeCount, totalCount) : copy.noZones}
        </p>
      </div>

      {coverageZones.length > 0 && (
        <ul className="mt-4 space-y-1.5" aria-label={copy.summary}>
          {coverageZones.map((zone) => (
            <li
              key={zone.id}
              data-zone-active={zone.isActive ? "true" : "false"}
              className="flex items-center justify-between gap-2 rounded-md bg-brand-neutral/60 px-2.5 py-1 text-xs"
            >
              <span className={`font-medium ${zone.isActive ? "text-brand-primary" : "text-brand-muted"}`}>
                {zone.name}
              </span>
              <span
                className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium ${
                  statusToneBadgeClass[zone.isActive ? "success" : "neutral"]
                }`}
              >
                {zone.isActive ? copy.active : copy.inactive}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function CalendarConditionCard({
  status,
}: {
  status: string;
}) {
  const copy = translations.users.diagnostic.conditions.calendar;
  const isConnected = status === "connected";
  const needsAuthorization = status === "action_required";

  return (
    <div className="flex flex-col justify-between rounded-lg border border-brand-primary/10 bg-white p-5">
      <div className="flex items-center justify-between">
        <ConditionCardTitle>{copy.title}</ConditionCardTitle>
        <ConditionBadge tone={isConnected ? "success" : needsAuthorization ? "pending" : "neutral"}>
          {isConnected ? copy.connected : needsAuthorization ? copy.actionRequired : copy.disconnected}
        </ConditionBadge>
      </div>
      <p className="mt-3 text-sm font-semibold text-brand-primary">
        {isConnected ? copy.linked : needsAuthorization ? copy.reauthorize : copy.unlinked}
      </p>
    </div>
  );
}

export function OperationalConditionsPanel({
  identityVerification,
  paymentConnection,
  coverageZones,
  calendarConnection,
}: OperationalConditionsPanelProps) {
  const copy = translations.users.diagnostic.conditions;

  return (
    <section
      data-testid="operational-conditions-panel"
      aria-labelledby="operational-conditions-title"
      className="space-y-4"
    >
      <h2
        id="operational-conditions-title"
        className="text-lg font-semibold tracking-tight text-brand-primary"
      >
        {copy.title}
      </h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <IdentityConditionCard
          status={identityVerification.status}
          verifiedAt={identityVerification.verifiedAt}
        />
        <PaymentConditionCard paymentConnection={paymentConnection} />
        <ZonesConditionCard coverageZones={coverageZones} />
        <CalendarConditionCard status={calendarConnection.status} />
      </div>
    </section>
  );
}
