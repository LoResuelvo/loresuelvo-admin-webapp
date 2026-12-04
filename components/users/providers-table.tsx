import Link from "next/link";
import type { Provider } from "@/domain/users/provider";
import { translations } from "@/infrastructure/i18n/translations";
import { ROUTES } from "@/lib/routes";
import { VerificationBadge } from "./verification-badge";
import { InitialsAvatar } from "@/components/ui/initials-avatar";

function ProviderRow({ provider }: { provider: Provider }) {
  const zonesText = provider.coverageZones.map((z) => z.name).join(", ");

  return (
    <tr className="transition-colors hover:bg-brand-row-hover">
      <td className="px-6 py-4">
        <div className="flex min-w-0 items-center gap-3">
          <InitialsAvatar fullName={`${provider.name} ${provider.surname}`} photoUrl={provider.profilePhotoUrl} />
          <div className="min-w-0">
            <Link
              href={ROUTES.providerDetail(provider.id)}
              className="block truncate font-semibold text-brand-secondary hover:underline"
            >
              {provider.name} {provider.surname}
            </Link>
            <p className="mt-0.5 break-all text-xs text-brand-muted">{provider.email}</p>
          </div>
        </div>
      </td>
      <td className="px-6 py-4 text-brand-primary font-medium">{provider.category.name}</td>
      <td className="px-6 py-4 text-brand-muted">{zonesText}</td>
      <td className="px-6 py-4 whitespace-nowrap">
        <VerificationBadge status={provider.identityVerificationStatus} />
      </td>
    </tr>
  );
}

export function ProvidersTable({ providers }: { providers: readonly Provider[] }) {
  const { columns } = translations.users.providers.table;

  return (
    <div className="admin-table-frame">
      <table aria-label={translations.users.providers.table.caption} className="w-full min-w-[720px] text-left text-sm text-brand-primary">
        <thead className="admin-table-heading">
          <tr>
            <th scope="col" className="px-6 py-4">{columns.user}</th>
            <th scope="col" className="px-6 py-4">{columns.category}</th>
            <th scope="col" className="px-6 py-4">{columns.coverageZones}</th>
            <th scope="col" className="px-6 py-4">{columns.verificationStatus}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-brand-divider">
          {providers.map((provider) => (
            <ProviderRow key={provider.id} provider={provider} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
