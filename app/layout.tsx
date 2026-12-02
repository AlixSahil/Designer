import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, Caveat } from "next/font/google";
import "./globals.css";
import { profile } from "@/content/site";

const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const caveat = Caveat({ subsets: ["latin"], weight: ["600"], variable: "--font-caveat", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: `${profile.name}: ${profile.role}`,
  description: `${profile.role}. ${profile.intro}`,
  openGraph: { title: `${profile.name}: ${profile.role}`, description: profile.intro, type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#f7f6f2",
  colorScheme: "light",
};

/** Runs before paint: always light on a fresh visit; a night choice lasts for the current visit only. Marks the page as JS-enabled for reveals. */
const themeScript = `(function(){var d=document.documentElement;d.classList.add('js');var t='day';try{localStorage.removeItem('theme');localStorage.removeItem('theme-v2');t=sessionStorage.getItem('theme')||'day'}catch(e){}d.dataset.theme=t})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${grotesk.variable} ${inter.variable} ${caveat.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="dot-grid">
        {children}
        <div className="grain" aria-hidden />
      </body>
    </html>
  );
}
