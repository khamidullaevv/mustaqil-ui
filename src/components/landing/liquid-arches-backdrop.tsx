'use client';

import { useEffect, useRef } from 'react';

const ARCHES = [
  { x: 150, y: 70, w: 270, h: 760, r: 135, dur: '14s', delay: '0s', sheenDur: '9s', sheenDelay: '0s', tilt: -4 },
  { x: 440, y: 40, w: 290, h: 820, r: 145, dur: '17s', delay: '-2s', sheenDur: '11s', sheenDelay: '-3s', tilt: 3 },
  { x: 735, y: 66, w: 275, h: 770, r: 137, dur: '15s', delay: '-4s', sheenDur: '10s', sheenDelay: '-1.5s', tilt: -3 },
  { x: 1035, y: 48, w: 285, h: 810, r: 142, dur: '18s', delay: '-6s', sheenDur: '12s', sheenDelay: '-4s', tilt: 4 },
];

export function LiquidArchesBackdrop() {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    let raf = 0;
    let tx = 0, ty = 0, cx = 0, cy = 0;

    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const tick = () => {
      cx += (tx - cx) * 0.05;
      cy += (ty - cy) * 0.05;
      el.style.setProperty('--px', cx.toFixed(3));
      el.style.setProperty('--py', cy.toFixed(3));
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, var(--arch-base-1) 0%, var(--arch-base-2) 100%)',
      }}
    >
      {/* Мягкое фоновое свечение */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 50% at 50% 38%, var(--arch-core-1), transparent 70%), radial-gradient(45% 40% at 20% 80%, var(--arch-core-2), transparent 70%), radial-gradient(45% 40% at 82% 18%, var(--arch-core-2), transparent 70%)',
          opacity: 0.9,
          transform: 'translate3d(calc(var(--px, 0) * 12px), calc(var(--py, 0) * 10px), 0)',
        }}
      />

      {/* Слой жидких стеклянных арок */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        style={{
          transform: 'translate3d(calc(var(--px, 0) * -18px), calc(var(--py, 0) * -12px), 0) scale(1.03)',
          transition: 'transform 120ms linear',
        }}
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
                <rect
                  x={a.x}
                  y={a.y}
                  width={a.w}
                  height={a.h}
                  rx={a.r}
                  ry={a.r}
                />
              </clipPath>
            </g>
          ))}

          {/* Мягкое свечение контуров (без тяжёлого blur на весь экран) */}
          <filter id="arch-soft-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="10" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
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
            {/* Основное тело арки */}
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

            {/* Внутренние градиенты и блики внутри клипа */}
            <g clipPath={`url(#clip-${i})`}>
              {/* Глубокое ядро */}
              <rect
                x={a.x}
                y={a.y}
                width={a.w}
                height={a.h}
                fill={`url(#core-${i})`}
              />

              {/* Внутренняя вторая оболочка (эффект толщины стекла) */}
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

              {/* Внутреннее световое ребро */}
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

              {/* Бегущий блик-каустика */}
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

              {/* Нижний тёплый отсвет */}
              <ellipse
                cx={a.x + a.w * 0.52}
                cy={a.y + a.h * 0.88}
                rx={a.w * 0.38}
                ry={a.h * 0.12}
                fill="var(--arch-rim-1)"
                opacity="0.16"
              />
            </g>

            {/* Внешний светящийся контур */}
            <rect
              x={a.x}
              y={a.y}
              width={a.w}
              height={a.h}
              rx={a.r}
              ry={a.r}
              fill="none"
              stroke={`url(#rim-${i})`}
              strokeWidth="1.6"
              filter="url(#arch-soft-glow)"
              opacity="0.85"
            />
          </g>
        ))}
      </svg>

      {/* Лёгкая виньетка для читаемости текста */}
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