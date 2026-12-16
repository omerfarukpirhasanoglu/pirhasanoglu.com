import Link from "next/link";
import Bloom from "@/src/components/ui/Bloom";

const LINKS = [
  { label: "GitHub",    href: "https://github.com/omerfarukpirhasanoglu" },
  { label: "LinkedIn",  href: "https://www.linkedin.com/in/omer-pirhasanoglu" },
  { label: "Instagram", href: "https://www.instagram.com/omerpirhasanoglu" },
];

/**
 * Kapanış: sayfanın gün döngüsü burada alacakaranlıktan sıcak geceye iner,
 * ana gradyan ufukta batan bir güneş gibi yarı görünür.
 */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        position: "relative",
        overflow: "hidden",
        marginTop: "-2px",
        color: "#ffffff",
        background: "var(--dusk)",
        padding: "clamp(320px, 30vw, 440px) var(--pad-x) 36px",
        textAlign: "center",
      }}
    >
      <Bloom
        blur={60}
        style={{
          position: "absolute",
          left: "50%",
          bottom: 0,
          width: "min(110vw, 1500px)",
          aspectRatio: "1 / 1",
          transform: "translate(-50%, 64%)",
          opacity: 0.7,
        }}
      />

      <p
        className="italic-serif"
        style={{
          position: "relative",
          margin: "0 auto",
          maxWidth: "1100px",
          fontSize: "clamp(56px, 8.4vw, 140px)",
          lineHeight: 0.94,
          letterSpacing: "-0.03em",
          textShadow: "0 2px 40px rgba(40,15,10,0.35)",
        }}
      >
        Still paying<br />attention.
      </p>

      <div style={{ position: "relative", display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px", marginTop: "44px" }}>
        {LINKS.map((item, i) => (
          <Link
            key={item.label}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn"
            style={{
              display: "inline-flex",
              alignItems: "center",
              minHeight: "48px",
              padding: "0 24px",
              borderRadius: "999px",
              fontSize: "15px",
              fontWeight: 500,
              ...(i === 0
                ? { background: "#ffffff", color: "var(--ink)" }
                : { border: "1px solid rgba(255,255,255,0.45)", color: "#ffffff" }),
            }}
          >
            {item.label} ↗
          </Link>
        ))}
      </div>

      <div
        className="mono"
        style={{
          position: "relative",
          display: "flex",
          justifyContent: "flex-start",
          marginTop: "clamp(140px, 16vw, 240px)",
          paddingTop: "20px",
          borderTop: "1px solid rgba(255,255,255,0.22)",
          fontSize: "12px",
          color: "rgba(255,255,255,0.82)",
        }}
      >
        <span>© {year} · AI & Sistem Mimarisi</span>
      </div>
    </footer>
  );
}
