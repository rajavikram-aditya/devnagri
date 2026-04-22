"use client";

/* ============================================================
   MonumentGrid — Filterable 3-column monument card grid
   • Filter bar with temple-arch pill buttons (All, North, South, etc.)
   • Framer Motion layout animations for filter transitions
   • Staggered fade-in on scroll
   • vanilla-tilt parallax hover effect on each card
   ============================================================ */

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import monuments, { type Monument } from "@/lib/monuments";

type Filter = "all" | "north" | "south" | "east" | "west" | "unesco";

const FILTERS: { key: Filter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "north", label: "North" },
  { key: "south", label: "South" },
  { key: "east", label: "East" },
  { key: "west", label: "West" },
  { key: "unesco", label: "UNESCO" },
];

/* Monument card with tilt effect */
function MonumentCard({ monument }: { monument: Monument }) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    /* Dynamically import vanilla-tilt to avoid SSR issues */
    let tiltInstance: { destroy: () => void } | null = null;

    import("vanilla-tilt").then((VanillaTilt) => {
      if (el) {
        VanillaTilt.default.init(el, {
          max: 8,
          speed: 400,
          glare: true,
          "max-glare": 0.15,
          scale: 1.02,
        });
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        tiltInstance = (el as any).vanillaTilt;
      }
    });

    return () => {
      if (tiltInstance) tiltInstance.destroy();
    };
  }, []);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <div
        ref={cardRef}
        className="monument-card group relative rounded-lg overflow-hidden"
        style={{
          background: "rgba(26,26,26,0.9)",
          border: "1px solid rgba(255,179,71,0.1)",
          transformStyle: "preserve-3d",
        }}
      >
        {/* Image placeholder area */}
        <div
          className="relative w-full h-52 overflow-hidden"
          style={{
            background: `linear-gradient(135deg, rgba(255,179,71,0.08), rgba(192,57,43,0.05))`,
          }}
        >
          {/* Architectural pattern placeholder */}
          <div className="absolute inset-0 flex items-center justify-center">
            <svg
              width="80"
              height="80"
              viewBox="0 0 100 100"
              fill="none"
              stroke="rgba(255,179,71,0.15)"
              strokeWidth="0.5"
            >
              <circle cx="50" cy="50" r="45" />
              <circle cx="50" cy="50" r="35" />
              <circle cx="50" cy="50" r="25" />
              <circle cx="50" cy="50" r="15" />
              {Array.from({ length: 8 }).map((_, i) => {
                const angle = (i * 360) / 8;
                const rad = (angle * Math.PI) / 180;
                return (
                  <line
                    key={i}
                    x1="50"
                    y1="50"
                    x2={50 + 45 * Math.cos(rad)}
                    y2={50 + 45 * Math.sin(rad)}
                  />
                );
              })}
            </svg>
          </div>

          {/* Hover gold gradient overlay */}
          <div
            className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,179,71,0.3), rgba(255,140,0,0.1))",
            }}
          >
            <span
              className="text-sm uppercase tracking-[0.15em] font-semibold"
              style={{
                fontFamily: "var(--font-cormorant), serif",
                color: "#ffb347",
              }}
            >
              Explore
            </span>
          </div>

          {/* UNESCO badge */}
          {monument.unesco && (
            <span
              className="absolute top-3 right-3 px-2 py-1 rounded text-[9px] uppercase tracking-wider font-bold"
              style={{
                background: "rgba(192,57,43,0.8)",
                color: "#fff",
              }}
            >
              UNESCO
            </span>
          )}
        </div>

        {/* Card body */}
        <div className="p-5">
          {/* Hindi name */}
          <h3
            className="text-xl mb-0.5"
            style={{
              fontFamily: "var(--font-tiro), serif",
              color: "#ffb347",
            }}
          >
            {monument.nameHindi}
          </h3>
          {/* English name */}
          <h4
            className="text-base font-semibold mb-3"
            style={{
              fontFamily: "var(--font-cormorant), serif",
              color: "#f5f0e1",
            }}
          >
            {monument.nameEnglish}
          </h4>

          {/* State & Era tags */}
          <div className="flex gap-2 flex-wrap">
            <span
              className="px-2 py-0.5 rounded text-[10px] uppercase tracking-wider"
              style={{
                background: "rgba(255,179,71,0.08)",
                border: "1px solid rgba(255,179,71,0.15)",
                color: "rgba(255,179,71,0.7)",
              }}
            >
              {monument.state}
            </span>
            <span
              className="px-2 py-0.5 rounded text-[10px] uppercase tracking-wider"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.06)",
                color: "rgba(245,240,225,0.5)",
              }}
            >
              {monument.era}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function MonumentGrid() {
  const [filter, setFilter] = useState<Filter>("all");

  const filtered = monuments.filter((m) => {
    if (filter === "all") return true;
    if (filter === "unesco") return m.unesco;
    return m.region === filter;
  });

  return (
    <section
      className="relative py-24 px-6 sm:px-12"
      style={{ background: "#0e0e0e" }}
    >
      {/* Section header */}
      <div className="max-w-6xl mx-auto mb-12 text-center">
        <p
          className="text-[10px] uppercase tracking-[0.2em] mb-2"
          style={{ color: "rgba(255,179,71,0.5)" }}
        >
          Heritage Monuments
        </p>
        <h2
          className="text-3xl sm:text-4xl mb-2"
          style={{
            fontFamily: "var(--font-tiro), serif",
            color: "#ffb347",
          }}
        >
          स्मारक
        </h2>
        <p
          className="text-base"
          style={{
            fontFamily: "var(--font-cormorant), serif",
            color: "rgba(245,240,225,0.5)",
          }}
        >
          Explore India&apos;s architectural wonders across regions and eras
        </p>
      </div>

      {/* ---- Filter bar ---- */}
      <div className="max-w-6xl mx-auto flex justify-center gap-3 flex-wrap mb-12">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className="px-5 py-2 text-xs uppercase tracking-wider font-semibold transition-all duration-300"
            style={{
              fontFamily: "var(--font-cormorant), serif",
              borderRadius: "50% 50% 8px 8px / 25% 25% 8px 8px",
              background:
                filter === f.key
                  ? "rgba(255,179,71,0.15)"
                  : "rgba(255,255,255,0.03)",
              border: `1px solid ${filter === f.key ? "rgba(255,179,71,0.4)" : "rgba(255,255,255,0.06)"}`,
              color:
                filter === f.key ? "#ffb347" : "rgba(245,240,225,0.5)",
            }}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* ---- Card grid ---- */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filtered.map((m) => (
            <MonumentCard key={m.id} monument={m} />
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
