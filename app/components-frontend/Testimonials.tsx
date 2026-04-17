"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { Star } from "lucide-react";

/* ================= CONFIG ================= */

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
  "Python SEO": "Automation, crawling, log-file analysis, NLP, and data-driven SEO using Python.",
  "Tech SEO": "Site architecture, indexing, crawling, rendering, and Core Web Vitals.",
  "Theoretical SEO": "Search engine models, ranking theory, relevance, and authority systems.",
  "On-Page SEO": "Content optimization, internal links, semantics, and structure.",
  "Page Speed": "Performance optimization, CWV, Lighthouse, and loading strategies.",
  UX: "User behavior, engagement signals, conversions, and usability.",
  Marketing: "Growth strategies, branding, funnels, and digital visibility.",
};


/* ================= DATA ================= */

const TESTIMONIALS: Record<string, any[]> = {
  "Python SEO": Array.from({ length: 8 }).map((_, i) => ({
    name: `Python Client ${i + 1}`,
    date: "2024",
    rating: 5,
    text:
      "Holistic SEO transformed our workflow and results. The expertise and depth of understanding is unmatched in the SEO industry.",
  })),
  "Tech SEO": Array.from({ length: 7 }).map((_, i) => ({
    name: `Tech Client ${i + 1}`,
    date: "2024",
    rating: 5,
    text:
      "Technical SEO improvements delivered outstanding results and measurable growth.",
  })),
  "Theoretical SEO": Array.from({ length: 6 }).map((_, i) => ({
    name: `Theory Client ${i + 1}`,
    date: "2024",
    rating: 5,
    text:
      "Exceptional understanding of search engine theory and ranking systems.",
  })),
  "On-Page SEO": Array.from({ length: 6 }).map((_, i) => ({
    name: `On-Page Client ${i + 1}`,
    date: "2024",
    rating: 5,
    text:
      "On-page optimizations improved clarity, structure, and engagement.",
  })),
  "Page Speed": Array.from({ length: 5 }).map((_, i) => ({
    name: `Speed Client ${i + 1}`,
    date: "2024",
    rating: 5,
    text:
      "Core Web Vitals improved significantly with real performance gains.",
  })),
  UX: Array.from({ length: 5 }).map((_, i) => ({
    name: `UX Client ${i + 1}`,
    date: "2024",
    rating: 5,
    text:
      "UX improvements increased conversions and user satisfaction.",
  })),
  Marketing: Array.from({ length: 6 }).map((_, i) => ({
    name: `Marketing Client ${i + 1}`,
    date: "2024",
    rating: 5,
    text:
      "Strategic marketing execution with excellent ROI.",
  })),
};

/* ================= COMPONENT ================= */

