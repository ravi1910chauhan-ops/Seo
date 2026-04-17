"use client";
// app/testimonial/page.tsx

import OldHeroSection from "@/app/components-frontend/hero";
import TestimonialsSection from "./components/TestimonialComponent";
import ReviewForm from "./components/ReviewForm";
import Footer from "../components-frontend/Footer";
import FounderSection from "../components-frontend/FounderSection";

export default function TestimonialPage() {
  return (
    <>
      <OldHeroSection />
      <TestimonialsSection />
      <ReviewForm />
      <FounderSection />
      <Footer />
    </>
  );
}
