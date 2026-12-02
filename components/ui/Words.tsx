/**
 * Splits text into words that rise in when the parent [data-words] is revealed.
 * Mixed weights: wrap words in **double stars** to set them bold; the others are
 * set light (only when the text contains ** at all).
 */
export function Words({ text, accentLast = false }: { text: string; accentLast?: boolean }) {
  const mixed = text.includes("**");
  let bold = false;
  const words = text.split(" ").map((raw) => {
    let w = raw;
    let isBold = bold;
    if (w.startsWith("**")) { isBold = true; bold = true; w = w.slice(2); }
    if (w.endsWith("**")) { w = w.slice(0, -2); bold = false; }
    return { w, isBold };
  });
  return (
    <>
      {words.map(({ w, isBold }, i) => (
        <span key={i} className="line inline-block align-top" style={{ display: "inline-block" }}>
          <span
            className={`w ${mixed ? (isBold ? "font-bold" : "font-light") : ""} ${accentLast && i === words.length - 1 ? "text-accent" : ""}`}
            style={{ ["--i" as string]: i }}
          >
            {w}
          </span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </>
  );
}

/** Plain-text version of a **marked** heading (for aria labels etc.). */
export const plain = (t: string) => t.replace(/\*\*/g, "");
