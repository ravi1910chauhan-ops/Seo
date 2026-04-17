"use client";

import Image from "next/image";

const cardsTop = [
  { title: "Python Search Engine Optimisation", icon: "/icons/code.svg" },
  { title: "Tech Search Engine Optimisation", icon: "/icons/user.svg" },
];

const cardsBottom = [
  { title: "Theoretical Search Engine Optimisation", icon: "/icons/theory.svg" },
  { title: "ON-Page Search Engine Optimisation", icon: "/icons/speedtest.svg" },
  { title: "Page Speed Optimisation", icon: "/icons/pagespeed.svg" },
  { title: "User Experience Optimisation", icon: "/icons/uiux.svg" },
];

export default function SeoExpertise() {
  return (
    <section className="relative py-20 sm:py-24 bg-[#0D0D0D]">
      <div className="container space-y-14">

        {/* ================= TOP ROW ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 sm:gap-10 items-stretch">

          {cardsTop.map((card, i) => (
            <Card key={i} title={card.title} icon={card.icon} />
          ))}

          {/* Text */}
          <div className="lg:col-span-2 flex flex-col justify-center space-y-4 sm:space-y-6">
            <h2 className="text-[28px] sm:text-4xl lg:text-4xl font-semibold text-white leading-tight">
              Our Search <br />
              Engine Optimisation Expertise
            </h2>

            <p className="text-gray-400 text-[14px] sm:text-[18px] lg:text-[20px] leading-relaxed max-w-xl">
              From technical audits and performance fixes to content strategies and on-page SEO, we deliver results that boost traffic, visibility, and conversions.
            </p>
          </div>
        </div>

        {/* ================= BOTTOM ROW ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-10 items-stretch">
          {cardsBottom.map((card, i) => (
            <Card key={i} title={card.title} icon={card.icon} />
          ))}
        </div>

      </div>
    </section>
  );
}

/* ================= CARD ================= */
function Card({ title, icon }: { title: string; icon: string }) {
  return (
    <div
      className="
        relative
        h-[210px] sm:h-[230px] lg:h-[240px] 
        rounded-2xl
        bg-zinc-900
        px-5 sm:px-8
        pt-8 sm:pt-10
        pb-6 sm:pb-8
        border border-zinc-800
        hover:border-green-500/30
        transition-all duration-300
        flex flex-col
        !bg-[#121212] 
      "
    >
      {/* Tooltip */}
      <div className="absolute top-3 right-3 group">
        <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full border border-gray-600
                        flex items-center justify-center
                        text-gray-400 text-[10px] sm:text-xs cursor-help">
          i
        </div>

        <div className="absolute right-0 top-6 w-56
                        scale-0 group-hover:scale-100
                        transition-transform origin-top-right
                        rounded-lg bg-zinc-950 border border-zinc-800
                        p-3 text-[11px] text-gray-400 shadow-xl z-20">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt.
        </div>
      </div>

      {/* SVG ICON */}
      <div className="mb-4 sm:mb-6">
        <Image
          src={icon}
          alt={title}
          width={72}
          height={72}
          className="w-[52px] h-[52px] sm:w-[64px] sm:h-[64px] lg:w-[70px] lg:h-[70px]"
        />
      </div>

      {/* Title */}
      <h3 className="mt-auto text-[13px] sm:text-[14px] lg:text-[15px]
                     font-medium leading-snug text-gray-200">
        {title}
      </h3>
    </div>
  );
}
