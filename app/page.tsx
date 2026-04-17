import dynamic from 'next/dynamic';

// Above the fold - Load immediately
import HeroSection from "./components-frontend/hero-simple";
import FeaturedIn from "./components-frontend/featured-in";
import SeoExpertise from "./components-frontend/SeoExpertise";

// Below the fold - Consider dynamic imports for heavy components
const InfiniteCarousel = dynamic(() => import("./components-frontend/caraosol"));
const Testimonials = dynamic(() => import("./components-frontend/Testimonials"));
const FAQSection = dynamic(() => import("./components-frontend/FaqSection"));

import WhyChoose from "./components-frontend/why-choose";
import Insights from "./components-frontend/Insights";
import SeoAssistant from "./components-frontend/SeoAssistant";
import WhyHolisticSEO from "./components-frontend/WhyHolisticSEO";
import SeoBooksSection from "./components-frontend/SeoBooksSection";
import SeoCoursesSection from "./components-frontend/SeoCoursesSection";
import FounderSection from "./components-frontend/FounderSection";
import SeoNewsletterSection from "./components-frontend/SeoNewsletterSection";
import Footer from "./components-frontend/Footer";

export default function Home() {
  return (
    <main className="bg-[#0D0D0D] overflow-x-hidden">
      <HeroSection />
      <FeaturedIn />
      
      <section className="space-y-20"> {/* Optional: Add consistent spacing */}
        <SeoExpertise />
        <WhyChoose />
        <Insights />
        <SeoAssistant />
        <Testimonials />
        <FAQSection />
        <InfiniteCarousel />
        <WhyHolisticSEO />
        <SeoBooksSection />
        <SeoCoursesSection />
        <FounderSection />
        <SeoNewsletterSection />
      </section>

      <Footer />
    </main>
  );
}