"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "./navbar";

/* ---------------- CONTENT ---------------- */

const HEADINGS = [
  "Holistic SEO That Builds Authority",
  "SEO + UX + Performance Growth",
  "Content-Driven Digital Strategy",
  "Data-Backed Marketing Systems",
];

const CARDS = [
  "Semantic SEO & NLP",
  "AI Content Strategy",
  "Technical SEO Audits",
  "Search Intent Mapping",
  "Core Web Vitals",
  "Topical Authority SEO",
  "Conversion UX",
  "Page Speed Optimization",
];

/* ---------------- COMPONENT ---------------- */

export default function HeroSection() {
  const [activeHeading, setActiveHeading] = useState(0);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveHeading((p) => (p + 1) % HEADINGS.length);
    }, 3600);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen w-screen overflow-hidden bg-black text-white">
      {/* ================= BACKGROUND DECOR ================= */}

      <Navbar /> 
      
      <svg
        className="pointer-events-none absolute -top-40 -left-40 opacity-10"
        width="700"
        height="700"
        viewBox="0 0 700 700"
      >
        <circle
          cx="350"
          cy="350"
          r="320"
          stroke="#3DD47E"
          strokeWidth="1"
          fill="none"
        />
      </svg>

      {/* ================= LAYOUT ================= */}
      <div className="relative z-10 flex h-full w-full">
        {/* ================= LEFT ================= */}
        <div className="relative z-30 flex w-full lg:w-1/2 flex-col justify-center px-6 lg:pl-20 lg:pr-16">
          {/* Heading */}
          <div className="relative mb-6 h-[140px]">
            <h1 className="text-[40px] sm:text-[48px] lg:text-[56px] font-semibold leading-tight">
              <span
                key={activeHeading}
                className="absolute left-0 top-0 animate-heading-safe"
              >
                {HEADINGS[activeHeading]}
              </span>
            </h1>
          </div>

          {/* Paragraph */}
          <p className="max-w-xl text-sm sm:text-base leading-relaxed text-gray-400">
            We build sustainable digital growth by aligning SEO, user experience,
            performance, and content into one long-term strategy
            {expanded && (
              <>
                {" "}
                that compounds over time, builds trust, and converts organic
                traffic into real business results.
              </>
            )}
            <button
              onClick={() => setExpanded(!expanded)}
              className="ml-2 text-[#3DD47E] font-medium hover:underline"
            >
              {expanded ? "Read less" : "Read more"}
            </button>
          </p>

          {/* CTA */}
          <Link
            href="/contact-us"
            className="
              mt-8 inline-flex w-fit rounded-full
              bg-[#3DD47E] px-8 py-4
              font-semibold text-black
              shadow-[0_0_35px_rgba(61,212,126,0.5)]
              hover:shadow-[0_0_55px_rgba(61,212,126,0.7)]
              transition-all
            "
          >
            Get Free Strategy
          </Link>
        </div>

        {/* ================= RIGHT (DESKTOP ONLY) ================= */}
        <div className="relative hidden lg:block w-1/2 overflow-hidden">
          {/* Soft depth fade */}
          <div
            className="
              pointer-events-none
              absolute top-0 left-0
              h-full w-1/3
              bg-gradient-to-r
              from-black
              via-black/60
              to-black/0
            "
          />

          {/* ROW 1 */}
          <div className="absolute top-[28%] w-full">
            <div className="marquee-row animate-carousel-left">
              {[...CARDS, ...CARDS].map((item, i) => (
                <Card key={`r1-${i}`} title={item} />
              ))}
            </div>
          </div>

          {/* ROW 2 */}
          <div className="absolute top-[58%] w-full">
            <div className="marquee-row animate-carousel-right opacity-90">
              {[...CARDS, ...CARDS].map((item, i) => (
                <Card key={`r2-${i}`} title={item} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- CARD ---------------- */

function Card({ title }: { title: string }) {
  return (
    <div
      className="
        card-item
        h-56 w-56
        shrink-0
        rounded-3xl
        border border-white/10
        bg-white/5
        backdrop-blur-sm
        flex items-center justify-center
        text-center text-sm font-medium
        text-white
      "
    >
      {title}
    </div>
  );
}
