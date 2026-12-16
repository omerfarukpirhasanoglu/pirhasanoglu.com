import Link from "next/link";
import type { CSSProperties } from "react";
import Footer from "@/src/components/layout/Footer";
import Bloom from "@/src/components/ui/Bloom";

const GITHUB = "https://github.com/omerfarukpirhasanoglu";

const TECH_COLS = [
  {
    label: "Model & Mimari",
    items: "Keras, PyTorch, LangGraph\nCNN, NLP, Transformer Architecture\nTransfer Learning, Fine-Tuning\nRegularization, Text Segmentation",
  },
  {
    label: "Altyapı & Araçlar",
    items: "FastAPI, Docker, Git\nONNX Runtime, Python\nAI Backend",
  },
];

const PROJECTS = [
  {
    name: "Chroma",
    version: "v1.3",
    tags: ["Keras", "CNN", "Transfer Learning", "cv", "LangGraph", "LLM Integration"],
    href: "/dashboard/tool-1",
    description:
      "Agentic workflowuma bağlı, Keras tabanlı konvolüsyonel sinir ağları (CNN) kullanarak yüklenen görüntülerin özniteliklerini çıkaran ve yüksek doğrulukla analiz eden modelim. Bu model sayesinde tarzınızı uzman bir yapay zekanın detaylı metrikleriyle ve bu metriklerin LLM yorumlarıyla inceleyebilirsiniz.",
  },
  {
    name: "Seam",
    version: "v1.1",
    tags: ["PyTorch", "Transformers", "NLP", "RAG"],
    href: "/dashboard/tool-2",
    description:
      "PyTorch ile geliştirdiğim, mE5-smal base encoderin üzerine kendi kurduğum Cross Sentence Attention mekanizmalı özel bir Transformer bloğundan oluşan modelim. RAG dokümanlarının chunking problemini; dokmümanı anlamsal olarak, bilgi kaybı olmaksızın bölerek çözüyor. böylece RAG işleminden maximum verim almanızı sağlıyor.",
  },
];

/* Ana sayfadaki Chroma örneği. Gerçek bir analiz çıktısıyla değiştirilebilir. */
const CHROMA_DEMO = {
  ms: 412,
  palette: [
    { rgb: "#1f2a44", pct: 34 },
    { rgb: "#e9e1d3", pct: 27 },
    { rgb: "#b08a62", pct: 18 },
    { rgb: "#6b6f76", pct: 12 },
    { rgb: "#2b2b2b", pct: 9 },
  ],
  style: "Minimal",
  confidence: 91,
  score: 84,
  harmony: "analog",
  comment: "Lacivert ve krem arasındaki kontrast dengeli; deve tüyü tonu kombine sıcaklık katıyor",
};

/* Ana sayfadaki Seam örneği: aracın kendi örnek metninden (TR). */
const SEAM_DEMO = {
  ms: 38,
  chunks: [
    "Yapay zeka, insan zekasını taklit eden bilgisayar sistemlerini ifade eder. Bu sistemler öğrenme, problem çözme ve dil anlama gibi görevleri yerine getirebilir.",
    "Yıldızlar ömürlerini tamamladıklarında kütleleri yeterliyse devasa bir süpernova yaşarlar…",
    "İklim değişikliği, Dünya genelinde ciddi sonuçlar doğurmaktadır.",
  ],
  boundaries: [0.94, 0.88],
};

/* Sayılar: model geçmişlerindeki gerçek değerler */
const NUMBERS = [
  { value: "93.85", unit: "%", label: "Chroma doğruluğu" },
  { value: "−80",   unit: "%", label: "ONNX ile model boyutu" },
  { value: "52",    unit: "k+", label: "Seam eğitim segmenti" },
  { value: "384",   unit: "",  label: "boyutlu embedding" },
];

const mono = (size: number, color = "var(--muted)"): CSSProperties => ({
  fontFamily: "var(--font-mono)", letterSpacing: "0.02em", fontSize: `${size}px`, color,
});

function Scissors() {
  return (
    <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" style={{ display: "inline-block", verticalAlign: "-2px", marginRight: "6px" }}>
      <circle cx="6" cy="6" r="3" /><circle cx="6" cy="18" r="3" /><path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12" />
    </svg>
  );
}

const specimenCard: CSSProperties = {
  position: "relative",
  flex: "1 1 460px",
  minWidth: 0,
  maxWidth: "640px",
  borderRadius: "22px",
  background: "#ffffff",
  padding: "clamp(20px, 2.4vw, 30px)",
};

