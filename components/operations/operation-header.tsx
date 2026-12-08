import Link from "next/link";
import type { OperationStatus } from "@/domain/operations/operation-summary";
import { translations } from "@/infrastructure/i18n/translations";
import { EmptyValue } from "@/components/ui/empty-value";
import { InitialsAvatar } from "@/components/ui/initials-avatar";
import { ROUTES } from "@/lib/routes";
import { OperationStageProgress } from "./operation-stage-progress";
import { operationReference } from "@/domain/operations/operation-reference";
import type { ReactNode } from "react";

export interface OperationPartyHeaderInfo {
  readonly id: number;
  readonly name: string;
  readonly surname: string;
  readonly email?: string | null;
  readonly profilePhotoUrl?: string | null;
}

export interface OperationHeaderProps {
  readonly id: string;
  readonly status: OperationStatus | null;
  readonly category: {
    readonly id: number;
    readonly name: string;
  } | null;
  readonly consumer: OperationPartyHeaderInfo;
  readonly provider: OperationPartyHeaderInfo;
  readonly currentAddress: string | null;
  readonly overdueScheduledDate?: string;
  readonly overdueOrderStatus?: string;
  readonly onInspectChat?: () => void;
}

function PartyCard({
  roleLabel,
  party,
  href,
  children,
}: {
  roleLabel: string;
  party: OperationPartyHeaderInfo;
  href: string;
  children?: ReactNode;
}) {
  const fullName = `${party.name} ${party.surname}`.trim();

  return (
    <div className="flex items-start gap-3 py-2">
      <InitialsAvatar fullName={fullName} photoUrl={party.profilePhotoUrl} />
      <div className="min-w-0 flex-1">
        <span className="text-xs font-medium text-brand-muted">
          {roleLabel}
        </span>
        <Link href={href} className="block truncate text-base font-semibold text-brand-primary underline-offset-4 hover:text-brand-secondary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-secondary">{fullName}</Link>
        {party.email && <p className="truncate text-sm text-brand-muted">{party.email}</p>}
        {children}
      </div>
    </div>
  );
}

function referenceLabel(id: string): string {
  const reference = operationReference(id);
  const copy = translations.operations.reference;
  return reference.kind === "unknown" ? copy.unknown(reference.id) : copy[reference.kind](reference.number);
}

function HeaderTopBar({
  id,
  categoryName,
  status,
  onInspectChat,
}: {
  id: string;
  categoryName: string;
  status: OperationStatus | null;
  onInspectChat?: () => void;
}) {
  return (
    <div className="space-y-4 border-b border-brand-primary/10 pb-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-brand-muted">
          <span className="font-semibold tabular-nums">{referenceLabel(id)}</span>
          <span aria-hidden="true"> · </span>
          <span className="font-medium text-brand-primary">{categoryName}</span>
        </p>
        {onInspectChat && (
          <button
            type="button"
            onClick={onInspectChat}
            data-testid="inspect-chat-button"
            className="inline-flex items-center gap-2 rounded-lg border border-brand-border bg-white px-4 py-2 text-sm font-medium text-brand-primary transition-colors hover:bg-brand-neutral focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-secondary"
          >
            <svg
              aria-hidden="true"
              className="size-4 shrink-0 text-brand-secondary"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 0 1 .865-.501 48.172 48.172 0 0 0 3.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z"
              />
            </svg>
            <span>{translations.operations.chat.inspectButton}</span>
          </button>
        )}
      </div>
      {status ? (
        <OperationStageProgress status={status} size="lg" />
      ) : (
        <EmptyValue label={translations.operations.unavailable} />
      )}
    </div>
  );
}

function AddressCard({ address }: { address: string | null }) {
  return (
    <div className="mt-2">
      <div className="flex items-center gap-1.5 text-xs font-medium text-brand-muted">
        <svg
          aria-hidden="true"
          className="size-4 shrink-0 text-brand-secondary"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
          />
        </svg>
        <span>{translations.operations.detail.registeredAddress}</span>
      </div>
      <p className="mt-1 text-sm font-medium text-brand-primary">
        {address ?? <EmptyValue label={translations.operations.unavailable} />}
      </p>
    </div>
  );
}

export function OperationHeader({
  id,
  status,
  category,
  consumer,
  provider,
  currentAddress,
  overdueScheduledDate,
  overdueOrderStatus,
  onInspectChat,
}: OperationHeaderProps) {
  return (
    <section
      data-testid="operation-header"
      aria-label={translations.operations.detail.information}
      className="space-y-4"
    >
      <HeaderTopBar
        id={id}
        categoryName={category?.name ?? translations.operations.unavailable}
        status={status}
        onInspectChat={onInspectChat}
      />
      {overdueScheduledDate && overdueOrderStatus && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-lg border border-brand-tertiary/60 bg-brand-tertiary-soft p-4 text-brand-tertiary-fg"
        >
          <span aria-hidden="true" className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-tertiary text-xs font-bold text-brand-primary">!</span>
          <div>
            <p className="text-sm font-semibold">{translations.operations.detail.scheduleWarningTitle}</p>
            <p className="mt-0.5 text-sm">
              {translations.operations.detail.scheduleWarning
                .replace("{date}", overdueScheduledDate)
                .replace("{status}", overdueOrderStatus)}
            </p>
          </div>
        </div>
      )}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <PartyCard roleLabel={translations.operations.responsible.consumer} party={consumer} href={ROUTES.consumerDetail(consumer.id)}>
          <AddressCard address={currentAddress} />
        </PartyCard>
        <PartyCard roleLabel={translations.operations.responsible.provider} party={provider} href={ROUTES.providerDetail(provider.id)} />
      </div>
    </section>
  );
}
