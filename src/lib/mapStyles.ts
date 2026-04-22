/* ============================================================
   Devnagri — Mapbox Style Configuration
   Dark mode: Deep charcoal with amber city glows
   Light mode: Antique parchment atlas feel
   ============================================================ */

export const MAP_STYLES = {
  dark: "mapbox://styles/mapbox/dark-v11",
  light: "mapbox://styles/mapbox/light-v11",
} as const;

/* Default camera position: centered on India */
export const INDIA_CENTER = {
  longitude: 78.9629,
  latitude: 20.5937,
  zoom: 4.5,
} as const;
