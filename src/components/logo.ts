/**
 * The site's logo, drawn once for every place it appears: the header and the
 * docs layout (Logo.astro) and the social cards (src/pages/og/_card.ts).
 * Replace the drawing here to rebrand them all. Keep it a single-colour
 * mark; each place fills it with its own text colour.
 *
 * This placeholder is a shopping bag for EdgeCart. Swap it for the final
 * brand mark when one exists.
 */
export const logo = {
  /** The drawing's box; callers size it by height and keep the ratio. */
  width: 280,
  height: 280,
  paths: [
    // Bag body.
    "M52 78H228C241.3 78 252 88.7 252 102V238C252 258.4 235.4 275 215 275H65C44.6 275 28 258.4 28 238V102C28 88.7 38.7 78 52 78Z",
    // Handle.
    "M88 92V54C88 31 106 14 140 14C174 14 192 31 192 54V92H162V54C162 43 153 36 140 36C127 36 118 43 118 54V92Z",
  ],
};
