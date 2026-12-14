import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { ShortForm } from "@/components/sections/ShortForm";
import { LongForm } from "@/components/sections/LongForm";
import { Animation3D } from "@/components/sections/Animation3D";
import { Contact } from "@/components/sections/Contact";
import { ToolsMarquee } from "@/components/sections/ToolsMarquee";
import { Story } from "@/components/sections/Story";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Cursor } from "@/components/providers/Cursor";
import { ViewerProvider } from "@/components/ui/Viewer";
import { PostersProvider } from "@/components/providers/Posters";
import { getVimeoPosters } from "@/lib/vimeo-server";

/** Compact on purpose: intro + reel → tools banner → short form → long form → story & capabilities → contact. */
export default async function Home() {
  const posters = await getVimeoPosters();
  return (
    <PostersProvider posters={posters}>
    <SmoothScroll>
      <ViewerProvider>
        <Nav />
        <main>
          <Hero />
          <ToolsMarquee />
          <ShortForm />
          <LongForm />
          <Animation3D />
          <Story />
        </main>
        <Contact />
        <Cursor />
      </ViewerProvider>
    </SmoothScroll>
    </PostersProvider>
  );
}
