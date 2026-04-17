import FounderSection from "@/app/components-frontend/FounderSection";
import TestimonialsSection from "@/app/components-frontend/Testimonials";
import Footer from "@/app/components-frontend/Footer";
import Hero from "../components-frontend/hero";
import FeaturedIn from "../components-frontend/featured-in";
import SeoExpertise from "../components-frontend/SeoExpertise";
import WhyHolisticSEO from "../components-frontend/WhyHolisticSEO";
import WhyChoose from "../components-frontend/why-choose";
import TeamSection from "./components/TeamSection";
import SeoAssistant from "../components-frontend/SeoAssistant";
import CenterCarousel from "../components-frontend/caraosol";
import FaqSection from "../components-frontend/FaqSection";
import InsightsSection from "../components-frontend/Insights";
import SeoNewsletterSection from "../components-frontend/SeoNewsletterSection";
import ScrollingTestimonials from "../components-frontend/ScrollingTestimonials";
// import HeroSection from "../components-frontend/hero-grid";

export const metadata = {
    title: "About Us | Holistic SEO",
    description:
        "Learn more about Holistic SEO, our mission, vision, and how we build sustainable search growth.",
};

export default function AboutUsPage() {
    return (
        <main className="bg-black text-white">

            {/* ================= HERO ================= */}
            <Hero />

            {/* ================= In Features ================= */}
            <FeaturedIn />

            

            {/* ================= TESTIMONIALS ================= */}
            <TestimonialsSection />
            

{/* ================= Seo Expertise ================= */}
            <SeoExpertise />


            {/* ================= FOUNDER ================= */}
            <FounderSection />

            <WhyChoose />

            <TeamSection />
             
            <SeoAssistant />

            <CenterCarousel />

            <ScrollingTestimonials />
            
            <WhyHolisticSEO />

            <FaqSection />

            <InsightsSection />


            <SeoNewsletterSection />

            <Footer />
        </main>
    );
}
