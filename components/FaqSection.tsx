import React from "react";
import { HelpCircle } from "lucide-react";
import { buildFaqJsonLd, type FaqItem } from "@/lib/seo";

interface FaqSectionProps {
  eyebrow?: string;
  heading: string;
  subheading?: string;
  faqs: FaqItem[];
  className?: string;
}

export default function FaqSection({
  eyebrow = "Frequently Asked Questions",
  heading,
  subheading,
  faqs,
  className = "py-10 sm:py-14 bg-ivory-50 border-t border-gray-200/80",
}: FaqSectionProps) {
  if (!faqs || faqs.length === 0) return null;

  const faqJsonLd = buildFaqJsonLd(faqs);

  return (
    <section className={className} aria-labelledby="faq-heading">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">
          <span className="text-xs font-bold text-forest-700 uppercase tracking-widest block mb-1">
            {eyebrow}
          </span>
          <h2
            id="faq-heading"
            className="text-xl sm:text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight"
          >
            {heading}
          </h2>
          {subheading && (
            <p className="text-xs sm:text-sm text-gray-600 mt-1.5 leading-relaxed">
              {subheading}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {faqs.map((faq, idx) => (
            <article
              key={idx}
              className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-subtle space-y-2"
            >
              <h3 className="text-sm sm:text-base font-bold text-gray-900 flex items-start gap-2">
                <HelpCircle className="w-4 h-4 text-forest-700 flex-shrink-0 mt-0.5" />
                <span>{faq.question}</span>
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed pl-6">
                {faq.answer}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
