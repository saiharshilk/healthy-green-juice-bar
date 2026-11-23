import type { SVGProps } from "react";

type Base = SVGProps<SVGSVGElement>;
const deco = { "aria-hidden": true as const, focusable: false as const };

const display = { fontFamily: "var(--font-dm-serif), serif" };
const mono = { fontFamily: "var(--font-jetbrains), monospace" };

/** Apothecary juice bottle with a printed label. */
export function Bottle({
  number = "01",
  name = "The Green",
  line = "kale · spinach · apple",
  size = "20 oz",
  juice = "#3f7f3a",
  cap = "#1f4d2b",
  ...p
}: Base & { number?: string; name?: string; line?: string; size?: string; juice?: string; cap?: string }) {
  return (
    <svg viewBox="0 0 240 420" {...deco} {...p}>
      <rect x="88" y="8" width="64" height="44" rx="6" fill={cap} />
      <path d="M88 22h64M88 34h64" stroke="#f5f1e6" strokeOpacity=".25" strokeWidth="2" />
      <path
        d="M100 52h40v40c0 22 70 26 70 68v226c0 14-10 24-24 24H54c-14 0-24-10-24-24V160c0-42 70-46 70-68Z"
        fill={juice}
      />
      <path
        d="M100 52h40v40c0 22 70 26 70 68v226c0 14-10 24-24 24H54c-14 0-24-10-24-24V160c0-42 70-46 70-68Z"
        fill="none"
        stroke="#0f1a12"
        strokeWidth="3"
      />
      <path d="M44 170c0-22 30-36 50-44" stroke="#f5f1e6" strokeOpacity=".35" strokeWidth="7" strokeLinecap="round" fill="none" />
      <rect x="40" y="186" width="9" height="170" rx="4.5" fill="#f5f1e6" fillOpacity=".22" />

      {/* label */}
      <rect x="52" y="190" width="140" height="172" fill="#f5f1e6" />
      <rect x="56.5" y="194.5" width="131" height="163" fill="none" stroke="#0f1a12" strokeWidth="1" />
      <rect x="60.5" y="198.5" width="123" height="155" fill="none" stroke="#0f1a12" strokeWidth="1" />
      <text x="122" y="222" textAnchor="middle" fontSize="11" fill="#0f1a12" style={mono} letterSpacing="1.5">
        REMEDY No. {number}
      </text>
      <line x1="76" y1="232" x2="168" y2="232" stroke="#0f1a12" strokeWidth="1" />
      <text x="122" y="270" textAnchor="middle" fontSize="30" fill="#1f4d2b" style={display}>
        {name}
      </text>
      <text x="122" y="296" textAnchor="middle" fontSize="9.5" fill="#0f1a12" style={mono}>
        {line}
      </text>
      <line x1="76" y1="314" x2="168" y2="314" stroke="#0f1a12" strokeWidth="1" />
      <text x="122" y="336" textAnchor="middle" fontSize="12" fill="#9b1d3a" style={mono} letterSpacing="1">
        {size} · John St
      </text>
    </svg>
  );
}

function Toppings({ variant }: { variant: "berry" | "bliss" | "nutella" }) {
  if (variant === "nutella") {
    return (
      <g>
        <path d="M44 62c30-14 60 8 90-4s56 10 80 2" stroke="#3b2414" strokeWidth="10" strokeLinecap="round" fill="none" />
        {[[70, 54], [112, 64], [150, 52], [186, 62], [92, 76], [168, 76]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="11" fill="#f5e6a8" stroke="#d9c06a" strokeWidth="2" />
        ))}
        {[[56, 76], [132, 50], [204, 70]].map(([x, y], i) => (
          <path key={i} d={`M${x} ${y}c-8-10 4-18 10-8 6-10 18-2 10 8l-10 10Z`} fill="#c8283f" />
        ))}
      </g>
    );
  }
  const kiwi = variant === "bliss";
  return (
    <g>
      {/* granola */}
      {Array.from({ length: 16 }, (_, i) => (
        <rect key={i} x={48 + i * 10} y={52 + ((i * 7) % 12)} width="9" height="7" rx="3" fill="#b8803a" transform={`rotate(${(i * 37) % 60} ${52 + i * 10} ${56 + ((i * 7) % 12)})`} />
      ))}
      {/* banana */}
      {[[74, 72], [96, 78], [118, 74]].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="11" fill="#f5e6a8" stroke="#d9c06a" strokeWidth="2" />
          <circle cx={x} cy={y} r="2.5" fill="#d9c06a" />
        </g>
      ))}
      {kiwi ? (
        <>
          {[[160, 60], [188, 72]].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="14" fill="#6b4e2e" />
              <circle cx={x} cy={y} r="12" fill="#7bc043" />
              <circle cx={x} cy={y} r="4" fill="#eef3d2" />
            </g>
          ))}
          <rect x="138" y="76" width="16" height="14" rx="2" fill="#f5b82e" transform="rotate(-12 146 83)" />
          <rect x="206" y="58" width="15" height="13" rx="2" fill="#f28c28" transform="rotate(18 213 64)" />
          <rect x="54" y="60" width="14" height="12" rx="2" fill="#f5d34a" transform="rotate(8 61 66)" />
          {[[134, 58], [214, 80], [62, 84]].map(([x, y], i) => (
            <ellipse key={i} cx={x} cy={y} rx="7" ry="4" fill="#d8b98a" stroke="#a8742f" strokeWidth="1.5" transform={`rotate(${i * 40} ${x} ${y})`} />
          ))}
        </>
      ) : (
        <>
          {[[158, 62], [194, 70], [176, 82]].map(([x, y], i) => (
            <path key={i} d={`M${x} ${y + 10}c-12-8-14-22-4-24 4 0 4 2 4 2s0-2 4-2c10 2 8 16-4 24Z`} fill="#c8283f" />
          ))}
        </>
      )}
      {/* blueberries */}
      {[[140, 72], [146, 84], [208, 60], [56, 70], [130, 86]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="6" fill="#2e3a6b" />
      ))}
    </g>
  );
}

