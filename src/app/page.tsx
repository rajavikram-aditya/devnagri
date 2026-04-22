"use client";

/* ============================================================
   Devnagri — Main Page (Client-Only App Shell)
   
   This entire page is "use client" and defers rendering of
   interactive components until after mount to avoid hydration
   mismatches caused by Three.js, Mapbox, GSAP, and custom
   cursor DOM manipulations.
   
   Assembly order:
   LoadingScreen → Hero → MapSection → Timeline →
   MonumentGrid → TravelRoutes → Footer
   ============================================================ */

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

/* Eagerly import lightweight components */
import LoadingScreen from "@/components/LoadingScreen";
import CustomCursor from "@/components/CustomCursor";
import SoundAmbience from "@/components/SoundAmbience";
import Footer from "@/components/Footer";

/* Lazily import heavy / browser-dependent components */
const Hero = dynamic(() => import("@/components/Hero"), { ssr: false });
const MapSection = dynamic(() => import("@/components/MapSection"), {
  ssr: false,
});
const Timeline = dynamic(() => import("@/components/Timeline"), { ssr: false });
const MonumentGrid = dynamic(() => import("@/components/MonumentGrid"), {
  ssr: false,
});
const TravelRoutes = dynamic(() => import("@/components/TravelRoutes"), {
  ssr: false,
});

export default function Home() {
  const [mounted, setMounted] = useState(false);

  /* Initialize Lenis smooth scroll after mount */
  useEffect(() => {
    setMounted(true);

    let lenis: InstanceType<typeof import("lenis").default> | null = null;
    let rafId: number;

    import("lenis").then((Lenis) => {
      lenis = new Lenis.default({
        lerp: 0.08,
        duration: 1.2,
        smoothWheel: true,
      });

      function raf(time: number) {
        lenis?.raf(time);
        rafId = requestAnimationFrame(raf);
      }
      rafId = requestAnimationFrame(raf);
    });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      lenis?.destroy();
    };
  }, []);

  return (
    <main>
      {/* Custom cursor */}
      <CustomCursor />

      {/* Ambient music toggle */}
      <SoundAmbience />

      {/* Cinematic loading screen */}
      <LoadingScreen />

      {/* Render heavy sections only on client to avoid hydration errors */}
      {mounted && (
        <>
          {/* Page 1 — Hero with 3D particles + India map */}
          <Hero />

          {/* Page 2 — Interactive Mapbox map */}
          <MapSection />

          {/* Page 3 — Horizontal era timeline */}
          <Timeline />

          {/* Page 4 — Filterable monument grid */}
          <MonumentGrid />

          {/* Page 5 — Curated travel routes */}
          <TravelRoutes />
        </>
      )}

      {/* Footer (lightweight, can SSR) */}
      <Footer />
    </main>
  );
}
