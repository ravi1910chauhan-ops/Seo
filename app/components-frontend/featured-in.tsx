import Image from "next/image";

const brands = [
  { name: "Asus", src: "/brands/asus-logo.svg" },
  { name: "Allianz", src: "/brands/allianz-1.svg" },
  { name: "Chase", src: "/brands/chase.svg" },
  { name: "NY Times", src: "/brands/nytimes.svg" },
  { name: "LinkedIn", src: "/brands/linkedin.svg" },
];

export default function FeaturedIn() {
  return (
    <section className="relative py-20">
      <div className="container">

        {/* Title */}
        <h2 className="text-xl sm:text-2xl font-semibold text-white mb-10">
          Featured in
        </h2>

        {/* Cards */}
        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            md:grid-cols-3
            lg:grid-cols-5
            gap-6
          "
        >
          {brands.map((brand) => (
            <div
              key={brand.name}
              className="
                flex items-center justify-center
                h-[110px]
                rounded-2xl
                bg-[#141414]
                border border-white/5
                shadow-[0_10px_30px_rgba(0,0,0,0.6)]
                hover:border-[#3DD47E]/40
                transition
              "
            >
              <Image
                src={brand.src}
                alt={brand.name}
                width={100}
                height={60}
                className="opacity-80 hover:opacity-100 transition"
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
