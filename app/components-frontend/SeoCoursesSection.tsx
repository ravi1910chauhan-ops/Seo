"use client";

import Image from "next/image";
import { useState } from "react";

export default function SeoCoursesSection() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="bg-black px-3 py-10 sm:px-4 sm:py-15">
      <div className="max-w-[1300px] mx-auto text-center">

        {/* HEADING */}
        <h3 className="text-white font-semibold mb-3 sm:mb-4 text-[clamp(22px,5vw,50px)] leading-tight">
          SEO Courses from Holistic SEO
        </h3>

        {/* PARAGRAPH WITH INLINE READ MORE */}
        <div className="max-w-4xl mx-auto mb-10 sm:mb-14 px-1">
          <p className="text-gray-400 text-[clamp(13px,3.2vw,16px)] leading-relaxed break-words">
            Topical Authority 2.0 expands the course to over 40 hours before the
            end of 2024. 87 Lectures, over 9 Hours, 23 Minutes, 17 Seconds.
            Learn Fundamentals and Proven Non-public Methods for Topical Authority
            {!expanded && "... "}

            {expanded && (
              <>
                {" "}
                Lorem ipsum dolor sit amet consectetur adipiscing elit. Phasellus
                mollis sit aliquam sit nullam neque. Lorem ipsum dolor sit amet
                consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut
                labore et dolore magna aliqua. Ut enim ad minim veniam, quis
                nostrud exercitation ullamco laboris nisi ut aliquip ex ea
                commodo consequat.
              </>
            )}

            <button
              onClick={() => setExpanded(!expanded)}
              className="ml-1 inline text-[#00B54E] font-medium hover:underline whitespace-nowrap"
            >
              {expanded ? "← Read Less" : "Read More →"}
            </button>
          </p>
        </div>

        {/* CENTER IMAGE */}
        <div className="flex justify-center mb-10 sm:mb-14">
          <Image
            src="/assets/Course.jpg"
            alt="Topical Authority Course"
            width={1300}
            height={700}
            className="
              w-full
              max-w-[280px]
              xs:max-w-[360px]
              sm:max-w-[520px]
              md:max-w-[900px]
              lg:max-w-[1300px]
              rounded-xl sm:rounded-2xl
              shadow-[0_20px_80px_rgba(0,0,0,0.8)]
            "
            priority
          />
        </div>

        {/* CTA BUTTONS */}
      {/* CTA BUTTONS */}
<div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
  <button className="
    w-full
    sm:w-auto
    bg-[#00B54E]
    text-white
    font-semibold
    px-8
    py-3
    rounded-md
    hover:bg-[#00a347]
    transition
  ">
    Buy Now →
  </button>

  <button className="
    w-full
    sm:w-auto
    border-2
    border-[#00B54E]
    text-[#00B54E]
    font-semibold
    px-8
    py-3
    rounded-md
    hover:bg-[#00B54E]
    hover:text-white
    transition
  ">
    Read More
  </button>
</div>


      </div>
    </section>
  );
}
