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
  title: "APILens · From incident to pull request",
  description:
    "API observability that follows a failing request from the user's click to the line that caused it, and opens the fix as a pull request with receipts.",
  openGraph: {
    title: "APILens · Your incident, already a pull request.",
    description: "APILens follows the failing request to the line and opens the fix as a pull request you review.",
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
