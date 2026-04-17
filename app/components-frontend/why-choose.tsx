"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useAnimationFrame,
} from "framer-motion";

/* ================= IDLE MICRO ANIMATION ================= */
function useIdleRotation(amplitude = 4, speed = 0.0005) {
  const r = useMotionValue(0);

  useAnimationFrame((t) => {
    r.set(Math.sin(t * speed) * amplitude);
  });

  return r;
}

function useIdleOpacity(base = 0.85, amp = 0.1, speed = 0.0006) {
  const o = useMotionValue(base);

  useAnimationFrame((t) => {
    o.set(base + Math.sin(t * speed) * amp);
  });

  return o;
}

export default function WhyChoose() {
  const sectionRef = useRef(null);

  /* ================= SCROLL PROGRESS ================= */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });

  /* ================= SCROLL CONVERGENCE ================= */
  const leftX = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const leftY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const leftRotateBase = useTransform(scrollYProgress, [0, 1], [12, 28]);

  const rightX = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const rightY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const rightRotateBase = useTransform(scrollYProgress, [0, 1], [45, 18]);

  const centerScale = useTransform(scrollYProgress, [0, 1], [1, 1.3]);

  /* ================= IDLE MICRO MOTION ================= */
  const idleLeftRotate = useIdleRotation(4);
  const idleRightRotate = useIdleRotation(5);
  const idleCenterOpacity = useIdleOpacity();

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden py-20 lg:py-32"
    >
      {/* ================= DECORATIVE ELEMENTS ================= */}

      {/* TOP LEFT */}
      <motion.span
        style={{
          x: leftX,
          y: leftY,
          rotate: useTransform(
  [leftRotateBase, idleLeftRotate],
  (values: number[]) => values[0] + values[1]
),

        }}
        className="absolute top-32 left-12 w-8 h-8 bg-cyan-400/70 rounded-md"
      />

      {/* CENTER */}
      <motion.span
        style={{
          scale: centerScale,
          opacity: idleCenterOpacity,
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-orange-500/80 rounded-sm"
      />

      {/* BOTTOM RIGHT */}
      <motion.span
        style={{
          x: rightX,
          y: rightY,
          rotate: useTransform(
  [rightRotateBase, idleRightRotate],
  (values: number[]) => values[0] + values[1]
),

        }}
        className="absolute bottom-24 right-24 w-5 h-5 bg-purple-500/70 rounded-sm"
      />

      {/* ================= MAIN CONTENT ================= */}

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* IMAGE */}
          <div className="flex justify-center lg:justify-start">
            <div
              className="
                relative
                w-[320px] h-[400px]
                sm:w-[380px] sm:h-[480px]
                lg:w-[480px] lg:h-[600px]
                rounded-[60px]
                overflow-hidden
                shadow-2xl
              "
              style={{
                background:
                  "linear-gradient(135deg, #4a3000 0%, #2d1d00 50%, #1a1100 100%)",
              }}
            >
              <img
                src="/assets/Koray-Tugberk-Gubur.jpg"
                alt="Why choose HolisticSEO"
                className="absolute inset-0 w-full h-full object-cover object-top"
              />
            </div>
          </div>

          {/* CONTENT */}
          <div className="space-y-8 text-center lg:text-left">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Why should you<br />choose Holisticseo
            </h2>

            <p className="text-gray-400 text-base sm:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0">
              From technical audits and performance fixes to content strategies
              and on-page SEO, we deliver results that boost traffic, visibility,
              and conversions.
            </p>

            <button
              className="
                inline-flex items-center justify-center
                rounded-full bg-green-500 hover:bg-green-400
                px-10 py-4 text-base font-bold text-black
                transition-all duration-300
                shadow-lg hover:shadow-green-500/50
              "
            >
              Contact us
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
