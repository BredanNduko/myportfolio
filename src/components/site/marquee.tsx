const tools = ["React", "TypeScript", "Node.js", "PostgreSQL", "Python", "Go", "Docker", "Next.js"];

/** Decorative: the same tools are listed as text in the skills section. */
export function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[...tools, ...tools].map((tool, index) => (
          <span key={index}>{tool}</span>
        ))}
      </div>
    </div>
  );
}
