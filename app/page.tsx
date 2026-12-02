import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { Showreel } from "@/components/sections/Showreel";
import { ShortForm } from "@/components/sections/ShortForm";
import { LongForm } from "@/components/sections/LongForm";
import { About } from "@/components/sections/About";
import { Process } from "@/components/sections/Process";
import { Capabilities } from "@/components/sections/Capabilities";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Cursor } from "@/components/providers/Cursor";
import { ViewerProvider } from "@/components/ui/Viewer";

export default function Home() {
  return (
    <SmoothScroll>
      <ViewerProvider>
        <Nav />
        <main>
          <Hero />
          <Marquee />
          <div id="work">
            <Showreel />
            <ShortForm />
            <LongForm />
          </div>
          <About />
          <Process />
          <Capabilities />
          <Contact />
        </main>
        <Footer />
        <Cursor />
      </ViewerProvider>
    </SmoothScroll>
  );
}
