"use client";

import { useState } from "react";

/* -----------------------------
   TAB CONFIG
-------------------------------- */
const TABS = [
  "Python SEO",
  "Tech SEO",
  "Theoretical SEO",
  "On-Page SEO",
  "Page Speed",
  "UX",
  "Marketing",
];
const TAB_TOOLTIPS: Record<string, string> = {
  "Python SEO":
    "Automation, crawling, log analysis, NLP, and data-driven SEO using Python.",
  "Tech SEO":
    "Crawling, indexing, rendering, site architecture, and Core Web Vitals.",
  "Theoretical SEO":
    "Search engine models, ranking theory, relevance, and authority.",
  "On-Page SEO":
    "Content, metadata, internal links, semantics, and structure.",
  "Page Speed":
    "Performance optimization, Lighthouse, CWV, and loading strategies.",
  UX:
    "User behavior, engagement signals, usability, and conversions.",
  Marketing:
    "Growth strategies, branding, funnels, and digital visibility.",
};

/* -----------------------------
   TESTIMONIAL GENERATOR
-------------------------------- */
const generateTestimonials = (category: string) => {
  return Array.from({ length: 20 }).map((_, i) => ({
    id: `${category}-${i}`,
    name: `Client ${i + 1}`,
    role: "SEO Specialist",
    review: `Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
    ${category} strategies helped us improve visibility, performance, and user experience 
    with consistent long-term results.`,
  }));
};

/* -----------------------------
   MAIN COMPONENT
-------------------------------- */
export default function TestimonialsSection() {
  const [activeTab, setActiveTab] = useState(TABS[0]);
  const testimonials = generateTestimonials(activeTab);

  return (
    <section className="bg-black py-16">

      {/* TABS */}
{/* TABS */}
<div className="z-30 bg-black border-b border-white/10">
  <div className="max-w-7xl mx-auto px-4">
    <div className="flex gap-4 no-scrollbar py-4">
      {TABS.map((tab) => {
        const isActive = tab === activeTab;

        return (
          // group wrapper → hover anywhere triggers tooltip
          <div key={tab} className="relative group">
            <button
              onClick={() => setActiveTab(tab)}
              className={`whitespace-nowrap px-5 py-2.5 rounded-full text-sm font-medium transition
                flex items-center gap-2
                ${
                  isActive
                    ? "bg-[#3DD47E] text-black"
                    : "bg-[#131313] text-gray-300 hover:bg-[#1C1C1C]"
                }
              `}
            >
              <span>{tab}</span>

              {/* INFO ICON (indicator only) */}
              <span
                className={`w-4 h-4 rounded-full border
                  flex items-center justify-center
                  text-[10px] font-semibold
                  ${
                    isActive
                      ? "border-black text-black"
                      : "border-gray-500 text-gray-400"
                  }
                `}
              >
                i
              </span>
            </button>

            {/* TOOLTIP */}
            <div
              className="
                pointer-events-none
                absolute left-1/2 -translate-x-1/2 top-14
                w-64
                opacity-0 scale-95
                group-hover:opacity-100 group-hover:scale-100
                transition-all duration-200
                rounded-xl bg-[#0B0B0B]
                border border-white/10
                p-3 text-xs text-gray-400
                shadow-xl z-40
              "
            >
              {TAB_TOOLTIPS[tab]}
            </div>
          </div>
        );
      })}
    </div>
  </div>
</div>


      {/* TESTIMONIALS GRID */}
      <div className="max-w-7xl mx-auto px-4 mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.map((t) => (
          <div
  key={t.id}
  className="
    group
    bg-[#131313]
    rounded-2xl
    p-6
    space-y-4
    transition-all
    duration-300
    ease-[cubic-bezier(0.16,1,0.3,1)]
    hover:-translate-y-1
    hover:shadow-[0_0_0_1px_rgba(61,212,126,0.2),0_10px_40px_rgba(61,212,126,0.15)]
  "
>

            <p className="text-gray-300 text-sm leading-relaxed">
              “{t.review}”
            </p>

            <div className="pt-4 border-t border-white/10">
              <p className="text-white font-medium">{t.name}</p>
              <p className="text-gray-400 text-xs">{t.role}</p>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}
