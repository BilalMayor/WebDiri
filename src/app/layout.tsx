import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/ui/CustomCursor";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bilal Mayor Abdillah — Frontend Developer",
  description:
    "Portfolio of Bilal Mayor Abdillah. A monochrome, cinematic showcase of frontend development projects built with Next.js, GSAP, and modern web technologies.",
  keywords: [
    "frontend developer",
    "portfolio",
    "React",
    "Next.js",
    "TypeScript",
    "SMK",
    "Surabaya",
  ],
  openGraph: {
    title: " Bilal Mayor AbdilLah — Frontend Developer",
    description: "Monochrome portfolio — built with precision.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="dark">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} bg-noise min-h-screen antialiased`}
      >
        <CustomCursor />
        <Navbar />
        <main className="relative z-10 flex flex-col min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
