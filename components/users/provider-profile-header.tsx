import { translations } from "@/infrastructure/i18n/translations";
import { InitialsAvatar } from "@/components/ui/initials-avatar";
import { EmptyValue } from "@/components/ui/empty-value";

export interface ProviderProfileHeaderProps {
  name: string;
  surname: string;
  email: string;
  phone?: string;
  profilePhotoUrl?: string;
  category: {
    id: number;
    name: string;
  };
}

export function ProviderProfileHeader({
  name,
  surname,
  email,
  phone,
  profilePhotoUrl,
  category,
}: ProviderProfileHeaderProps) {
  const fullName = `${name} ${surname}`.trim();
  const copy = translations.users.diagnostic.profile;

  return (
    <div className="flex flex-col gap-6 rounded-lg border border-brand-primary/10 bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-4">
        <InitialsAvatar fullName={fullName} photoUrl={profilePhotoUrl} size="lg" />
        <div>
          <h1 className="text-xl font-bold tracking-tight text-brand-primary sm:text-2xl">
            {fullName}
          </h1>
          <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-brand-muted">
            <span>
              <strong className="font-medium text-brand-primary/70">{copy.emailLabel}:</strong>{" "}
              {email}
            </span>
            <span aria-hidden="true" className="text-brand-primary/20">
              •
            </span>
            <span>
              <strong className="font-medium text-brand-primary/70">{copy.phoneLabel}:</strong>{" "}
              {phone ?? <EmptyValue label={translations.users.consumerDetail.profile.notAvailable} />}
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-start gap-1 rounded-lg bg-brand-neutral/50 px-4 py-3 sm:items-end">
        <span className="text-xs font-semibold text-brand-primary/60">
          {copy.categoryLabel}
        </span>
        <span className="inline-flex items-center rounded-lg bg-brand-secondary/10 px-3 py-1 font-semibold text-sm text-brand-secondary">
          {category.name}
        </span>
      </div>
    </div>
  );
}
