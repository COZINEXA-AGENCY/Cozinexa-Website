import type { Metadata } from "next";
import "./globals.css";
import { SITE_CONFIG } from "@/data/site";
import { BubbleMenu } from "@/components/layout/BubbleMenu";
import { FloatingWidgets } from "@/components/layout/FloatingWidgets";

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline} | Web, App & Custom Software Agency`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  icons: {
    icon: SITE_CONFIG.logoPath,
    shortcut: SITE_CONFIG.logoPath,
    apple: SITE_CONFIG.logoPath,
  },
  keywords: [
    "CoziNexa",
    "Website Development Jaipur",
    "App Development India",
    "Custom Software Development",
    "Next.js Agency",
    "SaaS & CRM Development",
  ],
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
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@700&family=Inter:wght@400;500;600;700;800&family=Manrope:wght@500;600;700;800&family=Syne:wght@700;800&display=swap"
        />
      </head>
      <body className="min-h-screen bg-white text-[#696969] antialiased">
        <BubbleMenu />
        <main>{children}</main>
        <FloatingWidgets />
      </body>
    </html>
  );
}
