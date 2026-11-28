import { Fragment } from "react";

/**
 * Splits text into words wrapped in clipped lines so GSAP can stagger them.
 * Server-safe (no DOM measuring). Pass `\n` to force line breaks.
 */
export function SplitWords({ text, className = "", wordClassName = "" }: { text: string; className?: string; wordClassName?: string }) {
  return (
    <>
      {text.split("\n").map((line, li) => (
        <span key={li} className={`split-line ${className}`}>
          {line.split(" ").map((w, wi, arr) => (
            <Fragment key={wi}>
              <span className={`split-word ${wordClassName}`}>{w}</span>
              {wi < arr.length - 1 && " "}
            </Fragment>
          ))}
        </span>
      ))}
    </>
  );
}

/** Character split for display headlines. Words never break mid-word. */
export function SplitChars({ text, className = "" }: { text: string; className?: string }) {
  const words = text.split(" ");
  return (
    <span className={`split-line ${className}`} aria-label={text}>
      {words.map((word, wi) => (
        <Fragment key={wi}>
          <span aria-hidden className="inline-block whitespace-nowrap">
            {Array.from(word).map((c, i) => (
              <span key={i} className="split-char inline-block will-change-transform">{c}</span>
            ))}
          </span>
          {wi < words.length - 1 && " "}
        </Fragment>
      ))}
    </span>
  );
}
