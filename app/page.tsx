import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { ShortForm } from "@/components/sections/ShortForm";
import { LongForm } from "@/components/sections/LongForm";
import { Contact } from "@/components/sections/Contact";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Cursor } from "@/components/providers/Cursor";
import { ViewerProvider } from "@/components/ui/Viewer";

/** Compact on purpose: intro + reel → short form → long form → contact. */
export default function Home() {
  return (
    <SmoothScroll>
      <ViewerProvider>
        <Nav />
        <main>
          <Hero />
          <ShortForm />
          <LongForm />
        </main>
        <Contact />
        <Cursor />
      </ViewerProvider>
    </SmoothScroll>
  );
}
