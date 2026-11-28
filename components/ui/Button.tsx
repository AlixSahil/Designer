import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode, MouseEventHandler } from "react";
import { Magnetic } from "./Magnetic";

type Props = {
  children: ReactNode;
  href?: string;
  onClick?: MouseEventHandler<HTMLElement>;
  variant?: "solid" | "ghost";
  type?: "button" | "submit";
  disabled?: boolean;
  icon?: boolean;
  className?: string;
};

/**
 * Pill CTA with a rolling-label hover: the label slides up and a copy slides in.
 */
export function Button({ children, href, onClick, variant = "solid", type = "button", disabled, icon = true, className = "" }: Props) {
  const base =
    "group relative inline-flex h-14 items-center gap-3 overflow-hidden rounded-full px-7 label text-[0.72rem] font-medium transition-colors duration-500 disabled:opacity-50";
  const styles =
    variant === "solid"
      ? "bg-acid text-ink hover:bg-fg"
      : "border border-line text-fg hover:border-fg";
  const inner = (
    <>
      <span className="relative block overflow-hidden">
        <span className="block transition-transform duration-500 ease-[var(--ease-expo)] group-hover:-translate-y-full">{children}</span>
        <span aria-hidden className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-y-0">
          {children}
        </span>
      </span>
      {icon && <ArrowUpRight className="size-4 transition-transform duration-500 ease-[var(--ease-expo)] group-hover:rotate-45" strokeWidth={1.6} />}
    </>
  );
  const cls = `${base} ${styles} ${className}`;
  return (
    <Magnetic>
      {href ? (
        <Link href={href} onClick={onClick} className={cls}>
          {inner}
        </Link>
      ) : (
        <button type={type} onClick={onClick} disabled={disabled} className={cls}>
          {inner}
        </button>
      )}
    </Magnetic>
  );
}
