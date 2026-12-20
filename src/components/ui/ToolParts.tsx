import type { CSSProperties, ReactNode } from "react";
import { AlertCircle } from "lucide-react";

/* ── Ortak stiller ─────────────────────────────────────────── */

export const label: CSSProperties = {
  fontFamily: "var(--font-mono)",
  letterSpacing: "0.04em",
  fontSize: "11px",
  fontWeight: 500,
  textTransform: "uppercase",
  color: "var(--muted)",
};

export const resultCard: CSSProperties = {
  borderRadius: "6px",
  background: "rgba(255,255,255,0.82)",
  border: "1px solid rgba(20,20,22,0.08)",
  boxShadow: "var(--shadow-panel)",
  padding: "clamp(22px, 3.4vw, 46px)",
};

export const primaryButton = (enabled: boolean): CSSProperties => ({
  minHeight: "54px",
  padding: "0 36px",
  borderRadius: "3px",
  border: 0,
  background: "var(--ink)",
  color: "#ffffff",
  fontSize: "15.5px",
  fontWeight: 500,
  cursor: enabled ? "pointer" : "not-allowed",
  opacity: enabled ? 1 : 0.45,
});

export const ghostButton: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: "8px",
  minHeight: "44px",
  padding: "0 20px",
  borderRadius: "3px",
  border: "1px solid rgba(20,20,22,0.22)",
  background: "rgba(255,255,255,0.55)",
  color: "var(--ink)",
  fontSize: "14px",
  fontWeight: 500,
  cursor: "pointer",
};

export const sheet: CSSProperties = {
  borderRadius: "6px",
  background: "rgba(255,255,255,0.45)",
};

/* ── Sayfa başlığı: yalnızca model adı ve sürümü ───────────── */

export function ToolHeader({
  name,
  version,
  description,
  changelogOpen,
  onToggleChangelog,
}: {
  name: string;
  version: string;
  description: string;
  changelogOpen: boolean;
  onToggleChangelog: () => void;
}) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "24px", marginBottom: "44px" }}>
      <div style={{ maxWidth: "640px" }}>
        <h1 className="italic-serif" data-mass="50,190" data-home="" style={{ fontSize: "clamp(64px, 7vw, 108px)", lineHeight: 0.9, letterSpacing: "-0.035em" }}>
          {name}
          <span style={{ marginLeft: "0.5em", fontSize: "0.22em", letterSpacing: 0 }}>{version}</span>
        </h1>
        <p style={{ marginTop: "20px", fontSize: "16px", lineHeight: 1.65, color: "var(--body)" }}>{description}</p>
      </div>
      <button
        type="button"
        className="btn"
        onClick={onToggleChangelog}
        aria-expanded={changelogOpen}
        style={{ ...ghostButton, background: changelogOpen ? "#ffffff" : ghostButton.background }}
      >
        Sürüm Geçmişi
      </button>
    </div>
  );
}

/* ── Sürüm geçmişi ─────────────────────────────────────────── */

export interface ChangelogEntry {
  version: string;
  date: string;
  current: boolean;
  items: string[];
  metaText: string;
}

export function Changelog({ entries }: { entries: ChangelogEntry[] }) {
  return (
    <div style={{ ...resultCard, padding: "clamp(20px, 3vw, 36px)", marginBottom: "36px" }}>
      {entries.map((entry, i) => (
        <div key={entry.version} style={{ padding: "20px 0", borderTop: i === 0 ? "none" : "1px solid rgba(20,20,22,0.08)", paddingTop: i === 0 ? 0 : "20px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "8px 14px", marginBottom: "12px" }}>
            <span className="italic-serif" style={{ fontSize: "26px", lineHeight: 1 }}>{entry.version}</span>
            <span style={{ fontSize: "13px", color: "var(--muted)" }}>{entry.date}</span>
            {entry.current && (
              <span className="mono" style={{ fontSize: "11px", padding: "3px 9px", borderRadius: "3px", background: "rgba(20,20,22,0.07)", color: "var(--ink)" }}>güncel</span>
            )}
            <span className="mono" style={{ marginLeft: "auto", fontSize: "12px", color: "var(--muted)" }}>{entry.metaText}</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {entry.items.map((item, j) => (
              <div key={j} style={{ display: "flex", gap: "12px" }}>
                <span style={{ fontSize: "14px", color: "var(--accent)", flexShrink: 0 }}>—</span>
                <span style={{ fontSize: "14.5px", lineHeight: 1.65, color: "var(--body)" }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ── Hata kutusu ───────────────────────────────────────────── */

export function ErrorNote({ children }: { children: ReactNode }) {
  return (
    <div role="alert" style={{ display: "flex", alignItems: "center", gap: "12px", padding: "16px 20px", borderRadius: "4px", background: "rgba(220,50,50,0.07)", marginBottom: "24px" }}>
      <AlertCircle style={{ width: "18px", height: "18px", color: "#b42323", flexShrink: 0 }} />
      <p style={{ fontSize: "14px", color: "#9b1c1c" }}>{children}</p>
    </div>
  );
}

/* ── Teknik detaylar ızgarası ──────────────────────────────── */

export function TechGrid({ items }: { items: { label: string; value: string }[] }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(140px, 100%), 1fr))", gap: "10px" }}>
      {items.map(({ label: l, value }) => (
        <div key={l} style={{ padding: "14px 16px", borderRadius: "3px", background: "#f1f1ef" }}>
          <p style={{ ...label, fontSize: "10px", marginBottom: "6px" }}>{l}</p>
          <p style={{ fontSize: "16px", color: "var(--ink)" }}>{value}</p>
        </div>
      ))}
    </div>
  );
}
