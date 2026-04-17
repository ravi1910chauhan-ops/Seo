  "use client";

  import { useEffect, useRef, useState } from "react";
  import Link from "next/link";
  import clsx from "clsx";
  import * as THREE from "three";
  import Navbar from "./navbar";

  import {
    motion,
    AnimatePresence,
    useScroll,
    useTransform,
    useSpring,
  } from "framer-motion";

  /* --------------------------------
    DATA
  -------------------------------- */
  const TABS = [
    {
      label: "Holistic SEO",
      heading: "Holistic SEO That Grows Traffic, Trust & Revenue",
      description:
        "thought We engineer interconnected digital ecosystems where technical performance and UX serve as the foundation for organic visibility, transforming static content into a dynamic network of authoritative topical hubs through high-intent semantic clusters. Our approach prioritizes sustainable growth via E-E-A-T, ensuring your brand dominates long-tail queries and competitive industry keywords while integrating advanced schema and performance optimization to turn search intent into measurable, long-term market leadership.",
      cta: "Get Free SEO Strategy",
    },
    {
      label: "SEO + UX",
      heading: "Where SEO Meets UX & Performance",
      description:
        "Search engines reward experiences. We optimize Core Web Vitals, accessibility, structure, and user flow to convert traffic into customers.",
      cta: "Optimize My Website",
    },
    {
      label: "Content Authority",
      heading: "Content That Builds Authority, Not Just Pages",
      description:
        "Topical authority, semantic clusters, and intent-driven content that positions your brand as a trusted industry leader.",
      cta: "Build Content Authority",
    },
    {
      label: "Data Growth",
      heading: "Data-Driven SEO & Digital Growth Systems",
      description:
        "Every move is backed by data. We track behavior, intent, and conversions to continuously improve ROI.",
      cta: "Start Data Growth",
    },
  ];


  /* --------------------------------
    ANIMATION
  -------------------------------- */
  const slotVariants = {
    initial: { y: 40, opacity: 0 },
    animate: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
    },
    exit: {
      y: -40,
      opacity: 0,
      transition: { duration: 0.35, ease: [0.55, 0.06, 0.68, 0.19] as const },
    },
  };

  

  /* --------------------------------
    HERO SECTION
  -------------------------------- */
  export default function HeroSection() {
    const [active, setActive] = useState(0);
const [expanded, setExpanded] = useState(false);
useEffect(() => {
  setExpanded(false);
}, [active]); 
    const vantaRef = useRef<HTMLDivElement | null>(null);
    const vantaEffect = useRef<any>(null);
    const mobileTabsRef = useRef<HTMLDivElement | null>(null);

    /* Parallax */
    const { scrollY } = useScroll();
    const globeY = useSpring(useTransform(scrollY, [0, 700], [0, 120]), {
      stiffness: 40,
      damping: 20,
    });
    const globeScale = useSpring(useTransform(scrollY, [0, 700], [1, 0.94]), {
      stiffness: 40,
      damping: 20,
    });

    /* --------------------------------
      VANTA INIT (GYRO OFF INITIALLY)
    -------------------------------- */
    useEffect(() => {
      let mounted = true;

      import("vanta/dist/vanta.globe.min").then((VANTA) => {
        if (!mounted || !vantaRef.current) return;

        vantaEffect.current = VANTA.default({
          el: vantaRef.current,
          THREE,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          color: 0x3dd47e,
          backgroundColor: 0x131313,
          size: 1,
        });
      });

      return () => {
        mounted = false;
        vantaEffect.current?.destroy();
      };
    }, []);

    /* --------------------------------
      ENABLE GYRO (USER ACTION)
    -------------------------------- */
    const enableGyro = async () => {
      if (
        typeof DeviceOrientationEvent !== "undefined" &&
        typeof (DeviceOrientationEvent as any).requestPermission === "function"
      ) {
        const permission = await (DeviceOrientationEvent as any).requestPermission();
        if (permission !== "granted") return;
      }

      vantaEffect.current?.setOptions({ gyroControls: true });
    };

    const data = TABS[active];

    return (
      <section
        ref={vantaRef}
        className="relative h-[100dvh] w-screen overflow-hidden text-white flex flex-col"
      >
        <Navbar />

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/55 to-black/90 pointer-events-none" />

        {/* AURA EFFECTS */}
        <div className="absolute top-[15%] left-[5%] w-40 h-40 sm:w-56 sm:h-56 md:w-72 md:h-72 lg:w-96 lg:h-96 bg-[#3DD47E]/20 rounded-full blur-[60px] sm:blur-[80px] lg:blur-[100px] animate-pulse pointer-events-none" />
        <div className="absolute bottom-[20%] right-[5%] w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 lg:w-80 lg:h-80 bg-[#3DD47E]/15 rounded-full blur-[50px] sm:blur-[70px] lg:blur-[90px] animate-pulse pointer-events-none" />

        {/* CONTENT WRAPPER */}
        <div className="relative z-10 flex-1 flex items-center overflow-hidden">
          <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
              
              {/* LEFT CONTENT */}
              <div className="flex flex-col justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    variants={slotVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                  >
                    {/* HEADING */}
                    <h1 className="text-[20px] leading-[1.2] sm:text-[26px] md:text-[34px] lg:text-[40px] xl:text-[50px] font-semibold tracking-tight text-center lg:text-left mb-3 sm:mb-4 md:mb-5">
                      {data.heading.split(
                        /(\bTraffic\b|\bTrust\b|\bRevenue\b|\bSEO\b|\bUX\b|\bPerformance\b|\bAuthority\b|\bData\b|\bGrowth\b)/g
                      ).map((word, i) =>
                        [
                          "Traffic",
                          "Trust",
                          "Revenue",
                          "SEO",
                          "UX",
                          "Performance",
                          "Authority",
                          "Data",
                          "Growth",
                        ].includes(word) ? (
                          <span
                            key={i}
                            className="bg-gradient-to-r from-[#2dd76d] via-[#3DD47E] to-[#6fefb0] bg-clip-text text-transparent"
                          >
                            {word}
                          </span>
                        ) : (
                          <span key={i}>{word}</span>
                        )
                      )}
                    </h1>

                    {/* DESCRIPTION */}
<div className="text-center lg:text-left max-w-xl mx-auto lg:mx-0 mb-4 sm:mb-5">
  <p
    className={clsx(
      "text-gray-300 text-[13px] sm:text-[14px] md:text-[15px] lg:text-[16px] leading-relaxed transition-all duration-300",
      expanded ? "line-clamp-none" : "line-clamp-3"
    )}
  >
    {data.description}
  </p>

  <button
    onClick={() => setExpanded((p) => !p)}
    className="mt-2 text-[11px] sm:text-xs font-medium text-white/70 hover:text-white underline underline-offset-4 transition-colors"
    aria-expanded={expanded}
  >
    {expanded ? "Read less" : "Read more"}
  </button>
</div>


                    {/* CTA BUTTON */}
                    <div className="flex justify-center lg:justify-start mb-2 sm:mb-3">
                      <Link
                        href="/contact-us"
                        className="inline-flex items-center justify-center rounded-full bg-[#3DD47E] px-5 py-2.5 sm:px-6 sm:py-3 text-[13px] sm:text-[14px] md:text-[15px] font-semibold text-black shadow-[0_0_20px_rgba(61,212,126,0.4)] hover:shadow-[0_0_30px_rgba(61,212,126,0.6)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
                      >
                        {data.cta}
                      </Link>
                    </div>

                    {/* MOBILE GYRO BUTTON */}
                    <div className="flex justify-center lg:hidden">
                      <button
                        onClick={enableGyro}
                        className="text-[11px] sm:text-xs text-white/50 hover:text-white/70 underline transition-colors"
                      >
                        Enable motion effects
                      </button>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* RIGHT GLOBE - DESKTOP ONLY */}
              <motion.div
                style={{ y: globeY, scale: globeScale }}
                className="hidden lg:flex items-center justify-center"
              >
                <div className="h-[380px] w-[380px] xl:h-[420px] xl:w-[420px]" />
              </motion.div>
            </div>
          </div>
        </div>

        {/* TABS AT BOTTOM - MOBILE & DESKTOP */}
        <div className="relative z-40 pb-3 sm:pb-4 lg:pb-6 xl:pb-8 px-3 sm:px-4">
          {/* MOBILE TABS */}
          <div className="lg:hidden flex justify-center">
            <div className="inline-flex gap-1.5 sm:gap-2 rounded-full bg-black/50 backdrop-blur-md p-1 sm:p-1.5 shadow-lg border border-white/10 max-w-full overflow-x-auto hide-scrollbar">
              {TABS.map((tab, i) => (
                <button
                  key={tab.label}
                  onClick={() => setActive(i)}
                  className={clsx(
                    "flex-shrink-0 rounded-full px-3 py-1.5 sm:px-4 sm:py-2 text-[11px] sm:text-[12px] font-medium transition-all duration-200 whitespace-nowrap",
                    active === i
                      ? "bg-[#3DD47E] text-black shadow-[0_0_15px_rgba(61,212,126,0.5)]"
                      : "bg-transparent text-white/80 hover:bg-white/10 active:bg-white/15"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* DESKTOP TABS */}
          <div className="hidden lg:flex justify-center">
            <div className="inline-flex gap-1 rounded-full bg-black/60 backdrop-blur-md p-1.5 shadow-xl border border-white/10">
              {TABS.map((tab, i) => {
                const isActive = active === i;

                return (
                  <button
                    key={tab.label}
                    onClick={() => setActive(i)}
                    className={clsx(
                      "relative rounded-full px-5 py-2.5 xl:px-6 xl:py-3 text-[13px] xl:text-[14px] font-medium transition-all duration-200 whitespace-nowrap",
                      isActive
                        ? "bg-[#3DD47E] text-black shadow-[0_0_20px_rgba(61,212,126,0.5)]"
                        : "text-white/80 hover:text-white hover:bg-white/10"
                    )}
                  >
                    {tab.label}

                    {isActive && (
                      <span className="absolute inset-0 rounded-full ring-2 ring-[#3DD47E]/40 pointer-events-none" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* CUSTOM STYLES */}
        <style jsx global>{`
          body {
            overflow-x: hidden;
          }
          
          .hide-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
          .hide-scrollbar::-webkit-scrollbar {
            display: none;
          }
          
          /* Fix for very small screens */
          @media (max-width: 374px) {
            h1 {
              font-size: 18px !important;
              line-height: 1.25 !important;
            }
          }
        `}</style>
      </section>
    );
  }