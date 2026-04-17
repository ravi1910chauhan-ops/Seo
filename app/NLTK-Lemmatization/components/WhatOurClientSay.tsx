"use client";

import { useState } from "react";

const TESTIMONIALS = [
  {
    name: "Rishi M.",
    role: "Golf Enthusiast",
    text: "I’ve tried coaches before, but this was the first time I really connected with the process. Highly recommended.",
    verified: true,
  },
  {
    name: "Ankit S.",
    role: "Startup Founder",
    text: "The approach felt practical, structured, and deeply thoughtful. It changed how I look at growth.",
    verified: true,
  },
  {
    name: "Neha P.",
    role: "Marketing Lead",
    text: "Clear thinking, honest feedback, and real results. One of the most valuable experiences I’ve had.",
    verified: true,
  },
];

export default function WhatOurClientSay() {
  const [index, setIndex] = useState(0);

  const prev = () =>
    setIndex((i) => (i === 0 ? TESTIMONIALS.length - 1 : i - 1));

  const next = () =>
    setIndex((i) => (i === TESTIMONIALS.length - 1 ? 0 : i + 1));

  const item = TESTIMONIALS[index];

  return (
    <section className="bg-[#0D0D0D] px-4 py-20">
      <div
        className="
          max-w-[1300px]
          mx-auto
          rounded-2xl
          border border-[#3DD47E]
          p-6 sm:p-10
          relative
          bg-[#5DB873]/5
        "
      >
        {/* HEADER */}
        <div className="flex flex-col sm:flex-row justify-between gap-6">
          <div>
            <h2 className="text-white text-3xl sm:text-4xl font-semibold">
              What our clients have to say
            </h2>
            <p className="mt-3 text-gray-300 max-w-xl">
              Real stories of transformation, healing, and hope from people
              who’ve walked the path of recovery.
            </p>
          </div>

          {/* ARROWS */}
          <div className="flex gap-3 items-start">
            {/* LEFT */}
            <button
              onClick={prev}
              className="
                w-10 h-10
                flex items-center justify-center
                rounded-lg
                bg-white
                hover:opacity-90
                transition
              "
            >
              {/* LEFT SVG */}
              <svg
                width="15"
                height="14"
                viewBox="0 0 15 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M7.22314 13.1077L0.750067 6.92882L7.22315 0.749973"
                  stroke="#6D758F"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M0.75 6.92883L14.25 6.92883"
                  stroke="#6D758F"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {/* RIGHT */}
            <button
              onClick={next}
              className="
                w-10 h-10
                flex items-center justify-center
                rounded-lg
                bg-[#3DD47E]
                hover:opacity-90
                transition
              "
            >
              {/* RIGHT SVG */}
              <svg
                width="15"
                height="14"
                viewBox="0 0 15 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6.87646 0.75L13.3495 6.92881L6.87646 13.1076"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M13.3499 6.92883L0.75 6.92883"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* CONTENT */}
        <div className="mt-10 space-y-6">
          {/* USER */}
          <div className="flex items-center gap-4">
            <div
              className="
                w-12 h-12
                rounded-full
                bg-white/10
                flex items-center justify-center
                text-white
              "
            >
              👤
            </div>

            <div>
              <p className="text-white font-medium">
                {item.name}, {item.role}
              </p>
              {item.verified && (
                <p className="text-sm text-gray-400">Verified</p>
              )}
            </div>
          </div>

          {/* QUOTE */}
          <p className="text-lg sm:text-xl text-white leading-relaxed max-w-4xl">
            “{item.text}”
          </p>
        </div>
      </div>
    </section>
  );
}
