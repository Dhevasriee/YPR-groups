import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FooterGate } from "@/components/layout/FooterGate";
import { getCompanyInfo } from "@/lib/data";
import { buildOrganizationJsonLd, buildWebSiteJsonLd } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-config";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: "YPR GROUPS | Construction, Temple Architecture & Multi-Service Organization",
    template: "%s",
  },
  description: SITE_CONFIG.description,
  applicationName: SITE_CONFIG.name,
  alternates: {
    canonical: SITE_CONFIG.siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.name,
    title: "YPR GROUPS | Construction, Temple Architecture & Multi-Service Organization",
    description: SITE_CONFIG.description,
    images: [
      {
        url: "/images/hero-corporate.jpg",
        width: 1200,
        height: 675,
        alt: "YPR GROUPS Corporate Architecture and Infrastructure",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "YPR GROUPS | Construction, Temple Architecture & Multi-Service Organization",
    description: SITE_CONFIG.description,
    images: ["/images/hero-corporate.jpg"],
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || undefined,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const company = await getCompanyInfo();
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const orgJsonLd = buildOrganizationJsonLd(company);
  const websiteJsonLd = buildWebSiteJsonLd();

  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${cormorant.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#171717]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#4B3828] focus:px-4 focus:py-2 focus:text-xs focus:text-[#FFFFFF]"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content" className="flex-1">
          {children}
        </main>

        <FooterGate>
          <Footer company={company} />
        </FooterGate>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(orgJsonLd),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteJsonLd),
          }}
        />

        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}');
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
