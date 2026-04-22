/* ============================================================
   Footer — Dark footer with jaali pattern overlay
   Tagline in Devanagari script, navigation links, and credits.
   ============================================================ */

export default function Footer() {
  return (
    <footer
      className="relative py-20 px-6 sm:px-12 overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #0e0e0e, #0a0a0a)",
      }}
    >
      {/* Jaali pattern overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23ffb347' stroke-width='0.3'%3E%3Crect x='5' y='5' width='30' height='30' rx='4'/%3E%3Ccircle cx='20' cy='20' r='8'/%3E%3Cline x1='20' y1='5' x2='20' y2='35'/%3E%3Cline x1='5' y1='20' x2='35' y2='20'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: "40px 40px",
          opacity: 0.04,
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Large Devanagari tagline */}
        <h2
          className="text-4xl sm:text-5xl lg:text-6xl mb-6"
          style={{
            fontFamily: "var(--font-tiro), serif",
            color: "#ffb347",
            opacity: 0.9,
          }}
        >
          भारत की विरासत, आपकी यात्रा
        </h2>

        {/* Decorative divider */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <span
            className="w-12 h-[1px]"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(255,179,71,0.3))",
            }}
          />
          <span
            className="w-2 h-2 rounded-full"
            style={{
              background: "#ffb347",
              boxShadow: "0 0 8px rgba(255,179,71,0.4)",
            }}
          />
          <span
            className="w-12 h-[1px]"
            style={{
              background:
                "linear-gradient(90deg, rgba(255,179,71,0.3), transparent)",
            }}
          />
        </div>

        {/* Navigation links */}
        <nav className="flex justify-center gap-8 mb-10 flex-wrap">
          {["Explore", "Timeline", "Routes", "About"].map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-sm uppercase tracking-[0.15em] transition-colors duration-300 hover:text-amber-400"
              style={{
                fontFamily: "var(--font-cormorant), serif",
                color: "rgba(245,240,225,0.4)",
              }}
            >
              {link}
            </a>
          ))}
        </nav>

        {/* Brand line */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <span
            className="text-lg font-semibold"
            style={{
              fontFamily: "var(--font-tiro), serif",
              color: "#ffb347",
            }}
          >
            देवनागरी
          </span>
          <span
            className="w-[1px] h-4"
            style={{ background: "rgba(255,179,71,0.2)" }}
          />
          <span
            className="text-xs uppercase tracking-[0.1em]"
            style={{
              fontFamily: "var(--font-cormorant), serif",
              color: "rgba(245,240,225,0.3)",
            }}
          >
            Devnagri
          </span>
        </div>

        {/* Credits */}
        <p
          className="text-[11px] tracking-wider uppercase"
          style={{ color: "rgba(245,240,225,0.15)" }}
        >
          A digital cultural monument to India
        </p>
      </div>
    </footer>
  );
}
