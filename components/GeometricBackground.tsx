// Full-screen symmetric line-work behind every page. Everything is drawn around
// the centre of the viewport and uses theme colours, so it works in both light
// and dark mode. Purely decorative.

const W = 1600;
const H = 1100;
const RAYS = 16;
const RAILS_X = 448;
const STAR_RADIUS = 300;
const STAR_HALF = STAR_RADIUS / Math.SQRT2; // square inscribed in the star circle

const rays = Array.from({ length: RAYS }, (_, i) => {
  const angle = (i * 2 * Math.PI) / RAYS;
  return {
    x1: Math.cos(angle) * 120,
    y1: Math.sin(angle) * 120,
    x2: Math.cos(angle) * 900,
    y2: Math.sin(angle) * 900,
  };
});

const starPoints = Array.from({ length: 8 }, (_, i) => {
  const angle = (i * Math.PI) / 4 - Math.PI / 2;
  return { x: Math.cos(angle) * STAR_RADIUS, y: Math.sin(angle) * STAR_RADIUS };
});

const ticks = Array.from({ length: 23 }, (_, i) => (i - 11) * 48);

function Crosshair({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <line x1={-8} y1={0} x2={8} y2={0} />
      <line x1={0} y1={-8} x2={0} y2={8} />
    </g>
  );
}

export default function GeometricBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden [mask-image:radial-gradient(ellipse_at_center,black_55%,transparent_100%)]"
    >

      <svg
        className="absolute inset-0 h-full w-full"
        viewBox={`${-W / 2} ${-H / 2} ${W} ${H}`}
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        strokeLinecap="round"
      >
        {/* Axes */}
        <g className="stroke-foreground" strokeOpacity={0.07} strokeDasharray="2 8">
          <line x1={-W / 2} y1={0} x2={W / 2} y2={0} />
          <line x1={0} y1={-H / 2} x2={0} y2={H / 2} />
        </g>

        {/* Mirrored rails with ruler ticks */}
        <g className="stroke-foreground" strokeOpacity={0.08}>
          {[-RAILS_X, RAILS_X].map((x) => (
            <g key={x}>
              <line x1={x} y1={-H / 2} x2={x} y2={H / 2} />
              {ticks.map((y) => (
                <line
                  key={y}
                  x1={x - (y === 0 ? 10 : 4)}
                  y1={y}
                  x2={x + (y === 0 ? 10 : 4)}
                  y2={y}
                />
              ))}
            </g>
          ))}
        </g>

        {/* Radiating rays */}
        <g className="stroke-foreground" strokeOpacity={0.035}>
          {rays.map((r, i) => (
            <line key={i} {...r} />
          ))}
        </g>

        {/* Concentric rings */}
        <g className="stroke-foreground" strokeOpacity={0.06}>
          <circle r={120} />
          <circle r={200} />
          <circle r={420} />
          <circle r={540} />
        </g>
        <circle
          r={STAR_RADIUS}
          className="stroke-primary animate-[spin_160s_linear_infinite] [transform-box:fill-box] origin-center motion-reduce:animate-none"
          strokeOpacity={0.2}
          strokeDasharray="1 10"
          strokeWidth={2}
        />

        {/* Eight-point star: two squares, one rotated 45° */}
        <g className="animate-[spin_240s_linear_infinite] [animation-direction:reverse] [transform-box:fill-box] origin-center motion-reduce:animate-none">
          <g className="stroke-primary" strokeOpacity={0.18}>
            <rect x={-STAR_HALF} y={-STAR_HALF} width={STAR_HALF * 2} height={STAR_HALF * 2} />
            <rect
              x={-STAR_HALF}
              y={-STAR_HALF}
              width={STAR_HALF * 2}
              height={STAR_HALF * 2}
              transform="rotate(45)"
            />
          </g>
          <g className="fill-primary" fillOpacity={0.3}>
            {starPoints.map((p, i) => (
              <circle key={i} cx={p.x} cy={p.y} r={3} />
            ))}
          </g>
        </g>

        {/* Inner diamond */}
        <rect
          x={-85}
          y={-85}
          width={170}
          height={170}
          transform="rotate(45)"
          className="stroke-foreground"
          strokeOpacity={0.07}
        />

        {/* Registration marks */}
        <g className="stroke-primary" strokeOpacity={0.35}>
          <Crosshair x={0} y={0} />
          <Crosshair x={-RAILS_X} y={0} />
          <Crosshair x={RAILS_X} y={0} />
        </g>
      </svg>
    </div>
  );
}
