import Link from "next/link";

export default function NotFound() {
  return (
    <main className="gutter flex min-h-svh flex-col items-start justify-center">
      <p className="label text-accent">404 · Frame not found</p>
      <h1 className="mt-6 font-display text-[clamp(3.5rem,12vw,9rem)] font-extrabold leading-[0.9] tracking-[-0.05em]">Lost in the edit.</h1>
      <Link href="/" className="label mt-10 rounded-full bg-acid px-7 py-4 text-on-acid">Back to home</Link>
    </main>
  );
}
