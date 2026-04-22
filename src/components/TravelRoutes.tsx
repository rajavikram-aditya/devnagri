"use client";

/* ============================================================
   TravelRoutes — 3 curated heritage travel routes
   Each route card shows cities, a mini SVG path connecting
   locations, and expands on click to show full details.
   ============================================================ */

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface RouteCity {
  name: string;
  nameHindi: string;
  x: number; // SVG coordinate for mini-map
  y: number;
}

interface TravelRoute {
  id: string;
  titleHindi: string;
  titleEnglish: string;
  description: string;
  duration: string;
  highlights: string;
  cities: RouteCity[];
  color: string;
}

const routes: TravelRoute[] = [
  {
    id: "golden-triangle",
    titleHindi: "स्वर्ण त्रिभुज",
    titleEnglish: "Golden Triangle",
    description:
      "India's most iconic travel route connects three of northern India's grandest cities. From the Mughal splendour of Delhi's Red Fort, to the eternal beauty of the Taj Mahal in Agra, to the Pink City of Jaipur with its Hawa Mahal and Amber Fort — this is India distilled.",
    duration: "5–7 Days",
    highlights: "Red Fort, Taj Mahal, Hawa Mahal, Amber Fort, Qutub Minar",
    cities: [
      { name: "Delhi", nameHindi: "दिल्ली", x: 50, y: 20 },
      { name: "Agra", nameHindi: "आगरा", x: 70, y: 60 },
      { name: "Jaipur", nameHindi: "जयपुर", x: 25, y: 55 },
    ],
    color: "#ffb347",
  },
  {
    id: "cave-circuit",
    titleHindi: "गुफ़ा परिपथ",
    titleEnglish: "Cave Circuit",
    description:
      "Maharashtra's cave temple circuit spans two millennia of rock-cut art. The Buddhist masterpieces of Ajanta, the Hindu and Jain caves of Ellora with the monolithic Kailasa temple, and the island sanctuary of Elephanta near Mumbai — a pilgrimage through stone and devotion.",
    duration: "4–5 Days",
    highlights: "Ajanta Paintings, Kailasa Temple, Elephanta Shiva",
    cities: [
      { name: "Ajanta", nameHindi: "अजंता", x: 35, y: 25 },
      { name: "Ellora", nameHindi: "एलोरा", x: 40, y: 50 },
      { name: "Elephanta", nameHindi: "एलिफेंटा", x: 60, y: 80 },
    ],
    color: "#4a90d9",
  },
  {
    id: "temple-trail-south",
    titleHindi: "दक्षिण मंदिर मार्ग",
    titleEnglish: "Temple Trail South",
    description:
      "The great Dravidian temple trail of Tamil Nadu follows the Bay of Bengal coast from the towering gopurams of Madurai's Meenakshi temple, past the Brihadeeswarar temple in Thanjavur — a marvel of Chola architecture — to the shore temples of Mahabalipuram carved from living rock.",
    duration: "5–6 Days",
    highlights:
      "Meenakshi Temple, Brihadeeswarar Temple, Shore Temple, Pancha Rathas",
    cities: [
      { name: "Madurai", nameHindi: "मदुरै", x: 40, y: 80 },
      { name: "Thanjavur", nameHindi: "तंजावूर", x: 55, y: 55 },
      { name: "Mahabalipuram", nameHindi: "महाबलीपुरम", x: 70, y: 30 },
    ],
    color: "#c0392b",
  },
];

