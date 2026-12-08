import { translations } from "@/infrastructure/i18n/translations";
import { ROUTES } from "@/lib/routes";
import { AdminNavigation } from "./admin-navigation";
import { BrandMark } from "./brand-mark";

export interface SidebarProps {
  className?: string;
}

function SidebarHeader() {
  return (
    <header role="banner" className="p-5 border-b border-brand-primary/10">
      <BrandMark />
    </header>
  );
}

function LogoutIcon() {
  return (
    <svg aria-hidden="true" className="size-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9" />
    </svg>
  );
}

function SidebarFooter() {
  const copy = translations.navigation;
  return (
    <div className="p-3 border-t border-brand-primary/10">
      <a
        href={ROUTES.logout}
        className="flex items-center gap-3 w-full px-3 py-2.5 rounded-md text-sm font-medium text-brand-muted hover:bg-brand-neutral hover:text-brand-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-secondary transition-colors"
      >
        <LogoutIcon />
        <span>{copy.signOut}</span>
      </a>
    </div>
  );
}

export function Sidebar({ className = "" }: SidebarProps) {
  const copy = translations.navigation;

  return (
    <aside
      aria-label={copy.mainNav}
      className={`sticky top-0 h-svh w-56 xl:w-[260px] shrink-0 overflow-y-auto bg-brand-sidebar border-r border-brand-primary/10 flex flex-col ${className}`.trim()}
    >
      <SidebarHeader />
      <AdminNavigation />
      <SidebarFooter />
    </aside>
  );
}
