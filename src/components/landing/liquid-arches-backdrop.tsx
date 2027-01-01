'use client';

const ARCHES = [
  { x: 150, y: 70, w: 270, h: 760, r: 135, dur: '14s', delay: '0s', sheenDur: '9s', sheenDelay: '0s', tilt: -4 },
  { x: 440, y: 40, w: 290, h: 820, r: 145, dur: '17s', delay: '-2s', sheenDur: '11s', sheenDelay: '-3s', tilt: 3 },
  { x: 735, y: 66, w: 275, h: 770, r: 137, dur: '15s', delay: '-4s', sheenDur: '10s', sheenDelay: '-1.5s', tilt: -3 },
  { x: 1035, y: 48, w: 285, h: 810, r: 142, dur: '18s', delay: '-6s', sheenDur: '12s', sheenDelay: '-4s', tilt: 4 },
];

export function LiquidArchesBackdrop() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, var(--arch-base-1) 0%, var(--arch-base-2) 100%)',
      }}
    >
      {/* Soft static background glow (cheap radial gradients, no filters) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 50% at 50% 38%, var(--arch-core-1), transparent 70%), radial-gradient(45% 40% at 20% 80%, var(--arch-core-2), transparent 70%), radial-gradient(45% 40% at 82% 18%, var(--arch-core-2), transparent 70%)',
          opacity: 0.9,
        }}
      />

      {/* Liquid glass arches — transform/opacity CSS animations only */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        style={{ transform: 'scale(1.03)' }}
      >
        <defs>
          {ARCHES.map((a, i) => (
            <g key={`defs-${i}`}>
              <linearGradient id={`body-${i}`} x1="0" y1="0" x2="0.8" y2="1">
                <stop offset="0%" stopColor="var(--arch-body-1)" />
                <stop offset="55%" stopColor="var(--arch-body-2)" />
                <stop offset="100%" stopColor="var(--arch-body-3)" />
              </linearGradient>

              <linearGradient id={`rim-${i}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="var(--arch-rim-3)" stopOpacity="0.95" />
                <stop offset="45%" stopColor="var(--arch-rim-2)" stopOpacity="0.9" />
                <stop offset="100%" stopColor="var(--arch-rim-1)" stopOpacity="0.85" />
              </linearGradient>

              <linearGradient id={`sheen-${i}`} x1="0" y1="0" x2="1" y2="0.4">
                <stop offset="0%" stopColor="var(--arch-rim-3)" stopOpacity="0" />
                <stop offset="50%" stopColor="var(--arch-rim-3)" stopOpacity="0.55" />
                <stop offset="100%" stopColor="var(--arch-rim-1)" stopOpacity="0" />
              </linearGradient>

              <radialGradient id={`core-${i}`} cx="50%" cy="62%" r="55%">
                <stop offset="0%" stopColor="var(--arch-core-1)" stopOpacity="0.65" />
                <stop offset="60%" stopColor="var(--arch-core-2)" stopOpacity="0.2" />
                <stop offset="100%" stopColor="transparent" stopOpacity="0" />
              </radialGradient>

              <clipPath id={`clip-${i}`}>
                <rect x={a.x} y={a.y} width={a.w} height={a.h} rx={a.r} ry={a.r} />
              </clipPath>
            </g>
          ))}
        </defs>

        {ARCHES.map((a, i) => (
          <g
            key={i}
            className="arch-anim"
            style={
              {
                '--dur': a.dur,
                '--delay': a.delay,
                transform: `rotate(${a.tilt}deg)`,
                transformOrigin: `${a.x + a.w / 2}px ${a.y + a.h / 2}px`,
              } as React.CSSProperties
            }
          >
            {/* Cheap static outer glow: wide low-opacity stroke (no blur filter) */}
            <rect
              x={a.x}
              y={a.y}
              width={a.w}
              height={a.h}
              rx={a.r}
              ry={a.r}
              fill="none"
              stroke="var(--arch-rim-2)"
              strokeWidth="7"
              opacity="0.16"
            />

            {/* Main arch body */}
            <rect
              x={a.x}
              y={a.y}
              width={a.w}
              height={a.h}
              rx={a.r}
              ry={a.r}
              fill={`url(#body-${i})`}
              stroke={`url(#rim-${i})`}
              strokeWidth="2.2"
              opacity="0.96"
            />

            {/* Inner gradients and highlights clipped to the arch */}
            <g clipPath={`url(#clip-${i})`}>
              {/* Deep core */}
              <rect
                x={a.x}
                y={a.y}
                width={a.w}
                height={a.h}
                fill={`url(#core-${i})`}
              />

              {/* Second shell (glass thickness) */}
              <rect
                x={a.x + 18}
                y={a.y + 18}
                width={a.w - 36}
                height={a.h - 36}
                rx={Math.max(20, a.r - 18)}
                ry={Math.max(20, a.r - 18)}
                fill="none"
                stroke="var(--arch-rim-3)"
                strokeOpacity="0.28"
                strokeWidth="1.4"
              />

              {/* Inner light edge */}
              <rect
                x={a.x + 38}
                y={a.y + 42}
                width={a.w - 76}
                height={a.h - 84}
                rx={Math.max(20, a.r - 38)}
                ry={Math.max(20, a.r - 38)}
                fill="none"
                stroke="var(--arch-rim-1)"
                strokeOpacity="0.22"
                strokeWidth="1.2"
              />

              {/* Traveling sheen */}
              <g
                className="arch-sheen-anim"
                style={
                  {
                    '--dur': a.sheenDur,
                    '--delay': a.sheenDelay,
                  } as React.CSSProperties
                }
              >
                <ellipse
                  cx={a.x + a.w * 0.5}
                  cy={a.y + a.h * 0.28}
                  rx={a.w * 0.42}
                  ry={a.h * 0.26}
                  fill={`url(#sheen-${i})`}
                  opacity="0.75"
                />
              </g>

              {/* Warm bottom reflection */}
              <ellipse
                cx={a.x + a.w * 0.52}
                cy={a.y + a.h * 0.88}
                rx={a.w * 0.38}
                ry={a.h * 0.12}
                fill="var(--arch-rim-1)"
                opacity="0.16"
              />
            </g>
          </g>
        ))}
      </svg>

      {/* Light vignette for text readability */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 65% at 50% 45%, transparent 35%, var(--arch-shadow) 100%)',
          opacity: 0.75,
        }}
      />
    </div>
  );
}
