"use client";

import Image from "next/image";

const imagesLeft = [
  "/verticle-caraosol/1.png",
  "/verticle-caraosol/3.png",
  "/verticle-caraosol/2.png",
  "/verticle-caraosol/1.png",
];

const imagesRight = [
  "/verticle-caraosol/1.png",
  "/verticle-caraosol/2.png",
  "/verticle-caraosol/3.png",
  "/verticle-caraosol/1.png",
];

export default function SeoNewsletterSection() {
  return (
    <>
      {/* GLOBAL ANIMATIONS */}
      <style jsx global>{`
  @keyframes scrollUp {
    0% { transform: translateY(0); }
    100% { transform: translateY(-50%); }
  }

  @keyframes scrollDown {
    0% { transform: translateY(-50%); }
    100% { transform: translateY(0); }
  }

  .animate-scroll-up {
    animation: scrollUp 20s linear infinite;
  }

  .animate-scroll-down {
    animation: scrollDown 20s linear infinite;
  }

  /* ✅ PAUSE ON HOVER */
  .pause-on-hover:hover .animate-scroll-up,
  .pause-on-hover:hover .animate-scroll-down {
    animation-play-state: paused;
  }

/* ✅ Pause ONLY hovered column */
.column:hover {
  animation-play-state: paused;
}

`}</style>


      {/* FULL WIDTH / FULL BG SECTION */}
      <section className="bg-[#181818] w-full overflow-hidden">
        <div className="max-w-[1300px] mx-auto grid grid-cols-1 lg:grid-cols-2 items-center">

          {/* LEFT CONTENT (WITH PADDING) */}
          <div className="text-white max-w-xl px-6 sm:px-10 py-24">
            <h2 className="text-3xl sm:text-4xl font-semibold mb-4">
              Get Weekly SEO Tips & Insights
            </h2>

            <p className="text-gray-400 leading-relaxed mb-8">
              Algorithm updates, and growth insights—right to your inbox.
              Stay ahead of the curve with expert tips, real-world case studies,
              and the latest trends in search engine optimization.
            </p>

            <div className="flex items-center border border-gray-600 rounded-lg overflow-hidden max-w-md">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 bg-transparent px-4 py-3 text-white placeholder-gray-500 focus:outline-none"
              />
              <button className="bg-[#00B54E] px-6 py-3 font-semibold text-white hover:bg-[#00a347] transition">
                Subscribe
              </button>
            </div>
          </div>

          {/* RIGHT AUTO SCROLL (EDGE TO EDGE) */}
          <div className="relative h-[100vh] lg:h-[720px] overflow-hidden">
            <div className="grid grid-cols-2 gap-6 px-4">

              {/* LEFT COLUMN (UP) */}
              <div className="column flex flex-col gap-6 animate-scroll-up">
                {[...imagesLeft, ...imagesLeft].map((src, i) => (
                  <div key={i} className="rounded-xl overflow-hidden">
                    <Image
                      src={src}
                      alt=""
                      width={260}
                      height={320}
                      className="w-full object-cover"
                    />
                  </div>
                ))}
              </div>

              {/* RIGHT COLUMN (DOWN) */}
              <div className="column flex flex-col gap-6 animate-scroll-down">
                {[...imagesRight, ...imagesRight].map((src, i) => (
                  <div key={i} className="rounded-xl overflow-hidden">
                    <Image
                      src={src}
                      alt=""
                      width={260}
                      height={320}
                      className="w-full object-cover"
                    />
                  </div>
                ))}
              </div>

            </div>
          </div>

        </div>
      </section>
    </>
  );
}
