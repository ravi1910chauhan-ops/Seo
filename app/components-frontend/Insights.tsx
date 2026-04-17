"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const TABS = [
  { key: "python", label: "Python SEO", tooltip: "SEO automation, crawling, and data analysis using Python." },
  { key: "theoretical", label: "Theoretical SEO", tooltip: "Search engine theory, algorithms, and ranking models." },
  { key: "onpage", label: "On-Page SEO", tooltip: "Content, internal links, metadata, and structure." },
  { key: "pagespeed", label: "Page Speed", tooltip: "Core Web Vitals and performance optimization." },
  { key: "ux", label: "UX", tooltip: "User behavior, engagement, and conversions." },
  { key: "marketing", label: "Marketing", tooltip: "Growth strategies and digital branding." },
];

const CONTENT: Record<string, { title: string; image?: string }[]> = {
  python: [
    { title: "Extractive Summarization with BERT Extractive Summarizer", image: "/cards/1.png" },
    { title: "NLTK and Python WordNet: Find Synonyms and Antonyms with Python", image: "/cards/2.png" },
    { title: "NLTK Lemmatization: How to Lemmatize Words with NLTK?", image: "/cards/3.png" },
    { title: "NLTK Stemming Words: How to Stem with NLTK?", image: "/cards/4.png" },
    { title: "Python SEO Crawlers for Large Sites" },
    { title: "Automating SERP Analysis" },
    { title: "Entity Extraction using NLP" },
    { title: "Log File Analysis with Python" },
  ],

  theoretical: Array.from({ length: 8 }).map((_, i) => ({ title: `Search Engine Theory Insight ${i + 1}` })),
  onpage: Array.from({ length: 8 }).map((_, i) => ({ title: `On-Page SEO Strategy ${i + 1}` })),
  pagespeed: Array.from({ length: 8 }).map((_, i) => ({ title: `Page Speed Optimization Tip ${i + 1}` })),
  ux: Array.from({ length: 8 }).map((_, i) => ({ title: `UX Optimization Insight ${i + 1}` })),
  marketing: Array.from({ length: 8 }).map((_, i) => ({ title: `Marketing Case Study ${i + 1}` })),
};

export default function InsightsSection() {
  const [activeTab, setActiveTab] = useState("python");
  const [visibleCount, setVisibleCount] = useState(4);

  const items = CONTENT[activeTab].slice(0, visibleCount);

  return (
    <section className="bg-[#0D0D0D] py-16 sm:py-24">
      <div className="container space-y-10 sm:space-y-14 px-3">

        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <h2 className="text-[22px] sm:text-3xl md:text-4xl font-semibold text-white">
            Tips, Trends, and Case Studies
          </h2>
          <p className="text-gray-400 text-[13px] sm:text-[15px] leading-relaxed">
            Practical SEO insights, trends, and real-world experiments that
            explain what works and why.
          </p>
        </div>

        {/* TABS */}
        <div className="flex justify-center">
<div
  className="
    flex flex-wrap justify-center gap-2 p-2 rounded-2xl
    bg-[#131313]
    shadow-[0_0_0_1px_rgba(61,212,126,0.15),0_8px_30px_rgba(61,212,126,0.08)]
  "
>


            {TABS.map((tab) => {
              const isActive = tab.key === activeTab;

              return (
                <div key={tab.key} className="relative group">
                  <button
                    onClick={() => {
                      setActiveTab(tab.key);
                      setVisibleCount(4);
                    }}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-full
                      text-[11px] sm:text-sm font-medium transition
                      ${isActive ? "bg-[#3DD47E] text-black" : "text-gray-300 hover:text-white"}
                    `}
                  >
                    {tab.label}
                    <span
                      className={`w-4 h-4 rounded-full border flex items-center justify-center text-[9px]
                        ${isActive ? "border-black text-black" : "border-gray-500 text-gray-400"}
                      `}
                    >
                      i
                    </span>
                  </button>

                  {/* Tooltip */}
                  <div className="absolute left-1/2 -translate-x-1/2 top-11 w-56 scale-0
                                  group-hover:scale-100 transition-transform origin-top
                                  rounded-lg bg-[#0B0B0B] border border-white/10
                                  p-3 text-xs text-gray-400 shadow-xl z-20">
                    {tab.tooltip}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* CARD WRAPPER */}
<div className="bg-[#131313] rounded-2xl sm:rounded-3xl p-3 sm:p-6">
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
    {items.map((item, i) => (
      <Link
        key={i}
        href="/NLTK-Lemmatization"
        className="block"
      >
        <div className="space-y-3 cursor-pointer hover:scale-[1.02] transition">

          {/* Image */}
          <div className="relative h-[240px] sm:h-[320px] rounded-xl overflow-hidden bg-[#1C1C1C]">
            <Image
              src={item.image ?? "/placeholder.png"}
              alt={item.title}
              fill
              className="object-cover"
            />
          </div>

          {/* Text */}
          <p
            className="
              text-white
              text-[20px]
              sm:text-[22px]
              lg:text-[24px]
              leading-snug
            "
          >
            {item.title}
          </p>

        </div>
      </Link>
    ))}
  </div>
</div>


        {/* LOAD MORE */}
        {visibleCount < CONTENT[activeTab].length && (
          <div className="flex justify-center pt-2 sm:pt-4">
            <button
              onClick={() => setVisibleCount((c) => c + 4)}
              className="rounded-full bg-[#3DD47E]
                         px-6 sm:px-8 py-2.5 sm:py-3
                         text-xs sm:text-sm font-semibold text-black
                         hover:opacity-90 transition"
            >
              View More
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
