/** Splits text into words that rise in when the parent [data-words] is revealed. */
export function Words({ text, accentLast = false }: { text: string; accentLast?: boolean }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => (
        <span key={i} className="line inline-block align-top" style={{ display: "inline-block" }}>
          <span className={`w ${accentLast && i === words.length - 1 ? "text-accent" : ""}`} style={{ ["--i" as string]: i }}>{w}</span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </>
  );
}
