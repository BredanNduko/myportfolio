/** Headline whose letters rise into place once, on load. Screen readers get the plain sentence. */
export function RisingText({ lines }: { lines: string[] }) {
  let index = 0;
  return (
    <>
      <span className="sr-only">{lines.join(" ")}</span>
      {lines.map((line) => (
        <span key={line} className="rise-line" aria-hidden="true">
          {line.split(" ").map((word, w) => (
            <span key={w}>
              <span className="rise-word">
                {[...word].map((letter, l) => (
                  <span
                    key={l}
                    className="rise-letter"
                    style={{ animationDelay: `${index++ * 16}ms` }}
                  >
                    {letter}
                  </span>
                ))}
              </span>{" "}
            </span>
          ))}
        </span>
      ))}
    </>
  );
}
