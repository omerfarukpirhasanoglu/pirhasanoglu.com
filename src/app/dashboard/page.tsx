import Link from "next/link";
import type { CSSProperties } from "react";

const card: CSSProperties = {
  position: "relative",
  overflow: "hidden",
  display: "flex",
  flexDirection: "column",
  borderRadius: "6px",
  background: "rgba(255,255,255,0.82)",
  border: "1px solid rgba(20,20,22,0.08)",
  boxShadow: "var(--shadow-card)",
};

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
  borderRadius: "3px",
  background: "var(--ink)",
  color: "#ffffff",
  fontSize: "15px",
  fontWeight: 500,
};

export default function DashboardPage() {
  return (
    <div style={{ maxWidth: "1360px", margin: "0 auto", padding: "clamp(56px, 7vw, 96px) var(--pad-x) 88px" }}>
      <h1 className="italic-serif" data-mass="48,200" data-home="" style={{ fontSize: "clamp(46px, 5vw, 76px)", lineHeight: 0.95, letterSpacing: "-0.03em" }}>
        Geliştirdiğim Modeller
      </h1>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: "24px", marginTop: "clamp(44px, 5vw, 68px)" }}>

        {/* Chroma */}
        <Link href="/dashboard/tool-1" className="card" data-mass="34,190" style={card}>
          <div aria-hidden="true" style={preview}>
            <div style={{ padding: "16px 18px", borderRadius: "4px", background: "#ffffff", border: "1px solid rgba(20,20,22,0.08)", boxShadow: "0 16px 40px -24px rgba(20,20,22,0.5)" }}>
              <div style={{ height: "8px", display: "flex", borderRadius: "4px", overflow: "hidden", marginBottom: "12px" }}>
                <div style={{ flex: 34, background: "#1f2a44" }} />
                <div style={{ flex: 27, background: "#e9e1d3" }} />
                <div style={{ flex: 18, background: "#b08a62" }} />
                <div style={{ flex: 12, background: "#6b6f76" }} />
                <div style={{ flex: 9, background: "#2b2b2b" }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <span className="italic-serif" style={{ fontSize: "30px", lineHeight: 1 }}>Minimal</span>
                <span className="mono" style={{ fontSize: "12px", color: "#3a3a40" }}>84 / 100</span>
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
        <Link href="/dashboard/tool-2" className="card" data-mass="34,190" style={card}>
          <div aria-hidden="true" style={preview}>
            <div style={{ padding: "14px 18px", borderRadius: "4px", background: "#ffffff", border: "1px solid rgba(20,20,22,0.08)", boxShadow: "0 16px 40px -24px rgba(20,20,22,0.5)" }}>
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

        <Link href="/dashboard/tool-3" className="card" data-mass="34,190" style={card}>
          <div aria-hidden="true" style={preview}>
            <div style={{ padding: "14px 18px", borderRadius: "4px", background: "#1c1c1f", color: "#e8e7e3", border: "1px solid rgba(20,20,22,0.2)", boxShadow: "0 16px 40px -24px rgba(20,20,22,0.6)" }}>
              <p style={{ fontFamily: "var(--font-mono)", fontSize: "12px", letterSpacing: "0.04em", marginBottom: "8px", display: "flex", alignItems: "center", gap: "8px" }}>
                İZ #2 <span style={{ fontSize: "10px", padding: "1px 6px", borderRadius: "2px", background: "rgba(255,255,255,0.14)" }}>AKTİF</span>
              </p>
              <p style={{ fontSize: "13px", lineHeight: 1.5, color: "rgba(232,231,227,0.8)" }}>görünür · 18,1 sn · merkez bölgesinde, sağa gidiyor · güven 0,77 · dikkat yüksek</p>
            </div>
          </div>
          <div style={body}>
            <p style={nameStyle}>Gözcü<span style={{ marginLeft: "8px", fontSize: "16px" }}>v1.0</span></p>
            <p style={descStyle}>
              İnternet bağlantısı gerektirmeyen, tek bir tüketici GPU&apos;sunda çalışan dron izleme, nesne tanıma ve karar destek sistemim.
              Operatörle Türkçe konuşan, uydurmayan bir yerel LLM asistanla karar sürecini destekler. Son söz her zaman insandadır. LLM olarak
              Gemma4-E2B modelini Q4_K_M seviyesinde kuantize edip entegre ettim. Ardından kullanışlı bir asistan dil modeli olabilmesi için toollar
              geliştirdim. Nesne tespiti yapan modellerin çıktılarını açıklıyor, siz yokken de hava sahasını izleyip döndüğünüzde neler olduğunu
              anlatıyor. Tespit edilen bir objenin ne olabileceğini, daha önce görülüp görülmediğini ve ne yönde hareket ettiğini raporluyor.
            </p>
            <p style={techStyle}>YOLO26n · ONNX Runtime · Detection · Classification<br />Gemma4-E2B · Ollama · FastAPI</p>
            <span className="go" style={goStyle}>İncele <span>→</span></span>
          </div>
        </Link>
      </div>
    </div>
  );
}
