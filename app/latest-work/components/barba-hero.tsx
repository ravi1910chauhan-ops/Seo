"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "@/app/components-frontend/navbar";

gsap.registerPlugin(ScrollTrigger);

/* =========================
   MARVEL LETTER ANIMATION
========================= */
function AnimatedText({
  text,
  delay = 0,
}: {
  text: string;
  delay?: number;
}) {
  return (
    <span className="inline-block">
      {text.split("").map((char, i) => (
        <span
          key={i}
          className="inline-block opacity-0 animate-marvel-letter"
          style={{ animationDelay: `${delay + i * 60}ms` }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  );
}

/* =========================
   TYPEWRITER EFFECT
========================= */
function typeTitle(el: HTMLElement, text: string) {
  el.innerHTML = "";

  text.split("").forEach((char, i) => {
    const span = document.createElement("span");
    span.textContent = char;
    span.style.opacity = "0";
    el.appendChild(span);

    gsap.to(span, {
      opacity: 1,
      delay: i * 0.05,
      duration: 0.25,
      ease: "power2.out",
    });
  });
}

/* =========================
   DESKTOP HERO
========================= */
function DesktopHero({
  imageLoaded,
  setImageLoaded,
}: any) {
  const titleWrapRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const paraRef = useRef<HTMLParagraphElement>(null);
  const btnRef = useRef<HTMLDivElement>(null);
  const nextSectionRef = useRef<HTMLDivElement>(null);
  const nextTitleRef = useRef<HTMLHeadingElement>(null);

  /* ENTRY ANIMATION */
  useEffect(() => {
    if (!imageLoaded) return;

    gsap
      .timeline({ defaults: { ease: "power4.out" } })
      .to(headingRef.current, { opacity: 1, duration: 0.01 })
      .from(paraRef.current, { y: 40, opacity: 0, duration: 0.8 }, "-=0.3")
      .from(btnRef.current, { y: 20, opacity: 0, duration: 0.6 }, "-=0.4");
  }, [imageLoaded]);

  /* SHARED ELEMENT SCROLL HANDOFF */
  useEffect(() => {
    if (
      !imageLoaded ||
      !titleWrapRef.current ||
      !nextTitleRef.current ||
      !nextSectionRef.current
    )
      return;

    const heroTitle = titleWrapRef.current;
    const nextTitle = nextTitleRef.current;

    gsap.timeline({
      scrollTrigger: {
        trigger: heroTitle,
        start: "top 40%",
        endTrigger: nextSectionRef.current,
        end: "top 45%",
        scrub: true,
      },
    }).to(heroTitle, {
      y: () => {
        const heroRect = heroTitle.getBoundingClientRect();
        const nextRect = nextTitle.getBoundingClientRect();
        return nextRect.top - heroRect.top;
      },
      scale: 0.6,
      opacity: 0,
      ease: "power3.inOut",
    });

    ScrollTrigger.create({
      trigger: nextSectionRef.current,
      start: "top 45%",
      once: true,
      onEnter: () => {
        gsap.to(nextTitle, { opacity: 1, duration: 0.2 });
        typeTitle(nextTitle, "Latest Work");
      },
    });
  }, [imageLoaded]);

  return (
    <>
      {/* HERO */}
      <section className="hidden md:block relative w-full h-[90vh] bg-[#0b0b0b] text-white overflow-hidden">
        <Navbar />

        <Image
          src="/assets/hero-bg.svg"
          alt="Creative Digital Marketing Illustration"
          width={2400}
          height={1200}
          priority
          onLoadingComplete={() => setImageLoaded(true)}
          className={`
            w-full h-auto
            select-none pointer-events-none
            transition-all duration-1000 ease-out
            ${imageLoaded ? "opacity-100 scale-100" : "opacity-0 scale-105"}
          `}
        />

        <div className="absolute inset-0 z-20 flex justify-center items-start">
          <div className="w-full px-4">
            <div
              className={`
                text-center transition-all duration-1000 ease-out
                ${
                  imageLoaded
                    ? "opacity-100 translate-y-[50vh]"
                    : "opacity-0 translate-y-[55vh]"
                }
              `}
            >
              <div ref={titleWrapRef}>
                <h1
                  ref={headingRef}
                  className="text-7xl font-normal leading-tight opacity-0"
                >
                  <AnimatedText text="Creative Digital" />
                  <br />
                  <AnimatedText text="Marketing Agency" delay={400} />
                </h1>
              </div>

              <p
                ref={paraRef}
                className="mt-5 text-gray-300 leading-relaxed max-w-[40rem] mx-auto"
              >
                From technical audits and performance fixes to content strategies
                and on-page SEO, we deliver results that boost traffic,
                visibility, and conversions.
              </p>

              <div ref={btnRef} className="mt-8">
                <Link
                  href="/contact-us"
                  className="inline-flex rounded-full bg-[#4ade80] px-8 py-3 font-semibold text-white"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEXT SECTION */}
      <section
        ref={nextSectionRef}
        className="min-h-screen bg-black text-white flex items-start pt-40 px-10"
      >
        <h2
          ref={nextTitleRef}
          className="text-6xl font-light opacity-0"
        ></h2>
      </section>
    </>
  );
}

/* =========================
   MAIN EXPORT
========================= */
export default function BarbaHero() {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <DesktopHero
      imageLoaded={imageLoaded}
      setImageLoaded={setImageLoaded}
    />
  );
}
