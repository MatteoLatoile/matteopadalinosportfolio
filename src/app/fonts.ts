import localFont from "next/font/local";

/**
 * Archivo — grotesque variable auto-hébergée (sous-ensemble latin, 116 Ko).
 * Axes : wght 100-900 et wdth 62-125, exposé à CSS via `font-stretch`.
 * Licence SIL OFL 1.1 — voir /fonts/Archivo-OFL.txt.
 */
export const display = localFont({
  src: "../fonts/Archivo-Variable.woff2",
  variable: "--font-archivo",
  weight: "100 900",
  style: "normal",
  display: "swap",
  preload: true,
  adjustFontFallback: "Arial",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});
