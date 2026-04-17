type CutPosition =
  | "left-bottom"
  | "right-bottom"
  | "left-top"
  | "right-top";

type Props = {
  children: React.ReactNode;
  cutPosition?: CutPosition;
};

export default function SteppedSectionCard({
  children,
  cutPosition = "left-bottom",
}: Props) {
  const positionMap: Record<CutPosition, string> = {
    "left-bottom": "left-0 bottom-0 -translate-x-20 translate-y-20",
    "right-bottom": "right-0 bottom-0 translate-x-20 translate-y-20",
    "left-top": "left-0 top-0 -translate-x-20 -translate-y-20",
    "right-top": "right-0 top-0 translate-x-20 -translate-y-20",
  };

  return (
    <section className="px-4 py-32">
      <div className="relative max-w-7xl mx-auto">

        {/* STEP CARD (BACKGROUND) */}
        <div
          className={`absolute ${positionMap[cutPosition]} z-0 pointer-events-none`}
        >
          <div className="w-64 h-32 sm:w-72 sm:h-36 bg-[#0b0b0b] border border-gray-800 rounded-3xl" />
        </div>

        {/* MAIN CARD */}
        <div className="relative z-10 bg-[#0b0b0b] border border-gray-800 rounded-3xl p-10 sm:p-14 lg:p-16">
          {children}
        </div>

        {/* SPACE RESERVER (IMPORTANT) */}
        <div className="h-20" />
      </div>
    </section>
  );
}
