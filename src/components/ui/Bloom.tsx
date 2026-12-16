import type { CSSProperties } from "react";

/**
 * Nefes alan gradyan: sitenin imzası.
 * Dört renk lekesi ve şeftali bir merkez, yavaşça döner ve nefes alırken hafifçe kayar.
 * `variant="mini"` sidebar logosu için daha az leke ve daha kısa bir döngü kullanır.
 */

const PETALS: CSSProperties[] = [
  { left: "22%", top: "8%",  width: "56%", height: "46%", background: "radial-gradient(ellipse at 50% 80%, #ff8a4c, #ff9fc8 70%, rgba(255,159,200,0) 100%)", transform: "rotate(-18deg)" },
  { left: "44%", top: "26%", width: "50%", height: "48%", background: "radial-gradient(ellipse at 20% 50%, #ff7a3d, #ff86b8 65%, rgba(255,134,184,0) 100%)", transform: "rotate(32deg)" },
  { left: "8%",  top: "30%", width: "50%", height: "48%", background: "radial-gradient(ellipse at 80% 50%, #ffb066, #f38bd0 65%, rgba(243,139,208,0) 100%)", transform: "rotate(-40deg)" },
  { left: "26%", top: "48%", width: "52%", height: "44%", background: "radial-gradient(ellipse at 50% 20%, #ff6f3c, #ffa6c9 70%, rgba(255,166,201,0) 100%)", transform: "rotate(8deg)" },
  { left: "36%", top: "36%", width: "28%", height: "28%", background: "radial-gradient(circle, #ffd8a8, rgba(255,216,168,0) 70%)" },
];

const MINI_PETALS: CSSProperties[] = [
  { left: "14%", top: "8%",  width: "64%", height: "56%", background: "radial-gradient(ellipse at 50% 80%, #ff8a4c, #ff9fc8 70%, rgba(255,159,200,0) 100%)" },
  { left: "34%", top: "30%", width: "60%", height: "56%", background: "radial-gradient(ellipse at 20% 50%, #ff7a3d, #ff86b8 65%, rgba(255,134,184,0) 100%)" },
  { left: "4%",  top: "36%", width: "56%", height: "54%", background: "radial-gradient(ellipse at 80% 50%, #ffb066, #f38bd0 65%, rgba(243,139,208,0) 100%)" },
];

export default function Bloom({
  blur = 46,
  variant = "full",
  style,
}: {
  blur?: number;
  variant?: "full" | "mini";
  style?: CSSProperties;
}) {
  const mini = variant === "mini";
  const petals = mini ? MINI_PETALS : PETALS;

  return (
    <div aria-hidden="true" style={{ pointerEvents: "none", ...style }}>
      <div className={mini ? "bloom-breathe-mini" : "bloom-breathe"} style={{ position: "absolute", inset: 0 }}>
        <div className={mini ? "bloom-spin-mini" : "bloom-spin"} style={{ position: "absolute", inset: 0, filter: `blur(${blur}px)` }}>
          {petals.map((p, i) => (
            <div key={i} style={{ position: "absolute", borderRadius: "50%", ...p }} />
          ))}
        </div>
      </div>
    </div>
  );
}
