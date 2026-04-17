import Hero from "@/app/components-frontend/hero";
// import FeaturedIn from "@/app/components/featured-in";
// import SeoExpertise from "@/app/components/SeoExpertise";
// import WhyChoose from "@/app/components/why-choose";
// import Insights from "@/app/components/Insights";
// import SeoAssistant from "@/app/components/SeoAssistant";
// import Testimonials from "@/app/components/Testimonials";
import FAQSection from "@/app/components-frontend/FaqSection";
// import InfiniteCarousel from "@/app/components/caraosol";
// import WhyHolisticSEO from "@/app/components/WhyHolisticSEO";
// import SeoBooksSection from "@/app/components/SeoBooksSection";
// import SeoCoursesSection from "@/app/components/SeoCoursesSection";
import FounderSection from "@/app/components-frontend/FounderSection";
import SeoNewsletterSection from "./components/NewsLatter";
import RelatedBlogs from "./components/RealtedBlogs";
import Footer from "@/app/components-frontend/Footer";
import BlogHero from "../blogs/components/blogs-hero";
import BlogContentTabs from "./components/blogs-content-1";
import BlogContent2 from "./components/blogs-content-2";
import WhatOurClientSay from "./components/WhatOurClientSay";

export default function Home() {
  return (
    <main className="bg-[#0D0D0D]">
      {/* <Hero /> */}
      {/* <FeaturedIn /> */}
      {/* <SeoExpertise /> */}
      {/* <WhyChoose /> */}
      {/* <Insights /> */}
      {/* <SeoAssistant /> */}
      {/* <Testimonials /> */}
      {/* <InfiniteCarousel /> */}
      {/* <WhyHolisticSEO /> */}
      {/* <SeoBooksSection /> */}
      {/* <SeoCoursesSection /> */}
      <BlogHero />
      <BlogContentTabs />
      <SeoNewsletterSection />
      <BlogContent2 />
      
      <FounderSection /> 
      <RelatedBlogs />
      <FAQSection />
      <Footer />
    </main>
  );
}
