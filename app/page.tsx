import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { ShortForm } from "@/components/sections/ShortForm";
import { LongForm } from "@/components/sections/LongForm";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Toolbox } from "@/components/sections/Toolbox";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <SelectedWork />
      <ShortForm />
      <LongForm />
      <About />
      <Marquee words={["Concept", "Design", "Animate", "Edit", "Deliver"]} reverse />
      <Services />
      <Toolbox />
      <Testimonials />
      <Contact />
    </>
  );
}
