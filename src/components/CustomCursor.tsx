"use client";

/* ============================================================
   CustomCursor — Amber gold cursor with trailing circle
   • Main dot (12px) follows mouse exactly
   • Trailing ring (40px) follows with lerp smoothing
   • Scales up on hover over interactive elements
   ============================================================ */

import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    /* Don't run on touch devices */
    if ("ontouchstart" in window) return;
    setMounted(true);

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let isHovering = false;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.left = `${mouseX - 6}px`;
      dot.style.top = `${mouseY - 6}px`;
    };

    /* Hover detection for interactive elements */
    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.closest(
          "a, button, [role='button'], .map-marker, .monument-card, input"
        )
      ) {
        isHovering = true;
        dot.style.width = "24px";
        dot.style.height = "24px";
        dot.style.marginLeft = "-6px";
        dot.style.marginTop = "-6px";
        ring.style.width = "52px";
        ring.style.height = "52px";
        ring.style.borderColor = "rgba(255,179,71,0.8)";
      }
    };

    const onMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.closest(
          "a, button, [role='button'], .map-marker, .monument-card, input"
        )
      ) {
        isHovering = false;
        dot.style.width = "12px";
        dot.style.height = "12px";
        dot.style.marginLeft = "0px";
        dot.style.marginTop = "0px";
        ring.style.width = "40px";
        ring.style.height = "40px";
        ring.style.borderColor = "rgba(255,179,71,0.5)";
      }
    };

    /* Lerp animation for trailing ring */
    let rafId: number;
    const lerp = (start: number, end: number, factor: number) =>
      start + (end - start) * factor;

    const animate = () => {
      ringX = lerp(ringX, mouseX, 0.12);
      ringY = lerp(ringY, mouseY, 0.12);
      ring.style.left = `${ringX - 20}px`;
      ring.style.top = `${ringY - 20}px`;
      rafId = requestAnimationFrame(animate);
    };

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseover", onMouseOver);
    document.addEventListener("mouseout", onMouseOut);
    rafId = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mouseout", onMouseOut);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      {/* Main dot cursor */}
      <div
        ref={dotRef}
        style={{
          position: "fixed",
          top: -100,
          left: -100,
          width: 12,
          height: 12,
          borderRadius: "50%",
          background: "#ffb347",
          pointerEvents: "none",
          zIndex: 10000,
          mixBlendMode: "difference",
          transition: "width 0.2s, height 0.2s",
          display: mounted ? "block" : "none",
        }}
      />
      {/* Trailing ring */}
      <div
        ref={ringRef}
        style={{
          position: "fixed",
          top: -100,
          left: -100,
          width: 40,
          height: 40,
          borderRadius: "50%",
          border: "1.5px solid rgba(255, 179, 71, 0.5)",
          pointerEvents: "none",
          zIndex: 9999,
          transition: "width 0.3s, height 0.3s, border-color 0.3s",
          display: mounted ? "block" : "none",
        }}
      />
    </>
  );
}
