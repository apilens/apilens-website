import type { Metadata, Viewport } from "next";
import { Chakra_Petch, Geist, Geist_Mono, Newsreader, Space_Grotesk } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], display: "swap", variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], display: "swap", variable: "--font-geist-mono" });
const display = Space_Grotesk({ subsets: ["latin"], weight: ["700"], display: "swap", variable: "--font-space-grotesk" });
/** The wordmark's face, as in the product: Chakra Petch Bold, for the word "APILens" only. */
const wordmark = Chakra_Petch({ subsets: ["latin"], weight: ["700"], display: "swap", variable: "--font-chakra-petch" });
// Headlines. The optical-size axis keeps the big sizes sharp and the small ones sturdy.
const newsreader = Newsreader({
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-newsreader",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://apilens.ai"),
  title: "APILens · Your app breaks. You get the fix.",
  description:
    "APILens watches your app, tells you the moment something breaks, shows you why, and hands you the fix. Before your customers notice.",
  openGraph: {
    title: "APILens · Your app breaks. You get the fix.",
    description: "Know what broke, why, and how to fix it, before your customers notice.",
    url: "https://apilens.ai",
    siteName: "APILens",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#faf9f6",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable} ${newsreader.variable} ${display.variable} ${wordmark.variable}`}>
      <body>{children}</body>
    </html>
  );
}
