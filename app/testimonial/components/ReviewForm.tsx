"use client";

import { useState } from "react";

/* ================= DATA ================= */

const CATEGORIES = [
  "Python SEO",
  "Tech SEO",
  "Theoretical SEO",
  "On-Page SEO",
  "Page Speed",
  "UX",
  "Marketing",
];

type ReviewFormState = {
  name: string;
  email: string;
  category: string;
  rating: number;
  review: string;
};

/* ================= FLOATING INPUT ================= */

function FloatingInput({
  label,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <div className="relative">
      <input
        {...props}
        placeholder=" "
        className="
          peer w-full bg-transparent text-white
          border-b border-white/15 py-3
          outline-none focus:border-[#3DD47E]
          transition
        "
      />
      <label
        className="
          absolute left-0 top-3 text-gray-500 text-sm pointer-events-none
          transition-all duration-200

          peer-placeholder-shown:top-3
          peer-placeholder-shown:text-sm

          peer-focus:-top-2
          peer-focus:text-xs
          peer-focus:text-[#3DD47E]

          peer-not-placeholder-shown:-top-2
          peer-not-placeholder-shown:text-xs
          peer-not-placeholder-shown:text-[#3DD47E]
        "
      >
        {label}
      </label>
    </div>
  );
}

/* ================= FLOATING TEXTAREA ================= */

function FloatingTextarea({
  label,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string }) {
  return (
    <div className="relative">
      <textarea
        {...props}
        placeholder=" "
        className="
          peer w-full bg-transparent text-white
          border-b border-white/15 py-3
          outline-none focus:border-[#3DD47E]
          resize-none transition
        "
      />
      <label
        className="
          absolute left-0 top-3 text-gray-500 text-sm pointer-events-none
          transition-all duration-200

          peer-placeholder-shown:top-3
          peer-placeholder-shown:text-sm

          peer-focus:-top-2
          peer-focus:text-xs
          peer-focus:text-[#3DD47E]

          peer-not-placeholder-shown:-top-2
          peer-not-placeholder-shown:text-xs
          peer-not-placeholder-shown:text-[#3DD47E]
        "
      >
        {label}
      </label>
    </div>
  );
}

/* ================= COMPONENT ================= */

export default function SimpleReviewForm() {
  const [form, setForm] = useState<ReviewFormState>({
    name: "",
    email: "",
    category: "",
    rating: 0,
    review: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleCategorySelect = (category: string) => {
    setForm((prev) => ({ ...prev, category }));
    setIsDropdownOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({
      name: "",
      email: "",
      category: "",
      rating: 0,
      review: "",
    });
  };

  return (
    <section className="bg-[#0D0D0D] py-24 px-4">
      <div className="max-w-lg mx-auto">
        {/* HEADER */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-semibold text-white">
            Share Your Experience
          </h2>
          <p className="mt-3 text-gray-400 text-sm">
            Your honest feedback helps us grow.
          </p>
        </div>

        {/* FORM CARD */}
        <div className="bg-[#131313] rounded-2xl p-8 border border-white/10">
          <form onSubmit={handleSubmit} className="space-y-8">

            <FloatingInput
              name="name"
              label="Full Name"
              value={form.name}
              required
              onChange={(e) =>
                setForm((p) => ({ ...p, name: e.target.value }))
              }
            />

            <FloatingInput
              name="email"
              type="email"
              label="Email Address"
              value={form.email}
              required
              onChange={(e) =>
                setForm((p) => ({ ...p, email: e.target.value }))
              }
            />

            {/* CATEGORY DROPDOWN */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsDropdownOpen((v) => !v)}
                className="
                  w-full bg-transparent text-white
                  border-b border-white/15 py-3
                  flex items-center justify-between
                  focus:border-[#3DD47E] transition
                "
              >
                <span className={form.category ? "text-white" : "text-gray-500"}>
                  {form.category || "Category"}
                </span>
                <span className={`transition ${isDropdownOpen ? "rotate-180" : ""}`}>
                  ▼
                </span>
              </button>

              {isDropdownOpen && (
                <div className="absolute top-full left-0 w-full bg-black border border-gray-800 mt-2 z-10">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => handleCategorySelect(cat)}
                      className="w-full text-left px-4 py-3 text-white hover:bg-gray-900"
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* STAR RATING */}
            <div>
              <p className="text-sm text-gray-500 mb-2">Rating</p>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() =>
                      setForm((p) => ({ ...p, rating: star }))
                    }
                    className={`text-2xl transition ${
                      form.rating >= star
                        ? "text-[#3DD47E]"
                        : "text-gray-700"
                    } hover:scale-110`}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>

            <FloatingTextarea
              name="review"
              label="Your Review"
              rows={4}
              value={form.review}
              required
              onChange={(e) =>
                setForm((p) => ({ ...p, review: e.target.value }))
              }
            />

            <button
              type="submit"
              className="w-full rounded-xl py-4 bg-[#3DD47E] text-black font-medium hover:opacity-90 transition"
            >
              Submit Review
            </button>
          </form>

          {submitted && (
            <p className="mt-6 text-center text-[#3DD47E] text-sm">
              ✓ Thank you! Your review has been submitted.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
