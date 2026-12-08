import type { Metadata } from "next";
import type { TourPackage } from "@/data/tours";
import type { Destination } from "@/data/destinations";

export const SITE_URL = "https://khantoursnawabshah.xyz";
export const SITE_NAME = "Khan Tours Nawabshah";
export const DEFAULT_OG_IMAGE = "/images/og-image.jpg";
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

interface BuildPageMetadataOptions {
  /** Page title without the brand suffix (template appends "| Khan Tours Nawabshah"), or set absoluteTitle. */
  title: string;
  /** Optional full title bypassing the layout template to keep length concise. */
  absoluteTitle?: string;
  description: string;
  /** Canonical path starting with "/" (trailing slash normalized automatically). */
  path: string;
  keywords?: string[];
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
}

export function truncateMeta(text: string, maxLen = 155): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(" ");
  return (lastSpace > 80 ? sliced.slice(0, lastSpace) : sliced) + "…";
}

export function normalizeCanonicalPath(path: string): string {
  if (!path || path === "/") return "/";
  const withLeading = path.startsWith("/") ? path : `/${path}`;
  return withLeading.endsWith("/") ? withLeading : `${withLeading}/`;
}

export function absoluteUrl(path: string): string {
  return `${SITE_URL}${normalizeCanonicalPath(path)}`;
}

/**
 * Generates consistent, non-duplicated Next.js Metadata with canonical URLs,
 * per-page Open Graph tags, and Twitter cards.
 */
export function buildPageMetadata({
  title,
  absoluteTitle,
  description,
  path,
  keywords,
  image = DEFAULT_OG_IMAGE,
  imageAlt = "Khan Tours Nawabshah - Northern Pakistan Tour Operator",
  type = "website",
}: BuildPageMetadataOptions): Metadata {
  const canonicalUrl = absoluteUrl(path);
  const fullTitle = absoluteTitle ?? `${title} | ${SITE_NAME}`;
  const absoluteImage = image.startsWith("http") ? image : `${SITE_URL}${image}`;

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type,
      locale: "en_PK",
      url: canonicalUrl,
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      images: [
        {
          url: absoluteImage,
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [absoluteImage],
    },
  };
}

export function buildSiteGraphJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        description:
          "Northern Pakistan tour operator and transport service based in Nawabshah, Shaheed Benazirabad, Sindh.",
        inLanguage: "en-PK",
        publisher: {
          "@id": ORG_ID,
        },
      },
      {
        "@type": "TravelAgency",
        "@id": ORG_ID,
        name: SITE_NAME,
        alternateName: [
          "Khan Tours",
          "Khan Tours & Travels Nawabshah",
          "Mohammed Murad Khan Tours",
        ],
        image: `${SITE_URL}/images/logo/khan-tours-nawabshah-logo.png`,
        logo: `${SITE_URL}/images/logo/khan-tours-nawabshah-logo.png`,
        url: `${SITE_URL}/`,
        telephone: "+923002870384",
        email: "khantoursnawabshah@gmail.com",
        priceRange: "$$",
        slogan: "Explore the Nature With Us!",
        description:
          "Travel agency and Northern Pakistan tour operator in Nawabshah, Sindh offering family tours, group tours, honeymoon packages, custom trips, hotel bookings, and AC Coaster, Grand Cabin, Prado & 4x4 jeep rentals.",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Nawabshah",
          addressRegion: "Sindh",
          addressCountry: "PK",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 26.2483,
          longitude: 68.4096,
        },
        areaServed: [
          { "@type": "City", name: "Nawabshah" },
          { "@type": "AdministrativeArea", name: "Shaheed Benazirabad" },
          { "@type": "City", name: "Sakrand" },
          { "@type": "City", name: "Sanghar" },
          { "@type": "City", name: "Sukkur" },
          { "@type": "City", name: "Hyderabad" },
          { "@type": "AdministrativeArea", name: "Sindh" },
          { "@type": "Country", name: "Pakistan" },
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: "+923002870384",
            contactType: "customer service",
            areaServed: "PK",
            availableLanguage: ["English", "Urdu", "Sindhi"],
          },
          {
            "@type": "ContactPoint",
            telephone: "+923008900025",
            contactType: "reservations",
            areaServed: "PK",
            availableLanguage: ["English", "Urdu", "Sindhi"],
          },
          {
            "@type": "ContactPoint",
            telephone: "+923338900026",
            contactType: "reservations",
            areaServed: "PK",
            availableLanguage: ["English", "Urdu", "Sindhi"],
          },
        ],
        founder: {
          "@type": "Person",
          name: "Mohammed Murad Khan",
          jobTitle: "Founder & Lead Tour Operator",
        },
        knowsAbout: [
          "Northern Pakistan Tour Packages",
          "Hunza Valley Tours from Nawabshah",
          "Skardu and Deosai Plains Tours",
          "Azad Kashmir Neelum Valley Tours",
          "Naran Kaghan and Babusar Pass Tours",
          "Swat Kalam Family Tours",
          "Coaster and Hiace Grand Cabin Rental Nawabshah",
          "4x4 Mountain Jeep Safari",
        ],
        hasMap: "https://maps.app.goo.gl/zEqHLyuVoGfpGyUr7",
        sameAs: [
          "https://www.facebook.com/share/1FLwVYqaTP/",
          "https://www.instagram.com/khantoursnawabshah",
          "https://www.tiktok.com/@mohammed.murad.kh4",
          "https://youtube.com/@mohammadmuradkhan6095",
          "https://maps.app.goo.gl/zEqHLyuVoGfpGyUr7",
        ],
      },
    ],
  };
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildFaqJsonLd(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildPackageJsonLd(tour: TourPackage) {
  const url = absoluteUrl(`/packages/${tour.slug}/`);
  return {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    "@id": `${url}#trip`,
    name: tour.title,
    description: tour.overview || tour.summary,
    url,
    image: `${SITE_URL}${tour.image}`,
    touristType: tour.suitableFor,
    provider: {
      "@id": ORG_ID,
    },
    itinerary: {
      "@type": "ItemList",
      numberOfItems: tour.itinerary.length,
      itemListElement: tour.itinerary.map((step) => ({
        "@type": "ListItem",
        position: step.day,
        name: `Day ${step.day}: ${step.title}`,
        description: step.description,
      })),
    },
  };
}

export function buildDestinationJsonLd(dest: Destination) {
  const url = absoluteUrl(`/destinations/${dest.slug}/`);
  return {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    "@id": `${url}#destination`,
    name: dest.name,
    description: dest.description,
    url,
    image: `${SITE_URL}${dest.image}`,
    touristType: ["Families", "Couples", "Group Travelers", "Nature Travelers"],
    containedInPlace: {
      "@type": "AdministrativeArea",
      name: `${dest.region}, Pakistan`,
    },
    includesAttraction: dest.attractions.map((attraction) => ({
      "@type": "TouristAttraction",
      name: attraction,
    })),
  };
}
