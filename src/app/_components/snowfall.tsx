import type { CSSProperties } from "react";

const FLAKE_COUNT = 44;

type Flake = {
  x: number;
  size: number;
  duration: number;
  delay: number;
  sway: number;
  swayTime: number;
  opacity: number;
  blur: number;
  warm: boolean;
};

// Seeded so server output is identical on every render: no layout shift, no hydration noise.
function makeFlakes(count: number): Flake[] {
  let seed = 20261208;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  return Array.from({ length: count }, () => {
    const depth = rand();
    const duration = 26 - depth * 12;
    return {
      x: rand() * 100,
      size: 1.4 + depth * 2.6,
      duration,
      delay: -rand() * duration,
      sway: 10 + rand() * 26,
      swayTime: 3.5 + rand() * 4,
      opacity: 0.22 + depth * 0.5,
      blur: depth > 0.75 ? 1 : 0,
      warm: rand() < 0.18,
    };
  });
}

const FLAKES = makeFlakes(FLAKE_COUNT);

export function Snowfall({ style }: { style?: CSSProperties }) {
  return (
    <div className="snow" style={style} aria-hidden="true">
      {FLAKES.map((f, i) => (
        <span
          key={i}
          className="flake"
          style={
            {
              "--x": `${f.x.toFixed(2)}%`,
              "--fall": `${f.duration.toFixed(2)}s`,
              "--fall-delay": `${f.delay.toFixed(2)}s`,
            } as CSSProperties
          }
        >
          <span
            className={f.warm ? "flake-dot flake-warm" : "flake-dot"}
            style={
              {
                "--size": `${f.size.toFixed(2)}px`,
                "--sway": `${f.sway.toFixed(1)}px`,
                "--sway-time": `${f.swayTime.toFixed(2)}s`,
                "--o": f.opacity.toFixed(2),
                "--blur": `${f.blur}px`,
              } as CSSProperties
            }
          />
        </span>
      ))}
    </div>
  );
}
