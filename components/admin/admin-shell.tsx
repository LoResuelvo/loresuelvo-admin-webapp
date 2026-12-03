"use client";

import type { ReactNode } from "react";
import { useAdminAccess } from "@/components/auth/use-admin-access";
import { AccessLoading } from "@/components/auth/access-loading";
import { LoginEntry } from "@/components/auth/login-entry";
import { AccessIssue } from "@/components/auth/access-issue";
import { translations } from "@/infrastructure/i18n/translations";
import { Sidebar } from "./sidebar";
import { MobileHeader } from "./mobile-header";

export function AdminShell({ children }: { children: ReactNode }) {
  const access = useAdminAccess();

  if (access.status === "unauthenticated") return <LoginEntry />;
  if (access.status === "sessionExpired") return <LoginEntry notice={translations.auth.sessionExpired} />;
  if (access.status === "notProvisioned") return <AccessIssue message={translations.auth.notProvisioned} />;
  if (access.status === "forbidden") return <AccessIssue message={translations.auth.forbidden} />;
  if (access.status === "pending") return <AccessLoading />;
  if (access.status === "ready") {
    return (
      <div className="flex min-h-svh flex-col lg:flex-row bg-[#fafbfc] text-brand-primary">
        <MobileHeader profile={access.profile} className="lg:hidden" />
        <Sidebar profile={access.profile} className="hidden lg:flex" />
        <div className="flex-1 flex flex-col min-w-0">
          <main className="flex-1 p-4 sm:p-6 lg:p-8">
            {children}
          </main>
        </div>
      </div>
    );
  }

  return <AccessIssue message={translations.auth.accessUnavailable} onRetry={access.retry} />;
}
