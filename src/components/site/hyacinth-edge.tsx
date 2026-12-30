/**
 * The seam between the lake-green hero and the page: a mat of water hyacinth, the plant that
 * drifts across Lake Victoria at Kisumu. Positions come from a fixed-seed integer generator so
 * the server and the browser draw exactly the same leaves.
 */
const W = 1600;
const H = 150;

function generator(seed: number) {
  let state = seed;
  return () => {
    state = (state * 48271) % 2147483647;
    return (state % 1000) / 1000;
  };
}

type Leaf = { x: number; y: number; r: number; l: number; w: number };

function leaves(seed: number, count: number, spread: number): Leaf[] {
  const next = generator(seed);
  return Array.from({ length: count }, () => {
    const depth = next() * next() * next();
    return {
      x: Math.round(next() * W),
      y: Math.round(H - 34 - depth * spread),
      r: Math.round(next() * 180),
      l: Math.round(8 + next() * 10),
      w: Math.round(4 + next() * 4),
    };
  });
}

const near = leaves(7321, 620, 122);
const far = leaves(4099, 200, 128);
const flowers = leaves(977, 17, 96);

const LeafShape = ({ x, y, r, l, w }: Leaf) => (
  <path
    d={`M${-l} 0Q0 ${-w * 1.6} ${l} 0Q0 ${w * 1.6} ${-l} 0`}
    transform={`translate(${x} ${y})rotate(${r})`}
  />
);

export function HyacinthEdge() {
  return (
    <svg
      className="hyacinth"
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      <g className="hyacinth-far">
        {far.map((leaf, i) => (
          <LeafShape key={i} {...leaf} />
        ))}
      </g>
      <g className="hyacinth-near">
        <rect x="-60" y={H - 36} width={W + 120} height="40" />
        {near.map((leaf, i) => (
          <LeafShape key={i} {...leaf} />
        ))}
        {flowers.map(({ x, y }, i) => (
          <g key={i} className="hyacinth-flower" transform={`translate(${x} ${y - 4})`}>
            <circle cx="-4" r="3.6" />
            <circle cx="4" r="3.6" />
            <circle cy="-5" r="3.6" />
            <circle cy="4" r="3.2" />
          </g>
        ))}
      </g>
    </svg>
  );
}
