import Link from "next/link";
import {
  Instagram,
  Linkedin,
  Dribbble,
  Music2,
  Heart,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-[#0d0d0d] via-[#141414] to-[#0d0d0d] text-white">
      <div className="max-w-[1300px] mx-auto px-6 py-20">

        {/* TOP SECTION */}
        <div className="flex flex-col lg:flex-row justify-between gap-16">

          {/* LEFT */}
          <div className="max-w-md">
            <h3 className="text-xl font-semibold mb-1">
              &lt;HOLISTIC SEO/&gt;
            </h3>
            <p className="text-xs tracking-wide uppercase text-gray-400 mb-6">
              A mindset for coder marketers
            </p>

            <p className="text-gray-400 leading-relaxed">
              Ready to elevate your online presence? Contact us today to
              discuss your project and discover how we can bring your vision
              to life.
            </p>
          </div>

          {/* RIGHT LINKS */}
          <div className="flex gap-10 text-gray-300">
            <ul className="space-y-3">
              <li>
                <Link href="/about-us" className="hover:text-white transition">
                  About us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/blogs" className="hover:text-white transition">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/testimonial" className="hover:text-white transition">
                  Testimonials
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* BOTTOM SECTION */}
        <div className="mt-20 flex flex-col sm:flex-row justify-between items-center gap-8">

          {/* LEFT BOTTOM */}
          <p className="text-gray-400 flex items-center gap-2 text-sm">
            <Heart size={16} className="text-gray-400" />
            Made with love powered by holisticseo.digital
          </p>

          {/* SOCIAL ICONS */}
          <div className="flex gap-4">
            <SocialIcon icon={<Instagram size={18} />} />
            <SocialIcon icon={<Linkedin size={18} />} />
            <SocialIcon icon={<Music2 size={18} />} />
            <SocialIcon icon={<Dribbble size={18} />} />
          </div>
        </div>

      </div>
    </footer>
  );
}

/* SOCIAL ICON WRAPPER */
function SocialIcon({ icon }: { icon: React.ReactNode }) {
  return (
    <div className="w-12 h-12 flex items-center justify-center rounded-full bg-white text-black hover:scale-105 transition cursor-pointer">
      {icon}
    </div>
  );
}
