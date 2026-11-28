import type { Metadata, Viewport } from "next";
import { Syne, Inter } from "next/font/google";
import "./globals.css";
import { profile } from "@/content/site";

const syne = Syne({ subsets: ["latin"], weight: ["700", "800"], variable: "--font-syne", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: `${profile.name}: ${profile.role}`,
  description: `${profile.role}. ${profile.intro}`,
  openGraph: { title: `${profile.name}: ${profile.role}`, description: profile.intro, type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#090909" },
    { media: "(prefers-color-scheme: light)", color: "#f4f4f0" },
  ],
  colorScheme: "dark light",
};

/** Runs before paint: applies the saved choice, otherwise the device setting. */
const themeScript = `(function(){try{var d=document.documentElement,m=matchMedia('(prefers-color-scheme: light)'),s=localStorage.getItem('theme');function a(){var t=localStorage.getItem('theme');d.dataset.theme=t||(m.matches?'day':'night')}a();m.addEventListener('change',function(){if(!localStorage.getItem('theme'))a()})}catch(e){}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${syne.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
