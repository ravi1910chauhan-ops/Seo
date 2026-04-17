import Image from "next/image";

export default function SeoBooksSection() {
  return (
    <section className="py-15 px-4">
      <div className="max-w-[1300px] mx-auto">

        {/* CENTER HEADING */}
        <h3 className="
  text-white
  font-semibold
  text-center
  mb-16
  text-[clamp(22px,4vw,50px)]
">
  SEO Books from Holistic SEO
</h3>


        {/* MAIN GRID */}
        <div className="flex flex-col lg:flex-row items-center gap-16">

          {/* LEFT IMAGE */}
          <div className="w-full lg:w-1/2 flex justify-center">
            <Image
              src="/assets/book.svg"
              alt="SEO Books"
              width={520}
              height={620}
              className="w-full max-w-[260px] sm:max-w-[360px] md:max-w-[420px] lg:max-w-[520px] h-auto"
              priority
            />
          </div>

          {/* RIGHT CONTENT */}
          <div className="w-full lg:w-1/2 text-white text-center lg:text-left">

            <h2 className="
  font-semibold
  leading-[1.15]
  mb-6
  text-[clamp(20px,3.6vw,46px)]
">
  Discover the key to grow your business
</h2>


            <p className="text-gray-400 text-sm sm:text-base leading-relaxed max-w-xl mx-auto lg:mx-0 mb-10">
              Lorem ipsum dolor sit amet consectetur adipiscing elidor mattis sit
              phasellus mollis sit aliquam sit nullam neques. Lorem ipsum dolor
              sit amet consectetur adipiscing elidor mattis sit phasellus mollis
              sit aliquam sit nullam neques. Lorem ipsum dolor sit amet
              consectetur adipiscing elidor mattis sit phasellus mollis sit
              aliquam sit nullam neques.
            </p>

            {/* BUTTONS */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="bg-[#00B54E] text-white font-semibold px-6 py-3 rounded-md hover:bg-[#00a347] transition">
                Get started →
              </button>

              <button className="border-2 border-[#00B54E] text-[#00B54E] font-semibold px-6 py-3 rounded-md hover:bg-[#00B54E] hover:text-white transition">
                Learn more
              </button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
