import { MetadataRoute } from "next";
import { TOUR_PACKAGES } from "@/data/tours";
import { DESTINATIONS } from "@/data/destinations";

export const dynamic = "force-static";

const LAST_MODIFIED = new Date("2026-12-07T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://khantoursnawabshah.xyz";

  const staticRoutes = [
    "",
    "/about",
    "/packages",
    "/destinations",
    "/family-tours",
    "/group-tours",
    "/honeymoon-tours",
    "/customized-tours",
    "/rent-a-car-nawabshah",
    "/contact",
    "/booking",
    "/privacy-policy",
    "/terms",
  ].map((route) => ({
    url: `${baseUrl}${route}/`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : route === "/rent-a-car-nawabshah" ? 0.9 : 0.8,
  }));

  const packageRoutes = TOUR_PACKAGES.map((pkg) => ({
    url: `${baseUrl}/packages/${pkg.slug}/`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const destinationRoutes = DESTINATIONS.map((dest) => ({
    url: `${baseUrl}/destinations/${dest.slug}/`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  return [...staticRoutes, ...packageRoutes, ...destinationRoutes];
}
