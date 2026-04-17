"use client";

import { useState, useEffect } from "react";
import clsx from "clsx";
import Link from "next/link";
import Navbar from "@/app/components-frontend/navbar";
import Threads from "./Threads"; // Import the new component

const TABS = [
  {
    label: "SEO Strategy",
    heading: "Build Sustainable Organic Growth",
    description: "We help brands grow using technical SEO, semantic content systems, and data-driven optimization designed for long-term visibility.",
  },
  {
    label: "Technical SEO",
    heading: "Search Engines Trust Structure",
    description: "From Core Web Vitals to crawl efficiency, we engineer SEO foundations that scale with your business.",
  },
  {
    label: "Content Systems",
    heading: "Authority Over Volume",
    description: "Semantic clustering and intent-driven content that compounds growth over time.",
  },
  {
    label: "Data Growth",
    heading: "Decisions Backed by Data",
    description: "Every action is tracked, tested, and refined for maximum ROI.",
  },
];

export default function HeroSection() {
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    setExpanded(false);
  }, [active]);

  const data = TABS[active];

  return (
    <section className="relative min-h-screen bg-[#0D0D0D] text-white overflow-hidden">
      <Navbar />

      {/* NEW OGL THREADS BACKGROUND */}
      <div className="absolute inset-0 z-0">
        <Threads 
          amplitude={1.5} 
          distance={0.2} 
          enableMouseInteraction={true} 
          color={[0.23, 0.83, 0.49]} // RGB equivalent of #3DD47E (approx)
        />
      </div>

      {/* GRADIENT OVERLAY to ensure text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-[#0D0D0D] z-1 pointer-events-none" />

      <div className="relative z-10 flex min-h-screen items-center px-4">
        <div className="mx-auto max-w-6xl text-center pt-24">
          
          <div className="inline-flex mb-6 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs text-white/70 backdrop-blur">
            Advanced Global SEO Services
          </div>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-5 tracking-tight hero-glow hero-shine">
            {data.heading}
            <br />
            <span className="hero-glow-accent">
  with Data-Driven SEO
</span>
          </h1>

          <div className={clsx("mx-auto transition-all duration-500", expanded ? "max-w-2xl" : "max-w-md")}>
            <p className={clsx("text-base md:text-lg text-white/80 leading-relaxed", !expanded && "line-clamp-2")}>
              {data.description}
            </p>
            <button onClick={() => setExpanded(!expanded)} className="mt-2 text-xs text-[#3DD47E] hover:underline">
              {expanded ? "Read less" : "Read more"}
            </button>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href="/contact-us" className="rounded-full bg-[#3DD47E] px-8 py-4 text-sm font-bold text-black hover:brightness-110 transition shadow-lg shadow-[#3DD47E]/20">
              Get SEO Consultation
            </Link>
            <Link href="/case-studies" className="rounded-full border border-white/20 px-8 py-4 text-sm font-medium text-white hover:bg-white/5 transition">
              View Case Studies
            </Link>
          </div>

          <div className="mt-16 flex flex-wrap justify-center gap-3">
            {TABS.map((tab, i) => (
              <button
                key={tab.label}
                onClick={() => setActive(i)}
                className={clsx(
                  "rounded-full px-5 py-2.5 text-xs font-semibold transition-all border",
                  active === i 
                    ? "bg-white text-black border-white" 
                    : "bg-transparent text-white/60 border-white/10 hover:border-white/40"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}