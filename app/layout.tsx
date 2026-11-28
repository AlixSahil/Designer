import type { Metadata, Viewport } from "next";
import { Syne, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { profile } from "@/content/site";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Cursor } from "@/components/providers/Cursor";
import { Loader } from "@/components/providers/Loader";
import { VideoModalProvider } from "@/components/ui/VideoModal";
import { Nav } from "@/components/sections/Nav";
import { Footer } from "@/components/sections/Footer";

const syne = Syne({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-syne", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-jetbrains", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: { default: `${profile.name}: ${profile.role}`, template: `%s · ${profile.name}` },
  description: profile.intro,
  openGraph: { title: `${profile.name}: Motion Designer & Video Editor`, description: profile.intro, type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#090909", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${syne.variable} ${inter.variable} ${mono.variable}`} suppressHydrationWarning>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-acid focus:px-4 focus:py-2 focus:text-ink">
          Skip to content
        </a>
        <SmoothScroll>
          <VideoModalProvider>
            <Loader />
            <Nav />
            <main id="main" className="overflow-x-clip">{children}</main>
            <Footer />
            <Cursor />
          </VideoModalProvider>
        </SmoothScroll>
        <div className="pointer-events-none fixed inset-0 z-[60] overflow-hidden" aria-hidden>
          <div className="grain" />
        </div>
      </body>
    </html>
  );
}
