"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

/* ---------------- CONFIG ---------------- */
const ITEMS_PER_PAGE = 9;

const BLOG_IMAGES = [
  "/assets/blogs/1.png",
  "/assets/blogs/2.png",
  "/assets/blogs/3.png",
  "/assets/blogs/4.png",
  "/assets/blogs/5.png",
  "/assets/blogs/6.png",
  "/assets/blogs/7.png",
  "/assets/blogs/8.png",
  "/assets/blogs/9.png",
];

/* ---------------- TABS ---------------- */
const TABS = [
  { key: "python", label: "Python SEO", tooltip: "SEO automation, crawling, and data analysis using Python." },
  { key: "theoretical", label: "Theoretical SEO", tooltip: "Search engine theory, algorithms, and ranking models." },
  { key: "onpage", label: "On-Page SEO", tooltip: "Content, internal links, metadata, and structure." },
  { key: "pagespeed", label: "Page Speed", tooltip: "Core Web Vitals and performance optimization." },
  { key: "ux", label: "UX", tooltip: "User behavior, engagement, and conversions." },
  { key: "marketing", label: "Marketing", tooltip: "Growth strategies and digital branding." },
];

/* ---------------- STATIC BLOG TITLES ---------------- */
const BLOGS: Record<string, { title: string }[]> = {
  python: [
    "Extractive Text Summarization via BERT and Python",
    "NLTK WordNet: Synonyms and Antonyms with Python",
    "NLTK Stemming Words: How to Stem with NLTK?",
    "NLTK Lemmatization: How to Lemmatize Words?",
    "NLTK Tokenize: Words and Sentences",
    "Topic Modeling and Visualization with BERTopic",
    "Archive Web Pages and Websites in Bulk with Python",
    "Translate a Website with Pandas DataFrame",
    "Automating SEO Crawlers with Python",
    "Entity Extraction using NLP",
    "Log File Analysis for SEO",
    "SERP Scraping and Analysis",
  ].map((title) => ({ title })),

  theoretical: Array.from({ length: 15 }).map((_, i) => ({
    title: `Search Engine Theory Insight ${i + 1}`,
  })),

  onpage: Array.from({ length: 14 }).map((_, i) => ({
    title: `On-Page SEO Strategy ${i + 1}`,
  })),

  pagespeed: Array.from({ length: 11 }).map((_, i) => ({
    title: `Page Speed Optimization Technique ${i + 1}`,
  })),

  ux: Array.from({ length: 13 }).map((_, i) => ({
    title: `UX Optimization Insight ${i + 1}`,
  })),

  marketing: Array.from({ length: 12 }).map((_, i) => ({
    title: `Marketing Case Study ${i + 1}`,
  })),
};

/* ---------------- UTILS ---------------- */
function shuffle<T>(array: T[]) {
  return [...array].sort(() => Math.random() - 0.5);
}

function shuffleBlogsWithImages(items: { title: string }[]) {
  const withImages = items.map((item, index) => ({
    ...item,
    image: BLOG_IMAGES[index % BLOG_IMAGES.length],
  }));

  return shuffle(withImages);
}

/* ---------------- COMPONENT ---------------- */
export default function BlogsSection() {
  const [activeTab, setActiveTab] = useState("python");
  const [currentPage, setCurrentPage] = useState(1);
  const [blogs, setBlogs] = useState<{ title: string; image: string }[]>([]);

  /* Shuffle blogs + images together on tab change */
  useEffect(() => {
    const shuffled = shuffleBlogsWithImages(BLOGS[activeTab]);
    setBlogs(shuffled);
    setCurrentPage(1);
  }, [activeTab]);

  const totalPages = Math.ceil(blogs.length / ITEMS_PER_PAGE);

  const paginatedBlogs = blogs.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <section className="bg-[#0D0D0D] py-16 sm:py-24">
      <div className="container px-3 space-y-10 sm:space-y-14">

        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <h2 className="text-[22px] sm:text-3xl md:text-4xl font-semibold text-white">
            Tips, Trends, and Case Studies
          </h2>
          <p className="text-gray-400 text-[13px] sm:text-[15px] leading-relaxed">
            Explore a mix of practical advice, current trends, and detailed success stories.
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
                    onClick={() => setActiveTab(tab.key)}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-[11px] sm:text-sm font-medium transition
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

                  <div className="absolute left-1/2 -translate-x-1/2 top-11 w-56 scale-0 group-hover:scale-100 transition
                                  rounded-lg bg-[#0B0B0B] border border-white/10 p-3 text-xs text-gray-400 shadow-xl z-20">
                    {tab.tooltip}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* BLOG GRID */}
        <div className="bg-[#131313] rounded-2xl sm:rounded-3xl p-3 sm:p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {paginatedBlogs.map((item, i) => (
              <Link
                key={i}
                href={`/NLTK-Lemmatization`} // or your route
                className="block"
              >
                <div className="space-y-3 cursor-pointer transition hover:scale-[1.02]">

                  {/* Image */}
                  <div className="relative h-[220px] sm:h-[260px] rounded-xl overflow-hidden bg-[#1C1C1C]">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      draggable={false}
                      className="object-cover select-none"
                    />
                  </div>

                  {/* Title */}
                  <p className="text-white text-[18px] sm:text-[20px] lg:text-[22px] leading-snug">
                    {item.title}
                  </p>

                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* PAGINATION */}
        <div className="flex justify-center items-center gap-4 pt-4">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
            className="px-5 py-2 rounded-full border border-white/20 text-white text-sm disabled:opacity-40"
          >
            ← Prev
          </button>

          <span className="text-sm text-gray-400">
            Page {currentPage} of {totalPages}
          </span>

          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => p + 1)}
            className="px-5 py-2 rounded-full border border-white/20 text-white text-sm disabled:opacity-40"
          >
            Next →
          </button>
        </div>

      </div>
    </section>
  );
}
