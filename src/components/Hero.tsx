"use client";

/* ============================================================
   Hero Section
   • Dynamically imports HeroScene (Three.js particles) with ssr:false
   • SVG India map outline with stroke-dashoffset animation
   • Rotating mandala background
   • Stat counters animate on viewport entry
   • Bouncing scroll chevron at bottom
   ============================================================ */

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* Dynamic import: Three.js scene (browser only) */
const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const mapRef = useRef<SVGSVGElement>(null);
  const taglineRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    /* ---- SVG draw + text reveal timeline ---- */
    const tl = gsap.timeline({ delay: 3.8 }); // wait for LoadingScreen

    /* Animate the India map path drawing */
    const paths = mapRef.current?.querySelectorAll("path");
    if (paths) {
      paths.forEach((path) => {
        const length = path.getTotalLength();
        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
      });

      tl.to(paths, {
        strokeDashoffset: 0,
        duration: 3,
        ease: "power2.inOut",
        stagger: 0.1,
      });
    }

    /* Fade in tagline, subtitle, button */
    tl.fromTo(
      taglineRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
      "-=1.5"
    );
    tl.fromTo(
      subtitleRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
      "-=0.4"
    );
    tl.fromTo(
      btnRef.current,
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.5)" },
      "-=0.2"
    );

    /* ---- Stat counter scroll trigger ---- */
    const statEls = statsRef.current?.querySelectorAll("[data-count]");
    if (statEls) {
      statEls.forEach((el) => {
        const target = parseInt(el.getAttribute("data-count") || "0", 10);
        ScrollTrigger.create({
          trigger: el,
          start: "top 85%",
          once: true,
          onEnter: () => {
            gsap.fromTo(
              el,
              { textContent: "0" },
              {
                textContent: target,
                duration: 2,
                ease: "power2.out",
                snap: { textContent: 1 },
                onUpdate: function () {
                  el.textContent = Math.round(
                    parseFloat(el.textContent || "0")
                  ).toString();
                  if (el.getAttribute("data-suffix")) {
                    el.textContent += el.getAttribute("data-suffix");
                  }
                },
              }
            );
          },
        });
      });
    }

    return () => {
      tl.kill();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  const scrollToMap = () => {
    const mapSection = document.getElementById("map-section");
    if (mapSection) mapSection.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: "#0e0e0e" }}
    >
      {/* Three.js golden dust particles */}
      <HeroScene />

      {/* Mandala background — slow rotating at 10% opacity */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{ zIndex: 1 }}
      >
        <svg
          viewBox="0 0 400 400"
          className="w-[500px] h-[500px] sm:w-[700px] sm:h-[700px] opacity-[0.06]"
          style={{ animation: "mandalaRotate 120s linear infinite" }}
        >
          {/* Mandala concentric rings */}
          {[180, 150, 120, 90, 60, 30].map((r, i) => (
            <circle
              key={i}
              cx="200"
              cy="200"
              r={r}
              fill="none"
              stroke="#ffb347"
              strokeWidth="0.5"
            />
          ))}
          {/* Radial lines */}
          {Array.from({ length: 16 }).map((_, i) => {
            const angle = (i * 360) / 16;
            const rad = (angle * Math.PI) / 180;
            return (
              <line
                key={`l${i}`}
                x1="200"
                y1="200"
                x2={200 + 180 * Math.cos(rad)}
                y2={200 + 180 * Math.sin(rad)}
                stroke="#ffb347"
                strokeWidth="0.3"
              />
            );
          })}
          {/* Petal shapes */}
          {Array.from({ length: 8 }).map((_, i) => {
            const angle = (i * 360) / 8;
            const rad = (angle * Math.PI) / 180;
            const x = 200 + 100 * Math.cos(rad);
            const y = 200 + 100 * Math.sin(rad);
            return (
              <ellipse
                key={`p${i}`}
                cx={x}
                cy={y}
                rx="18"
                ry="8"
                fill="none"
                stroke="#ffb347"
                strokeWidth="0.4"
                transform={`rotate(${angle}, ${x}, ${y})`}
              />
            );
          })}
        </svg>
      </div>

      {/* SVG India Map Outline */}
      <div
        className="relative z-10 flex flex-col items-center"
        style={{ marginTop: "-20px" }}
      >
        <svg
          ref={mapRef}
          viewBox="0 0 500 550"
          className="w-[220px] h-[240px] sm:w-[280px] sm:h-[310px] mb-6"
          fill="none"
          stroke="#ffb347"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Simplified India boundary path */}
          <path d="M250 30 L270 45 L290 42 L310 55 L325 50 L340 60 L360 58 L375 70 L380 90 L385 110 L395 130 L400 150 L410 170 L415 190 L410 210 L405 230 L400 250 L395 270 L385 290 L380 310 L375 330 L365 345 L350 360 L335 370 L320 385 L305 395 L290 405 L275 420 L265 440 L260 460 L255 475 L250 490 L245 500 L240 510 L235 500 L230 490 L225 475 L220 460 L215 440 L205 420 L190 405 L175 395 L160 385 L145 370 L130 360 L115 345 L105 330 L100 310 L95 290 L90 270 L85 250 L80 230 L75 210 L70 190 L75 170 L80 150 L85 130 L95 110 L100 90 L105 70 L120 58 L140 60 L155 50 L170 55 L190 42 L210 45 L230 30 Z" />
          <path d="M250 30 L250 32" />
        </svg>

        {/* Tagline in Devanagari */}
        <div ref={taglineRef} className="text-center opacity-0">
          <h1
            className="text-3xl sm:text-4xl lg:text-5xl mb-3 leading-tight"
            style={{
              fontFamily: "var(--font-tiro), serif",
              color: "#ffb347",
            }}
          >
            भारत की विरासत, आपकी यात्रा
          </h1>
        </div>

        {/* English subtitle */}
        <p
          ref={subtitleRef}
          className="text-base sm:text-lg tracking-[0.15em] uppercase opacity-0 mb-8"
          style={{
            fontFamily: "var(--font-cormorant), serif",
            color: "#f5f0e1",
            fontVariant: "small-caps",
          }}
        >
          India&apos;s Heritage, Your Journey
        </p>

        {/* Explore Now button — temple arch shape */}
        <button
          ref={btnRef}
          onClick={scrollToMap}
          className="btn-arch relative px-10 py-4 text-base font-semibold tracking-wider uppercase opacity-0 transition-all duration-300 hover:scale-105"
          style={{
            fontFamily: "var(--font-cormorant), serif",
            color: "#0e0e0e",
            background:
              "linear-gradient(135deg, #ffb347, #ff8c00)",
            boxShadow: "0 0 30px rgba(255,179,71,0.3), 0 0 60px rgba(255,179,71,0.1)",
          }}
        >
          Explore Now
        </button>
      </div>

      {/* ---- Stats counter ---- */}
      <div
        ref={statsRef}
        className="relative z-10 mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-10 text-center"
      >
        {[
          { count: 35, label: "UNESCO Sites", suffix: "" },
          { count: 3000, label: "Years of History", suffix: "+" },
          { count: 28, label: "States", suffix: "" },
          { count: 999, label: "Stories", suffix: "+" },
        ].map((stat) => (
          <div key={stat.label}>
            <span
              data-count={stat.count}
              data-suffix={stat.suffix}
              className="block text-3xl sm:text-4xl font-bold"
              style={{
                fontFamily: "var(--font-tiro), serif",
                color: "#ffb347",
              }}
            >
              0
            </span>
            <span
              className="text-xs sm:text-sm tracking-wider uppercase mt-1 block"
              style={{
                fontFamily: "var(--font-cormorant), serif",
                color: "rgba(245,240,225,0.5)",
              }}
            >
              {stat.label}
            </span>
          </div>
        ))}
      </div>

      {/* ---- Scroll indicator chevron ---- */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        style={{ animation: "chevronBounce 2s ease-in-out infinite" }}
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#ffb347"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="opacity-60"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>
    </section>
  );
}
