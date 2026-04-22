"use client";

/* ============================================================
   MapSection — Interactive Mapbox GL JS map of India
   • Dark/Light mode toggle with sun/moon icon
   • 8 custom glowing gold teardrop markers with diya flame animation
   • Search bar styled like a temple arch input
   • FlyTo intro animation through 3 monuments
   • Legend in bottom-left corner
   • Clicking a marker opens MarkerPanel

   IMPORTANT: This component must be dynamically imported with
   { ssr: false } because Mapbox GL JS requires the browser.
   Get your free Mapbox token at https://mapbox.com
   Add it to .env.local as NEXT_PUBLIC_MAPBOX_TOKEN
   ============================================================ */

import "mapbox-gl/dist/mapbox-gl.css";
import { useState, useRef, useCallback, useEffect } from "react";
import Map, { Marker, type MapRef } from "react-map-gl/mapbox";
import monuments, { type Monument } from "@/lib/monuments";
import { MAP_STYLES, INDIA_CENTER } from "@/lib/mapStyles";
import MarkerPanel from "./MarkerPanel";

const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || "";

export default function MapSection() {
  const mapRef = useRef<MapRef>(null);
  const [isDark, setIsDark] = useState(true);
  const [selectedMonument, setSelectedMonument] = useState<Monument | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [highlightedIds, setHighlightedIds] = useState<Set<string>>(new Set());
  const [hasFlown, setHasFlown] = useState(false);

  /* Filter monuments by search query */
  const handleSearch = useCallback(
    (query: string) => {
      setSearchQuery(query);
      if (!query.trim()) {
        setHighlightedIds(new Set());
        return;
      }
      const q = query.toLowerCase();
      const matched = monuments
        .filter(
          (m) =>
            m.nameEnglish.toLowerCase().includes(q) ||
            m.nameHindi.includes(q) ||
            m.state.toLowerCase().includes(q)
        )
        .map((m) => m.id);
      setHighlightedIds(new Set(matched));

      /* Fly to first match */
      if (matched.length > 0) {
        const first = monuments.find((m) => m.id === matched[0]);
        if (first && mapRef.current) {
          mapRef.current.flyTo({
            center: [first.lng, first.lat],
            zoom: 8,
            duration: 1500,
          });
        }
      }
    },
    []
  );

  /* FlyTo intro: visit 3 monuments, then return to India view */
  const runFlyToIntro = useCallback(() => {
    if (hasFlown || !mapRef.current) return;
    setHasFlown(true);

    const flyPoints = [
      { lng: monuments[0].lng, lat: monuments[0].lat, zoom: 8 },   // Taj Mahal
      { lng: monuments[2].lng, lat: monuments[2].lat, zoom: 8 },   // Hampi
      { lng: monuments[6].lng, lat: monuments[6].lat, zoom: 8 },   // Konark
    ];

    let i = 0;
    const flyNext = () => {
      if (i < flyPoints.length) {
        mapRef.current?.flyTo({
          center: [flyPoints[i].lng, flyPoints[i].lat],
          zoom: flyPoints[i].zoom,
          duration: 2000,
        });
        i++;
        setTimeout(flyNext, 2500);
      } else {
        /* Return to default India view */
        mapRef.current?.flyTo({
          center: [INDIA_CENTER.longitude, INDIA_CENTER.latitude],
          zoom: INDIA_CENTER.zoom,
          duration: 2000,
        });
      }
    };

    /* Start after a short delay */
    setTimeout(flyNext, 800);
  }, [hasFlown]);

  return (
    <section
      id="map-section"
      className="relative w-full"
      style={{ height: "100vh", background: "#0e0e0e" }}
    >
      {/* ---- Search bar (temple arch style) ---- */}
      <div className="absolute top-5 left-1/2 -translate-x-1/2 z-20 w-[90%] max-w-md">
        <input
          type="text"
          placeholder="Search monuments — Taj Mahal, Hampi, Delhi…"
          value={searchQuery}
          onChange={(e) => handleSearch(e.target.value)}
          className="w-full px-5 py-3 text-sm rounded-t-[50%] rounded-b-lg"
          style={{
            fontFamily: "var(--font-cormorant), serif",
            background: "rgba(26,26,26,0.9)",
            border: "1px solid rgba(255,179,71,0.2)",
            color: "#f5f0e1",
            backdropFilter: "blur(8px)",
            outline: "none",
            borderRadius: "30% 30% 8px 8px / 20% 20% 8px 8px",
          }}
        />
      </div>

      {/* ---- Day/Night toggle ---- */}
      <button
        onClick={() => setIsDark(!isDark)}
        className="absolute top-5 right-5 z-20 w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300"
        style={{
          background: isDark
            ? "rgba(255,179,71,0.1)"
            : "rgba(0,0,0,0.3)",
          border: `1px solid ${isDark ? "rgba(255,179,71,0.3)" : "rgba(0,0,0,0.2)"}`,
          backdropFilter: "blur(8px)",
        }}
        aria-label="Toggle day/night mode"
      >
        {isDark ? (
          /* Moon icon */
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#ffb347"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
        ) : (
          /* Sun icon */
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#ff8c00"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="5" />
            <line x1="12" y1="1" x2="12" y2="3" />
            <line x1="12" y1="21" x2="12" y2="23" />
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
            <line x1="1" y1="12" x2="3" y2="12" />
            <line x1="21" y1="12" x2="23" y2="12" />
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
          </svg>
        )}
      </button>

      {/* ---- Legend ---- */}
      <div
        className="absolute bottom-6 left-4 z-20 p-3 rounded-lg"
        style={{
          background: "rgba(14,14,14,0.85)",
          border: "1px solid rgba(255,255,255,0.08)",
          backdropFilter: "blur(8px)",
        }}
      >
        <p
          className="text-[10px] uppercase tracking-wider mb-2 font-semibold"
          style={{ color: "rgba(255,179,71,0.6)" }}
        >
          Legend
        </p>
        {[
          { color: "#ffb347", label: "Heritage Site" },
          { color: "#c0392b", label: "UNESCO Site" },
          { color: "#4a90d9", label: "Cave Complex" },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-2 mb-1">
            <span
              className="w-2.5 h-2.5 rounded-full inline-block"
              style={{
                background: item.color,
                boxShadow: `0 0 6px ${item.color}40`,
              }}
            />
            <span
              className="text-[11px]"
              style={{
                fontFamily: "var(--font-cormorant), serif",
                color: "rgba(245,240,225,0.6)",
              }}
            >
              {item.label}
            </span>
          </div>
        ))}
      </div>

      {/* ---- Mapbox Map ---- */}
      <Map
        ref={mapRef}
        initialViewState={{
          longitude: INDIA_CENTER.longitude,
          latitude: INDIA_CENTER.latitude,
          zoom: INDIA_CENTER.zoom,
        }}
        mapStyle={isDark ? MAP_STYLES.dark : MAP_STYLES.light}
        mapboxAccessToken={MAPBOX_TOKEN}
        style={{ width: "100%", height: "100%" }}
        attributionControl={false}
        onLoad={runFlyToIntro}
      >
        {/* Custom glowing markers for each monument */}
        {monuments.map((m) => {
          const isHighlighted =
            highlightedIds.size === 0 || highlightedIds.has(m.id);
          const isCave = m.id === "ajanta-caves";
          const markerColor = isCave ? "#4a90d9" : m.unesco ? "#c0392b" : "#ffb347";

          return (
            <Marker
              key={m.id}
              longitude={m.lng}
              latitude={m.lat}
              anchor="bottom"
            >
              <div
                className="map-marker relative flex flex-col items-center"
                onClick={() => setSelectedMonument(m)}
                style={{
                  opacity: isHighlighted ? 1 : 0.3,
                  transition: "opacity 0.3s",
                }}
                role="button"
                aria-label={`View ${m.nameEnglish}`}
              >
                {/* Diya flame on top */}
                <div
                  className="w-3 h-4 rounded-full mb-[-4px] z-10"
                  style={{
                    background: `radial-gradient(circle, ${markerColor}, transparent)`,
                    animation: "flameFlicker 1.5s ease-in-out infinite",
                    filter: `drop-shadow(0 0 4px ${markerColor})`,
                  }}
                />
                {/* Teardrop body */}
                <div
                  className="w-6 h-8"
                  style={{
                    background: `linear-gradient(180deg, ${markerColor}, ${markerColor}80)`,
                    clipPath:
                      "polygon(50% 0%, 80% 30%, 100% 60%, 85% 85%, 50% 100%, 15% 85%, 0% 60%, 20% 30%)",
                    animation: "diyaPulse 2.5s ease-in-out infinite",
                    filter: `drop-shadow(0 0 8px ${markerColor}60)`,
                  }}
                />
                {/* Label */}
                <span
                  className="mt-1 text-[9px] font-semibold whitespace-nowrap px-1.5 py-0.5 rounded"
                  style={{
                    fontFamily: "var(--font-cormorant), serif",
                    color: "#f5f0e1",
                    background: "rgba(14,14,14,0.7)",
                    backdropFilter: "blur(4px)",
                  }}
                >
                  {m.nameEnglish}
                </span>
              </div>
            </Marker>
          );
        })}
      </Map>

      {/* ---- Side panel ---- */}
      <MarkerPanel
        monument={selectedMonument}
        onClose={() => setSelectedMonument(null)}
      />
    </section>
  );
}
