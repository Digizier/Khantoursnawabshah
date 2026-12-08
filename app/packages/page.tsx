import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { ChevronRight } from "lucide-react";
import PackagesCatalogClient from "@/components/PackagesCatalogClient";
import FaqSection from "@/components/FaqSection";
import { buildBreadcrumbJsonLd, buildPageMetadata, type FaqItem } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Tour Packages from Nawabshah",
  description:
    "Browse Northern Pakistan tour packages from Nawabshah, Sindh: Hunza, Skardu, Neelum Valley Kashmir, Naran Kaghan & Swat for families, groups & couples.",
  path: "/packages/",
  keywords: [
    "Northern Pakistan tour packages from Nawabshah",
    "Hunza tour package Nawabshah",
    "Skardu tour package Sindh",
    "Kashmir tour packages from Nawabshah",
    "Swat tour packages from Nawabshah",
  ],
  image: "/images/hero/banner-1.webp",
  imageAlt: "Northern Pakistan Tour Packages from Nawabshah",
});

const PACKAGES_FAQS: FaqItem[] = [
  {
    question: "Do Khan Tours packages depart directly from Nawabshah?",
    answer:
      "Yes. Group and private family tours depart directly from Nawabshah, Sindh via motorway AC Coasters or Grand Cabins, and we also coordinate Islamabad pickup for travelers arriving by train or flight.",
  },
  {
    question: "Which northern valleys are covered in your Nawabshah tour packages?",
    answer:
      "We organize complete trips to Hunza Valley, Khunjerab Pass, Skardu, Deosai Plains, Basho Valley, Astore, Minimarg, Rainbow Lake, Azad Kashmir (Neelum Valley, Arang Kel, Taobutt, Ratti Gali), Naran Kaghan, and Swat Kalam.",
  },
  {
    question: "Can we customize the tour days, hotel standard, or vehicle?",
    answer:
      "Yes, every itinerary can be customized for your family size, travel dates, and budget. You can choose Toyota Corolla, Prado, Hiace Grand Cabin, or Saloon Coaster with standard or executive family hotels.",
  },
  {
    question: "What is included in a standard Khan Tours package?",
    answer:
      "Standard packages include dedicated AC transport, experienced mountain driver, fuel and toll taxes, clean family hotel accommodations, breakfast and standard dinners, and 4x4 jeeps where mentioned in the itinerary.",
  },
];

export default function PackagesPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Tour Packages", path: "/packages/" },
  ]);

  return (
    <div className="w-full bg-ivory-50 pb-4">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200 py-3 px-4 sm:px-6 lg:px-8 text-xs text-gray-500">
        <div className="max-w-7xl mx-auto flex items-center gap-1.5 flex-wrap">
          <Link href="/" className="hover:text-forest-800 transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          <span className="text-gray-900 font-semibold">Tour Packages</span>
        </div>
      </div>

      {/* Banner */}
      <section className="relative py-12 sm:py-16 bg-forest-950 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="/images/hero/banner-1.webp"
            alt="Northern Pakistan Tour Packages from Nawabshah"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/80 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <span className="text-xs font-bold text-gold-400 uppercase tracking-widest block">
            Curated Itineraries from Nawabshah
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            Northern Pakistan Tour Packages
          </h1>
          <p className="text-xs sm:text-sm md:text-base text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Organized group departures and private family vacations to Hunza, Skardu, Naran, Swat, and Azad Kashmir departing from Nawabshah, Sindh.
          </p>
        </div>
      </section>

      <PackagesCatalogClient />

      <FaqSection
        heading="Tour Packages FAQs for Nawabshah Travelers"
        subheading="Quick answers about departure points, pricing customization, vehicles, and hotel standards."
        faqs={PACKAGES_FAQS}
      />
    </div>
  );
}
