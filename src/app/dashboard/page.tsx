import Link from "next/link";
import type { CSSProperties } from "react";

const card: CSSProperties = {
  position: "relative",
  overflow: "hidden",
  display: "flex",
  flexDirection: "column",
  borderRadius: "26px",
  background: "#fffaf6",
  boxShadow: "var(--shadow-card)",
};

/* Kartın üst gradyanı aşağı doğru beyaza erir: arada çizgi yok */
const glow = (background: string): CSSProperties => ({
  position: "absolute",
  left: 0,
  right: 0,
  top: 0,
  height: "300px",
  pointerEvents: "none",
  background,
  WebkitMaskImage: "linear-gradient(180deg, #000 35%, transparent 100%)",
  maskImage: "linear-gradient(180deg, #000 35%, transparent 100%)",
});

const preview: CSSProperties = {
  position: "relative",
  height: "168px",
  padding: "26px 24px 0",
  display: "flex",
  flexDirection: "column",
  justifyContent: "flex-end",
};

const body: CSSProperties = {
  position: "relative",
  padding: "34px 26px 26px",
  display: "flex",
  flexDirection: "column",
  gap: "14px",
  flex: 1,
};

const nameStyle: CSSProperties = { fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: "48px", lineHeight: 1 };
const descStyle: CSSProperties = { fontSize: "15.5px", lineHeight: 1.65, color: "var(--body)" };
const techStyle: CSSProperties = { fontFamily: "var(--font-mono)", letterSpacing: "0.02em", fontSize: "12px", lineHeight: 1.9, color: "var(--muted)" };
const goStyle: CSSProperties = {
  marginTop: "auto",
  alignSelf: "flex-start",
  display: "inline-flex",
  alignItems: "center",
  gap: "10px",
  minHeight: "46px",
  padding: "0 22px",
  borderRadius: "999px",
  background: "#1e1a22",
  color: "#ffffff",
  fontSize: "15px",
  fontWeight: 500,
};

export default function DashboardPage() {
  return (
    <div style={{ maxWidth: "1360px", margin: "0 auto", padding: "clamp(56px, 7vw, 96px) var(--pad-x) 88px" }}>
      <h1 className="italic-serif" style={{ fontSize: "clamp(46px, 5vw, 76px)", lineHeight: 0.95, letterSpacing: "-0.03em" }}>
        Geliştirdiğim Modeller
      </h1>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: "24px", marginTop: "clamp(44px, 5vw, 68px)" }}>

        {/* Chroma */}
        <Link href="/dashboard/tool-1" className="card" style={card}>
          <div aria-hidden="true" style={glow("radial-gradient(ellipse 60% 70% at 32% 30%, rgba(255,120,60,0.5), rgba(255,120,60,0) 70%), radial-gradient(ellipse 60% 70% at 72% 20%, rgba(255,135,185,0.45), rgba(255,135,185,0) 70%)")} />
          <div aria-hidden="true" style={preview}>
            <div style={{ padding: "16px 18px", borderRadius: "16px", background: "#ffffff", boxShadow: "0 16px 40px -24px rgba(120,50,30,0.5)" }}>
              <div style={{ height: "8px", display: "flex", borderRadius: "4px", overflow: "hidden", marginBottom: "12px" }}>
                <div style={{ flex: 34, background: "#1f2a44" }} />
                <div style={{ flex: 27, background: "#e9e1d3" }} />
                <div style={{ flex: 18, background: "#b08a62" }} />
                <div style={{ flex: 12, background: "#6b6f76" }} />
                <div style={{ flex: 9, background: "#2b2b2b" }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <span className="italic-serif" style={{ fontSize: "30px", lineHeight: 1 }}>Minimal</span>
                <span className="mono" style={{ fontSize: "12px", color: "#3e3646" }}>84 / 100</span>
              </div>
            </div>
          </div>
          <div style={body}>
            <p style={nameStyle}>Chroma<span style={{ marginLeft: "8px", fontSize: "20px" }}>v1.3</span></p>
            <p style={descStyle}>
              Agentic workflowuma bağlı, Keras tabanlı konvolüsyonel sinir ağları (CNN) kullanarak yüklenen görüntülerin özniteliklerini çıkaran ve yüksek doğrulukla analiz eden modelim.
              Bu model sayesinde tarzınızı uzman bir yapay zekanın detaylı metrikleriyle ve bu metriklerin LLM yorumlarıyla inceleyebilirsiniz.
            </p>
            <p style={techStyle}>Keras · CNN<br />Transfer Learning · FastAPI · LangGraph</p>
            <span className="go" style={goStyle}>İncele <span>→</span></span>
          </div>
        </Link>

        {/* Seam */}
        <Link href="/dashboard/tool-2" className="card" style={card}>
          <div aria-hidden="true" style={glow("radial-gradient(ellipse 60% 70% at 70% 26%, rgba(110,160,255,0.66), rgba(110,160,255,0) 70%), radial-gradient(ellipse 60% 70% at 30% 34%, rgba(255,170,130,0.5), rgba(255,170,130,0) 70%)")} />
          <div aria-hidden="true" style={preview}>
            <div style={{ padding: "14px 18px", borderRadius: "16px", background: "#ffffff", boxShadow: "0 16px 40px -24px rgba(60,50,90,0.5)" }}>
              <p className="serif" style={{ fontSize: "15px", lineHeight: 1.4, color: "var(--body)" }}>…görevleri yerine getirebilir.</p>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "6px 0", color: "var(--accent)" }}>
                <span style={{ flex: 1, borderTop: "1px dashed currentColor" }} />
                <span className="mono" style={{ fontSize: "11px" }}>0.94</span>
                <span style={{ flex: 1, borderTop: "1px dashed currentColor" }} />
              </div>
              <p className="serif" style={{ fontSize: "15px", lineHeight: 1.4, color: "var(--body)" }}>Yıldızlar ömürlerini tamamladıklarında…</p>
            </div>
          </div>
          <div style={body}>
            <p style={nameStyle}>Seam<span style={{ marginLeft: "8px", fontSize: "20px" }}>v1.1</span></p>
            <p style={descStyle}>
              PyTorch ile geliştirdiğim, mE5-smal base encoderin üzerine kendi kurduğum Cross Sentence Attention mekanizmalı özel bir Transformer bloğundan oluşan modelim.
              RAG dokümanlarının chunking problemini; dokmümanı anlamsal olarak, bilgi kaybı olmaksızın bölerek çözüyor. böylece RAG işleminden maximum verim almanızı sağlıyor.
            </p>
            <p style={techStyle}>PyTorch · NLP<br />Transformers · RAG</p>
            <span className="go" style={goStyle}>İncele <span>→</span></span>
          </div>
        </Link>

        {/* Yakında */}
        <Link href="/dashboard/tool-3" className="card" style={{ ...card, background: "transparent", boxShadow: "none", border: "1.5px dashed rgba(40,25,30,0.2)" }}>
          <div style={{ height: "168px" }} />
          <div style={body}>
            <p style={{ ...nameStyle, color: "var(--muted)" }}>———</p>
            <p style={descStyle}>Bu proje hakkında bilgi vermek için henüz erken.</p>
            <p style={{ ...techStyle, marginTop: "auto" }}>geliştiriliyor</p>
          </div>
        </Link>
      </div>
    </div>
  );
}
