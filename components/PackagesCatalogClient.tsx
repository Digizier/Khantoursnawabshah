"use client";

import React, { useState, useMemo, useEffect } from "react";
import { Compass, ChevronLeft, ChevronRight, MessageCircle } from "lucide-react";
import PackageCard from "@/components/PackageCard";
import { TOUR_PACKAGES } from "@/data/tours";
import { generateWhatsAppLink } from "@/lib/whatsapp";

const ITEMS_PER_PAGE = 9;

const CATEGORIES = [
  { id: "all", label: "All Packages" },
  { id: "family", label: "Family Tours" },
  { id: "group", label: "Group Tours" },
  { id: "honeymoon", label: "Honeymoon Retreats" },
  { id: "customized", label: "Customized Trips" },
];

export default function PackagesCatalogClient() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [currentPage, setCurrentPage] = useState<number>(1);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const cat = new URLSearchParams(window.location.search).get("category");
    if (cat && CATEGORIES.some((c) => c.id === cat)) {
      setSelectedCategory(cat);
    }
  }, []);

  const filteredPackages = useMemo(() => {
    if (selectedCategory === "all") return TOUR_PACKAGES;
    return TOUR_PACKAGES.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const totalPages = Math.ceil(filteredPackages.length / ITEMS_PER_PAGE) || 1;
  const paginatedPackages = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredPackages.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredPackages, currentPage]);

  const handleCategoryChange = (catId: string) => {
    setSelectedCategory(catId);
    setCurrentPage(1);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="mb-5">
        <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight">
          Browse Northern Pakistan Tours Departing from Nawabshah
        </h2>
        <p className="text-xs sm:text-sm text-gray-600 mt-1">
          Filter by family, group, honeymoon, or customized itineraries with AC transport and verified hotels.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center justify-between flex-wrap gap-3 mb-8 pb-4 border-b border-gray-200">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                  isSelected
                    ? "bg-forest-900 text-gold-300 shadow-sm"
                    : "bg-white text-gray-700 hover:bg-forest-100/70 border border-gray-200"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <span className="text-xs text-gray-500 font-medium">
          Showing {paginatedPackages.length} of {filteredPackages.length} tours
        </span>
      </div>

      {/* Packages Grid */}
      {paginatedPackages.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {paginatedPackages.map((tour) => (
            <PackageCard key={tour.id} tour={tour} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-2xl border border-gray-200 p-8 space-y-3">
          <Compass className="w-10 h-10 text-gray-400 mx-auto" />
          <h3 className="text-base font-bold text-gray-800">
            No packages found in this category
          </h3>
          <p className="text-xs text-gray-500">
            Please choose another category or request a custom itinerary directly on WhatsApp.
          </p>
          <button
            onClick={() => handleCategoryChange("all")}
            className="mt-2 text-xs font-bold text-forest-800 underline"
          >
            Show all packages
          </button>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-10 flex items-center justify-center gap-2">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="p-2 rounded-lg bg-white border border-gray-200 text-gray-700 disabled:opacity-40 hover:bg-forest-50 transition-colors"
            aria-label="Previous Page"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {[...Array(totalPages)].map((_, idx) => {
            const pageNum = idx + 1;
            return (
              <button
                key={pageNum}
                onClick={() => setCurrentPage(pageNum)}
                className={`w-9 h-9 rounded-lg text-xs font-bold transition-all ${
                  currentPage === pageNum
                    ? "bg-forest-900 text-gold-300 shadow-sm"
                    : "bg-white border border-gray-200 text-gray-700 hover:bg-forest-50"
                }`}
              >
                {pageNum}
              </button>
            );
          })}

          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="p-2 rounded-lg bg-white border border-gray-200 text-gray-700 disabled:opacity-40 hover:bg-forest-50 transition-colors"
            aria-label="Next Page"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Custom Inquiry Box */}
      <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-forest-950 text-white flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div className="space-y-1">
          <h3 className="text-lg font-bold text-white">
            Want a Tailored Family or Corporate Itinerary from Nawabshah?
          </h3>
          <p className="text-xs sm:text-sm text-gray-300">
            Tell us your group size, preferred vehicle, and destination, and we will prepare a custom quotation.
          </p>
        </div>
        <a
          href={generateWhatsAppLink({ message: "I need a custom tour package quote from Nawabshah." })}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-green-600 hover:bg-green-700 text-white text-xs sm:text-sm font-bold shadow-md transition-all whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4 fill-white text-green-600" />
          <span>Request Custom Quote</span>
        </a>
      </div>
    </section>
  );
}
