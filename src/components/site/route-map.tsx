import { useEffect, useRef, useState } from "react";
import { journey } from "@/data/profile";

/**
 * Stop positions in the 1100 x 380 drawing. The line dips at one stop and peaks at the next, and
 * each label sits on the outside of its curve so the line never runs through the words.
 */
const stops = [
  { x: 110, y: 235, side: "below" },
  { x: 330, y: 170, side: "above" },
  { x: 550, y: 235, side: "below" },
  { x: 770, y: 140, side: "above" },
  { x: 985, y: 205, side: "below" },
] as const;

const path = stops
  .map(({ x, y }, index) => {
    if (index === 0) return `M${x} ${y}`;
    const from = stops[index - 1]!;
    return `C${from.x + 105} ${from.y} ${x - 105} ${y} ${x} ${y}`;
  })
  .join("");

export function RouteMap() {
  const ref = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setDrawn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="route" data-drawn={drawn}>
      <svg viewBox="0 0 1100 380" className="route-line" aria-hidden="true">
        <path d={path} pathLength={1} className="route-track" />
        <path d={path} pathLength={1} className="route-path" />
      </svg>
      <ol>
        {journey.map((stop, index) => {
          const { x, y, side } = stops[index]!;
          return (
            <li
              key={stop.where}
              data-side={side}
              data-now={index === journey.length - 1}
              style={
                {
                  "--x": `${(x / 1100) * 100}%`,
                  "--y": `${(y / 380) * 100}%`,
                  "--wait": `${index * 380}ms`,
                } as React.CSSProperties
              }
            >
              <span className="route-dot" aria-hidden="true" />
              <div className="route-label">
                <p className="route-when">{stop.when}</p>
                <h3>{stop.where}</h3>
                <p>{stop.what}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
