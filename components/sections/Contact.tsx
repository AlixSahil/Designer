import { profile } from "@/content/site";
import { SplitWords } from "@/lib/split";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "./ContactForm";
import { Availability } from "./Nav";
import { ArrowUpRight } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="gutter relative py-28 md:py-44" aria-labelledby="contact-title">
      <Reveal className="flex gap-4"><span className="label text-acid">(08)</span><span className="label text-mute">Contact</span></Reveal>
      <Reveal as="h2" id="contact-title" className="mt-6 font-display text-[clamp(3rem,11vw,11rem)] font-extrabold leading-[0.86] tracking-[-0.05em]">
        <SplitWords text={"Have an idea?"} />
        <SplitWords text={"Let's make it move."} wordClassName="[&:last-child]:text-acid" />
      </Reveal>

      <div className="mt-20 grid gap-16 md:mt-28 md:grid-cols-12">
        <div className="space-y-10 md:col-span-4">
          <Reveal>
            <Availability />
            <p className="mt-4 text-mute">Currently booking new projects. Tell me what you have in mind. A rough idea is a fine place to start.</p>
          </Reveal>
          <Reveal>
            <p className="label mb-2 text-mute">Email</p>
            <a href={`mailto:${profile.email}`} className="font-display text-2xl font-bold transition-colors hover:text-acid md:text-3xl" data-cursor="Say hi">
              {profile.email}
            </a>
            {profile.phone && (
              <>
                <p className="label mb-2 mt-6 text-mute">Phone</p>
                <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="text-xl hover:text-acid">{profile.phone}</a>
              </>
            )}
          </Reveal>
          <Reveal>
            <p className="label mb-3 text-mute">Elsewhere</p>
            <ul className="border-t border-line">
              {profile.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between border-b border-line py-3.5 transition-colors hover:text-acid">
                    <span>{s.label}</span>
                    <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" strokeWidth={1.5} />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <Reveal className="md:col-span-7 md:col-start-6">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
