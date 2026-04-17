import Footer from "@/app/components-frontend/Footer";
import Hero from "../components-frontend/hero";
import BlogsSection from "./components/blogs-section";


export const metadata = {
    title: "Blogs | Holistic SEO",
    description:
        "Learn more about Holistic SEO, our mission, vision, and how we build sustainable search growth.",
};

export default function BlogsPage() {
    return (
        <main className="bg-black text-white">

            {/* ================= HERO ================= */}
            <Hero />

            <BlogsSection />

            <Footer />
        </main>
    );
}
