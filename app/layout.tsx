import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import { profile } from "@/content/site";

const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: `${profile.name}: ${profile.role}`,
  description: `${profile.role}. ${profile.intro}`,
  openGraph: { title: `${profile.name}: ${profile.role}`, description: profile.intro, type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0d",
  colorScheme: "dark light",
};

/** Runs before paint: dark-first; applies the saved day/night choice. Marks the page as JS-enabled for reveals. */
const themeScript = `(function(){try{var d=document.documentElement;d.classList.add('js');d.dataset.theme=localStorage.getItem('theme')||'night'}catch(e){document.documentElement.classList.add('js')}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${grotesk.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        {children}
        <div className="grain" aria-hidden />
      </body>
    </html>
  );
}
