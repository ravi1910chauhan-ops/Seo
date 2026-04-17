"use client";

import { useEffect, useRef } from "react";

/* -----------------------------
   Testimonials
-------------------------------- */
const testimonials = Array.from({ length: 10 }).map((_, i) => ({
  id: i,
  name: `Client ${i + 1}`,
  role: "SEO Specialist",
  text:
    "Great SEO execution with clear communication and steady growth results.",
}));

/* -----------------------------
   Layout constants
-------------------------------- */
const CARD_HEIGHT = 220;
const ROW_HEIGHT = 260;
const GAP = 15;
const MIN_WIDTH = 300;
const MAX_WIDTH = 420;

/* -----------------------------
   Helpers
-------------------------------- */
const randomWidth = () =>
  Math.floor(Math.random() * (MAX_WIDTH - MIN_WIDTH + 1)) + MIN_WIDTH;

/* -----------------------------
   Infinite Marquee Row
-------------------------------- */
function MarqueeRow({
  direction,
  baseSpeed,
  scrollVelocity,
}: {
  direction: "left" | "right";
  baseSpeed: number;
  scrollVelocity: React.MutableRefObject<number>;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const position = useRef(0);
  const paused = useRef(false);

  // Stable random widths (ONLY randomness left)
  const widthsRef = useRef(testimonials.map(() => randomWidth()));

  useEffect(() => {
    let rafId: number;

    const animate = () => {
      if (!trackRef.current || paused.current) {
        rafId = requestAnimationFrame(animate);
        return;
      }

      const dir = direction === "left" ? -1 : 1;
      position.current += (baseSpeed + scrollVelocity.current) * dir;

      const trackWidth =
        widthsRef.current.reduce((sum, w) => sum + w, 0) +
        widthsRef.current.length * GAP;

      // True infinite wrap
      position.current =
        ((position.current % trackWidth) + trackWidth) %
          trackWidth -
        trackWidth;

      trackRef.current.style.transform = `translateX(${position.current}px)`;
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [baseSpeed, direction, scrollVelocity]);

  return (
    <div
      className="overflow-hidden"
      style={{ height: ROW_HEIGHT }}
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
    >
      <div
        ref={trackRef}
        className="grid grid-flow-col will-change-transform"
        style={{
          gap: GAP,
          height: ROW_HEIGHT,
          alignItems: "center",
        }}
      >
        {[...testimonials, ...testimonials].map((t, i) => {
          const index = i % testimonials.length;

          return (
            <div
              key={i}
              style={{
                width: widthsRef.current[index],
                height: CARD_HEIGHT,
              }}
              className="
                rounded-2xl
                bg-[#141414]
                border border-transparent
                transition-colors duration-300
                hover:border-[#4ade80]

                flex flex-col justify-between
                p-6
                text-gray-300
              "
            >
              <p className="text-sm leading-relaxed line-clamp-4">
                “{t.text}”
              </p>

              <div>
                <p className="text-white font-medium">{t.name}</p>
                <p className="text-xs text-gray-400">{t.role}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* -----------------------------
   Section
-------------------------------- */
export default function ScrollingTestimonials() {
  const scrollVelocity = useRef(0);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const delta = Math.abs(window.scrollY - lastScrollY.current);
      lastScrollY.current = window.scrollY;
      scrollVelocity.current = Math.min(delta * 0.035, 2);
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    const decay = () => {
      scrollVelocity.current *= 0.9;
      requestAnimationFrame(decay);
    };
    decay();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      className="
        relative
        bg-black
        overflow-hidden
        py-20
        min-h-[65vh]
        lg:min-h-[75vh]
        flex flex-col justify-center
      "
      style={{ gap: GAP }}
    >
      {/* Ambient glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(74,222,128,0.12),transparent_65%)]" />

      {/* Edge fade */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-black to-transparent z-20" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-28 bg-gradient-to-l from-black to-transparent z-20" />

      <MarqueeRow direction="left" baseSpeed={0.25} scrollVelocity={scrollVelocity} />
      <MarqueeRow direction="right" baseSpeed={0.45} scrollVelocity={scrollVelocity} />
      <MarqueeRow direction="left" baseSpeed={0.15} scrollVelocity={scrollVelocity} />
    </section>
  );
}
