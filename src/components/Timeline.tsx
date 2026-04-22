"use client";

/* ============================================================
   Timeline — Horizontal scrolling era timeline
   6 eras of Indian history with GSAP ScrollTrigger for
   horizontal scroll-jacking and staggered card animations.
   Each card has a decorative stone-carved frame and era icon.
   ============================================================ */

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Era {
  nameHindi: string;
  nameEnglish: string;
  year: string;
  monuments: string;
  description: string;
  icon: string; // SVG path data for each era's icon
}

const eras: Era[] = [
  {
    nameHindi: "वैदिक काल",
    nameEnglish: "Vedic Age",
    year: "1500 BCE",
    monuments: "Varanasi, Pushkar, Haridwar",
    description:
      "The cradle of Indian civilization. Sacred hymns were composed, the caste system emerged, and the great cities along the Ganga and Saraswati rivers thrived with ritual and learning.",
    icon: "M12 2C12 2 8 7 8 12C8 15 10 18 12 22C14 18 16 15 16 12C16 7 12 2 12 2Z", // lotus petal
  },
  {
    nameHindi: "मौर्य साम्राज्य",
    nameEnglish: "Maurya Empire",
    year: "322 BCE",
    monuments: "Sanchi Stupa, Pataliputra, Sarnath",
    description:
      "Under Chandragupta and Emperor Ashoka, India saw its first pan-subcontinental empire. Ashoka's lion capital at Sarnath became the emblem of modern India.",
    icon: "M12 2L8 8H4L8 14L4 20H20L16 14L20 8H16L12 2Z", // lion silhouette
  },
  {
    nameHindi: "गुप्त साम्राज्य",
    nameEnglish: "Gupta Empire",
    year: "320 CE",
    monuments: "Ajanta Caves, Nalanda, Udayagiri",
    description:
      "Known as the Golden Age of India. Art, science, and literature flourished. Aryabhata calculated pi, Kalidasa wrote Shakuntala, and the Ajanta cave paintings reached their zenith.",
    icon: "M12 2L14 10L22 10L16 14L18 22L12 18L6 22L8 14L2 10L10 10Z", // wheel/star
  },
  {
    nameHindi: "दिल्ली सल्तनत",
    nameEnglish: "Medieval Sultanate",
    year: "1206 CE",
    monuments: "Qutub Minar, Tughlaqabad, Golconda",
    description:
      "The Delhi Sultanate brought Persian art and architecture to India. The Qutub Minar rose as the tallest brick minaret in the world, and Indo-Islamic art was born.",
    icon: "M12 2L10 12L6 20L12 18L18 20L14 12L12 2ZM12 18V22", // minaret
  },
  {
    nameHindi: "मुग़ल काल",
    nameEnglish: "Mughal Era",
    year: "1526 CE",
    monuments: "Taj Mahal, Red Fort, Fatehpur Sikri",
    description:
      "The Mughal emperors created some of the world's most magnificent buildings. Shah Jahan's Taj Mahal stands as an eternal testament to love and Mughal architectural mastery.",
    icon: "M4 20H20V18C20 18 18 12 18 10C18 8 16 4 12 2C8 4 6 8 6 10C6 12 4 18 4 18V20Z", // arch
  },
  {
    nameHindi: "औपनिवेशिक काल",
    nameEnglish: "Colonial Period",
    year: "1757 CE",
    monuments: "Gateway of India, Victoria Memorial, CST",
    description:
      "European colonial rule reshaped India's landscape with Gothic, Baroque, and Indo-Saracenic architecture. The struggle for independence culminated at the Gateway of India in 1948.",
    icon: "M12 2L12 6M8 6L16 6M4 10L20 10M6 10L6 20M18 10L18 20M4 20H20M10 14L14 14L14 20L10 20Z", // compass/building
  },
];

