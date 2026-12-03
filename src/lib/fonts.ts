import localFont from "next/font/local";

export const fontSans = localFont({
  src: [
    { path: "../assets/fonts/lalimentation/nunito-400.woff2", weight: "400", style: "normal" },
    { path: "../assets/fonts/lalimentation/nunito-600.woff2", weight: "600", style: "normal" },
    { path: "../assets/fonts/lalimentation/nunito-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-sans",
  display: "swap",
});

export const fontDisplay = localFont({
  src: [
    { path: "../assets/fonts/lalimentation/fraunces-500.woff2", weight: "500", style: "normal" },
    { path: "../assets/fonts/lalimentation/fraunces-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-display",
  display: "swap",
});

export const fontVariables = `${fontSans.variable} ${fontDisplay.variable}`;
