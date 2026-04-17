"use client";

import gsap from "gsap";

export default function LatestWorkIntro({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const handleDive = () => {
    gsap.to(".intro-screen", {
      opacity: 0,
      duration: 0.6,
      ease: "power4.inOut",
      onComplete,
    });
  };

  return (
    <section className="intro-screen fixed inset-0 z-[9999] bg-black text-white flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-5xl font-light mb-6">
          Are you ready to dive in?
        </h1>

        <button
          onClick={handleDive}
          className="px-10 py-4 rounded-full bg-[#4ade80] text-black font-semibold"
        >
          Dive In
        </button>
      </div>
    </section>
  );
}
