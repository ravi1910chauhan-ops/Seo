"use client";

import { useEffect, useState } from "react";

export default function Loader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(t);
  }, []);

  if (!loading) return null;

  return (
    <div className="fixed inset-0 z-[10000] bg-[#0b0b0b] flex items-center justify-center">
      <span className="text-white text-xl tracking-widest animate-pulse">
        Loading
      </span>
    </div>
  );
}
