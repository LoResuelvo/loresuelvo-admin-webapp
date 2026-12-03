import { translations } from "@/infrastructure/i18n/translations";
import { EmptyValue } from "@/components/ui/empty-value";
import { InitialsAvatar } from "@/components/ui/initials-avatar";

export interface ConsumerCoverageZone {
  id: number;
  name: string;
}

export interface ConsumerProfileHeaderProps {
  name: string;
  surname: string;
  email: string;
  profilePhotoUrl?: string;
  registeredAt: string;
  currentAddress?: string;
  coverageZone?: ConsumerCoverageZone;
}

function formatDate(isoOrDate: string): string {
  const parts = isoOrDate.split("T")[0].split("-");
  if (parts.length !== 3) return isoOrDate;
  const [year, month, day] = parts;
  return `${day}/${month}/${year}`;
}

function ConsumerContactInfo({
  email,
  registeredAt,
}: {
  email: string;
  registeredAt: string;
}) {
  const copy = translations.users.consumerDetail.profile;

  return (
    <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-brand-muted">
      <span>
        <strong className="font-medium text-brand-primary/70">{copy.emailLabel}:</strong> {email}
      </span>
      <span aria-hidden="true" className="text-brand-primary/20">•</span>
      <span>
        <strong className="font-medium text-brand-primary/70">{copy.registeredAtLabel}:</strong> {formatDate(registeredAt)}
      </span>
    </div>
  );
}

function ConsumerAddressBadge({
  currentAddress,
  coverageZone,
}: {
  currentAddress?: string;
  coverageZone?: ConsumerCoverageZone;
}) {
  const copy = translations.users.consumerDetail.profile;

  return (
    <div className="flex flex-col items-start gap-1 sm:items-end">
      <span className="text-xs font-medium text-brand-muted">{copy.addressLabel}</span>
      {currentAddress || coverageZone ? (
        <>
          {currentAddress && <span className="text-sm font-semibold text-brand-primary">{currentAddress}</span>}
          {coverageZone && (
            <span className="inline-flex items-center rounded-md bg-brand-secondary/10 px-2.5 py-0.5 text-xs font-medium text-brand-secondary-hover">
              {coverageZone.name}
            </span>
          )}
        </>
      ) : (
        <span className="text-sm">
          <EmptyValue label={copy.notAvailable} />
        </span>
      )}
    </div>
  );
}

export function ConsumerProfileHeader({
  name,
  surname,
  email,
  profilePhotoUrl,
  registeredAt,
  currentAddress,
  coverageZone,
}: ConsumerProfileHeaderProps) {
  const fullName = `${name} ${surname}`.trim();

  return (
    <div
      data-testid="consumer-profile-header"
      className="flex flex-col gap-6 rounded-lg border border-brand-primary/10 bg-white p-6 sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex items-center gap-4">
        <InitialsAvatar fullName={fullName} photoUrl={profilePhotoUrl} size="lg" />
        <div>
          <h1 className="text-xl font-bold tracking-tight text-brand-primary sm:text-2xl">
            {fullName}
          </h1>
          <ConsumerContactInfo email={email} registeredAt={registeredAt} />
        </div>
      </div>

      <ConsumerAddressBadge currentAddress={currentAddress} coverageZone={coverageZone} />
    </div>
  );
}