function ChromaSpecimen() {
  const d = CHROMA_DEMO;
  return (
    <div className="lift" style={{ ...specimenCard, boxShadow: "0 30px 80px -40px rgba(120,50,30,0.45)" }}>
      <div style={{ ...mono(12), display: "flex", justifyContent: "space-between", paddingBottom: "14px", borderBottom: "1px solid rgba(23,20,42,0.08)" }}>
        <span>chroma / analiz</span><span>{d.ms} ms</span>
      </div>
      <div style={{ height: "10px", display: "flex", borderRadius: "5px", overflow: "hidden", margin: "20px 0 22px" }}>
        {d.palette.map((c) => <div key={c.rgb} style={{ flex: c.pct, background: c.rgb }} />)}
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "24px 40px" }}>
        <div style={{ flex: "1 1 200px" }}>
          <p style={{ ...mono(11), textTransform: "uppercase", marginBottom: "6px" }}>Stil Tahmini</p>
          <p className="italic-serif" style={{ fontSize: "46px", lineHeight: 1 }}>{d.style}</p>
          <p style={{ ...mono(12, "#3e3646"), marginTop: "6px" }}>%{d.confidence} güven</p>
        </div>
        <div style={{ flex: "1 1 160px" }}>
          <p style={{ ...mono(11), textTransform: "uppercase", marginBottom: "6px" }}>Uyum Skoru</p>
          <p className="italic-serif" style={{ fontSize: "46px", lineHeight: 1 }}>
            {d.score}<span style={{ ...mono(13, "#3e3646"), fontStyle: "normal" }}> / 100</span>
          </p>
          <p style={{ ...mono(12, "#3e3646"), marginTop: "6px" }}>{d.harmony}</p>
        </div>
      </div>
      <p className="italic-serif" style={{ marginTop: "22px", paddingTop: "18px", borderTop: "1px solid rgba(23,20,42,0.08)", fontSize: "18px", lineHeight: 1.5, color: "var(--body)" }}>
        {d.comment}<span className="caret" />
      </p>
    </div>
  );
}

