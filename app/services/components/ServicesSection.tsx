"use client";

import { useState, useRef, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import Link from "next/link";
import SizePlaceholder from "./sizeplaceholder";


import "swiper/css";
import "swiper/css/pagination";

/* ================= TABS ================= */
const TABS = [
  "Python SEO",
  "TechSEO",
  "Theoretical SEO",
  "On-Page SEO",
  "PageSpeed",
  "UX",
  "Marketing",
];

/* ================= SERVICES (DEMO DATA) ================= */
const SERVICES_BY_TAB: Record<
  string,
  {
    id: string;
    title: string;
    subtitle: string;
    points: string[];
  }[]
> = {
  "Python SEO": [
    {
      id: "01-1",
      title: "SEO Automation",
      subtitle: "// PYTHON SEO",
      points: [
        "AUTOMATED TASKS",
        "SCRIPT BASED SEO",
        "SCALABLE WORKFLOWS",
        "DATA HANDLING",
        "PROCESS OPTIMIZATION",
      ],
    },
    {
      id: "01-2",
      title: "SERP Data Collection",
      subtitle: "// SEARCH DATA",
      points: [
        "SERP SCRAPING",
        "QUERY DATA",
        "RESULT ANALYSIS",
        "RANK DATA",
        "AUTOMATION",
      ],
    },
    {
      id: "01-3",
      title: "Log File Analysis",
      subtitle: "// LOG FILES",
      points: [
        "CRAWL DATA",
        "BOT ACTIVITY",
        "SERVER LOGS",
        "INDEX SIGNALS",
        "SEO INSIGHTS",
      ],
    },
    {
      id: "01-4",
      title: "SEO Data Processing",
      subtitle: "// DATA",
      points: [
        "DATA CLEANING",
        "ANALYSIS",
        "SEO METRICS",
        "PATTERNS",
        "INSIGHTS",
      ],
    },
    {
      id: "01-5",
      title: "Custom SEO Tools",
      subtitle: "// TOOLING",
      points: [
        "CUSTOM SCRIPTS",
        "SEO UTILITIES",
        "WORKFLOW SUPPORT",
        "AUTOMATION",
        "SCALABILITY",
      ],
    },
  ],

  TechSEO: [
    {
      id: "02-1",
      title: "Crawlability",
      subtitle: "// TECH SEO",
      points: [
        "CRAWL PATHS",
        "INDEX ACCESS",
        "ROBOTS CONTROL",
        "SITEMAPS",
        "CRAWL FLOW",
      ],
    },
    {
      id: "02-2",
      title: "Indexation",
      subtitle: "// SEARCH ENGINES",
      points: [
        "INDEX SIGNALS",
        "CANONICALS",
        "NOINDEX",
        "DUPLICATION",
        "CONTROL",
      ],
    },
    {
      id: "02-3",
      title: "Site Architecture",
      subtitle: "// STRUCTURE",
      points: [
        "INTERNAL LINKS",
        "URL STRUCTURE",
        "CONTENT HIERARCHY",
        "DISCOVERY",
        "CRAWL EFFICIENCY",
      ],
    },
    {
      id: "02-4",
      title: "Structured Data",
      subtitle: "// SCHEMA",
      points: [
        "JSON-LD",
        "ENTITY MARKUP",
        "RICH RESULTS",
        "MEANING",
        "CONTEXT",
      ],
    },
    {
      id: "02-5",
      title: "Technical Audits",
      subtitle: "// ANALYSIS",
      points: [
        "ERROR CHECKS",
        "TECH ISSUES",
        "SEO HEALTH",
        "DIAGNOSIS",
        "FIXES",
      ],
    },
  ],

  "Theoretical SEO": [
    {
      id: "03-1",
      title: "Search Intent",
      subtitle: "// THEORY",
      points: [
        "USER INTENT",
        "QUERY MEANING",
        "SATISFACTION",
        "RELEVANCE",
        "EXPECTATIONS",
      ],
    },
    {
      id: "03-2",
      title: "Topical Authority",
      subtitle: "// TOPICS",
      points: [
        "TOPIC DEPTH",
        "CONTENT NETWORKS",
        "ENTITY COVERAGE",
        "CONSISTENCY",
        "AUTHORITY",
      ],
    },
    {
      id: "03-3",
      title: "Entity SEO",
      subtitle: "// ENTITIES",
      points: [
        "ENTITIES",
        "RELATIONSHIPS",
        "CONTEXT",
        "MEANING",
        "UNDERSTANDING",
      ],
    },
    {
      id: "03-4",
      title: "Search Algorithms",
      subtitle: "// SYSTEMS",
      points: [
        "RANKING LOGIC",
        "SIGNALS",
        "EVALUATION",
        "RELEVANCE",
        "SCORING",
      ],
    },
    {
      id: "03-5",
      title: "Information Retrieval",
      subtitle: "// IR MODELS",
      points: [
        "DOCUMENT MATCHING",
        "QUERY PROCESSING",
        "SCORING MODELS",
        "SEMANTICS",
        "THEORY",
      ],
    },
  ],

  "On-Page SEO": [
    {
      id: "04-1",
      title: "Content Structure",
      subtitle: "// ON PAGE",
      points: [
        "HEADINGS",
        "CONTENT FLOW",
        "SEMANTIC HTML",
        "READABILITY",
        "CONTEXT",
      ],
    },
    {
      id: "04-2",
      title: "Internal Linking",
      subtitle: "// LINKS",
      points: [
        "ANCHOR TEXT",
        "LINK FLOW",
        "TOPIC CONNECTIONS",
        "CRAWL PATHS",
        "PRIORITY",
      ],
    },
    {
      id: "04-3",
      title: "Meta Optimization",
      subtitle: "// META",
      points: [
        "TITLE TAGS",
        "DESCRIPTIONS",
        "CTR",
        "RELEVANCE",
        "SNIPPETS",
      ],
    },
    {
      id: "04-4",
      title: "Semantic HTML",
      subtitle: "// SEMANTICS",
      points: [
        "HTML TAGS",
        "MEANING",
        "ACCESSIBILITY",
        "STRUCTURE",
        "SIGNALS",
      ],
    },
    {
      id: "04-5",
      title: "Content Alignment",
      subtitle: "// UX",
      points: [
        "USER EXPECTATION",
        "SATISFACTION",
        "ENGAGEMENT",
        "CLARITY",
        "USABILITY",
      ],
    },
  ],

  PageSpeed: [
    {
      id: "05-1",
      title: "Page Load Speed",
      subtitle: "// PERFORMANCE",
      points: [
        "LOAD TIME",
        "RENDERING",
        "CRITICAL PATH",
        "OPTIMIZATION",
        "EFFICIENCY",
      ],
    },
    {
      id: "05-2",
      title: "Core Web Vitals",
      subtitle: "// CWV",
      points: [
        "LCP",
        "CLS",
        "INP",
        "REAL USER DATA",
        "STABILITY",
      ],
    },
    {
      id: "05-3",
      title: "JavaScript Performance",
      subtitle: "// JS",
      points: [
        "EXECUTION TIME",
        "BUNDLE SIZE",
        "RENDER BLOCKING",
        "OPTIMIZATION",
        "EFFICIENCY",
      ],
    },
    {
      id: "05-4",
      title: "Asset Optimization",
      subtitle: "// ASSETS",
      points: [
        "IMAGE FORMATS",
        "COMPRESSION",
        "LAZY LOADING",
        "DELIVERY",
        "OPTIMIZATION",
      ],
    },
    {
      id: "05-5",
      title: "Performance Monitoring",
      subtitle: "// MONITORING",
      points: [
        "FIELD DATA",
        "LAB DATA",
        "TRACKING",
        "METRICS",
        "ANALYSIS",
      ],
    },
  ],

  UX: [
    {
      id: "06-1",
      title: "User Experience Signals",
      subtitle: "// UX",
      points: [
        "SATISFACTION",
        "ENGAGEMENT",
        "INTERACTION",
        "BEHAVIOR",
        "USABILITY",
      ],
    },
    {
      id: "06-2",
      title: "Content Readability",
      subtitle: "// CONTENT",
      points: [
        "CLARITY",
        "SCANNABILITY",
        "STRUCTURE",
        "FLOW",
        "UNDERSTANDING",
      ],
    },
    {
      id: "06-3",
      title: "Navigation Design",
      subtitle: "// NAVIGATION",
      points: [
        "USER FLOW",
        "DISCOVERY",
        "HIERARCHY",
        "CLARITY",
        "ACCESS",
      ],
    },
    {
      id: "06-4",
      title: "Interaction Design",
      subtitle: "// INTERACTION",
      points: [
        "FEEDBACK",
        "RESPONSIVENESS",
        "INTENT",
        "CONTROL",
        "USABILITY",
      ],
    },
    {
      id: "06-5",
      title: "UX Consistency",
      subtitle: "// CONSISTENCY",
      points: [
        "DESIGN PATTERNS",
        "EXPECTATIONS",
        "COHERENCE",
        "TRUST",
        "EXPERIENCE",
      ],
    },
  ],

  Marketing: [
    {
      id: "07-1",
      title: "Content Marketing",
      subtitle: "// MARKETING",
      points: [
        "CONTENT STRATEGY",
        "AUDIENCE",
        "DISTRIBUTION",
        "VALUE",
        "ENGAGEMENT",
      ],
    },
    {
      id: "07-2",
      title: "Brand Signals",
      subtitle: "// BRAND",
      points: [
        "TRUST",
        "CONSISTENCY",
        "VISIBILITY",
        "AUTHORITY",
        "RECOGNITION",
      ],
    },
    {
      id: "07-3",
      title: "Search Demand",
      subtitle: "// DEMAND",
      points: [
        "QUERY ANALYSIS",
        "USER NEEDS",
        "INTENT",
        "OPPORTUNITIES",
        "INSIGHTS",
      ],
    },
    {
      id: "07-4",
      title: "Content Distribution",
      subtitle: "// DISTRIBUTION",
      points: [
        "CHANNELS",
        "VISIBILITY",
        "REACH",
        "ENGAGEMENT",
        "AWARENESS",
      ],
    },
    {
      id: "07-5",
      title: "Performance Analysis",
      subtitle: "// ANALYTICS",
      points: [
        "METRICS",
        "INSIGHTS",
        "TRACKING",
        "EVALUATION",
        "IMPROVEMENT",
      ],
    },
  ],
};

/* ================= COMPONENT ================= */
export default function ServicesSection() {
  const [activeTab, setActiveTab] = useState(0);
  const [activeService, setActiveService] = useState(0);

  const tabsRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  const currentServices = SERVICES_BY_TAB[TABS[activeTab]];

  useEffect(() => {
    setActiveService(0);
  }, [activeTab]);

  useEffect(() => {
    const tabs = tabsRef.current;
    const line = lineRef.current;
    if (!tabs || !line) return;

    const onScroll = () => {
      const progress =
        tabs.scrollLeft / (tabs.scrollWidth - tabs.clientWidth);
      line.style.transform = `scaleX(${progress || 0})`;
    };

    tabs.addEventListener("scroll", onScroll);
    return () => tabs.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="bg-[#0D0D0D] text-white py-15">
      <div className="max-w-[1300px] mx-auto px-6">
        <h2 className="text-5xl font-bold mb-10">SERVICES</h2>

        {/* TABS */}
        <div className="mb-14">
          <div
            ref={tabsRef}
            className="flex gap-14 overflow-x-auto no-scrollbar text-lg"
          >
            {TABS.map((tab, i) => (
              <button
                key={tab}
                onClick={() => setActiveTab(i)}
                className={`whitespace-nowrap transition-colors ${
                  activeTab === i
                    ? "text-white"
                    : "text-white/60 hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="mt-3 h-[2px] bg-white/20 overflow-hidden">
            <div
              ref={lineRef}
              className="h-full bg-white origin-left scale-x-0 transition-transform"
            />
          </div>
        </div>

        {/* DESKTOP */}
        <div className="hidden lg:flex border-t border-b border-r border-white/20">
          {currentServices.map((service, i) => {
            const isActive = i === activeService;

            return (
              <div
  key={service.id}
  onMouseEnter={() => setActiveService(i)}
  className={`border-l border-white/20 transition-[width] duration-500 ${
    isActive ? "w-[420px]" : "w-[220px]"
  } h-[520px] overflow-hidden`}
>

                <div className="p-6 flex justify-between text-sm text-white/60">
                  <span className="font-mono">{service.id}</span>
                  {isActive && (
                    <span className="text-[#3DD47E] font-mono">
                      {service.subtitle}
                    </span>
                  )}
                </div>

                <div className="p-6">
                  <h3
                    className={`text-xl font-semibold mb-5 ${
                      isActive ? "text-[#3DD47E]" : "text-white"
                    }`}
                  >
                    {service.title}
                  </h3>

                  {/* DETAILS */}
                  <div
                    className={`transition-all duration-300 ${
                      isActive
                        ? "opacity-100 max-h-[500px]"
                        : "opacity-0 max-h-0 overflow-hidden"
                    }`}
                  >
                    <ul className="space-y-2 text-sm font-mono text-white/80 mb-5">
                      {service.points.map((p) => (
                        <li key={p}>/ {p}</li>
                      ))}
                    </ul>

                    <SizePlaceholder href="/NLTK-Lemmatization" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* MOBILE */}
        <div className="lg:hidden">
          <Swiper
            modules={[Pagination]}
            pagination={{ clickable: true }}
            spaceBetween={20}
            slidesPerView={1}
          >
            {currentServices.map((service) => (
              <SwiperSlide key={service.id}>
                <div className="border border-white/20 rounded-xl p-6">
                  <div className="flex justify-between text-sm text-white/60 mb-4">
                    <span className="font-mono">{service.id}</span>
                    <span className="text-[#3DD47E] font-mono">
                      {service.subtitle}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-[#3DD47E] mb-4">
                    {service.title}
                  </h3>

                  <ul className="space-y-2 text-sm font-mono text-white/80 mb-5">
                    {service.points.map((p) => (
                      <li key={p}>/ {p}</li>
                    ))}
                  </ul>

                  <SizePlaceholder href="/NLTK-Lemmatization" />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
