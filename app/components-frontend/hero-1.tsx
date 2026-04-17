"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Navbar from "./navbar-1";

export default function Hero() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="relative overflow-hidden bg-[#0D0D0D] text-white">
      {/* Navbar inside hero */}
      <Navbar />

      {/* ================= Floating circles near navbar ================= */}
      <span className="absolute top-24 left-12 w-10 h-10 rounded-full bg-[#3DD47E]/30" />
      <span className="absolute top-36 left-32 w-6 h-6 rounded-full bg-[#588FFF]/40" />
      <span className="absolute top-20 right-40 w-8 h-8 rounded-full bg-[#825EEE]/40" />
      <span className="absolute top-44 right-24 w-6 h-6 rounded-full bg-orange-400/40" />

      {/* ================= Content ================= */}
      <div className="container py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-14 items-center">

          {/* ================= LEFT (40%) ================= */}
          <div className="lg:col-span-2 space-y-8 text-center lg:text-left">

            {/* Customers */}
            <div>
              <p className="text-sm text-gray-400 mb-4">Our Customers</p>

              <div className="flex items-center justify-center lg:justify-start -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <Image
                    key={i}
                    src={`/assets/${i}-customer.jpg`}
                    alt="Customer"
                    width={48}
                    height={48}
                    className="rounded-full border-2 border-[#0D0D0D]"
                  />
                ))}
                <span className="ml-4 text-[#FF865E] font-semibold text-xl">
                  +25K
                </span>
              </div>
            </div>

            {/* Title */}
            <h1 className="
              text-4xl
              sm:text-5xl
              md:text-5xl
              font-semibold
              leading-tight
            ">
              Creative Digital <br />
              Marketing Agency
            </h1>

            {/* Description */}
            <p className="text-gray-300 text-lg sm:text-xl leading-relaxed">
              From technical audits and performance fixes to content strategies
              and on-page SEO, we deliver results that boost traffic, visibility,
              and conversions
              {!expanded && (
                <>
                  ...{" "}
                  <button
                    onClick={() => setExpanded(true)}
                    className="text-[#3DD47E] underline underline-offset-4 hover:opacity-80 transition"
                  >
                    Read more
                  </button>
                </>
              )}
              {expanded && (
                <>
                  . Our data-driven approach ensures measurable and sustainable
                  growth for brands worldwide.
                </>
              )}
            </p>

            {/* CTA */}
            <Link
              href="/contact-us"
              className="
                inline-flex
                rounded-[32px]
                bg-[#3DD47E]
                px-8 py-4
                text-lg
                font-semibold
                text-black
                hover:opacity-90
                transition
              "
            >
              Contact Us
            </Link>
          </div>

          {/* ================= RIGHT (60%) ================= */}
          <div className="lg:col-span-3 flex justify-center relative">
            <div className="relative">

              {/* Main Image */}
              <Image
                src="/assets/koray.png"
                alt="Marketing Expert"
                width={520}
                height={640}
                priority
                className="
                  relative z-10
                  w-[280px]
                  sm:w-[360px]
                  md:w-[440px]
                  lg:w-[520px]
                "
              />

              {/* Floating Squares */}
              <span
                className="
                  absolute
                  top-10 right-6
                  sm:top-16 sm:right-12
                  w-8 h-8
                  bg-[#3DD47E]/30
                  rotate-12
                "
              />
              <span
                className="
                  absolute
                  bottom-24 right-0
                  sm:bottom-32 sm:-right-8
                  w-6 h-6
                  bg-[#588FFF]/40
                  rotate-45
                "
              />

              {/* SVG Icons */}
              <Image
                src="/assets/seo.png"
                alt="SEO"
                width={56}
                height={56}
                className="
                  absolute
                  top-20 -left-10
                  sm:top-28 sm:-left-16
                  w-10 sm:w-12 md:w-14
                  animate-float
                "
              />

              <Image
                src="/assets/speed.png"
                alt="Speed"
                width={52}
                height={52}
                className="
                  absolute
                  bottom-28 left-[-32px]
                  sm:bottom-36 sm:left-[-64px]
                  w-9 sm:w-11 md:w-13
                  animate-float-delayed
                "
              />

              <Image
                src="/assets/engagement.png"
                alt="Engagement"
                width={52}
                height={52}
                className="
                  absolute
                  bottom-28 right-[-32px]
                  sm:bottom-36 sm:right-[-64px]
                  w-9 sm:w-11 md:w-13
                  animate-float
                "
              />

              <Image
                src="/assets/analitics.png"
                alt="Analytics"
                width={52}
                height={52}
                className="
                  absolute
                  top-20 right-[-32px]
                  sm:top-28 sm:right-[-64px]
                  w-9 sm:w-11 md:w-13
                  animate-float-delayed
                "
              />

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