function SeamSpecimen() {
  const d = SEAM_DEMO;
  return (
    <div className="lift" style={{ ...specimenCard, boxShadow: "0 30px 80px -40px rgba(60,50,90,0.4)" }}>
      <div style={{ ...mono(12), display: "flex", justifyContent: "space-between", paddingBottom: "14px", borderBottom: "1px solid rgba(23,20,42,0.08)" }}>
        <span>seam / {d.chunks.length} chunk · TR</span><span>{d.ms} ms</span>
      </div>
      <div style={{ paddingTop: "18px" }}>
        {d.chunks.map((text, i) => (
          <div key={i}>
            <p className="serif" style={{ fontSize: "18px", lineHeight: 1.55, color: "var(--body)" }}>{text}</p>
            {i < d.boundaries.length && (
              <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 0", color: "var(--accent)" }}>
                <span style={{ flex: 1, borderTop: "1px dashed currentColor" }} />
                <span style={{ ...mono(12, "var(--accent)"), whiteSpace: "nowrap" }}><Scissors />sınır · {d.boundaries[i].toFixed(2)}</span>
                <span style={{ flex: 1, borderTop: "1px dashed currentColor" }} />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function LandingPage() {
  return (
    <div style={{ position: "relative", overflow: "hidden", background: "var(--night)" }}>
      <div className="grain" />

      {/* ── GÜNDÜZDEN AKŞAMA: tek kesintisiz zemin ── */}
      <div style={{ position: "relative", background: "var(--day-sky)" }}>

        {/* ── HERO ── */}
        <header style={{ position: "relative", minHeight: "100svh", display: "flex", flexDirection: "column", padding: "0 var(--pad-x) 30px" }}>
          <div
            aria-hidden="true"
            style={{
              position: "absolute", inset: 0, pointerEvents: "none",
              background:
                "radial-gradient(ellipse 60% 55% at 50% 54%, rgba(255,240,228,0.95) 0%, rgba(255,240,228,0) 70%), radial-gradient(ellipse 50% 40% at 0% 0%, rgba(200,214,240,0.7) 0%, rgba(200,214,240,0) 70%), radial-gradient(ellipse 50% 40% at 100% 0%, rgba(200,214,240,0.7) 0%, rgba(200,214,240,0) 70%)",
            }}
          />
          <Bloom
            style={{
              position: "absolute", left: "50%", top: "52%",
              width: "clamp(640px, 92vw, 1180px)", aspectRatio: "1 / 1",
              transform: "translate(-50%, -50%)",
            }}
          />

          <nav style={{ position: "relative", zIndex: 2, display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", flexWrap: "wrap", padding: "26px 0" }}>
            <Link href="/" style={{ fontSize: "17px", fontWeight: 500 }}>Ömer Faruk Pirhasanoğlu</Link>
            <div className="hide-sm" style={{ display: "flex", gap: "clamp(18px, 3vw, 40px)", fontSize: "15px" }}>
              <a className="ul" href="#hakkimda">Hakkımda</a>
              <a className="ul" href="#modeller">Modeller</a>
              <a className="ul" href="#sayilar">Sayılar</a>
            </div>
            <Link
              href={GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
              style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", padding: "0 22px", borderRadius: "999px", background: "#ffffff", fontSize: "15px", fontWeight: 500 }}
            >
              GitHub ↗
            </Link>
          </nav>

          <div style={{ position: "relative", zIndex: 2, flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "5vh 0" }}>
            <p
              className="reveal reveal-1"
              style={{ marginBottom: "20px", fontSize: "clamp(13px, 1.2vw, 16px)", fontWeight: 500, letterSpacing: "0.16em", color: "#ffffff", textShadow: "0 1px 20px rgba(170,60,30,0.4)" }}
            >
              DEEP LEARNING · COMPUTER VISION · NLP  · AGENTIC AI
            </p>
            <h1
              className="italic-serif reveal reveal-2"
              style={{ fontSize: "clamp(54px, 8.4vw, 144px)", lineHeight: 0.94, letterSpacing: "-0.03em", color: "#ffffff", textShadow: "0 2px 36px rgba(170,60,30,0.32)" }}
            >
              &quot;Attention&quot; is all<br />you need.
            </h1>
            <Link
              href="/dashboard"
              className="btn reveal reveal-3"
              style={{ marginTop: "40px", display: "inline-flex", alignItems: "center", minHeight: "52px", padding: "0 30px", borderRadius: "999px", background: "#ffffff", fontSize: "16px", fontWeight: 500 }}
            >
              Projeleri Keşfet
            </Link>
          </div>

          <div className="reveal reveal-4" style={{ position: "relative", zIndex: 2, display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "20px" }}>
            <p style={{ maxWidth: "400px", fontSize: "16px", lineHeight: 1.6, color: "var(--body)" }}>
              Derin öğrenmenin veriyi anlama gücünü, LLM&apos;lerin bağlamsal yorumlama yetenekleriyle birleştiriyorum.
            </p>
            <p style={mono(12, "#3e3646")}>Proje Vitrini · 2026</p>
          </div>
        </header>

        {/* ── HAKKIMDA ── */}
        <section id="hakkimda" style={{ position: "relative", padding: "clamp(120px, 13vw, 190px) var(--pad-x) clamp(100px, 11vw, 160px)" }}>
          <p style={{ ...mono(12), textTransform: "uppercase", textAlign: "center", marginBottom: "30px" }}>Hakkımda</p>
          <h2 className="serif" style={{ textAlign: "center", fontWeight: 400, fontSize: "clamp(40px, 5vw, 80px)", lineHeight: 1, letterSpacing: "-0.03em" }}>
            Ömer Faruk <span style={{ fontStyle: "italic", color: "var(--accent)" }}>Pirhasanoğlu</span>
          </h2>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "40px clamp(32px, 5vw, 72px)", maxWidth: "1120px", margin: "clamp(60px, 7vw, 92px) auto 0" }}>
            <p style={{ flex: "1.4 1 420px", minWidth: 0, paddingTop: "18px", borderTop: "1px solid var(--line)", fontSize: "16px", lineHeight: 1.8, color: "var(--body)" }}>
              Derin öğrenme, bilgisayarla görme, doğal dil işleme ve Agentic workflow
              alanlarında uzmanlaşmakta olan 4. sınıf Bilgisayar Mühendisliği öğrencisiyim.
              Kısıtlı donanım kaynaklarıyla verimli model eğitimi ve ölçülebilir
              performans kazanımı sağlayan mimariler geliştirme konusunda pratik
              deneyim sahibiyim. Geliştirdiğim custom DL/ML modelinin hem
              birbirleri ile hem de LLM&apos;ler ile iletişim kurup görev dizilerini yerine
              getirebildiği ekosistemler inşa ediyorum. Bu sayede deterministik DL/ML
              algoritmalarının gücünü, LLM&apos;lerin bağlamsal yorumlama yetenekleriyle birleştirerek
              yapay zekanın en güçlü iki kolunu bir araya getiren çözümler üretiyorum.
            </p>
            {TECH_COLS.map((col) => (
              <div key={col.label} style={{ flex: "1 1 220px", minWidth: 0, paddingTop: "18px", borderTop: "1px solid var(--line)" }}>
                <p style={{ ...mono(12), textTransform: "uppercase", marginBottom: "14px" }}>{col.label}</p>
                {col.items.split("\n").map((line) => (
                  <p key={line} style={{ fontSize: "16px", lineHeight: 1.9, color: "var(--body)" }}>{line}</p>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* ── YAPAY ZEKA ARAÇLARI ── */}
        <section id="modeller" style={{ position: "relative", padding: "0 clamp(12px, 2vw, 28px) clamp(80px, 9vw, 120px)" }}>
          <p style={{ ...mono(12), textTransform: "uppercase", textAlign: "center", marginBottom: "clamp(32px, 4vw, 48px)" }}>Yapay Zeka Araçları</p>

          <div style={{ display: "flex", flexDirection: "column", gap: "clamp(12px, 2vw, 28px)", maxWidth: "1520px", margin: "0 auto" }}>
            {PROJECTS.map((p, i) => {
              const seam = i === 1;
              return (
                <article
                  key={p.name}
                  style={{
                    position: "relative", overflow: "hidden", borderRadius: "32px",
                    background: "rgba(255,249,244,0.62)", boxShadow: "var(--shadow-panel)",
                    padding: "clamp(36px, 5vw, 80px) clamp(20px, 4vw, 60px)",
                    display: "flex", flexWrap: seam ? "wrap-reverse" : "wrap", justifyContent: "space-between",
                    gap: "48px clamp(32px, 5vw, 80px)", alignItems: "center",
                  }}
                >
                  <div
                    aria-hidden="true"
                    style={{
                      position: "absolute", top: seam ? "-20%" : "-30%", width: "70%", height: "130%",
                      ...(seam ? { right: "-10%" } : { left: "-8%" }),
                      borderRadius: "50%", filter: "blur(80px)", pointerEvents: "none",
                      background: seam
                        ? "radial-gradient(circle at 50% 45%, rgba(110,160,255,0.62), transparent 62%), radial-gradient(circle at 35% 65%, rgba(255,175,140,0.4), transparent 60%)"
                        : "radial-gradient(circle at 40% 50%, rgba(255,128,70,0.5), transparent 62%), radial-gradient(circle at 65% 60%, rgba(255,120,180,0.42), transparent 60%)",
                    }}
                  />

                  {seam && <SeamSpecimen />}

                  <div style={{ position: "relative", flex: "1 1 360px", minWidth: 0, maxWidth: "540px" }}>
                    <h3 className="italic-serif" style={{ marginBottom: "24px", fontSize: "clamp(64px, 8.4vw, 132px)", lineHeight: 0.9, letterSpacing: "-0.035em" }}>
                      {p.name}
                      <span style={{ marginLeft: "0.5em", fontSize: "0.2em", letterSpacing: 0 }}>{p.version}</span>
                    </h3>
                    <p style={{ marginBottom: "18px", fontSize: "16px", lineHeight: 1.7, color: "var(--body)" }}>{p.description}</p>
                    <p style={{ ...mono(12), lineHeight: 1.9, marginBottom: "28px" }}>{p.tags.join(" · ")}</p>
                    <Link
                      href={p.href}
                      className="btn"
                      style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "48px", padding: "0 26px", borderRadius: "999px", background: "#1e1a22", color: "#ffffff", fontSize: "15px", fontWeight: 500 }}
                    >
                      İncele <span>→</span>
                    </Link>
                  </div>

                  {!seam && <ChromaSpecimen />}
                </article>
              );
            })}

            <Link
              href="/dashboard/tool-3"
              className="lift"
              style={{
                display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "10px 28px",
                borderRadius: "24px", border: "1.5px dashed rgba(40,25,30,0.2)",
                padding: "26px clamp(20px, 4vw, 60px)",
              }}
            >
              <span className="italic-serif" style={{ fontSize: "34px", lineHeight: 1, color: "var(--muted)" }}>———</span>
              <span style={{ fontSize: "16px", color: "var(--body)" }}>Bu proje hakkında bilgi vermek için henüz erken.</span>
              <span style={{ ...mono(12), marginLeft: "auto" }}>geliştiriliyor</span>
            </Link>
          </div>
        </section>

        {/* ── SAYILAR ── */}
        <section id="sayilar" style={{ position: "relative", padding: "clamp(80px, 9vw, 130px) var(--pad-x) clamp(90px, 10vw, 150px)" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: "48px 0", maxWidth: "1200px", margin: "0 auto" }}>
            {NUMBERS.map((n) => (
              <div key={n.label} style={{ minWidth: 0, padding: "0 28px", borderLeft: "1px solid rgba(40,25,30,0.18)" }}>
                <p className="serif" style={{ fontSize: "clamp(48px, 4.6vw, 80px)", lineHeight: 1 }}>
                  {n.value}<span style={{ fontStyle: "italic" }}>{n.unit}</span>
                </p>
                <p style={{ marginTop: "12px", fontSize: "15px", lineHeight: 1.5, color: "var(--body)" }}>{n.label}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
