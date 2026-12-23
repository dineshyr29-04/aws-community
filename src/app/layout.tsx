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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Syne:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#0c0d10] text-[#f4f1ea] antialiased">
        <SiteNavbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
