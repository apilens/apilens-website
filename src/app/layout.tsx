import type { Metadata, Viewport } from "next";
import { Chakra_Petch, Geist, Geist_Mono, Space_Grotesk, Stack_Sans_Notch } from "next/font/google";
import "./globals.css";
import "./proof.css";
import "./theme.css";
import { THEME_SCRIPT } from "@/components/theme-toggle";

const geist = Geist({ subsets: ["latin"], display: "swap", variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], display: "swap", variable: "--font-geist-mono" });
const display = Space_Grotesk({ subsets: ["latin"], weight: ["700"], display: "swap", variable: "--font-space-grotesk" });
/** The wordmark's face, as in the product: Chakra Petch Bold, for the word "apiLens" only. */
const wordmark = Chakra_Petch({ subsets: ["latin"], weight: ["700"], display: "swap", variable: "--font-chakra-petch" });
// Headlines: Stack Sans Notch, set light (after openscale.so). Variable weight, 200 to 700.
const notch = Stack_Sans_Notch({ subsets: ["latin"], display: "swap", variable: "--font-notch" });

export const metadata: Metadata = {
  metadataBase: new URL("https://apilens.ai"),
  title: "apiLens · Your app breaks. You get the fix.",
  description:
    "apiLens watches your app, tells you the moment something breaks, shows you why, and hands you the fix. Before your customers notice.",
  openGraph: {
    title: "apiLens · Your app breaks. You get the fix.",
    description: "Know what broke, why, and how to fix it, before your customers notice.",
    url: "https://apilens.ai",
    siteName: "apiLens",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf9f6" },
    { media: "(prefers-color-scheme: dark)", color: "#121110" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // data-theme is set by THEME_SCRIPT before paint, so the server and client markup differ on it
    <html lang="en" suppressHydrationWarning className={`${geist.variable} ${geistMono.variable} ${notch.variable} ${display.variable} ${wordmark.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