export default function TestimonialsSection() {
  const [activeTab, setActiveTab] = useState("Python SEO");
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  



  const items = TESTIMONIALS[activeTab];

  /* Reset on tab change */
  useEffect(() => {
    setActiveIndex(0);
    scrollRef.current?.scrollTo({ left: 0 });
  }, [activeTab]);



  /* Scroll sync */
  const handleScroll = () => {
    const container = scrollRef.current;
    if (!container) return;

    const cards = Array.from(container.children) as HTMLElement[];
    let closest = 0;
    let min = Infinity;

    cards.forEach((card, i) => {
      const dist = Math.abs(card.offsetLeft - container.scrollLeft);
      if (dist < min) {
        min = dist;
        closest = i;
      }
    });

    setActiveIndex(closest);
  };

  const scrollToIndex = (i: number) => {
    const el = scrollRef.current?.children[i] as HTMLElement;
    el?.scrollIntoView({ behavior: "smooth", inline: "start" });
  };

  return (
    <section className="bg-[#0D0D0D] py-24">
      <div className="max-w-[1300px] mx-auto px-4 space-y-12">
        <h2 className="text-4xl font-semibold text-white">
          Testimonials
        </h2>

        {/* TABS */}
{/* TABS */}
<div
  className="
    flex flex-wrap justify-center gap-2 p-2 rounded-2xl w-fit
    bg-[#131313]
    shadow-[0_0_0_1px_rgba(61,212,126,0.15),0_8px_30px_rgba(61,212,126,0.08)] 
  "
>

  {TABS.map((tab) => {
    const isActive = activeTab === tab;

    return (
      // 👇 group is on wrapper so hover anywhere triggers tooltip
      <div key={tab} className="relative group">
        <button
          onClick={() => setActiveTab(tab)}
          className={`px-5 py-2 rounded-full text-sm transition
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

        {/* TOOLTIP (hover on whole tab) */}
        <div
          className="
            pointer-events-none
            absolute left-1/2 -translate-x-1/2 top-12
            w-64
            opacity-0 scale-95
            group-hover:opacity-100 group-hover:scale-100
            transition-all duration-200
            rounded-xl
            bg-[#0B0B0B]
            border border-white/10
            p-3
            text-xs text-gray-400
            shadow-xl
            z-30
          "
        >
          {TAB_TOOLTIPS[tab]}
        </div>
      </div>
    );
  })}
</div>


        {/* CAROUSEL */}
<div
  ref={scrollRef}
  onScroll={handleScroll}
  onMouseDown={(e) => {
    const el = scrollRef.current!;
    (el as any)._isDown = true;
    (el as any)._startX = e.clientX;
    (el as any)._scrollLeft = el.scrollLeft;
    el.style.cursor = 'grabbing';
  }}
  onMouseLeave={() => {
    const el = scrollRef.current!;
    (el as any)._isDown = false;
    el.style.cursor = 'grab';
  }}
  onMouseUp={() => {
    const el = scrollRef.current!;
    (el as any)._isDown = false;
    el.style.cursor = 'grab';
  }}
  onMouseMove={(e) => {
    const el = scrollRef.current!;
    if (!(el as any)._isDown) return;
    e.preventDefault();
    const x = e.clientX;
    const walk = x - (el as any)._startX;
    el.scrollLeft = (el as any)._scrollLeft - walk;
  }}
  className="
    flex gap-6
    overflow-x-auto
    no-scrollbar
    cursor-grab active:cursor-grabbing
    select-none bg-[#0d0d0d]
  "
  style={{ scrollBehavior: 'auto' }}
>
  {items.map((item, i) => (
    <div key={i} className="snap-start">
      <TestimonialCard data={item} />
    </div>
  ))}
</div>



        {/* NAV DOTS */}
        <div className="flex gap-3 pt-6">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollToIndex(i)}
              className={`h-[6px] w-10 rounded-full transition
                ${
                  activeIndex === i
                    ? "bg-white"
                    : "bg-white/30 hover:bg-white/60"
                }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= CARD ================= */

function TestimonialCard({ data }: any) {
  const [open, setOpen] = useState(false);

  return (
    <div className="
      w-[85vw]
      sm:w-[360px]
      md:w-[420px]
      lg:w-[460px]
      shrink-0
      rounded-2xl
      bg-[#0d0d0d]
      p-7
      border border-white/10
      flex flex-col
    ">
      <div className="flex justify-between items-center">
        <div className="flex gap-4">
          <Image
            src="/assets/dp.png"
            alt={data.name}
            width={44}
            height={44}
            className="rounded-full"
          />
          <div>
            <p className="text-white font-semibold">{data.name}</p>
            <p className="text-xs text-gray-500">verified</p>
          </div>
        </div>
        <span className="text-xs text-gray-500">{data.date}</span>
      </div>

      <div className="flex gap-1 mt-4">
        {Array.from({ length: data.rating }).map((_, i) => (
          <Star key={i} size={18} fill="#F5C16C" stroke="#F5C16C" />
        ))}
      </div>

      <p className="mt-4 text-gray-300 text-[15px] leading-relaxed">
        {open ? data.text : `${data.text.slice(0, 120)}...`}
        <button
          onClick={() => setOpen(!open)}
          className="ml-1 text-gray-400 hover:text-white"
        >
          {open ? " Read less" : " Read more"}
        </button>
      </p>

      <div className="mt-auto pt-6 text-sm text-white/70">
        Location
      </div>
    </div>
  );
}