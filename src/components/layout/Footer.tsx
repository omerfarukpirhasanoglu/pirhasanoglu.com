import Link from "next/link";

const LINKS = [
  { label: "GitHub",    href: "https://github.com/omerfarukpirhasanoglu" },
  { label: "LinkedIn",  href: "https://www.linkedin.com/in/omer-pirhasanoglu" },
  { label: "Instagram", href: "https://www.instagram.com/omerpirhasanoglu" },
];

/**
 * Kapanış: zemin griden geceye iner; Akış'ın halkaları burada açık tona döner
 * (data-akis-dark), kapanış yazısı da kendi kütlesiyle halkaları çeker.
 */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="zc"
      data-akis-dark=""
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
      <p
        className="italic-serif"
        data-mass="52,200"
        style={{
          position: "relative",
          margin: "0 auto",
          maxWidth: "1100px",
          fontSize: "clamp(50px, 7vw, 116px)",
          lineHeight: 0.94,
          letterSpacing: "-0.03em",
          textShadow: "0 2px 40px rgba(0,0,0,0.35)",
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
              borderRadius: "3px",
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
        <span>© {year} · Ömer Faruk Pirhasanoğlu</span>
      </div>
    </footer>
  );
}
