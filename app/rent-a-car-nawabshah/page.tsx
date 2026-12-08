import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import {
  Car,
  Hotel,
  ShieldCheck,
  MapPin,
  Phone,
  MessageCircle,
  CheckCircle2,
  ChevronRight,
  Users,
} from "lucide-react";
import InquiryForm from "@/components/InquiryForm";
import FaqSection from "@/components/FaqSection";
import { generateWhatsAppLink, DISPLAY_WHATSAPP } from "@/lib/whatsapp";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  ORG_ID,
  SITE_URL,
  type FaqItem,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Rent a Car, Coaster & Hotel Booking in Nawabshah",
  absoluteTitle: "Rent a Car & Coaster in Nawabshah | Khan Tours Nawabshah",
  description:
    "Book AC Saloon Coasters, Hiace Grand Cabins, Toyota Corolla, Prado & 4x4 jeeps with driver in Nawabshah, Sindh, plus verified Islamabad & Northern Pakistan hotels.",
  path: "/rent-a-car-nawabshah/",
  keywords: [
    "Rent a car Nawabshah",
    "Coaster on rent Nawabshah",
    "Hiace Grand Cabin rent Nawabshah",
    "Car rental near me Nawabshah",
    "Tour transport Nawabshah",
    "4x4 jeep rental Northern Pakistan",
    "Hotel booking Islamabad Nawabshah agency",
    "Shaheed Benazirabad car rental",
  ],
  image: "/images/services/vehicle-rental-islamabad.webp",
  imageAlt: "AC Coaster, Grand Cabin and 4x4 Fleet Rental in Nawabshah",
});

const FLEET_OPTIONS = [
  {
    vehicle: "Toyota Corolla / Yaris (Sedan)",
    capacity: "3 – 4 Passengers",
    bestFor: "Couples, Honeymoon & Small Families",
    routes: "Nawabshah local/outstation, Karachi, Hyderabad, Islamabad, Swat, Murree, Naran",
  },
  {
    vehicle: "Toyota Hiace Grand Cabin",
    capacity: "10 – 13 Passengers",
    bestFor: "Extended Families & Friends Groups",
    routes: "Nawabshah to Hunza, Skardu, Naran, Swat, Neelum Valley & Islamabad",
  },
  {
    vehicle: "AC Saloon Coaster",
    capacity: "18 – 29 Passengers",
    bestFor: "University Batches, Corporate & Large Families",
    routes: "Direct Nawabshah / Sindh departures across Pakistan & KKH",
  },
  {
    vehicle: "Toyota Prado / Land Cruiser & 4x4 Jeep",
    capacity: "4 – 7 Passengers",
    bestFor: "Executive Travel & Off-Road Mountain Tracks",
    routes: "Deosai Plains, Ratti Gali, Taobutt, Basho Valley, Minimarg & Saif-ul-Malook",
  },
];

const TRANSPORT_FAQS: FaqItem[] = [
  {
    question: "Which vehicles are available for rent in Nawabshah with Khan Tours?",
    answer:
      "We arrange Toyota Corolla/Yaris sedans, Toyota Hiace Grand Cabins, AC Saloon Coasters, Toyota Prado SUVs, and local 4x4 mountain safari jeeps with experienced drivers for Sindh and Northern Pakistan routes.",
  },
  {
    question: "Can we book a Coaster or Grand Cabin directly from Nawabshah to Hunza or Swat?",
    answer:
      "Yes. Families, student groups, and corporate teams can book a dedicated AC Coaster or Grand Cabin directly from Nawabshah (Shaheed Benazirabad), Sakrand, Sanghar, Sukkur, or Hyderabad for the full round trip.",
  },
  {
    question: "Do you also provide Islamabad airport or railway station pickup and hotel bookings?",
    answer:
      "Yes. If your family travels from Nawabshah to Islamabad by train or flight, we provide punctual Islamabad pickup along with verified family hotel reservations in Islamabad, Naran, Swat, Hunza, Skardu, and Neelum Valley.",
  },
  {
    question: "How can I check daily rent or tour transport availability near me in Nawabshah?",
    answer:
      "Call or WhatsApp Mohammed Murad Khan at 0300-2870384 (or helplines 0300-8900025 / 0333-8900026) with your travel dates, passenger count, and route for an immediate quotation.",
  },
];

