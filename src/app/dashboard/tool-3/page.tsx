import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function Tool3Page() {
  return (
    <div
      style={{
        minHeight: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "24px",
        padding: "80px var(--pad-x)",
        textAlign: "center",
      }}
    >
      <h1 className="italic-serif" data-mass="50,190" data-home="" style={{ fontSize: "clamp(56px, 6.5vw, 100px)", lineHeight: 0.9, letterSpacing: "-0.03em" }}>
        Yakında
      </h1>

      <p style={{ fontSize: "17px", lineHeight: 1.7, color: "var(--body)", maxWidth: "380px" }}>
        Bu proje hakkında bilgi vermek için henüz erken.
        Hazır olduğunda burada olacak.
      </p>

      <span className="mono" style={{ fontSize: "12px", padding: "6px 14px", borderRadius: "3px", background: "rgba(255,255,255,0.55)", color: "var(--muted)" }}>
        Geliştiriliyor
      </span>

      <Link
        href="/dashboard"
        className="btn"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          minHeight: "48px",
          padding: "0 24px",
          marginTop: "12px",
          borderRadius: "3px",
          background: "var(--ink)",
          color: "#ffffff",
          fontSize: "15px",
          fontWeight: 500,
        }}
      >
        <ArrowLeft style={{ width: "15px", height: "15px" }} />
        Panele Dön
      </Link>
    </div>
  );
}
