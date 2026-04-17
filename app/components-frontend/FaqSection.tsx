"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";

/* ================= TABS ================= */

const TABS = [
  "Python SEO",
  "Tech SEO",
  "Theoretical SEO",
  "On-Page SEO",
  "Page Speed",
  "UX",
  "Marketing",
] as const;

const TAB_TOOLTIPS: Record<TabKey, string> = {
  "Python SEO":
    "Python-based SEO automation, crawling, log analysis, NLP, and data science workflows.",
  "Tech SEO":
    "Indexing, crawling, rendering, architecture, schema, and Core Web Vitals.",
  "Theoretical SEO":
    "Search engine models, ranking theory, relevance, authority, and algorithms.",
  "On-Page SEO":
    "Content optimization, internal linking, semantics, and structure.",
  "Page Speed":
    "Performance optimization, Lighthouse, CWV, and loading strategies.",
  UX:
    "User behavior, engagement signals, usability, and conversions.",
  Marketing:
    "Growth strategies, branding, funnels, and digital visibility.",
};


type TabKey = (typeof TABS)[number];

/* ================= FAQ DATA ================= */

const FAQS: Record<TabKey, { q: string; a: string }[]> = {
  "Python SEO": [
    {
      q: "How to List All Files in a Directory with Python?",
      a: "Listing files in a directory with Python means taking names of the files in a folder via Python modules and scripts. During any kind of Python and Coding Project, taking the names of the files in a folder can be useful. Taking only a certain type of file, certain types of files that are under or over a certain size in KB, or taking files from after a certain date can be useful for analyzing, copying, moving, uniting different types of files and their content.",
    },
    {
      q: "How to use Google Knowledge Graph API via Python and Advertools?",
      a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.Lorem ipsum dolor sit amet, consectetur adipiscing elit.Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    },
    {
      q: "How to Create an Entity Relation Diagram with Information Extraction with Python for SEO?",
      a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.Lorem ipsum dolor sit amet, consectetur adipiscing elit.Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    },
    {
      q: "How to Crawl a Web Site with All Aspects via Python?",
      a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.Lorem ipsum dolor sit amet, consectetur adipiscing elit.Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    },
    {
      q: "How to Perform a Content Analysis based on Sitemaps via Python?",
      a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.Lorem ipsum dolor sit amet, consectetur adipiscing elit.Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    },
  ],

  "Tech SEO": Array.from({ length: 5 }).map((_, i) => ({
    q: `Tech SEO Question ${i + 1}`,
    a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.Lorem ipsum dolor sit amet, consectetur adipiscing elit.Lorem ipsum dolor sit amet, consectetur adipiscing elit. Tech SEO related explanation.",
  })),

  "Theoretical SEO": Array.from({ length: 5 }).map((_, i) => ({
    q: `Theoretical SEO Question ${i + 1}`,
    a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.Lorem ipsum dolor sit amet, consectetur adipiscing elit.Lorem ipsum dolor sit amet, consectetur adipiscing elit. Theory focused explanation.",
  })),

  "On-Page SEO": Array.from({ length: 5 }).map((_, i) => ({
    q: `On-Page SEO Question ${i + 1}`,
    a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.Lorem ipsum dolor sit amet, consectetur adipiscing elit.Lorem ipsum dolor sit amet, consectetur adipiscing elit. On-page optimization details.",
  })),

  "Page Speed": Array.from({ length: 5 }).map((_, i) => ({
    q: `Page Speed Question ${i + 1}`,
    a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.Lorem ipsum dolor sit amet, consectetur adipiscing elit.Lorem ipsum dolor sit amet, consectetur adipiscing elit. Performance related explanation.",
  })),

  UX: Array.from({ length: 5 }).map((_, i) => ({
    q: `UX Question ${i + 1}`,
    a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.Lorem ipsum dolor sit amet, consectetur adipiscing elit.Lorem ipsum dolor sit amet, consectetur adipiscing elit. UX improvement explanation.",
  })),

  Marketing: Array.from({ length: 5 }).map((_, i) => ({
    q: `Marketing Question ${i + 1}`,
    a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.Lorem ipsum dolor sit amet, consectetur adipiscing elit.Lorem ipsum dolor sit amet, consectetur adipiscing elit. Marketing strategy explanation.",
  })),
};

/* ================= COMPONENT ================= */

export default function FaqSection() {
  const [activeTab, setActiveTab] = useState<TabKey>("Python SEO");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[#0D0D0D] py-15 pb-10">
      <div className="container space-y-12">

        {/* ================= TITLE ================= */}
        <h2 className="text-center text-4xl font-semibold text-white">
          FAQs
        </h2>

        {/* ================= TABS ================= */}
{/* ================= TABS ================= */}
<div className="flex justify-center">
  <div
  className="
    flex flex-wrap justify-center gap-2 p-2 rounded-2xl
    bg-[#131313]
    shadow-[0_0_0_1px_rgba(61,212,126,0.15),0_8px_30px_rgba(61,212,126,0.08)]
  "
>
    {TABS.map((tab) => {
      const isActive = activeTab === tab;

      return (
        // group on wrapper → hover anywhere triggers tooltip
        <div key={tab} className="relative group">
          <button
            onClick={() => {
              setActiveTab(tab);
              setOpenIndex(0);
            }}
            className={`px-5 py-2 rounded-full text-sm font-medium transition
              flex items-center gap-2
              ${
                isActive
                  ? "bg-[#3DD47E] text-black"
                  : "text-gray-300 hover:text-white"
              }`}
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
                }`}
            >
              i
            </span>
          </button>

          {/* TOOLTIP */}
          <div
            className="
              pointer-events-none
              absolute left-1/2 -translate-x-1/2 top-12
              w-64
              opacity-0 scale-95
              group-hover:opacity-100 group-hover:scale-100
              transition-all duration-200
              rounded-xl bg-[#0B0B0B]
              border border-white/10
              p-3 text-xs text-gray-400
              shadow-xl z-30
            "
          >
            {TAB_TOOLTIPS[tab]}
          </div>
        </div>
      );
    })}
  </div>
</div>


        {/* ================= ACCORDION ================= */}
        <div className="space-y-4 max-w-5xl mx-auto">
          {FAQS[activeTab].map((item, i) => {
            const isOpen = openIndex === i;

            return (
              <div
                key={i}
                className="bg-[#131313] rounded-xl px-6 py-5 transition"
              >
                {/* Header */}
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-center justify-between text-left"
                >
                  <h3 className="text-white text-lg font-medium">
                    {item.q}
                  </h3>

                  <div
  className={`
    transition-all duration-500
    ease-[cubic-bezier(0.16,1,0.3,1)]
    ${isOpen ? "rotate-180 scale-110" : "rotate-0 scale-100"}
  `}
>
  {isOpen ? (
    <X className="w-5 h-5 text-[#3DD47E]" />
  ) : (
    <Plus className="w-5 h-5 text-gray-400" />
  )}
</div>

                </button>

                {/* Content (ONLY when open) */}
                <div
  className={`
    grid
    transition-[grid-template-rows,opacity,transform]
    duration-500
    ease-[cubic-bezier(0.16,1,0.3,1)]
    ${isOpen
      ? "grid-rows-[1fr] opacity-100 translate-y-0 mt-4"
      : "grid-rows-[0fr] opacity-0 -translate-y-1"}
  `}
>
  <div className="overflow-hidden">
    <p className="text-gray-400 leading-relaxed text-sm">
      {item.a}
    </p>
  </div>
</div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
