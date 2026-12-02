import Image from "next/image";
import { profile } from "@/content/site";
import { Logo } from "./Logo";

/** Round profile photo; shows the HP monogram until `profile.photo` is set. */
export function Avatar({ size = 56, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border-[1.5px] border-fg bg-mark shadow-[2px_3px_0_0_var(--color-fg)] ${className}`}
      style={{ width: size, height: size }}
    >
      {profile.photo ? (
        <Image src={profile.photo} alt={`Photo of ${profile.name}`} fill sizes={`${size}px`} className="object-cover" priority />
      ) : (
        <Logo size={size * 0.6} className="text-fg" />
      )}
    </span>
  );
}
