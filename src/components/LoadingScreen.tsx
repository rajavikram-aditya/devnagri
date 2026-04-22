"use client";

/* ============================================================
   LoadingScreen — Cinematic intro sequence
   Step 1: Shirorekha (headline) line draws across the screen
   Step 2: "देवनागरी" fades in letter by letter
   Step 3: English tagline fades in
   Step 4: Entire screen fades out after 3.5s
   
   Uses CSS pointer-events + visibility to hide after animation
   instead of returning null (which causes hydration mismatch).
   ============================================================ */

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function LoadingScreen() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const lettersRef = useRef<HTMLSpanElement[]>([]);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const [isHidden, setIsHidden] = useState(false);

  /* Split "देवनागरी" into individual characters */
  const titleChars = "देवनागरी".split("");

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => setIsHidden(true),
    });

    /* Step 1 — Draw the shirorekha line (1.2s) */
    tl.fromTo(
      lineRef.current,
      { scaleX: 0 },
      { scaleX: 1, duration: 1.2, ease: "power2.inOut" }
    );

    /* Step 2 — Fade in each Devanagari letter with stagger */
    tl.fromTo(
      lettersRef.current.filter(Boolean),
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.4,
        stagger: 0.1,
        ease: "power2.out",
      },
      "-=0.3"
    );

    /* Step 3 — Fade in English tagline */
    tl.fromTo(
      taglineRef.current,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
      "-=0.2"
    );

    /* Step 4 — Hold, then fade entire container out */
    tl.to(containerRef.current, {
      opacity: 0,
      duration: 0.8,
      ease: "power2.inOut",
      delay: 0.6,
    });

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
      style={{
        background: "#0e0e0e",
        pointerEvents: isHidden ? "none" : "auto",
        visibility: isHidden ? "hidden" : "visible",
      }}
    >
      {/* Shirorekha — the horizontal headline line of Devanagari script */}
      <div
        ref={lineRef}
        className="w-[280px] sm:w-[400px] h-[2px] mb-6"
        style={{
          background:
            "linear-gradient(90deg, transparent, #ffb347, transparent)",
          transformOrigin: "left center",
          transform: "scaleX(0)",
        }}
      />

      {/* Title: देवनागरी — letter by letter */}
      <h1
        className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-wide"
        style={{ fontFamily: "var(--font-tiro), serif", color: "#ffb347" }}
      >
        {titleChars.map((char, i) => (
          <span
            key={i}
            ref={(el) => {
              if (el) lettersRef.current[i] = el;
            }}
            className="inline-block opacity-0"
          >
            {char}
          </span>
        ))}
      </h1>

      {/* English tagline */}
      <p
        ref={taglineRef}
        className="mt-4 text-sm sm:text-base tracking-[0.2em] uppercase opacity-0"
        style={{
          fontFamily: "var(--font-cormorant), serif",
          color: "#f5f0e1",
          fontVariant: "small-caps",
        }}
      >
        India&apos;s Heritage, Your Journey
      </p>
    </div>
  );
}
