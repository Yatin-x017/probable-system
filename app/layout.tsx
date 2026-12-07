import type { Metadata } from "next";
import { Caveat, Manrope } from "next/font/google";
import "./globals.css";
import { BackgroundScene } from "@/components/site/brand";

const manrope = Manrope({ subsets: ["latin"], weight: ["400", "600", "800"], variable: "--font-manrope", display: "swap" });
const caveat = Caveat({ subsets: ["latin"], weight: ["600"], variable: "--font-caveat", display: "swap" });

export const metadata: Metadata = { title: "yats — independent design studio", description: "Websites, brand identity and business tools for small businesses." };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${manrope.variable} ${caveat.variable}`}><BackgroundScene/>{children}</body></html>;
}
