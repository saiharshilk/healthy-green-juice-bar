import type { SVGProps } from "react";

/**
 * Flat, bold produce drawn in code. Decorative by default (aria-hidden);
 * pass a `title` to make one meaningful.
 */
type P = SVGProps<SVGSVGElement> & { title?: string };

const a11y = (title?: string) =>
  title ? { role: "img" as const, "aria-label": title } : { "aria-hidden": true as const, focusable: false as const };

export function KaleLeaf({ title, ...p }: P) {
  return (
    <svg viewBox="0 0 100 140" {...a11y(title)} {...p}>
      <path
        d="M50 136C48 112 22 106 19 82 8 78 11 64 20 60 10 50 18 37 28 40 24 26 36 15 45 22 47 9 59 8 61 20 71 13 82 23 75 36 87 38 91 52 81 58 91 64 89 79 79 81 79 104 53 111 50 136Z"
        fill="#2f6b3c"
      />
      <path
        d="M50 136C48 112 22 106 19 82 8 78 11 64 20 60 10 50 18 37 28 40 24 26 36 15 45 22 47 9 59 8 61 20"
        fill="none"
        stroke="#1f4d2b"
        strokeWidth="2"
        opacity=".5"
      />
      <path d="M50 138V28" stroke="#7bc043" strokeWidth="3.5" strokeLinecap="round" />
      <path
        d="M50 100 30 84M50 100 70 84M50 76 30 58M50 76 70 60M50 54 37 40M50 54 63 40"
        stroke="#7bc043"
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export function Beet({ title, ...p }: P) {
  return (
    <svg viewBox="0 0 100 140" {...a11y(title)} {...p}>
      <path d="M46 52C40 32 26 20 14 18c4 16 16 30 32 34Z" fill="#2f6b3c" />
      <path d="M54 52c6-22 20-36 34-38-3 18-16 32-34 38Z" fill="#3e7d47" />
      <path d="M50 54C49 36 48 20 50 6" stroke="#9b1d3a" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M46 52 20 22M54 52 84 18" stroke="#9b1d3a" strokeWidth="2.5" strokeLinecap="round" />
      <path
        d="M50 50c30 0 40 26 30 46-8 15-22 18-28 38-4-20-24-22-32-38-10-20 0-46 30-46Z"
        fill="#9b1d3a"
      />
      <path d="M34 66c-6 6-8 16-5 24" stroke="#f5f1e6" strokeWidth="4" strokeLinecap="round" fill="none" opacity=".35" />
      <path d="M52 130c0 4-1 7-3 9" stroke="#6e1229" strokeWidth="2" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function Carrot({ title, ...p }: P) {
  return (
    <svg viewBox="0 0 70 170" {...a11y(title)} {...p}>
      <path d="M35 40C30 22 22 12 12 6M35 40c0-16 1-26 3-36M35 40c6-14 14-22 24-26" stroke="#2f6b3c" strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="M16 44c0-10 38-10 38 0L37 164c-1 4-3 4-4 0Z" fill="#f28c28" />
      <path d="M22 62h12M40 80h8M24 96h10M38 114h7M28 132h7" stroke="#c96a12" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function Ginger({ title, ...p }: P) {
  return (
    <svg viewBox="0 0 140 90" {...a11y(title)} {...p}>
      <g fill="#d9a866" stroke="#a8742f" strokeWidth="2.5">
        <ellipse cx="70" cy="56" rx="44" ry="20" />
        <ellipse cx="32" cy="40" rx="16" ry="12" transform="rotate(-30 32 40)" />
        <ellipse cx="62" cy="28" rx="11" ry="17" transform="rotate(12 62 28)" />
        <ellipse cx="104" cy="34" rx="12" ry="18" transform="rotate(35 104 34)" />
        <ellipse cx="122" cy="62" rx="12" ry="9" />
      </g>
      <path d="M50 54c4 4 4 8 0 12M80 52c4 4 4 9 0 14M100 56c3 3 3 6 0 9" stroke="#a8742f" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function KiwiSlice({ title, ...p }: P) {
  const seeds = Array.from({ length: 18 }, (_, i) => {
    const a = (i / 18) * Math.PI * 2;
    return { x: 50 + Math.cos(a) * 21, y: 50 + Math.sin(a) * 21, r: (a * 180) / Math.PI };
  });
  return (
    <svg viewBox="0 0 100 100" {...a11y(title)} {...p}>
      <circle cx="50" cy="50" r="48" fill="#6b4e2e" />
      <circle cx="50" cy="50" r="43" fill="#7bc043" />
      <g stroke="#a6d873" strokeWidth="2" strokeLinecap="round">
        {seeds.map((s, i) => (
          <line key={i} x1="50" y1="50" x2={50 + (s.x - 50) * 1.85} y2={50 + (s.y - 50) * 1.85} opacity=".7" />
        ))}
      </g>
      <ellipse cx="50" cy="50" rx="13" ry="11" fill="#eef3d2" />
      {seeds.map((s, i) => (
        <ellipse key={i} cx={s.x} cy={s.y} rx="3.4" ry="1.6" transform={`rotate(${s.r} ${s.x} ${s.y})`} fill="#0f1a12" />
      ))}
    </svg>
  );
}

export function Mango({ title, ...p }: P) {
  return (
    <svg viewBox="0 0 120 120" {...a11y(title)} {...p}>
      <path d="M62 18c10-10 26-12 36-6-8 10-22 14-36 6Z" fill="#2f6b3c" />
      <path d="M60 22c2-6 2-10 0-14" stroke="#6b4e2e" strokeWidth="3" strokeLinecap="round" />
      <path d="M60 22c34-4 54 28 44 60-8 26-40 36-64 26C14 98 8 70 18 48c8-18 22-24 42-26Z" fill="#f5b82e" />
      <path d="M60 22c34-4 54 28 44 60-6 18-22 28-40 30 28-14 36-52 -4-90Z" fill="#f28c28" />
      <path d="M30 52c-4 8-4 18 0 26" stroke="#fff3c4" strokeWidth="5" strokeLinecap="round" fill="none" opacity=".55" />
    </svg>
  );
}

export function Strawberry({ title, ...p }: P) {
  return (
    <svg viewBox="0 0 80 90" {...a11y(title)} {...p}>
      <path d="M40 86C20 74 6 52 10 34c3-14 18-18 30-12 12-6 27-2 30 12 4 18-10 40-30 52Z" fill="#c8283f" />
      <path d="M22 22c6-4 12-4 18 2 6-6 12-6 18-2-2-8-8-12-18-12s-16 4-18 12Z" fill="#2f6b3c" />
      <g fill="#f5d77a">
        {[[28, 38], [44, 36], [58, 42], [22, 52], [38, 52], [52, 56], [32, 66], [46, 70], [40, 80]].map(([x, y], i) => (
          <ellipse key={i} cx={x} cy={y} rx="1.6" ry="2.6" />
        ))}
      </g>
    </svg>
  );
}

export function Banana({ title, ...p }: P) {
  return (
    <svg viewBox="0 0 140 80" {...a11y(title)} {...p}>
      <path d="M10 18c18 34 64 52 116 28 4-2 6 2 2 6-40 34-104 20-124-28-2-6 4-10 6-6Z" fill="#f5d34a" />
      <path d="M14 22c22 30 64 40 108 24" stroke="#c9a224" strokeWidth="2.5" fill="none" />
      <path d="M6 12 12 20" stroke="#6b4e2e" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export function Pineapple({ title, ...p }: P) {
  return (
    <svg viewBox="0 0 90 150" {...a11y(title)} {...p}>
      <path d="M45 56 30 6l15 24L50 0l4 30 18-22-14 48Z" fill="#2f6b3c" />
      <rect x="14" y="50" width="62" height="96" rx="30" fill="#f5b82e" />
      <path d="M20 70l50 50M20 100l40 40M30 54l46 46M20 120l20 20M50 54l26 26M70 70 20 120M76 96l-46 46M60 56 18 98M40 54 16 78M76 122l-22 22" stroke="#c98a12" strokeWidth="2.5" />
    </svg>
  );
}

export function Blueberry({ title, ...p }: P) {
  return (
    <svg viewBox="0 0 40 40" {...a11y(title)} {...p}>
      <circle cx="20" cy="20" r="17" fill="#2e3a6b" />
      <path d="M14 14l12 0M20 8l0 12M15 9l10 10M25 9 15 19" stroke="#18214a" strokeWidth="2" strokeLinecap="round" transform="translate(0 -1)" />
      <circle cx="13" cy="25" r="4" fill="#5a6aa6" opacity=".6" />
    </svg>
  );
}
