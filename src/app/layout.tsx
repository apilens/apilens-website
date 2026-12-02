import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Nanum_Pen_Script, Newsreader } from "next/font/google";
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
// The pen used for notes written over the product photos.
const pen = Nanum_Pen_Script({ subsets: ["latin"], weight: "400", display: "swap", variable: "--font-pen" });

export const metadata: Metadata = {
  metadataBase: new URL("https://apilens.ai"),
  title: "APILens · Nothing gets past it",
  description:
    "Open-source API observability. APILens records every request your API serves with its body, trace and error, so you can search any field and see what broke, for whom and why. Self-host one binary or use APILens Cloud.",
  openGraph: {
    title: "APILens · Nothing gets past it",
    description: "Open-source API observability: every request, body, trace and error, searchable by any field.",
    url: "https://apilens.ai",
    siteName: "APILens",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable} ${newsreader.variable} ${pen.variable}`}>
      <body>{children}</body>
    </html>
  );
}
