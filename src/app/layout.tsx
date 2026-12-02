import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SmoothScroll } from "@/components/smooth-scroll";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://apilens.ai"),
  title: "APILens · Every API request, in focus",
  description:
    "Open-source API observability. Capture every request with its body, trace and error, search any field, and see what each endpoint and LLM call costs. Self-host in one command or use APILens Cloud.",
  openGraph: {
    title: "APILens · Every API request, in focus",
    description: "Open-source API observability: every request, body, trace and error, searchable by any field.",
    url: "https://apilens.ai",
    siteName: "APILens",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#05070a",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`}>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
