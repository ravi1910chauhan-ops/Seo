"use client";

import Image from "next/image";
import { useState } from "react";
import { Smile, AtSign, Send } from "lucide-react";

export default function SeoAssistant() {
  const [input, setInput] = useState("");

  const suggestions = [
    "What is semantic SEO?",
    "What is Topical Authority?",
    "What is Microsemantics?",
    "What is Natural Language Processing?",
    "What is Semantic Distance?",
    "What is Relevance for Information Retrieval?",
  ];

  return (
    <section className="relative bg-[#0D0D0D] py-20">
      <div className="container space-y-10">

        {/* ================= HEADING ================= */}
        <div className="text-center max-w-3xl mx-auto px-3">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-white">
            SEO Knowledge Base or SEO Assistant
          </h2>
          <p className="mt-4 text-gray-400 text-[14px] sm:text-[16px] leading-relaxed">
            Explore a mix of practical advice, current trends, and detailed
            success stories. From strategy to execution, see what’s working
            and why it matters.
          </p>
        </div>

        {/* ================= CHAT CONTAINER ================= */}
        <div className="max-w-5xl mx-auto rounded-2xl bg-black border border-white/10 overflow-hidden">

          {/* ================= HEADER ================= */}
          <div className="relative flex items-center px-4 sm:px-6 py-4 bg-white text-black">
            {/* Left avatar */}
            <Image
              src="/assets/koray-dp.png"
              alt="Holistic SEO"
              width={40}
              height={40}
              className="rounded-full"
            />

            {/* Center text */}
            <div className="absolute left-1/2 -translate-x-1/2 text-center">
              <p className="text-sm font-semibold leading-tight">
                Holistic SEO
              </p>
              <p className="text-xs text-gray-500 leading-tight">
                last seen 45 minutes ago
              </p>
            </div>

            {/* Right menu */}
            <div className="ml-auto text-xl font-bold cursor-pointer">⋯</div>
          </div>

{/* ================= CHAT BODY ================= */}
<div className="min-h-[260px] sm:min-h-[320px] p-4 sm:p-6 bg-black">

{/* ================= ASSISTANT MESSAGE ================= */}
<div className="flex justify-start">
  <div
    className="
      max-w-[260px]
      sm:max-w-[300px]
      bg-[#333333]
      rounded-2xl
      px-4
      py-3
      flex
      gap-3
      items-start
    "
  >
    {/* Avatar inside bubble */}
    <Image
      src="/assets/koray-dp.png"
      alt="Holistic SEO"
      width={36}
      height={36}
      className="
        rounded-full
        flex-shrink-0
        mt-0.5
      "
    />

    {/* Text content */}
    <div className="flex flex-col">
      <span
        className="
          text-white
          text-sm
          font-semibold
          leading-tight
        "
      >
        Holistic SEO
      </span>

      <span
        className="
          mt-2
          text-gray-200
          text-sm
          leading-snug
        "
      >
        Hi Send your SEO Question.
      </span>
    </div>
  </div>
</div>

</div>


          {/* ================= SUGGESTIONS ================= */}
          <div className="px-3 sm:px-6 py-4 flex flex-wrap gap-2 justify-end bg-black">
            {suggestions.map((q, i) => (
              <button
                key={i}
                onClick={() => setInput(q)}
                className="
                  rounded-full
                  bg-[#131313]
                  px-4 py-2
                  text-[12px] sm:text-[13px]
                  text-gray-200
                  hover:bg-[#2A2A2A]
                  transition
                "
              >
                {q}
              </button>
            ))}
          </div>

          {/* ================= INPUT BAR ================= */}
          <div className="bg-white py-3 flex justify-center">
            <div
              className="
                flex items-center gap-2
                w-[90%] sm:w-[75%] lg:w-[65%]
              "
            >
              <Smile className="w-5 h-5 text-gray-500 cursor-pointer" />

              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Start typing..."
                className="
                  flex-1
                  px-3 py-2
                  border border-gray-300
                  rounded-lg
                  text-sm
                  outline-none
                  text-gray-700
                "
              />

              <AtSign className="w-5 h-5 text-gray-600 cursor-pointer" />
              <Send className="w-5 h-5 text-gray-600 cursor-pointer" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
