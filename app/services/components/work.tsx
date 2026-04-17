"use client";

import { useMemo } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/autoplay";

const brandImages = [
  "/brands/allianz-1.svg",
  "/brands/asus-logo.svg",
  "/brands/chase.svg",
  "/brands/linkedin.svg",
  "/brands/nytimes.svg",
];

export default function Work() {
  const randomizedBrands = useMemo(() => {
    const repeated = Array.from({ length: 20 }, (_, i) => {
      return brandImages[i % brandImages.length];
    });
    return repeated.sort(() => Math.random() - 0.5);
  }, []);

  return (
    <section className="py-2 bg-[#000]">
      <div className="relative curved-swiper">
        <Swiper
          modules={[Autoplay]}
          spaceBetween={20}
          slidesPerView={6}
          loop
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
            reverseDirection: true,
          }}
          speed={4000}
          breakpoints={{
            320: { slidesPerView: 2 },
            640: { slidesPerView: 3 },
            1024: { slidesPerView: 5 },
            1280: { slidesPerView: 6 },
          }}
        >
          {randomizedBrands.map((src, index) => (
            <SwiperSlide key={index}>
              {/* IMAGE WRAPPER WITH BG */}
              <div className="flex items-center justify-center h-[180px] rounded-xl bg-[#181818] border border-white/5 hover:scale-[1.03] transition border-rad">
  <img
    src={src}
    alt="Brand logo"
    className="max-h-16 w-auto opacity-80 hover:opacity-100 transition"
  />
</div>

            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
