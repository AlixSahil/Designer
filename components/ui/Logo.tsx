import Image from "next/image";

/** The motion_by_Hritix logo (public/media/logo.png, a transparent circle). */
export function Logo({ size = 36, className = "" }: { size?: number; className?: string }) {
  return (
    <Image
      src="/media/logo.png"
      alt="motion_by_Hritix logo"
      width={size}
      height={size}
      priority
      className={`shrink-0 rounded-full ${className}`}
    />
  );
}
