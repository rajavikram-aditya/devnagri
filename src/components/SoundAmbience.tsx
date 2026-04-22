"use client";

/* ============================================================
   SoundAmbience — Optional ambient Indian classical music toggle
   Fixed button in bottom-right corner with animated sound bars.
   Default state: muted (respects user preference).
   ============================================================ */

import { useEffect, useRef, useState } from "react";

export default function SoundAmbience() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    /* Use a royalty-free ambient tabla/sitar loop placeholder.
       Replace this URL with your own audio file in /public. */
    audioRef.current = new Audio();
    audioRef.current.loop = true;
    audioRef.current.volume = 0.15;
    /* Using a subtle ambient tone — in production, point to a real .mp3 */
    audioRef.current.src =
      "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=";

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const toggle = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {
        /* Browser may block autoplay; user interaction is required */
      });
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <button
      onClick={toggle}
      aria-label={isPlaying ? "Mute ambient music" : "Play ambient music"}
      className="fixed bottom-6 right-6 z-[100] w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 group"
      style={{
        background: isPlaying ? "rgba(255,179,71,0.15)" : "rgba(255,255,255,0.05)",
        border: `1px solid ${isPlaying ? "rgba(255,179,71,0.4)" : "rgba(255,255,255,0.1)"}`,
        backdropFilter: "blur(8px)",
      }}
    >
      {isPlaying ? (
        /* Animated sound wave bars */
        <div className="flex items-end gap-[3px] h-5">
          <span
            className="w-[3px] rounded-full"
            style={{
              background: "#ffb347",
              animation: "soundBar1 0.6s ease-in-out infinite",
              height: 4,
            }}
          />
          <span
            className="w-[3px] rounded-full"
            style={{
              background: "#ffb347",
              animation: "soundBar2 0.5s ease-in-out infinite 0.1s",
              height: 8,
            }}
          />
          <span
            className="w-[3px] rounded-full"
            style={{
              background: "#ffb347",
              animation: "soundBar3 0.7s ease-in-out infinite 0.2s",
              height: 6,
            }}
          />
        </div>
      ) : (
        /* Static veena/sitar icon (simplified lute outline) */
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#ffb347"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="opacity-60 group-hover:opacity-100 transition-opacity"
        >
          <ellipse cx="8" cy="18" rx="4" ry="3" />
          <line x1="12" y1="16" x2="20" y2="4" />
          <line x1="8" y1="15" x2="8" y2="8" />
          <circle cx="20" cy="4" r="2" />
          <line x1="6" y1="10" x2="10" y2="10" />
          <line x1="6" y1="12" x2="10" y2="12" />
        </svg>
      )}
    </button>
  );
}
