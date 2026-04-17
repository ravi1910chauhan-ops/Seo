"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

/* ================= DATA ================= */

const BASE_CARDS = [
  { title: "On-Page SEO", image: "/caraousol/1.png" },
  { title: "Technical SEO", image: "/caraousol/2.png" },
  { title: "Python SEO", image: "/caraousol/3.png" },
  { title: "Analytics SEO", image: "/caraousol/4.png" },
  { title: "UX Optimization", image: "/caraousol/5.png" },
];

const CARDS = Array.from({ length: 15 }, (_, i) => ({
  id: i,
  ...BASE_CARDS[i % BASE_CARDS.length],
}));

/* ================= COMPONENT ================= */

export default function CenterCarousel() {
  const [index, setIndex] = useState(2);
  const [direction, setDirection] = useState(1); // 1 = right, -1 = left

  /* AUTO SLIDE */
  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setIndex((prev) => (prev + 1) % CARDS.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  /* RESPONSIVE COUNT */
  const getVisibleCount = () => {
    if (typeof window === "undefined") return 5;
    if (window.innerWidth < 640) return 1;
    if (window.innerWidth < 1024) return 3;
    return 5;
  };

  const visibleCount = getVisibleCount();
  const centerIndex = Math.floor(visibleCount / 2);

  const visibleCards = Array.from({ length: visibleCount }).map((_, i) => {
    const pos = index - centerIndex + i;
    return CARDS[(pos + CARDS.length) % CARDS.length];
  });

  return (
    <section className="bg-[#0D0D0D] py-10 sm:py-16 lg:py-20 overflow-hidden">
      <div className="flex justify-center px-4 relative">
        {visibleCards.map((card, i) => {
          const offset = i - centerIndex;
          const isActive = offset === 0;

          return (
            <motion.div
              key={card.id}
              initial={{
                x: offset * 70,
                opacity: 0,
              }}
              animate={{
                x: offset * 70,
                scale: isActive ? 1 : 0.92,
                opacity: isActive ? 1 : 0.4,
                y: isActive ? 0 : 32,
                filter: isActive ? "blur(0px)" : "blur(1px)",
              }}
              transition={{
                x: { type: "spring", stiffness: 120, damping: 22 },
                opacity: { duration: 0.35 },
                scale: { duration: 0.35 },
              }}
              className={`
                rounded-3xl overflow-hidden flex bg-[#151515]
                ${
                  isActive
                    ? "w-full sm:w-[520px] lg:w-[820px]"
                    : "hidden sm:flex sm:w-[240px] lg:w-[260px]"
                }
              `}
            >
              {/* IMAGE */}
              <div
                className={`relative ${
                  isActive ? "w-[45%]" : "w-full"
                } min-h-[260px] sm:min-h-[420px]`}
              >
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover"
                  priority={isActive}
                />
              </div>

              {/* CONTENT – ONLY CENTER */}
              {isActive && (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex-1 px-6 sm:px-8 lg:px-10 py-6 sm:py-8 text-white flex flex-col justify-center"
                >
                  <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold mb-4">
                    {card.title}
                  </h2>

                  <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-6 max-w-xl">
                    On-Page SEO focuses on optimising individual pages to improve
                    rankings, relevance, and user experience.
                  </p>

                  <ul className="space-y-2 text-sm sm:text-base text-gray-200 mb-6">
                    <li>• Content & keyword strategy</li>
                    <li>• Meta tag optimisation</li>
                    <li>• Internal linking structure</li>
                  </ul>

                  <button className="w-fit bg-[#22C55E] text-black px-6 sm:px-8 py-3 rounded-xl font-semibold hover:opacity-90 transition">
                    Try it Free
                  </button>
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
