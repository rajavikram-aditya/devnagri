"use client";

/* ============================================================
   MarkerPanel — Heritage site info panel
   Slides in from the right when a map marker is clicked.
   Uses framer-motion for the temple-door-opening animation.
   ============================================================ */

import { motion, AnimatePresence } from "framer-motion";
import type { Monument } from "@/lib/monuments";

interface MarkerPanelProps {
  monument: Monument | null;
  onClose: () => void;
}

export default function MarkerPanel({ monument, onClose }: MarkerPanelProps) {
  return (
    <AnimatePresence>
      {monument && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Panel */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full z-[70] w-full max-w-md flex flex-col"
            style={{
              background: "linear-gradient(180deg, #1a1a1a, #0e0e0e)",
              borderLeft: "1px solid rgba(255,179,71,0.15)",
            }}
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 w-10 h-10 rounded-full flex items-center justify-center transition-colors"
              style={{
                border: "1px solid rgba(255,179,71,0.2)",
                color: "#ffb347",
              }}
              aria-label="Close panel"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            {/* Content */}
            <div className="flex flex-col p-8 pt-20 overflow-y-auto flex-1">
              {/* Era badge */}
              <span
                className="inline-block self-start px-3 py-1 rounded text-xs font-semibold tracking-wider uppercase mb-4"
                style={{
                  fontFamily: "var(--font-cormorant), serif",
                  background: "rgba(255,179,71,0.1)",
                  border: "1px solid rgba(255,179,71,0.25)",
                  color: "#ffb347",
                }}
              >
                {monument.era}
              </span>

              {/* Hindi name */}
              <h2
                className="text-3xl mb-1"
                style={{
                  fontFamily: "var(--font-tiro), serif",
                  color: "#ffb347",
                }}
              >
                {monument.nameHindi}
              </h2>

              {/* English name */}
              <h3
                className="text-xl mb-6 font-semibold"
                style={{
                  fontFamily: "var(--font-cormorant), serif",
                  color: "#f5f0e1",
                }}
              >
                {monument.nameEnglish}
              </h3>

              {/* Decorative divider */}
              <div
                className="w-12 h-[2px] mb-6"
                style={{
                  background:
                    "linear-gradient(90deg, #ffb347, transparent)",
                }}
              />

              {/* Description */}
              <p
                className="text-base leading-relaxed mb-8"
                style={{
                  fontFamily: "var(--font-cormorant), serif",
                  color: "rgba(245,240,225,0.75)",
                  lineHeight: 1.8,
                }}
              >
                {monument.description}
              </p>

              {/* Metadata grid */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { label: "Founded", value: monument.founded },
                  { label: "State", value: monument.state },
                  {
                    label: "Best Time",
                    value: monument.bestTime,
                  },
                  {
                    label: "UNESCO",
                    value: monument.unesco ? "Yes ✦" : "No",
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="p-3 rounded-lg"
                    style={{
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid rgba(255,255,255,0.06)",
                    }}
                  >
                    <span
                      className="block text-[10px] uppercase tracking-wider mb-1"
                      style={{ color: "rgba(255,179,71,0.6)" }}
                    >
                      {item.label}
                    </span>
                    <span
                      className="text-sm font-semibold"
                      style={{
                        fontFamily: "var(--font-cormorant), serif",
                        color: "#f5f0e1",
                      }}
                    >
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* View in 3D button (placeholder action) */}
              <button
                className="btn-arch w-full py-3 text-sm font-semibold tracking-wider uppercase transition-all duration-300 hover:scale-[1.02]"
                style={{
                  fontFamily: "var(--font-cormorant), serif",
                  color: "#0e0e0e",
                  background:
                    "linear-gradient(135deg, #ffb347, #ff8c00)",
                  boxShadow: "0 0 20px rgba(255,179,71,0.2)",
                }}
              >
                View in 3D
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
