import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";
import type { CompanyInfoRecord, GalleryItemRecord, ServiceRecord } from "@/types/database";

export function buildPageMetadata({
  title,
  description,
  path,
  image = "/images/hero-corporate.jpg",
  keywords = [],
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  keywords?: string[];
}): Metadata {
  const canonicalUrl = `${SITE_CONFIG.siteUrl.replace(/\/$/, "")}${path}`;
  const fullImageUrl = image.startsWith("http")
    ? image
    : `${SITE_CONFIG.siteUrl.replace(/\/$/, "")}${image}`;

  return {
    title,
    description,
    keywords: keywords.length > 0 ? keywords : undefined,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      type: "website",
      locale: "en_IN",
      images: [
        {
          url: fullImageUrl,
          width: 1200,
          height: 675,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [fullImageUrl],
    },
  };
}

function isPlaceholderValue(val: string): boolean {
  return !val || val.trim().startsWith("[") || val.trim().endsWith("]");
}

export function buildOrganizationJsonLd(company: CompanyInfoRecord) {
  const sameAs = [
    company.instagram_url,
    company.facebook_url,
    company.linkedin_url,
    company.youtube_url,
  ].filter(Boolean);

  const org: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.company_name || SITE_CONFIG.name,
    url: SITE_CONFIG.siteUrl,
    description: company.short_description || SITE_CONFIG.description,
    logo: company.logo_url || `${SITE_CONFIG.siteUrl}/icon.svg`,
  };

  if (sameAs.length > 0) {
    org.sameAs = sameAs;
  }

  if (!isPlaceholderValue(company.phone_primary)) {
    org.telephone = company.phone_primary;
  }
  if (!isPlaceholderValue(company.email)) {
    org.email = company.email;
  }

  // Only add LocalBusiness details when verified address & phone are provided
  if (
    !isPlaceholderValue(company.address) &&
    !isPlaceholderValue(company.phone_primary)
  ) {
    return [
      org,
      {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: company.company_name || SITE_CONFIG.name,
        url: SITE_CONFIG.siteUrl,
        telephone: company.phone_primary,
        email: !isPlaceholderValue(company.email) ? company.email : undefined,
        address: {
          "@type": "PostalAddress",
          streetAddress: company.address,
          addressLocality: !isPlaceholderValue(company.city_region)
            ? company.city_region
            : undefined,
        },
        openingHours: company.office_hours,
      },
    ];
  }

  return org;
}

export function buildWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.siteUrl,
    description: SITE_CONFIG.description,
  };
}

export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  const base = SITE_CONFIG.siteUrl.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${base}${item.path}`,
    })),
  };
}

export function buildServiceJsonLd(service: ServiceRecord) {
  const base = SITE_CONFIG.siteUrl.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.seo_description || service.short_description,
    provider: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: base,
    },
    url: `${base}/services/${service.slug}`,
    image: service.hero_image_url.startsWith("http")
      ? service.hero_image_url
      : `${base}${service.hero_image_url}`,
  };
}

export function buildVideoObjectJsonLd(item: GalleryItemRecord) {
  const base = SITE_CONFIG.siteUrl.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: item.title,
    description: item.description || `${item.title} — ${SITE_CONFIG.name}`,
    thumbnailUrl: item.thumbnail_url || `${base}/images/hero-corporate.jpg`,
    contentUrl: item.media_url,
    uploadDate: item.created_at || new Date().toISOString(),
  };
}