export default function TravelRoutes() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section
      className="relative py-24 px-6 sm:px-12"
      style={{ background: "#0e0e0e" }}
    >
      {/* Section header */}
      <div className="max-w-5xl mx-auto mb-14 text-center">
        <p
          className="text-[10px] uppercase tracking-[0.2em] mb-2"
          style={{ color: "rgba(255,179,71,0.5)" }}
        >
          Curated Journeys
        </p>
        <h2
          className="text-3xl sm:text-4xl mb-2"
          style={{
            fontFamily: "var(--font-tiro), serif",
            color: "#ffb347",
          }}
        >
          यात्रा मार्ग
        </h2>
        <p
          className="text-base"
          style={{
            fontFamily: "var(--font-cormorant), serif",
            color: "rgba(245,240,225,0.5)",
          }}
        >
          Three legendary routes through India&apos;s heritage heartland
        </p>
      </div>

      {/* Route cards */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {routes.map((route) => {
          const isExpanded = expandedId === route.id;

          return (
            <motion.div
              key={route.id}
              layout
              className="relative rounded-lg overflow-hidden"
              style={{
                background: "rgba(26,26,26,0.85)",
                border: `1px solid ${isExpanded ? `${route.color}40` : "rgba(255,255,255,0.06)"}`,
                gridColumn: isExpanded ? "1 / -1" : undefined,
              }}
              onClick={() =>
                setExpandedId(isExpanded ? null : route.id)
              }
              role="button"
              tabIndex={0}
            >
              <div className={`p-6 ${isExpanded ? "sm:flex sm:gap-8" : ""}`}>
                {/* Mini map with connection path */}
                <div
                  className={`${isExpanded ? "sm:w-60 sm:flex-shrink-0" : ""} mb-5 sm:mb-0`}
                >
                  <svg
                    viewBox="0 0 100 100"
                    className="w-full h-32 sm:h-40"
                    fill="none"
                  >
                    {/* Connection lines between cities */}
                    <polyline
                      points={route.cities
                        .map((c) => `${c.x},${c.y}`)
                        .join(" ")}
                      stroke={route.color}
                      strokeWidth="1"
                      strokeDasharray="4 3"
                      opacity={0.5}
                      fill="none"
                    />
                    {/* Close the triangle/path */}
                    <line
                      x1={route.cities[route.cities.length - 1].x}
                      y1={route.cities[route.cities.length - 1].y}
                      x2={route.cities[0].x}
                      y2={route.cities[0].y}
                      stroke={route.color}
                      strokeWidth="1"
                      strokeDasharray="4 3"
                      opacity={0.3}
                    />
                    {/* City dots and labels */}
                    {route.cities.map((city) => (
                      <g key={city.name}>
                        <circle
                          cx={city.x}
                          cy={city.y}
                          r="4"
                          fill={route.color}
                          opacity={0.9}
                        />
                        <circle
                          cx={city.x}
                          cy={city.y}
                          r="7"
                          fill="none"
                          stroke={route.color}
                          strokeWidth="0.5"
                          opacity={0.4}
                        />
                        <text
                          x={city.x}
                          y={city.y + 14}
                          textAnchor="middle"
                          fill={route.color}
                          fontSize="7"
                          fontFamily="serif"
                          opacity={0.7}
                        >
                          {city.name}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>

                {/* Text content */}
                <div className="flex-1">
                  {/* Hindi title */}
                  <h3
                    className="text-xl mb-0.5"
                    style={{
                      fontFamily: "var(--font-tiro), serif",
                      color: route.color,
                    }}
                  >
                    {route.titleHindi}
                  </h3>
                  {/* English title */}
                  <h4
                    className="text-base font-semibold mb-2"
                    style={{
                      fontFamily: "var(--font-cormorant), serif",
                      color: "#f5f0e1",
                    }}
                  >
                    {route.titleEnglish}
                  </h4>

                  {/* Duration badge */}
                  <span
                    className="inline-block px-2 py-0.5 rounded text-[10px] uppercase tracking-wider mb-3"
                    style={{
                      background: `${route.color}15`,
                      border: `1px solid ${route.color}30`,
                      color: route.color,
                    }}
                  >
                    {route.duration}
                  </span>

                  {/* Expanded details */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <p
                          className="text-sm leading-relaxed mb-4 mt-2"
                          style={{
                            fontFamily: "var(--font-cormorant), serif",
                            color: "rgba(245,240,225,0.65)",
                            lineHeight: 1.8,
                          }}
                        >
                          {route.description}
                        </p>
                        <p
                          className="text-[11px] uppercase tracking-wider"
                          style={{ color: `${route.color}80` }}
                        >
                          Highlights: {route.highlights}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {!isExpanded && (
                    <p
                      className="text-xs mt-2"
                      style={{ color: "rgba(245,240,225,0.3)" }}
                    >
                      Click to explore route →
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
