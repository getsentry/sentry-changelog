import { IBM_Plex_Mono } from "next/font/google";
import localFont from "next/font/local";

// The faces sentry.io and its blog use. The variable names are the ones
// src/styles/tokens.css reads.

// Block holds headings back until the font lands, since the fallbacks are far
// off in width. It is preloaded, so in practice nothing waits.
const wonkyChonk = localFont({
  adjustFontFallback: false,
  display: "block",
  fallback: ["Impact", "Haettenschweiler", "Arial Narrow Bold", "sans-serif"],
  src: "../fonts/wonky-chonk.woff2",
  variable: "--font-wonky-chonk",
  weight: "400",
});

const rubik = localFont({
  display: "swap",
  src: "../fonts/rubik-latin-variable.woff2",
  variable: "--font-rubik",
  weight: "300 900",
});

// Its own family, so that it isn't preloaded: few entries use italics.
// src/app/globals.css applies it.
const rubikItalic = localFont({
  display: "swap",
  preload: false,
  src: [
    {
      path: "../fonts/rubik-latin-italic.woff2",
      style: "italic",
      weight: "400",
    },
    {
      path: "../fonts/rubik-latin-500italic.woff2",
      style: "italic",
      weight: "500",
    },
  ],
  variable: "--font-rubik-italic",
});

const ibmPlexMono = IBM_Plex_Mono({
  display: "swap",
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "monospace"],
  // Only entries with code use it.
  preload: false,
  subsets: ["latin"],
  variable: "--font-ibm-plex-mono",
  weight: ["400", "500"],
});

export const fontVariables = [wonkyChonk, rubik, rubikItalic, ibmPlexMono]
  .map(({ variable }) => variable)
  .join(" ");
