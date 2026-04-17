"use client";

import Image from "next/image";
import Navbar from "@/app/components-frontend/navbar";

export default function BlogHero() {
  return (
    <section className="relative w-full min-h-[90vh] overflow-hidden bg-[#0D0D0D]">
      {/* NAVBAR */}
      <Navbar />

      {/* BACKGROUND IMAGE */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/assets/blogs/4.png" // same image as blog card
          alt="Blog cover"
          fill
          priority
          draggable={false}
          className="object-cover object-center select-none"
        />
        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* CONTENT */}
      <div className="relative z-10 flex items-center min-h-[90vh] px-4">
        <div
          className="
            max-w-6xl mx-auto
            w-full
            rounded-3xl
            bg-white/10
            backdrop-blur-xl
            border border-white/10
            p-6 sm:p-10 lg:p-14
          "
        >
          {/* META */}
          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-gray-300 mb-5">
            <span>Home</span>
            <span>›</span>
            <span>Blog</span>
            <span>›</span>
            <span className="truncate max-w-[200px]">
              How to Lemmatize Words with NLTK
            </span>

            <span className="mx-2">/</span>

            <span>Jan 24, 2024</span>

            <span className="mx-2">/</span>

            <span>Read Time 15 min</span>
          </div>

          {/* TITLE */}
          <h1
            className="
              text-white
              text-[clamp(26px,5vw,56px)]
              font-semibold
              leading-tight
              max-w-4xl
            "
          >
            NLTK Lemmatization: How to Lemmatize Words with NLTK?
          </h1>

          {/* DESCRIPTION */}
          <p className="mt-5 text-gray-300 text-sm sm:text-base max-w-3xl leading-relaxed">
            From technical audits and performance fixes to content strategies and
            on-page SEO, we deliver results that boost traffic, visibility, and
            conversions.
          </p>

          {/* CTA */}
          <button
            className="
              mt-8
              inline-flex
              items-center
              justify-center
              rounded-full
              bg-[#3DD47E]
              px-7
              py-3
              text-sm
              sm:text-base
              font-semibold
              text-black
              hover:opacity-90
              transition
            "
          >
            Contact Us
          </button>
        </div>
      </div>
    </section>
  );
}
