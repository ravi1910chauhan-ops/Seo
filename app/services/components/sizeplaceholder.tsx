import { useRef, useEffect, useState } from "react";
import Link from "next/link";



function SizePlaceholder({ href }: { href: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });

  useEffect(() => {
    if (!ref.current) return;

    const update = () => {
      const rect = ref.current!.getBoundingClientRect();
      setSize({
        w: Math.round(rect.width),
        h: Math.round(rect.height),
      });
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(ref.current);

    return () => ro.disconnect();
  }, []);

  return (
    <Link href={href}>
      <div
        ref={ref}
        className="
          w-full h-40
          rounded-lg border border-white/20
          overflow-hidden cursor-pointer
          hover:opacity-90 transition
          bg-[#141414]
          bg-[linear-gradient(90deg,#1c1c1c_25%,transparent_25%),linear-gradient(#1c1c1c_25%,transparent_25%)]
          bg-[length:8px_8px]
          flex flex-col items-center justify-center
          text-xs font-mono text-white/60
        "
      >
        <span>{size.w} × {size.h}</span>
        <span className="text-[10px] opacity-50 mt-1">PLACEHOLDER</span>
      </div>
    </Link>
  );
}

export default SizePlaceholder;