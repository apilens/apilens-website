import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Newsreader } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], display: "swap", variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], display: "swap", variable: "--font-geist-mono" });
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
    "Open-source API observability that follows a failing request from the user's click to the line that caused it, and opens the fix as a pull request with receipts. Break our demo shop and watch it happen.",
  openGraph: {
    title: "APILens · Break our shop. Watch the fix arrive.",
    description: "Ship a bug to the APILens demo shop and watch it go from incident to a pull request you merge.",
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
    <html lang="en" className={`${geist.variable} ${geistMono.variable} ${newsreader.variable}`}>
      <body>{children}</body>
    </html>
  );
}
