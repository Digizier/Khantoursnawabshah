import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Compass,
  MapPin,
  ShieldCheck,
  Users,
  Heart,
  Car,
  Hotel,
  ArrowRight,
  MessageCircle,
  Phone,
  Star,
  ExternalLink,
} from "lucide-react";
import HeroSlider from "@/components/HeroSlider";
import TopTrustStripMarquee from "@/components/TopTrustStripMarquee";
import DestinationsMarquee from "@/components/DestinationsMarquee";
import PackageCard from "@/components/PackageCard";
import InquiryForm from "@/components/InquiryForm";
import ReviewsMarquee from "@/components/ReviewsMarquee";
import TrustBenefitsMarquee from "@/components/TrustBenefitsMarquee";
import FaqSection from "@/components/FaqSection";
import { TOUR_PACKAGES } from "@/data/tours";
import { generateWhatsAppLink, DISPLAY_WHATSAPP } from "@/lib/whatsapp";
import type { FaqItem } from "@/lib/seo";

const HOME_FAQS: FaqItem[] = [
  {
    question: "Where is Khan Tours Nawabshah located and which cities do you serve?",
    answer:
      "Khan Tours Nawabshah is headquartered in Nawabshah (Shaheed Benazirabad), Sindh. We arrange direct departures and pickups across Nawabshah, Sakrand, Sanghar, Moro, Sukkur, Hyderabad, and connecting pickups in Islamabad.",
  },
  {
    question: "How do tours travel from Nawabshah to Hunza, Skardu, Swat, and Kashmir?",
    answer:
      "Families and groups can depart directly from Nawabshah in our AC Saloon Coasters or Toyota Hiace Grand Cabins via motorway, or take a train/flight to Islamabad where our vehicle and mountain guide receive you.",
  },
  {
    question: "Does Khan Tours Nawabshah provide Rent a Car and Coaster rental services?",
    answer:
      "Yes. Along with complete Northern Pakistan tour packages, we provide Toyota Corolla/Yaris sedans, Hiace Grand Cabins, AC Coasters, Prado SUVs, and 4x4 safari jeeps with experienced drivers plus verified hotel bookings.",
  },
  {
    question: "Are your tour packages suitable for families, women, and senior citizens?",
    answer:
      "Yes. Every family tour is personally coordinated by founder Mohammed Murad Khan with decent family hotels, clean attached washrooms, ground-floor room assistance when needed, and comfortable highway rest stops.",
  },
  {
    question: "What is the best time to visit Hunza, Skardu, Naran, and Neelum Valley?",
    answer:
      "Swat and Lower Neelum Valley are pleasant almost year-round, while Hunza, Skardu, Naran-Kaghan (Babusar Pass), Deosai Plains, and Minimarg/Domail are best explored from May through October.",
  },
  {
    question: "How can I book a tour or get a custom quote from Nawabshah?",
    answer:
      "You can WhatsApp or call 0300-2870384 directly (or helplines 0300-8900025 / 0333-8900026) or submit the quick online inquiry form on our website with your dates and number of passengers.",
  },
];

const REVIEWS_DATA = [
  {
    initials: "FK",
    name: "Farooq Khan",
    tag: "Family Tour to Azad Kashmir",
    stars: 5,
    text: "Our family tour to Neelum Valley and Taobutt was managed exceptionally well. The vehicle was comfortable from Nawabshah all the way, and the hotel in Sharda was very family-friendly.",
  },
  {
    initials: "AS",
    name: "Ali Shah",
    tag: "Group Tour from Nawabshah",
    stars: 5,
    text: "Mohammed Murad Khan is a genuine guide and thorough gentleman. He handled all checkpoint verifications and jeep arrangements for Ratti Gali without any hassle.",
  },
  {
    initials: "ZA",
    name: "Zahid Ali",
    tag: "Hunza Valley Tour",
    stars: 5,
    text: "Highly recommended travel operator in Sindh for anyone wanting to visit Hunza and Khunjerab Pass. Clear communication, safe driving, and honest service.",
  },
];

