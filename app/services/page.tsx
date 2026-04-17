import HeroSection from "./components/hero";
import WorkCarousel from "./components/work";
import TrustSection from "./components/trust";
// import ServicesBrief from "./sections/ServicesBrief";

import Testimonials from "@/app/components-frontend/Testimonials";
import FounderCard from "@/app/components-frontend/FounderSection";
import Newsletter from "@/app/components-frontend/SeoNewsletterSection";
import ServicesSection from "./components/ServicesSection";
import Footer from "../components-frontend/Footer";


export const metadata = {
  title: "Advanced SEO Services | Technical & Semantic SEO Agency",
  description:
    "Professional SEO services focused on technical SEO, semantic SEO, and sustainable organic growth for global businesses.",
};

export default function SeoServicesPage() {
  return (
    <main className="bg-black text-white">
      <HeroSection />
      <TrustSection />
      <WorkCarousel />
      <FounderCard />
      {/* <ServicesBrief /> */}
      <ServicesSection />
      {/* Existing sections */}
      <Testimonials />

      <Newsletter />
      <Footer />
    </main>
  );
}
