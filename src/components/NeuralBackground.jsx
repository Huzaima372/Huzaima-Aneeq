import { useMemo } from 'react';

// Deterministic pseudo-random generator so the layout is stable across renders
function mulberry32(seed) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Signature visual: a constellation of nodes and edges that echoes a neural
 * network / vector index graph — a literal nod to the subject matter rather
 * than a generic particle effect.
 */
export default function NeuralBackground({ count = 26, seed = 7, className = '', opacity = 1 }) {
  const { nodes, edges } = useMemo(() => {
    const rand = mulberry32(seed);
    const pts = Array.from({ length: count }, (_, i) => ({
      id: i,
      x: rand() * 100,
      y: rand() * 100,
      r: 1.4 + rand() * 2.2,
      delay: rand() * 6,
    }));
    const eds = [];
    pts.forEach((p, i) => {
      const others = pts
        .map((q, j) => ({ j, d: Math.hypot(p.x - q.x, p.y - q.y) }))
        .filter((o) => o.j !== i)
        .sort((a, b) => a.d - b.d)
        .slice(0, 2);
      others.forEach((o) => {
        if (o.d < 32) eds.push({ a: i, b: o.j, d: o.d });
      });
    });
    return { nodes: pts, edges: eds };
  }, [count, seed]);

  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
      style={{ opacity }}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="nb-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--accent-primary)" stopOpacity="0.9" />
          <stop offset="100%" stopColor="var(--accent-primary)" stopOpacity="0" />
        </radialGradient>
      </defs>
      {edges.map((e, i) => (
        <line
          key={i}
          x1={nodes[e.a].x}
          y1={nodes[e.a].y}
          x2={nodes[e.b].x}
          y2={nodes[e.b].y}
          stroke="var(--accent-secondary)"
          strokeWidth="0.12"
          strokeOpacity="0.35"
        />
      ))}
      {nodes.map((n) => (
        <circle key={n.id} cx={n.x} cy={n.y} r={n.r * 0.55} fill="var(--accent-primary)" opacity="0.75">
          <animate
            attributeName="opacity"
            values="0.35;0.9;0.35"
            dur={`${4 + (n.id % 5)}s`}
            begin={`${n.delay}s`}
            repeatCount="indefinite"
          />
          <animate
            attributeName="r"
            values={`${n.r * 0.4};${n.r * 0.75};${n.r * 0.4}`}
            dur={`${4 + (n.id % 5)}s`}
            begin={`${n.delay}s`}
            repeatCount="indefinite"
          />
        </circle>
      ))}
    </svg>
  );
}
