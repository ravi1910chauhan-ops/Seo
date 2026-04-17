import Image from "next/image";

export default function FounderSection() {
  return (
    <section className="px-4 py-20">
      <div
        className="
          max-w-[1300px]
          mx-auto
          rounded-2xl
          bg-gradient-to-r
          from-[#3A7C52]
          via-[#0A4D2E]
          to-[#06381F]
          overflow-hidden
          relative
        "
      >
        <div
          className="
            flex flex-col lg:flex-row
            items-center lg:items-end
            justify-between
            gap-12
            px-6 sm:px-10 lg:px-16
            py-14 lg:py-20
            overflow-visible
            relative
          "
        >
          {/* LEFT CONTENT */}
          <div className="w-full lg:w-1/2 text-white max-w-xl z-10 relative">
            <h3 className="text-[clamp(22px,3.5vw,36px)] font-semibold mb-1">
              Koray Tuğberk GÜBÜR
            </h3>

            <p className="text-sm sm:text-base opacity-90 mb-6">
              Founder & SEO Theorist
            </p>

            <div className="space-y-4 text-sm sm:text-base leading-relaxed opacity-95">
              <p>
                Holistic SEO & Digital has been found by Koray Tuğberk GÜBÜR on
                21 September 2020.
              </p>

              <p>
                Holistic SEO is the process of developing integrated digital
                marketing projects with every aspect including coding, Natural
                Language Processing, Data Science, Page Speed, Digital Analytics
                and Branding.
              </p>

              <p>
                Having a simple website is not enough anymore. To show that your
                brand is authoritative, trustworthy, and expert in its own
                niche, you need entity-based Search Engine Optimization
                Projects.
              </p>
            </div>

            {/* CTA */}
            <button
              className="
                mt-8
                bg-white
                text-[#00B54E]
                font-semibold
                px-6
                py-3
                rounded-md
                hover:bg-gray-100
                transition
              "
            >
              Read More
            </button>
          </div>

          {/* RIGHT IMAGE - Breaking out of container */}
          <div className="w-full lg:w-auto flex items-end justify-center lg:justify-end lg:absolute lg:right-0 lg:bottom-0 lg:h-full lg:pr-8">
            <div className="relative h-full flex items-end">
              <Image
                src="/assets/koray-3.png"
                alt="Koray Tuğberk GÜBÜR"
                width={500}
                height={620}
                className="
                  w-full
                  max-w-[320px]
                  sm:max-w-[380px]
                  md:max-w-[440px]
                  lg:max-w-none
                  lg:h-[95%]
                  lg:w-auto
                  object-contain
                  object-bottom
                "
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}