/** Açaí bowl, three topping variants. */
export function AcaiBowl({
  variant = "bliss",
  bowl = "#1f4d2b",
  band = "#f5f1e6",
  ...p
}: Base & { variant?: "berry" | "bliss" | "nutella"; bowl?: string; band?: string }) {
  const base = variant === "nutella" ? "#5a3520" : "#4b1d3f";
  return (
    <svg viewBox="0 0 260 190" {...deco} {...p}>
      <ellipse cx="130" cy="72" rx="114" ry="34" fill={base} />
      <Toppings variant={variant} />
      <path d="M12 74c4 64 46 104 118 104s114-40 118-104c-34 14-70 20-118 20S46 88 12 74Z" fill={bowl} />
      <path d="M22 106c30 14 64 20 108 20s78-6 108-20" stroke={band} strokeWidth="5" fill="none" />
      <path d="M30 120c30 12 60 18 100 18s70-6 100-18" stroke={band} strokeWidth="1.5" fill="none" />
      <ellipse cx="130" cy="182" rx="52" ry="6" fill="#0f1a12" opacity=".12" />
    </svg>
  );
}

/** To-go cup with dome lid and straw. */
export function ToGoCup({
  drink = "#3f7f3a",
  name = "Mean Green",
  straw = "#9b1d3a",
  ...p
}: Base & { drink?: string; name?: string; straw?: string }) {
  return (
    <svg viewBox="0 0 170 310" {...deco} {...p}>
      <path d="M96 4l-10 90" stroke={straw} strokeWidth="11" strokeLinecap="round" />
      <path d="M96 4l-10 90" stroke="#f5f1e6" strokeWidth="11" strokeDasharray="6 10" strokeLinecap="butt" opacity=".55" />
      <path d="M28 88c0-30 26-44 57-44s57 14 57 44Z" fill="#f5f1e6" fillOpacity=".7" stroke="#0f1a12" strokeWidth="3" />
      <rect x="18" y="86" width="134" height="14" rx="5" fill="#f5f1e6" stroke="#0f1a12" strokeWidth="3" />
      <path d="M26 100h118l-16 200H42Z" fill={drink} stroke="#0f1a12" strokeWidth="3" strokeLinejoin="round" />
      <path d="M40 112l10 176" stroke="#f5f1e6" strokeOpacity=".3" strokeWidth="7" strokeLinecap="round" />
      <path d="M33 168h104l-5 68H38Z" fill="#f5f1e6" />
      <path d="M38 174h94M39 230h92" stroke="#0f1a12" strokeWidth="1" />
      <text x="85" y="207" textAnchor="middle" fontSize="17" fill="#1f4d2b" style={display}>
        {name}
      </text>
      <text x="85" y="223" textAnchor="middle" fontSize="7.5" fill="#0f1a12" style={mono} letterSpacing="1">
        30 JOHN ST · NYC
      </text>
    </svg>
  );
}

/** Tiny storefront drawing for the Find Us fallback. */
export function Storefront(p: Base) {
  return (
    <svg viewBox="0 0 300 200" {...deco} {...p}>
      <rect x="0" y="0" width="300" height="200" fill="#ebe4d1" />
      <rect x="30" y="24" width="240" height="176" fill="#1f4d2b" />
      <rect x="44" y="36" width="212" height="34" fill="#f5f1e6" />
      <rect x="47.5" y="39.5" width="205" height="27" fill="none" stroke="#0f1a12" />
      <text x="150" y="59" textAnchor="middle" fontSize="15" fill="#1f4d2b" style={display}>
        Healthy Green Juice Bar
      </text>
      <rect x="44" y="84" width="128" height="104" fill="#7bc043" fillOpacity=".25" stroke="#f5f1e6" strokeWidth="3" />
      <rect x="186" y="84" width="70" height="116" fill="#0f1a12" stroke="#f5f1e6" strokeWidth="3" />
      <circle cx="244" cy="146" r="3" fill="#f28c28" />
      <text x="108" y="140" textAnchor="middle" fontSize="12" fill="#f5f1e6" style={mono}>
        JUICE · TO GO
      </text>
      <text x="221" y="104" textAnchor="middle" fontSize="11" fill="#f5f1e6" style={mono}>
        30
      </text>
    </svg>
  );
}
