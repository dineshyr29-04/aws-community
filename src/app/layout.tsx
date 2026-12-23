import type { Metadata } from "next";
import { SiteNavbar } from "@/shared/ui/SiteNavbar";
import { APP_CONFIG } from "@/shared/config/env";
import "./globals.css";

export const metadata: Metadata = {
  title: APP_CONFIG.eventName,
  description: `${APP_CONFIG.eventName} at ${APP_CONFIG.venue}.`,
  icons: {
    icon: "/brand-mark.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#0b0d12] text-[#f4f1ea] antialiased">
        <SiteNavbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
