"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import LatestWorkIntro from "./components/LatestWorkIntro";

import Navbar from "@/app/components-frontend/navbar";
import Hero from "../components-frontend/hero";
import BarbaHero from "./components/barba-hero";

export default function LatestWorkPage() {
  const [ready, setReady] = useState(false);

  const navRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ready) return;

    // ALWAYS force top
    window.scrollTo({ top: 0 });

    // prevent scroll during intro animation
    document.body.style.overflow = "hidden";

    const tl = gsap.timeline({
      defaults: { ease: "power4.out" },
      onComplete: () => {
        document.body.style.overflow = "auto";
      },
    });

    tl.from(navRef.current, {
      y: -120,
      opacity: 0,
      duration: 0.8,
    })
      .from(
        heroRef.current,
        {
          y: 120,
          opacity: 0,
          duration: 1,
        },
        "-=0.4"
      );
  }, [ready]);

  return (
    <>
      {/* INTRO SCREEN */}
      {!ready && <LatestWorkIntro onComplete={() => setReady(true)} />}

      {/* 🚫 NOTHING RENDERS UNTIL READY */}
      {ready && (
        <>
          <div ref={navRef}>
            <Navbar />
          </div>

          <section
            ref={heroRef}
            className="min-h-screen bg-[#0b0b0b] text-white flex items-center justify-center"
          >
            <BarbaHero />
          </section>

          {/* OTHER SECTIONS */}
          <section className="min-h-screen bg-black text-white flex items-center justify-center">
            Section One
          </section>

          <section className="min-h-screen bg-[#111] text-white flex items-center justify-center">
            Section Two
          </section>
        </>
      )}
    </>
  );
}
