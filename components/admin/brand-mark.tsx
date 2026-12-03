import Image from "next/image";
import { translations } from "@/infrastructure/i18n/translations";

/** LoResuelvo isotype, name and administration area label. */
export function BrandMark() {
  const copy = translations.navigation;

  return (
    <div className="flex items-center gap-2.5">
      <Image src="/brand/logo-mark.png" alt="" width={38} height={34} className="h-8 w-auto shrink-0" priority />
      <div className="min-w-0 leading-tight">
        <span className="font-heading text-lg font-semibold tracking-tight text-brand-primary">{copy.brand}</span>
        <p className="text-xs font-medium text-brand-muted">{copy.area}</p>
      </div>
    </div>
  );
}
