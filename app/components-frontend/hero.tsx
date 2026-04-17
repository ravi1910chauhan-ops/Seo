"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Navbar from "@/app/components-frontend/navbar";

/* =========================
   IMAGE SET
========================= */
const IMAGES = [
  "/caraousol/1.png",
  "/caraousol/2.png",
  "/caraousol/3.png",
  "/caraousol/4.png",
  "/caraousol/5.png",
];

/* =========================
   HERO
========================= */
export default function Hero() {
  return (
    <section className="relative h-[100svh] bg-[#0B0F0E] text-white overflow-hidden">
      <Navbar />

      {/* Ambient glow */}
      <div className="absolute -top-32 -left-32 h-96 w-96 bg-emerald-500/20 blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-96 w-96 bg-emerald-400/10 blur-[120px]" />

      <div className="relative h-[calc(100svh-80px)] max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

        {/* ================= LEFT ================= */}
        <div>
          <h1 className="text-4xl sm:text-5xl font-semibold leading-tight">
            Holistic SEO That Grows{" "}
            <span className="shiny-text">
              Traffic, Trust & Revenue
            </span>
          </h1>

          <p className="mt-6 text-gray-400 max-w-md text-sm sm:text-base leading-relaxed">
            We build search-first digital ecosystems that align SEO, UX,
            performance, and content for long-term growth.
          </p>

          <button className="mt-8 rounded-md bg-emerald-500 px-6 py-3 text-sm font-medium text-black
            shadow-[0_0_35px_rgba(16,185,129,0.6)] hover:scale-105 transition">
            Get SEO Strategy
          </button>
        </div>

        {/* ================= RIGHT ================= */}
        <div className="flex flex-col gap-6">
          {/* Top large */}
          <ScrollBox height="h-[180px]" />

          {/* Bottom two */}
          <div className="grid grid-cols-2 gap-6">
            <ScrollBox height="h-[200px]" />
            <ScrollBox height="h-[200px]" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================
   SCROLLABLE IMAGE BOX
========================= */
function ScrollBox({ height }: { height: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const imageWidth = 280; // must match image card width
    const interval = 5000; // 5 seconds

    const id = setInterval(() => {
      // smooth auto swipe
      el.scrollBy({
        left: imageWidth,
        behavior: "smooth",
      });

      // seamless loop
      if (el.scrollLeft >= el.scrollWidth / 2) {
        el.scrollLeft -= el.scrollWidth / 2;
      }
    }, interval);

    return () => clearInterval(id);
  }, []);

  return (
    <div
      ref={ref}
      className={`relative ${height} overflow-x-scroll overflow-y-hidden
      rounded-3xl bg-white/5
      shadow-[0_0_40px_rgba(0,0,0,0.6)]
      scrollbar-hide`}
    >
      <div className="flex gap-4 h-full items-center px-4 w-max">
        {[...IMAGES, ...IMAGES].map((src, i) => (
          <div
            key={i}
            className="relative h-[160px] w-[280px] shrink-0 overflow-hidden rounded-xl"
          >
            <Image
              src={src}
              alt=""
              fill
              className="object-cover hover:scale-110 transition-transform duration-700"
              priority={i < 2}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

