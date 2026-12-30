import type { Metadata } from "next";
import "./globals.css";
import { SITE_CONFIG } from "@/data/site";
import { BubbleMenu } from "@/components/layout/BubbleMenu";
import { FloatingWidgets } from "@/components/layout/FloatingWidgets";
import { MetaPixelRouteTracker } from "@/components/analytics/MetaPixel";

const META_PIXEL_ID = "1929844738012414";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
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
    "SaaS & Marketplace Development",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline} | Web, App & Custom Software Agency`,
    description: SITE_CONFIG.description,
    images: [
      {
        url: "/images/projects/ghardilado.png",
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.name} — Digital Engineering & Web Development Agency`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
    images: ["/images/projects/ghardilado.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE_CONFIG.name,
  description: SITE_CONFIG.description,
  url: SITE_CONFIG.url,
  telephone: SITE_CONFIG.phoneDisplay,
  email: SITE_CONFIG.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Jaipur",
    addressRegion: "Rajasthan",
    addressCountry: "IN",
  },
  founder: [
    {
      "@type": "Person",
      name: "Arvind Singh Hada",
      jobTitle: "Co-Founder",
    },
    {
      "@type": "Person",
      name: "Chandrabhan Singh Solanki",
      jobTitle: "Co-Founder",
    },
  ],
  sameAs: [SITE_CONFIG.instagramUrl],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Meta Pixel Code */}
        <script
          dangerouslySetInnerHTML={{
            __html: `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${META_PIXEL_ID}');
fbq('track', 'PageView');`,
          }}
        />
        {/* End Meta Pixel Code */}
      </head>
      <body className="min-h-screen bg-white text-[#696969] antialiased">
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
            alt=""
          />
        </noscript>
        <MetaPixelRouteTracker />
        <BubbleMenu />
        <main>{children}</main>
        <FloatingWidgets />
      </body>
    </html>
  );
}