export default function Timeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    /* Calculate how far to scroll horizontally */
    const totalWidth = track.scrollWidth - window.innerWidth;

    const scrollTween = gsap.to(track, {
      x: () => -totalWidth,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        pin: true,
        scrub: 1,
        end: () => `+=${totalWidth}`,
        invalidateOnRefresh: true,
      },
    });

    /* Stagger-animate cards from bottom */
    const cards = track.querySelectorAll(".era-card");
    cards.forEach((card, i) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            containerAnimation: scrollTween,
            start: "left 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{ background: "#0e0e0e" }}
    >
      {/* Section title */}
      <div className="absolute top-8 left-8 z-10">
        <p
          className="text-[10px] uppercase tracking-[0.2em] mb-1"
          style={{ color: "rgba(255,179,71,0.5)" }}
        >
          Journey Through Time
        </p>
        <h2
          className="text-2xl sm:text-3xl"
          style={{
            fontFamily: "var(--font-tiro), serif",
            color: "#ffb347",
          }}
        >
          कालरेखा
        </h2>
      </div>

      {/* Horizontal scroll track */}
      <div
        ref={trackRef}
        className="flex items-center gap-10 pl-8 pr-[50vw] py-32 sm:py-40"
        style={{ width: "fit-content" }}
      >
        {/* Connecting timeline line */}
        <div
          className="absolute top-1/2 left-0 h-[1px]"
          style={{
            width: `${eras.length * 480}px`,
            background:
              "linear-gradient(90deg, transparent, rgba(255,179,71,0.2) 10%, rgba(255,179,71,0.2) 90%, transparent)",
          }}
        />

        {eras.map((era, i) => (
          <div
            key={era.year}
            className="era-card flex-shrink-0 relative opacity-0"
            style={{ width: 380 }}
          >
            {/* Stone-carved frame card */}
            <div
              className="relative p-7 rounded-lg"
              style={{
                background: "rgba(26,26,26,0.8)",
                border: "1px solid rgba(255,179,71,0.12)",
                boxShadow:
                  "inset 0 1px 0 rgba(255,179,71,0.08), inset 0 -1px 0 rgba(0,0,0,0.3), 0 4px 20px rgba(0,0,0,0.4)",
              }}
            >
              {/* Era icon */}
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center mb-5"
                style={{
                  background: "rgba(255,179,71,0.08)",
                  border: "1px solid rgba(255,179,71,0.2)",
                }}
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#ffb347"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d={era.icon} />
                </svg>
              </div>

              {/* Year badge */}
              <span
                className="inline-block px-3 py-1 rounded text-xs tracking-wider mb-4"
                style={{
                  fontFamily: "var(--font-cormorant), serif",
                  background: "rgba(255,179,71,0.08)",
                  border: "1px solid rgba(255,179,71,0.15)",
                  color: "#ffb347",
                }}
              >
                {era.year}
              </span>

              {/* Hindi name */}
              <h3
                className="text-2xl mb-1"
                style={{
                  fontFamily: "var(--font-tiro), serif",
                  color: "#ffb347",
                }}
              >
                {era.nameHindi}
              </h3>

              {/* English name */}
              <h4
                className="text-base font-semibold mb-4"
                style={{
                  fontFamily: "var(--font-cormorant), serif",
                  color: "#f5f0e1",
                }}
              >
                {era.nameEnglish}
              </h4>

              {/* Description */}
              <p
                className="text-sm mb-4 leading-relaxed"
                style={{
                  fontFamily: "var(--font-cormorant), serif",
                  color: "rgba(245,240,225,0.6)",
                  lineHeight: 1.7,
                }}
              >
                {era.description}
              </p>

              {/* Key monuments */}
              <p
                className="text-xs tracking-wider uppercase"
                style={{ color: "rgba(255,179,71,0.4)" }}
              >
                {era.monuments}
              </p>

              {/* Corner decorations (stone-carved effect) */}
              {[
                "top-0 left-0 border-t border-l",
                "top-0 right-0 border-t border-r",
                "bottom-0 left-0 border-b border-l",
                "bottom-0 right-0 border-b border-r",
              ].map((pos) => (
                <span
                  key={pos}
                  className={`absolute w-4 h-4 ${pos}`}
                  style={{ borderColor: "rgba(255,179,71,0.2)" }}
                />
              ))}
            </div>

            {/* Timeline dot */}
            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center">
              <div
                className="w-3 h-3 rounded-full"
                style={{
                  background: "#ffb347",
                  boxShadow: "0 0 10px rgba(255,179,71,0.4)",
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
