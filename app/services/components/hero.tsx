import Navbar from "@/app/components-frontend/navbar";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* BACKGROUND ACCENT */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[900px] bg-green-500/10 blur-[160px]" />
      </div>

      {/* NAVBAR */}
      <Navbar />

      {/* HERO CONTENT */}
      <div className="pt-32 pb-28 px-4">
        <div className="max-w-6xl mx-auto text-center">
          {/* BADGE */}
          <span className="inline-block mb-6 px-4 py-1.5 text-sm rounded-full border border-green-500/30 text-green-400">
            Advanced Global SEO Services
          </span>

          {/* HEADLINE */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
            Build Sustainable Organic Growth <br className="hidden sm:block" />
            with Data-Driven SEO
          </h1>

          {/* SUBTEXT */}
          <p className="mt-6 text-gray-400 max-w-3xl mx-auto text-lg leading-relaxed">
            We help brands grow worldwide using technical SEO, semantic content
            strategies, and search-engine-aligned optimization systems — designed
            for long-term visibility, not short-term hacks.
          </p>

          {/* CTA */}
          <div className="mt-10 flex justify-center gap-4 flex-wrap">
            <button className="bg-green-500 text-black px-7 py-3.5 rounded-lg font-medium hover:bg-green-400 transition">
              Get SEO Consultation
            </button>

            <button className="border border-gray-700 px-7 py-3.5 rounded-lg hover:border-gray-500 transition">
              View Case Studies
            </button>
          </div>

          {/* TRUST METRICS */}
          <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6 text-sm text-gray-400">
            <div>
              <p className="text-2xl font-semibold text-white">100+</p>
              <p>SEO Experiments</p>
            </div>
            <div>
              <p className="text-2xl font-semibold text-white">Global</p>
              <p>Search Coverage</p>
            </div>
            <div>
              <p className="text-2xl font-semibold text-white">Data-Driven</p>
              <p>SEO Strategy</p>
            </div>
            <div>
              <p className="text-2xl font-semibold text-white">Long-Term</p>
              <p>Organic Growth</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
