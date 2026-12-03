import type { Metadata } from "next";
import { Bricolage_Grotesque, Manrope } from "next/font/google";
import { translations } from "@/infrastructure/i18n/translations";

import "./globals.css";

export const dynamic = "force-dynamic";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
});

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-bricolage",
});

export const metadata: Metadata = {
  title: translations.auth.pageTitle,
  description: translations.auth.pageDescription,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-AR" className={`${manrope.variable} ${bricolageGrotesque.variable}`}>
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