export default function HomePage() {
  // All featured tour packages shown with full prominent images and details
  const featuredPackages = TOUR_PACKAGES.filter((p) => p.featured);

  return (
    <div className="w-full">
      {/* 1. Hero Section with Carousel */}
      <HeroSlider />

      {/* 2. Top Trust Indicators Strip: Continuous Left-to-Right Moving Marquee (Touch-Draggable) */}
      <TopTrustStripMarquee />

      {/* 3. Top Northern Destinations Section (Touch-Draggable + Continuous Auto-scroll) */}
      <section className="py-8 sm:py-12 bg-ivory-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-4 sm:mb-6">
            <div>
              <span className="text-xs font-bold text-forest-700 uppercase tracking-widest block mb-1">
                Explore Pakistan
              </span>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">
                Top Northern Destinations
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 mt-0.5 sm:mt-1 max-w-xl">
                From the turquoise lakes of Kashmir to the jagged spires of the Karakoram, discover our most sought-after mountain valleys.
              </p>
            </div>
            <Link
              href="/destinations"
              className="mt-2.5 sm:mt-0 inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-forest-800 hover:text-gold-600 transition-colors"
            >
              <span>View All Northern Valleys</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Hand-draggable and continuously auto-scrolling marquee */}
        <DestinationsMarquee />
      </section>

      {/* 4. Featured Tour Packages (All Featured Packages, Prominent Images & Details) */}
      <section className="py-8 sm:py-12 bg-white border-t border-b border-gray-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-5 sm:mb-8">
            <div>
              <span className="text-xs font-bold text-gold-600 uppercase tracking-widest block mb-1">
                Curated Travel Itineraries
              </span>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">
                Featured Tour Packages
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 mt-0.5 sm:mt-1 max-w-xl">
                Organized with comfortable transport, clean hotel stays, and verified mountain routes.
              </p>
            </div>
            <Link
              href="/packages"
              className="mt-2.5 sm:mt-0 inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-forest-800 hover:text-gold-600 transition-colors"
            >
              <span>See All Tour Packages</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Cards Grid: Clean responsive grid showing all featured packages with full images & details */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
            {featuredPackages.map((tour) => (
              <PackageCard key={tour.id} tour={tour} />
            ))}
          </div>

          {/* Notice on Quotation & Zero Prices */}
          <div className="mt-6 sm:mt-8 p-3.5 sm:p-4 rounded-xl bg-ivory-100 border border-gold-300/40 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-forest-900 text-gold-400 flex items-center justify-center flex-shrink-0">
                <Compass className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <h3 className="text-xs sm:text-sm font-bold text-gray-900">
                  Custom Group & Family Quotations
                </h3>
                <p className="text-[10px] sm:text-xs text-gray-600">
                  We customize tour plans according to your family size, vehicle choice, and preferred hotels.
                </p>
              </div>
            </div>
            <a
              href={generateWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs sm:text-sm font-bold transition-all whitespace-nowrap shadow-sm border border-green-300/40"
            >
              Get Custom Quote on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* 5. Trust Section: "Trusted Northern Tour Experience from Sindh" (Touch-Draggable & Continuous Auto-scroll) */}
      <section className="py-8 sm:py-12 bg-ivory-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold text-forest-700 uppercase tracking-widest block mb-1">
              Why Travel With Us
            </span>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">
              Trusted Northern Tour Experience from Sindh
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-1">
              We take pride in transparent coordination, personal care for senior citizens and families, and genuine on-the-ground experience.
            </p>
          </div>
        </div>

        {/* Hand-Draggable and Continuously Auto-Scrolling Track */}
        <TrustBenefitsMarquee />
      </section>

      {/* 6. Travel Services Section */}
      <section className="py-8 sm:py-12 bg-forest-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">
            <span className="text-xs font-bold text-gold-400 uppercase tracking-widest block mb-1">
              What We Offer
            </span>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              Our Complete Travel Services
            </h2>
            <p className="text-xs sm:text-sm text-gray-300 mt-1">
              Comprehensive arrangements designed to make your journey through Northern Pakistan seamless and memorable.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-4">
            <Link
              href="/family-tours"
              className="p-3 sm:p-4 rounded-xl bg-forest-900/60 hover:bg-forest-900 border border-forest-800 hover:border-gold-400/60 text-center transition-all group"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-forest-800 group-hover:bg-gold-500 group-hover:text-forest-950 text-gold-300 flex items-center justify-center mx-auto mb-2 transition-colors">
                <Users className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <h3 className="text-xs sm:text-sm font-bold text-white group-hover:text-gold-300">
                Family Tours
              </h3>
              <p className="text-[10px] text-gray-400 mt-0.5 hidden sm:block">
                Leisure pace & safety
              </p>
            </Link>

            <Link
              href="/group-tours"
              className="p-3 sm:p-4 rounded-xl bg-forest-900/60 hover:bg-forest-900 border border-forest-800 hover:border-gold-400/60 text-center transition-all group"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-forest-800 group-hover:bg-gold-500 group-hover:text-forest-950 text-gold-300 flex items-center justify-center mx-auto mb-2 transition-colors">
                <Compass className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <h3 className="text-xs sm:text-sm font-bold text-white group-hover:text-gold-300">
                Group Tours
              </h3>
              <p className="text-[10px] text-gray-400 mt-0.5 hidden sm:block">
                Scheduled departures
              </p>
            </Link>

            <Link
              href="/honeymoon-tours"
              className="p-3 sm:p-4 rounded-xl bg-forest-900/60 hover:bg-forest-900 border border-forest-800 hover:border-gold-400/60 text-center transition-all group"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-forest-800 group-hover:bg-gold-500 group-hover:text-forest-950 text-gold-300 flex items-center justify-center mx-auto mb-2 transition-colors">
                <Heart className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <h3 className="text-xs sm:text-sm font-bold text-white group-hover:text-gold-300">
                Honeymoon
              </h3>
              <p className="text-[10px] text-gray-400 mt-0.5 hidden sm:block">
                Private romantic retreats
              </p>
            </Link>

            <Link
              href="/customized-tours"
              className="p-3 sm:p-4 rounded-xl bg-forest-900/60 hover:bg-forest-900 border border-forest-800 hover:border-gold-400/60 text-center transition-all group"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-forest-800 group-hover:bg-gold-500 group-hover:text-forest-950 text-gold-300 flex items-center justify-center mx-auto mb-2 transition-colors">
                <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <h3 className="text-xs sm:text-sm font-bold text-white group-hover:text-gold-300">
                Custom Tours
              </h3>
              <p className="text-[10px] text-gray-400 mt-0.5 hidden sm:block">
                Corporate & batch plans
              </p>
            </Link>

            <Link
              href="/rent-a-car-nawabshah/"
              className="p-3 sm:p-4 rounded-xl bg-forest-900/60 hover:bg-forest-900 border border-forest-800 hover:border-gold-400/60 text-center transition-all group"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-forest-800 group-hover:bg-gold-500 group-hover:text-forest-950 text-gold-300 flex items-center justify-center mx-auto mb-2 transition-colors">
                <Hotel className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <h3 className="text-xs sm:text-sm font-bold text-white group-hover:text-gold-300">
                Hotel Bookings
              </h3>
              <p className="text-[10px] text-gray-400 mt-0.5 hidden sm:block">
                Verified resort stays
              </p>
            </Link>

            <Link
              href="/rent-a-car-nawabshah/"
              className="p-3 sm:p-4 rounded-xl bg-forest-900/60 hover:bg-forest-900 border border-forest-800 hover:border-gold-400/60 text-center transition-all group"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-forest-800 group-hover:bg-gold-500 group-hover:text-forest-950 text-gold-300 flex items-center justify-center mx-auto mb-2 transition-colors">
                <Car className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <h3 className="text-xs sm:text-sm font-bold text-white group-hover:text-gold-300">
                Rent a Car &amp; 4x4
              </h3>
              <p className="text-[10px] text-gray-400 mt-0.5 hidden sm:block">
                Coasters &amp; safari jeeps
              </p>
            </Link>
          </div>

          {/* Additional Services (Islamabad Gateway Hotels & Nawabshah/Sindh Fleet) */}
          <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-forest-900/80 grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link
              href="/rent-a-car-nawabshah/"
              className="p-4 sm:p-5 rounded-2xl bg-forest-900/60 border border-forest-800/80 flex items-start gap-3.5 hover:border-gold-400/60 transition-colors"
            >
              <div className="w-11 h-11 rounded-xl bg-forest-800 text-gold-400 flex items-center justify-center flex-shrink-0 shadow-sm">
                <Hotel className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-bold tracking-wider uppercase text-gold-400 block">
                  <span lang="ur" dir="rtl">اضافی سہولت</span> • Islamabad &amp; Northern Hubs
                </span>
                <h3 className="text-sm sm:text-base font-bold text-white">
                  Quality Hotel Reservations (<span lang="ur" dir="rtl">معیاری ہوٹل بکنگ</span>)
                </h3>
                <p className="text-xs text-gray-300 leading-relaxed" lang="ur" dir="rtl">
                  اسلام آباد سے نادرن ایریاز (ناران، سوات، ہنزہ، سکردو، نیلم ویلی) کے لیے بہترین تصدیق شدہ فیملی ہوٹلز، ریزورٹس اور لگژری کمروں کی بکنگ۔
                </p>
              </div>
            </Link>

            <Link
              href="/rent-a-car-nawabshah/"
              className="p-4 sm:p-5 rounded-2xl bg-forest-900/60 border border-forest-800/80 flex items-start gap-3.5 hover:border-gold-400/60 transition-colors"
            >
              <div className="w-11 h-11 rounded-xl bg-forest-800 text-gold-400 flex items-center justify-center flex-shrink-0 shadow-sm">
                <Car className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-bold tracking-wider uppercase text-gold-400 block">
                  <span lang="ur" dir="rtl">اضافی سہولت</span> • Nawabshah &amp; Islamabad Fleet
                </span>
                <h3 className="text-sm sm:text-base font-bold text-white">
                  Rent a Car &amp; Mountain Fleet (<span lang="ur" dir="rtl">گاڑیوں کی بکنگ</span>)
                </h3>
                <p className="text-xs text-gray-300 leading-relaxed" lang="ur" dir="rtl">
                  نوابشاہ، سندھ اور اسلام آباد سے سیاحتی مقامات کے لیے AC سیلون کوسٹرز، ٹویوٹا گرینڈ کیبنز، پراڈو، کرولا اور 4x4 پہاڑی جیپوں کی بکنگ۔
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Authentic Tour Moments & Founder Profile */}
      <section className="py-8 sm:py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
            {/* Left Column: Founder & Story */}
            <div className="lg:col-span-5 space-y-3.5">
              <span className="text-xs font-bold text-gold-600 uppercase tracking-widest block">
                Meet the Tour Leader
              </span>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">
                Mohammed Murad Khan
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-forest-700">
                Founder & Lead Tour Operator, Khan Tours Nawabshah
              </p>

              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                With years of hands-on experience guiding tour parties through Pakistan's rugged northern terrains, Mohammed Murad Khan personally coordinates group journeys, road halts, security clearances, and accommodation standards.
              </p>

              <blockquote className="p-3.5 sm:p-4 rounded-xl bg-ivory-100 border-l-4 border-gold-400 text-xs sm:text-sm italic text-gray-700">
                "Our mission is simple: to make the awe-inspiring beauty of Northern Pakistan accessible, safe, and comfortable for every family, student, and couple traveling from Sindh."
              </blockquote>

              <div className="pt-1 flex flex-wrap items-center gap-2.5">
                <a
                  href="tel:+923002870384"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-forest-900 hover:bg-forest-800 text-white text-xs font-bold transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-gold-400" />
                  <span>Call: {DISPLAY_WHATSAPP}</span>
                </a>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-gray-300 hover:border-forest-700 text-gray-700 text-xs font-semibold transition-colors"
                >
                  <span>Read Our Full Story</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Right Column: Genuine Photos Grid */}
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden shadow-subtle bg-forest-950">
                <Image
                  src="/images/founder/mohammed-murad-khan-snowfall.webp"
                  alt="Mohammed Murad Khan in snowfall"
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/80 to-transparent text-[10px] text-white font-medium">
                  Snowfall Experience
                </div>
              </div>

              <div className="relative aspect-[3/4] rounded-xl overflow-hidden shadow-subtle bg-forest-950">
                <Image
                  src="/images/destinations/taobutt-neelum-valley.webp"
                  alt="Taobutt Neelum Valley sign"
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/80 to-transparent text-[10px] text-white font-medium">
                  Taobutt, Neelum Valley
                </div>
              </div>

              <div className="relative aspect-[3/4] rounded-xl overflow-hidden shadow-subtle bg-forest-950">
                <Image
                  src="/images/destinations/ratti-gali-lake.webp"
                  alt="Ratti Gali glacial lake"
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/80 to-transparent text-[10px] text-white font-medium">
                  Ratti Gali Glacial Lake
                </div>
              </div>

              <div className="relative aspect-[3/4] rounded-xl overflow-hidden shadow-subtle bg-forest-950">
                <Image
                  src="/images/tours/4x4-mountain-jeep-safari.webp"
                  alt="4x4 mountain safari jeep"
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/80 to-transparent text-[10px] text-white font-medium">
                  4x4 Mountain Jeep Safari
                </div>
              </div>

              <div className="relative aspect-[3/4] rounded-xl overflow-hidden shadow-subtle bg-forest-950">
                <Image
                  src="/images/destinations/hunza-passu-cones.webp"
                  alt="Passu Cones in Hunza"
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/80 to-transparent text-[10px] text-white font-medium">
                  Passu Cones, Hunza
                </div>
              </div>

              <div className="relative aspect-[3/4] rounded-xl overflow-hidden shadow-subtle bg-forest-950">
                <Image
                  src="/images/destinations/babusar-pass-snow.webp"
                  alt="Babusar Top snowy pass"
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/80 to-transparent text-[10px] text-white font-medium">
                  Babusar Pass (4,173m)
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Verified Reviews (Touch-Draggable + Continuous Auto-scroll) */}
      <section className="py-8 sm:py-12 bg-ivory-100 border-t border-gray-200/80 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-5 sm:mb-7">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-xs font-bold text-forest-700 uppercase tracking-widest block mb-1">
                Traveler Feedback
              </span>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">
                Verified Customer Reviews
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 mt-0.5">
                Real feedback from travelers who explored the Northern Areas with Khan Tours Nawabshah.
              </p>
            </div>
            <a
              href="https://g.page/r/CQcn7xzDEo3WEBE/review"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full bg-forest-900 hover:bg-forest-800 text-gold-300 text-xs sm:text-sm font-bold shadow-sm transition-all"
            >
              <div className="flex items-center text-yellow-400">
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
              </div>
              <span className="text-white text-xs sm:text-sm">Post Khan Tours Review on Google</span>
              <ExternalLink className="w-3.5 h-3.5 text-gray-400" />
            </a>
          </div>
        </div>

        {/* Hand-draggable and continuously auto-scrolling reviews marquee */}
        <ReviewsMarquee reviews={REVIEWS_DATA} />
      </section>

      {/* 9. Nawabshah Travel Logistics Comparison (AEO / Local SEO) */}
      <section className="py-8 sm:py-12 bg-white border-t border-gray-200/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold text-gold-600 uppercase tracking-widest block mb-1">
              Departing from Shaheed Benazirabad &amp; Sindh
            </span>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">
              How We Organize Northern Tours from Nawabshah
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-1">
              Choose the travel mode that suits your family, student batch, or corporate group best.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-gray-200/90 shadow-subtle">
            <table className="w-full text-left border-collapse text-xs sm:text-sm bg-white">
              <thead>
                <tr className="bg-forest-950 text-white">
                  <th className="p-3.5 font-bold">Departure Option</th>
                  <th className="p-3.5 font-bold">Vehicle &amp; Connection</th>
                  <th className="p-3.5 font-bold">Ideal For</th>
                  <th className="p-3.5 font-bold">Khan Tours Support</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="p-3.5 font-bold text-gray-900">Direct from Nawabshah</td>
                  <td className="p-3.5 text-gray-700">AC Saloon Coaster / Toyota Grand Cabin</td>
                  <td className="p-3.5 text-gray-700">Large Families, University &amp; Group Tours</td>
                  <td className="p-3.5 text-gray-600">Doorstep Sindh pickup, motorway halts &amp; full tour escort</td>
                </tr>
                <tr className="bg-ivory-50/70">
                  <td className="p-3.5 font-bold text-gray-900">Train + Islamabad Pickup</td>
                  <td className="p-3.5 text-gray-700">Green Line / Express Train + Private Car/Van</td>
                  <td className="p-3.5 text-gray-700">Families with Seniors &amp; Children</td>
                  <td className="p-3.5 text-gray-600">Islamabad station pickup, transit hotel &amp; 4x4 jeeps</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-gray-900">Flight + Islamabad / Skardu</td>
                  <td className="p-3.5 text-gray-700">Karachi/Sukkur Flight + Prado / Sedan</td>
                  <td className="p-3.5 text-gray-700">Honeymoon Couples &amp; Short Vacations</td>
                  <td className="p-3.5 text-gray-600">Airport meet-and-greet, executive rooms &amp; private chauffeur</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 10. Frequently Asked Questions (AEO / GEO + FAQPage Schema) */}
      <FaqSection
        eyebrow="Nawabshah Travel & Tour FAQs"
        heading="Common Questions About Khan Tours Nawabshah"
        subheading="Clear answers on departure logistics, vehicle rentals, family privacy, and Northern Pakistan tour planning."
        faqs={HOME_FAQS}
      />

      {/* 11. Booking & Inquiry Form Anchor Section */}
      <section id="inquiry" className="py-8 sm:py-12 bg-white border-t border-gray-200/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <InquiryForm />
        </div>
      </section>

      {/* 10. Final Call to Action Banner */}
      <section className="py-10 sm:py-14 bg-gradient-to-r from-forest-950 via-forest-900 to-forest-950 text-white text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-3.5">
          <span className="text-xs font-bold text-gold-400 uppercase tracking-widest block">
            Ready for the Mountains?
          </span>
          <h2 className="text-xl sm:text-3xl md:text-4xl font-extrabold tracking-tight">
            Your Next Adventure Starts with Khan Tours
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-gray-300 max-w-xl mx-auto leading-relaxed">
            Whether you want a private family cabin in Hunza, a scenic honeymoon in Neelum Valley, or a thrilling group safari to Skardu, we are here to assist.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <a
              href={generateWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-xl shadow-lg transition-all border border-green-300/40"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>Plan Your Trip on WhatsApp</span>
            </a>
            <a
              href="tel:+923002870384"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm px-6 py-3 rounded-xl border border-white/20 transition-all"
            >
              <Phone className="w-4 h-4 text-gold-400" />
              <span>Call: {DISPLAY_WHATSAPP}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
