"use client";

import { useState } from "react";
import Image from "next/image";

/* ================= TABS ================= */

const TABS = [
  "On-Page SEO",
  "Tech SEO",
  "Theoretical SEO",
  "Off-Page SEO",
  "Local SEO",
  "E-com SEO",
];
const TAB_TOOLTIPS: Record<string, string> = {
  "On-Page SEO":
    "Content quality, metadata, internal links, semantics, and page structure.",
  "Tech SEO":
    "Crawling, indexing, rendering, schema, site architecture, and CWV.",
  "Theoretical SEO":
    "Search engine models, relevance, authority, and ranking theory.",
  "Off-Page SEO":
    "Backlinks, brand authority, mentions, and external signals.",
  "Local SEO":
    "Local intent, Google Business Profile, citations, and maps visibility.",
  "E-com SEO":
    "Product pages, categories, filters, faceted navigation, and conversions.",
};

/* ================= ACCORDION CONTENT ================= */

const ACCORDION_CONTENT: Record<string, any[]> = {
  "On-Page SEO": [
    {
      title: "Comprehensive Optimisation",
      description:
        "Holistic SEO covers every element of your website—from on-page content and metadata to technical health and site structure—ensuring that nothing is overlooked. It aligns your website’s architecture, content quality, and user journey to create a seamless experience.",
      cta: "Read More",
    },
    {
      title: "User-Centered Strategy",
      description:
        "User intent, accessibility, and usability are prioritized to ensure long-term engagement and satisfaction across all devices.",
      cta: "Read More",
    },
    {
      title: "Sustainable Long-Term Results",
      description:
        "Holistic SEO focuses on stability and growth rather than short-term ranking boosts.",
      cta: "Read More",
    },
  ],

  default: [
    {
      title: "Strategic SEO Foundation",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      cta: "Read More",
    },
    {
      title: "Scalable SEO Architecture",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam.",
      cta: "Read More",
    },
    {
      title: "Data-Driven Growth",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis aute irure dolor in reprehenderit.",
      cta: "Read More",
    },
  ],
};

/* ================= COMPONENT ================= */

export default function WhyHolisticSEO() {
  const [activeTab, setActiveTab] = useState("On-Page SEO");
  const [openIndex, setOpenIndex] = useState(0);
  const [isHeaderExpanded, setIsHeaderExpanded] = useState(false);

  const accordions =
    ACCORDION_CONTENT[activeTab] ?? ACCORDION_CONTENT.default;

  return (
    <section className="bg-[#0D0D0D] py-10">
      <div className="container space-y-14">

        {/* ================= HEADER ================= */}
        <div className="text-center max-w-4xl mx-auto px-4">
  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-white">
    Why You Should Use Holistic SEO ?
  </h2>

  <p className="mt-4 text-gray-400 text-sm sm:text-base leading-relaxed">
    Holistic SEO goes beyond keywords and rankings—it’s about optimising the entire
    website experience for users and search engines alike
    {!isHeaderExpanded && (
      <>
        …{" "}
        <button
          onClick={() => setIsHeaderExpanded(true)}
          className="text-[#3DD47E] font-medium hover:underline"
        >
          Read More →
        </button>
      </>
    )}

    {isHeaderExpanded && (
      <>
        . Instead of focusing on isolated tactics, Holistic SEO aligns content,
        technical infrastructure, user experience, and long-term strategy to build
        sustainable organic growth and authority.{" "}
        <button
          onClick={() => setIsHeaderExpanded(false)}
          className="text-[#3DD47E] font-medium hover:underline"
        >
          Read Less ←
        </button>
      </>
    )}
  </p>
</div>


        {/* ================= TABS ================= */}
{/* ================= TABS ================= */}
<div className="flex justify-center px-4">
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
        // group wrapper → hover anywhere on tab triggers tooltip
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


        {/* ================= CONTENT ================= */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* LEFT IMAGE */}
          <div className="flex justify-center">
            <div className="relative w-[260px] sm:w-[320px] lg:w-[360px] aspect-square rounded-full bg-[#E6F4FF] ">
              <Image
                src="/assets/Round.png"
                alt="SEO Illustration"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* RIGHT ACCORDION */}
          <div className="space-y-6">
            {accordions.map((item, i) => {
              const isOpen = openIndex === i;

              return (
                <div
                  key={i}
                  className={`pl-5 transition-all duration-300 ${
                    isOpen
                      ? "border-l-2 border-[#3DD47E]"
                      : "border-l-2 border-transparent"
                  }`}
                >
                  {/* TITLE */}
                  <button
                    onClick={() => setOpenIndex(i)}
                    className="text-left w-full"
                  >
                    <h3 className="text-xl sm:text-2xl font-semibold text-white">
                      {item.title}
                    </h3>
                  </button>

                  {/* CONTENT */}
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
  <div className="overflow-hidden space-y-4">
    <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
      {item.description}
    </p>

    <button className="inline-flex items-center rounded-full bg-[#22C55E] px-6 py-2 text-sm font-semibold text-black hover:opacity-90 transition">
      {item.cta}
    </button>
  </div>
</div>

                 
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
