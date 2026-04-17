"use client";

import { useEffect, useRef, useState } from "react";

/* ================= DATA ================= */

const TEAM = [
  {
    name: "Lorem Ipsum",
    role: "Founder",
    description:
      "Sets overarching safari vision, vets new routes, mentors guides, guaranteeing authenticity, safety and enduring company values.",
    email: "info@holistic.com",
  },
  {
    name: "Lorem Ipsum",
    role: "Director & Owner",
    description:
      "Steers strategic growth, forges premier lodge partnerships, and applies guiding expertise to enrich every client itinerary.",
    email: "info@holistic.com",
  },
  {
    name: "Lorem Ipsum",
    role: "Manager",
    description:
      "Orchestrates supplier relations, crafts bespoke luxury itineraries, and supervises operations for seamless guest experiences.",
    email: "info@holistic.com",
  },
  {
    name: "Lorem Ipsum",
    role: "Reservations",
    description:
      "Secures prime availability, handles complex logistics, and designs coastal extensions complementing inland wildlife safaris.",
    email: "info@holistic.com",
  },
  {
    name: "Lorem Ipsum",
    role: "Manager",
    description:
      "Orchestrates supplier relations, crafts bespoke luxury itineraries, and supervises operations for seamless guest experiences.",
    email: "info@holistic.com",
  },
  {
    name: "Lorem Ipsum",
    role: "Reservations",
    description:
      "Secures prime availability, handles complex logistics, and designs coastal extensions complementing inland wildlife safaris.",
    email: "info@holistic.com",
  },
];

/* ================= CONSTANTS ================= */
/* 4 cards guaranteed on tablet → desktop */

const CARD_WIDTH = 280;
const GAP = 24;
const STEP = CARD_WIDTH + GAP;

/* ================= COMPONENT ================= */

export default function TeamSection() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  /* ================= SCROLL ================= */

  const scrollByCard = (dir: "left" | "right") => {
    if (!sliderRef.current) return;

    sliderRef.current.scrollBy({
      left: dir === "left" ? -STEP : STEP,
      behavior: "smooth",
    });
  };

  /* ================= PROGRESS ================= */

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    const updateProgress = () => {
      const maxScroll = slider.scrollWidth - slider.clientWidth;
      const value = maxScroll > 0 ? slider.scrollLeft / maxScroll : 0;
      setProgress(value);
    };

    updateProgress();
    slider.addEventListener("scroll", updateProgress);
    return () => slider.removeEventListener("scroll", updateProgress);
  }, []);

  return (
    <section className="bg-black py-24 px-4 overflow-hidden">
      <div className="max-w-[1400px] mx-auto">

        {/* ================= HEADER ================= */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-semibold text-white">
            Meet Our <span className="text-[#3DD47E]">Team</span>
          </h2>

          <p className="mt-4 text-gray-400 text-sm sm:text-base">
            Get to know the people behind our success. Our dedicated professionals
            bring experience, passion, and creativity to deliver exceptional results.
            <span className="text-[#3DD47E] cursor-pointer"> Read More</span>
          </p>

          <div className="flex justify-center mt-6 gap-2">
            <span className="w-2 h-2 rounded-full bg-[#3DD47E]" />
            <span className="w-10 h-1 rounded-full bg-[#3DD47E]" />
            <span className="w-2 h-2 rounded-full bg-[#3DD47E]" />
          </div>
        </div>

        {/* ================= SLIDER ================= */}
        <div className="relative max-w-[1200px] mx-auto">
          {/* ARROWS */}
          <div className="absolute left-0 -bottom-16 flex gap-3 z-10">
            <button
              onClick={() => scrollByCard("left")}
              className="w-10 h-10 rounded-full border border-white/20 text-white hover:bg-[#3DD47E] hover:text-black transition"
            >
              ←
            </button>
            <button
              onClick={() => scrollByCard("right")}
              className="w-10 h-10 rounded-full bg-[#3DD47E] text-black transition"
            >
              →
            </button>
          </div>

          {/* TRACK */}
          <div
            ref={sliderRef}
            className="
              flex gap-6 overflow-x-auto scroll-smooth
              no-scrollbar pb-4
            "
            style={{ scrollSnapType: "x mandatory" }}
          >
            {TEAM.map((member, index) => (
              <TeamCard key={index} data={member} />
            ))}
          </div>

          {/* ================= PROGRESS BAR ================= */}
          <div className="mt-10 h-[2px] bg-white/20 relative overflow-hidden">
            <div
              className="absolute left-0 top-0 h-full bg-[#3DD47E] transition-[width] duration-200"
              style={{ width: `${progress * 100}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================= CARD ================= */

function TeamCard({ data }: any) {
  return (
    <div
      className="
        flex-shrink-0
        w-[280px]
        h-[420px]
        rounded-2xl
        bg-[#3DD47E]
        overflow-hidden
        shadow-[0_20px_60px_rgba(0,0,0,0.5)]
        scroll-snap-align-start
        group
        relative
      "
    >
      {/* FRONT */}
      <div
        className="
          absolute inset-0
          flex flex-col justify-end
          p-6 text-white
          transition-opacity duration-300
          group-hover:opacity-0
        "
      >
        <h3 className="text-lg font-semibold">{data.name}</h3>
        <p className="text-sm opacity-90">{data.role}</p>
      </div>

      {/* HOVER CONTENT */}
      <div
        className="
          absolute inset-0
          bg-[#3DD47E]
          p-6 text-white
          opacity-0 translate-y-6
          transition-all duration-300
          group-hover:opacity-100
          group-hover:translate-y-0
          flex flex-col
        "
      >
        <h3 className="text-lg font-semibold mb-2">{data.name}</h3>
        <p className="text-sm font-medium mb-3">{data.role}</p>

        <p className="text-sm leading-relaxed opacity-95 mb-6">
          <strong>Role:</strong> {data.description}
        </p>

        <p className="text-sm mt-auto">
          <strong>Contact:</strong><br />
          {data.email}
        </p>
      </div>
    </div>
  );
}