export default function RentACarNawabshahPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Rent a Car & Fleet Nawabshah", path: "/rent-a-car-nawabshah/" },
  ]);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Tour Transport, Coaster & Car Rental in Nawabshah",
    serviceType: "Car Rental, Coaster Rental, 4x4 Mountain Fleet & Hotel Reservation",
    provider: { "@id": ORG_ID },
    areaServed: [
      { "@type": "City", name: "Nawabshah" },
      { "@type": "AdministrativeArea", name: "Shaheed Benazirabad" },
      { "@type": "AdministrativeArea", name: "Sindh" },
      { "@type": "Country", name: "Pakistan" },
    ],
    url: `${SITE_URL}/rent-a-car-nawabshah/`,
  };

  return (
    <div className="w-full bg-ivory-50 pb-4">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200 py-3 px-4 sm:px-6 lg:px-8 text-xs text-gray-500">
        <div className="max-w-7xl mx-auto flex items-center gap-1.5 flex-wrap">
          <Link href="/" className="hover:text-forest-800 transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          <span className="text-gray-900 font-semibold">
            Rent a Car & Tour Fleet Nawabshah
          </span>
        </div>
      </div>

      {/* Hero */}
      <section className="relative py-14 sm:py-20 bg-forest-950 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <Image
            src="/images/services/vehicle-rental-islamabad.webp"
            alt="AC Coasters, Grand Cabins and Car Rental in Nawabshah"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/85 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <span className="text-xs font-bold text-gold-400 uppercase tracking-widest block">
            Nawabshah • Shaheed Benazirabad • Islamabad Gateway
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            Rent a Car, Coaster &amp; Hotel Booking in Nawabshah
          </h1>
          <p className="text-xs sm:text-sm md:text-base text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Reliable AC Saloon Coasters, Toyota Hiace Grand Cabins, Corolla sedans, Prado SUVs, and 4x4 mountain jeeps with experienced drivers for Sindh outstation travel and Northern Pakistan tours.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <a
              href={generateWhatsAppLink({
                category: "Vehicle / Coaster Rental Nawabshah",
                message: "I want to inquire about car / Coaster / Grand Cabin rental from Nawabshah.",
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-full shadow-md transition-all"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>Book Vehicle on WhatsApp: {DISPLAY_WHATSAPP}</span>
            </a>
            <a
              href="tel:+923002870384"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm px-6 py-3 rounded-full border border-white/20 transition-all"
            >
              <Phone className="w-4 h-4 text-gold-400" />
              <span>Call Now</span>
            </a>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
        {/* Two Core Pillars: Fleet + Hotel Reservations */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200/80 shadow-subtle space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-forest-900 text-gold-300 flex items-center justify-center">
                <Car className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-gray-900">
                  Dedicated Mountain &amp; Outstation Fleet
                </h2>
                <p className="text-xs text-gray-500">Nawabshah, Sindh &amp; Islamabad Hubs</p>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              Whether you need a private car for family travel across Sindh (Karachi, Hyderabad, Sukkur, Sehwan) or a luxury Coaster and Grand Cabin for Northern Pakistan, Khan Tours Nawabshah provides clean, air-conditioned vehicles with seasoned highway and mountain drivers.
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-gray-700">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>AC Saloon Coasters for university, corporate &amp; family groups</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Toyota Hiace Grand Cabin &amp; Corolla/Yaris with courteous chauffeurs</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Licensed 4x4 safari jeeps for Deosai, Ratti Gali, Taobutt &amp; Basho</span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200/80 shadow-subtle space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-forest-900 text-gold-300 flex items-center justify-center">
                <Hotel className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-gray-900">
                  Quality Family Hotel Reservations
                </h2>
                <p className="text-xs text-gray-500">Islamabad &amp; Northern Valleys</p>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              Skip unreliable online listings. We arrange verified, family-respectful hotel rooms and riverfront resorts from Islamabad to Hunza, Skardu, Naran, Swat, and Azad Kashmir with attached washrooms and transparent booking terms.
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-gray-700">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Islamabad transit stays near motorway &amp; airport access</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Standard, deluxe &amp; executive family rooms in major valleys</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Direct ground-floor assistance for senior citizens &amp; families</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Fleet Comparison Table (AEO / GEO Structured Data) */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200/80 shadow-subtle space-y-4">
          <div>
            <span className="text-xs font-bold text-gold-600 uppercase tracking-widest block mb-1">
              Fleet Guide
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight">
              Available Vehicles for Rent from Nawabshah
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-forest-950 text-white">
                  <th className="p-3 rounded-tl-xl font-bold">Vehicle Type</th>
                  <th className="p-3 font-bold">Seating Capacity</th>
                  <th className="p-3 font-bold">Best Suited For</th>
                  <th className="p-3 rounded-tr-xl font-bold">Popular Routes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {FLEET_OPTIONS.map((item) => (
                  <tr key={item.vehicle} className="hover:bg-ivory-50">
                    <td className="p-3 font-bold text-gray-900">{item.vehicle}</td>
                    <td className="p-3 text-forest-800 font-semibold">{item.capacity}</td>
                    <td className="p-3 text-gray-700">{item.bestFor}</td>
                    <td className="p-3 text-gray-600">{item.routes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3 text-xs text-gray-600">
            <span className="inline-flex items-center gap-1.5 font-semibold text-forest-800">
              <MapPin className="w-4 h-4 text-gold-600" />
              Service Coverage:
            </span>
            <span>Nawabshah (SBA), Sakrand, Qazi Ahmed, Sanghar, Moro, Sukkur, Hyderabad &amp; Islamabad.</span>
          </div>
        </div>

        {/* Service Highlights + Booking Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-forest-950 text-white rounded-2xl p-6 space-y-4 border border-forest-800">
              <h2 className="text-lg font-bold text-gold-300 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5" />
                <span>Why Book Transport with Khan Tours Nawabshah?</span>
              </h2>
              <ul className="space-y-2.5 text-xs sm:text-sm text-gray-300">
                <li className="flex items-start gap-2">
                  <Users className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
                  <span>Personal coordination by Mohammed Murad Khan from Nawabshah to destination.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Car className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
                  <span>Transparent wet or dry quote (fuel, tolls &amp; driver allowance clarified upfront).</span>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
                  <span>24/7 route monitoring for KKH, Babusar Pass, Naran &amp; Neelum Valley.</span>
                </li>
              </ul>
              <div className="pt-2 flex flex-wrap gap-2">
                <Link
                  href="/packages/"
                  className="px-4 py-2 rounded-full bg-gold-500 text-forest-950 text-xs font-bold hover:bg-gold-400 transition-colors"
                >
                  View Tour Packages
                </Link>
                <Link
                  href="/customized-tours/"
                  className="px-4 py-2 rounded-full border border-white/25 text-white text-xs font-semibold hover:bg-white/10 transition-colors"
                >
                  Custom Trip Planner
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <InquiryForm defaultDestination="Transport / Rent a Car Inquiry (Nawabshah)" />
          </div>
        </div>
      </section>

      <FaqSection
        heading="Nawabshah Car, Coaster & Hotel Booking FAQs"
        subheading="Direct answers for families and groups booking tour transport in Nawabshah and Shaheed Benazirabad."
        faqs={TRANSPORT_FAQS}
      />
    </div>
  );
}
