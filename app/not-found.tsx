import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="gutter flex min-h-[80svh] flex-col items-start justify-center pt-24">
      <p className="label text-acid">Error 404 · Frame not found</p>
      <h1 className="mt-6 font-display text-[clamp(4rem,14vw,12rem)] font-extrabold leading-[0.85] tracking-[-0.05em]">Lost in<br />the edit.</h1>
      <div className="mt-10"><Button href="/">Back to home</Button></div>
    </section>
  );
}
