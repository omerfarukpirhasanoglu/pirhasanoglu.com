import Link from "next/link";
import type { CSSProperties } from "react";
import Footer from "@/src/components/layout/Footer";
import AkisField from "@/src/components/ui/AkisField";

const GITHUB = "https://github.com/omerfarukpirhasanoglu";

const TECH_COLS = [
  {
    label: "Teknoloji & Mimari Deneyimlerim",
    items: "AI Backend, Docker Deployment\nTransfer Learning, Fine-Tuning\nNLP, Transformer Architecture\nLocal LLM, Inference Optimization",
  },
  {
    label: "Altyapı & Araç Deneyimlerim",
    items: "Llama.cpp, Ollama\n Keras, PyTorch, LangGraph\nONNX Runtime, FastAPI, Docker",
  },
];

const PROJECTS = [
  {
    name: "Tint",
    version: "v1.3",
    tags: ["Keras", "CNN", "Transfer Learning", "cv", "LangGraph", "LLM Integration"],
    href: "/dashboard/tool-1",
    description:
      "Agentic workflowuma bağlı, Keras tabanlı konvolüsyonel sinir ağları (CNN) kullanarak yüklenen görüntülerin özniteliklerini çıkaran ve yüksek doğrulukla analiz eden modelim. Bu model sayesinde tarzınızı uzman bir yapay zekanın detaylı metrikleriyle ve bu metriklerin LLM yorumlarıyla inceleyebilirsiniz.",
  },
  {
    name: "Seam",
    version: "v1.1",
    tags: ["PyTorch", "Transformers", "NLP", "RAG", "Semantic Chunking"],
    href: "/dashboard/tool-2",
    description:
      "PyTorch ile geliştirdiğim, mE5-smal base encoderin üzerine kendi kurduğum Cross Sentence Attention mekanizmalı özel bir Transformer bloğundan oluşan modelim. RAG dokümanlarının chunking problemini; dokmümanı anlamsal olarak, bilgi kaybı olmaksızın bölerek çözüyor. böylece RAG işleminden maximum verim almanızı sağlıyor.",
  },
  {

    name: "Gözcü",
    version: "v1.0",
    tags: ["YOLO26n", "ONNX Runtime", "Gemma 4 E2B", "Ollama-Local LLM", "FastAPI", "OpenCV", "Drone Detection", "Object Classification"],
    href: "/dashboard/tool-3",
    description:
      "İnternet bağlantısı gerektirmeyen, tek bir tüketici GPU'sunda çalışan dron izleme, nesne tanıma ve karar destek sistemi. Kızılötesi ve görünür kameradan dronları tespit eder, izler, türü hakkında öneri üretir ve operatörle Türkçe konuşan, uydurmayan bir asistanla karar sürecini destekler. Son söz her zaman insandadır.",
  },
];

/* Ana sayfadaki Tint örneği. Gerçek bir analiz çıktısıyla değiştirilebilir. */
const TINT_DEMO = {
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

const GOZCU_DEMO = {
  firstWord: "0,8",
  turns: [
    { q: "Bu gördüğüm nedir ?", a: "Sınıflandırıcı bu izde dron olabileceğine dair güçlü kanıt buldu. Bu kesin bir hüküm değildir; karar sizin.", gate: false },
    { q: "Ben yokken neler oldu özetle", a: "Bugün 11:17:57'den bu yana toplam 2 alarm/onaylı iz oldu. Bu izler konum-zaman sürekliliğine göre"
      "iki ayrı hedef veya zincir olarak görüldü. Şu anda tek aktif iz var:kızılötesi, 25 saniyedir izleniyor.", gate: false },
  ],
};

const NUMBERS = [
  { value: "2,0", unit: " GB", label: "üç DL modeli + LLM, tek bir GPU'da" },
  { value: "92",  unit: " kare/sn", label: "uçtan uca görüntü işleme" },
  { value: "%0",  unit: "", label: "asistanın veri uydurma oranı, 264 vakada" },
  { value: "%98", unit: "", label: "asistan rapor kalitesi; ilk sürümde %17'ydi" },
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
  borderRadius: "4px",
  background: "#ffffff",
  border: "1px solid rgba(20,20,22,0.08)",
  padding: "clamp(20px, 2.4vw, 30px)",
};

function TintSpecimen() {
  const d = TINT_DEMO;
  return (
    <div className="lift" style={{ ...specimenCard, boxShadow: "0 30px 80px -40px rgba(20,20,22,0.45)" }}>
      <div style={{ ...mono(12), display: "flex", justifyContent: "space-between", paddingBottom: "14px", borderBottom: "1px solid rgba(20,20,22,0.08)" }}>
        <span>Tint / analiz</span><span>{d.ms} ms</span>
      </div>
      <div style={{ height: "10px", display: "flex", borderRadius: "5px", overflow: "hidden", margin: "20px 0 22px" }}>
        {d.palette.map((c) => <div key={c.rgb} style={{ flex: c.pct, background: c.rgb }} />)}
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "24px 40px" }}>
        <div style={{ flex: "1 1 200px" }}>
          <p style={{ ...mono(11), textTransform: "uppercase", marginBottom: "6px" }}>Stil Tahmini</p>
          <p className="italic-serif" style={{ fontSize: "46px", lineHeight: 1 }}>{d.style}</p>
          <p style={{ ...mono(12, "#3a3a40"), marginTop: "6px" }}>%{d.confidence} güven</p>
        </div>
        <div style={{ flex: "1 1 160px" }}>
          <p style={{ ...mono(11), textTransform: "uppercase", marginBottom: "6px" }}>Uyum Skoru</p>
          <p className="italic-serif" style={{ fontSize: "46px", lineHeight: 1 }}>
            {d.score}<span style={{ ...mono(13, "#3a3a40"), fontStyle: "normal" }}> / 100</span>
          </p>
          <p style={{ ...mono(12, "#3a3a40"), marginTop: "6px" }}>{d.harmony}</p>
        </div>
      </div>
      <p className="italic-serif" style={{ marginTop: "22px", paddingTop: "18px", borderTop: "1px solid rgba(20,20,22,0.08)", fontSize: "18px", lineHeight: 1.5, color: "var(--body)" }}>
        {d.comment}<span className="caret" />
      </p>
    </div>
  );
}

function SeamSpecimen() {
  const d = SEAM_DEMO;
  return (
    <div className="lift" style={{ ...specimenCard, boxShadow: "0 30px 80px -40px rgba(20,20,22,0.4)" }}>
      <div style={{ ...mono(12), display: "flex", justifyContent: "space-between", paddingBottom: "14px", borderBottom: "1px solid rgba(20,20,22,0.08)" }}>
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

function GozcuSpecimen() {
  const d = GOZCU_DEMO;
  return (
    <div className="lift" style={specimenCard}>
      <div style={{ ...mono(12), display: "flex", justifyContent: "space-between", paddingBottom: "14px", borderBottom: "1px solid rgba(20,20,22,0.08)" }}>
        <span>Gözcü / Tespit #1 </span><span>ilk kelime {d.firstWord} sn</span>
      </div>
      <div style={{ paddingTop: "18px", display: "flex", flexDirection: "column", gap: "18px" }}>
        {d.turns.map((t) => (
          <div key={t.q}>
            <p style={{ ...mono(12, "var(--ink)"), marginBottom: "8px", display: "flex", alignItems: "center", gap: "10px" }}>
              <span>› {t.q}</span>
              {t.gate && <span style={{ ...mono(11), padding: "2px 8px", borderRadius: "3px", background: "rgba(20,20,22,0.07)" }}>bekçi reddedildi</span>}
            </p>
            <p className="serif" style={{ fontSize: "18px", lineHeight: 1.55, color: "var(--body)" }}>{t.a}</p>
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
      <AkisField />

      {/* ── GÜNDÜZDEN AKŞAMA: tek kesintisiz zemin ── */}
      <div style={{ position: "relative", background: "var(--day-sky)" }}>

        {/* ── HERO ── */}
        <header
          className="zc"
          style={{
            position: "relative", minHeight: "100svh", display: "flex", flexDirection: "column", padding: "0 var(--pad-x) 30px",
            background:
              "radial-gradient(ellipse 60% 55% at 50% 54%, rgba(250,250,248,0.95) 0%, rgba(250,250,248,0) 70%), radial-gradient(ellipse 50% 40% at 0% 0%, rgba(196,199,204,0.7) 0%, rgba(196,199,204,0) 70%), radial-gradient(ellipse 50% 40% at 100% 0%, rgba(196,199,204,0.7) 0%, rgba(196,199,204,0) 70%)",
          }}
        >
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
              style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", padding: "0 22px", borderRadius: "3px", background: "var(--ink)", color: "#ffffff", fontSize: "15px", fontWeight: 500 }}
            >
              GitHub ↗
            </Link>
          </nav>

          <div style={{ position: "relative", zIndex: 2, flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "5vh 0" }}>
            <p
              className="reveal reveal-1"
              style={{ marginBottom: "20px", fontSize: "clamp(13px, 1.2vw, 16px)", fontWeight: 500, letterSpacing: "0.16em", color: "var(--ink)" }}
            >
              DEEP LEARNING · AGENTIC AI · LOCAL LLM · INFERENCE OPTIMIZATION
            </p>
            <h1
              className="italic-serif reveal reveal-2"
              data-mass="62,200"
              data-home=""
              style={{ fontSize: "clamp(54px, 8.4vw, 144px)", lineHeight: 0.94, letterSpacing: "-0.03em", color: "var(--ink)" }}
            >
              &quot;Attention&quot; is all<br />you need.
            </h1>
            <Link
              href="/dashboard"
              className="btn reveal reveal-3"
              style={{ marginTop: "40px", display: "inline-flex", alignItems: "center", minHeight: "52px", padding: "0 30px", borderRadius: "3px", background: "var(--ink)", color: "#ffffff", fontSize: "16px", fontWeight: 500 }}
            >
              Projeleri Keşfet
            </Link>
          </div>

          <div className="reveal reveal-4" style={{ position: "relative", zIndex: 2, display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "20px" }}>
            <p style={{ maxWidth: "400px", fontSize: "16px", lineHeight: 1.6, color: "var(--body)" }}>
              Derin öğrenmenin veriyi anlama gücünü, LLM&apos;lerin bağlamsal yorumlama yetenekleriyle birleştiriyorum. Ayrıca yerelde çalışan LLM&apos;lerin çıkarım maliyetini optimize ediyorum.
            </p>
            <p style={mono(12, "#3a3a40")}>Proje Vitrinim</p>
          </div>
        </header>

        {/* ── HAKKIMDA ── */}
        <section id="hakkimda" className="zc" style={{ position: "relative", padding: "clamp(120px, 13vw, 190px) var(--pad-x) clamp(100px, 11vw, 160px)" }}>
          <p style={{ ...mono(20), textTransform: "uppercase", textAlign: "center", marginBottom: "30px" }}>Hakkımda</p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "40px clamp(32px, 5vw, 72px)", maxWidth: "1120px", margin: "clamp(60px, 7vw, 92px) auto 0" }}>
            <p style={{ flex: "1.4 1 420px", minWidth: 0, paddingTop: "18px", borderTop: "1px solid var(--line)", fontSize: "16px", lineHeight: 1.8, color: "var(--body)" }}>
              Derin Öğrenme, Agentic AI Workflow, Local LLM ve Inference Optimization
              alanlarında uzmanlaşmakta olan 4. sınıf Bilgisayar Mühendisliği öğrencisiyim.
              Kısıtlı donanım kaynaklarıyla verimli model eğitimi ve yerel LLM çıkarımlarında
              ölçülebilir performans kazanımı sağlayan mimariler geliştirme konusunda pratik
              deneyim sahibiyim. Geliştirdiğim custom DL/ML modelinin hem birbirleri ile hem de
              LLM&apos;ler ile iletişim kurup görev dizilerini yerine getirebildiği ekosistemler
              inşa ediyorum. Bu sayede deterministik DL/ML algoritmalarının gücünü, LLM&apos;lerin
              bağlamsal yorumlama yetenekleriyle birleştirerek yapay zekanın en güçlü iki kolunu
              bir araya getiren çözümler üretiyorum.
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
        <section id="modeller" className="zc" style={{ position: "relative", padding: "0 clamp(12px, 2vw, 28px) clamp(80px, 9vw, 120px)" }}>
          <p style={{ ...mono(12), textTransform: "uppercase", textAlign: "center", marginBottom: "clamp(32px, 4vw, 48px)" }}>Yapay Zeka Araçları</p>

          <div style={{ display: "flex", flexDirection: "column", gap: "clamp(12px, 2vw, 28px)", maxWidth: "1520px", margin: "0 auto" }}>
            {PROJECTS.map((p, i) => {
              const seam = i === 1;
              const Specimen = i === 0 ? TintSpecimen : i === 1 ? SeamSpecimen : GozcuSpecimen;
              return (
                <article
                  key={p.name}
                  data-mass="40,210"
                  style={{
                    position: "relative", overflow: "hidden", borderRadius: "6px",
                    background: "rgba(255,255,255,0.58)", border: "1px solid rgba(20,20,22,0.07)", boxShadow: "var(--shadow-panel)",
                    padding: "clamp(36px, 5vw, 80px) clamp(20px, 4vw, 60px)",
                    display: "flex", flexWrap: seam ? "wrap-reverse" : "wrap", justifyContent: "space-between",
                    gap: "48px clamp(32px, 5vw, 80px)", alignItems: "center",
                  }}
                >
                  {seam && <Specimen />}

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
                      style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "48px", padding: "0 26px", borderRadius: "3px", background: "var(--ink)", color: "#ffffff", fontSize: "15px", fontWeight: 500 }}
                    >
                      İncele <span>→</span>
                    </Link>
                  </div>

                  {!seam && <Specimen />}
                </article>
              );
            })}

          </div>
        </section>

        {/* ── SAYILAR ── */}
        <section id="sayilar" className="zc" data-mass="30,190" style={{ position: "relative", padding: "clamp(80px, 9vw, 130px) var(--pad-x) clamp(90px, 10vw, 150px)" }}>
          <p style={{ ...mono(12), textTransform: "uppercase", textAlign: "center", marginBottom: "clamp(40px, 5vw, 64px)" }}>Gözcü · Kendi GPU&apos;umda</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: "48px 0", maxWidth: "1200px", margin: "0 auto" }}>
            {NUMBERS.map((n) => (
              <div key={n.label} style={{ minWidth: 0, padding: "0 28px", borderLeft: "1px solid rgba(20,20,22,0.18)" }}>
                <p className="serif" style={{ fontSize: "clamp(48px, 4.6vw, 80px)", lineHeight: 1 }}>
                  {n.value}<span style={{ fontStyle: "italic", fontSize: n.unit.length > 2 ? "0.42em" : undefined }}>{n.unit}</span>
                </p>
                <p style={{ marginTop: "12px", fontSize: "15px", lineHeight: 1.5, color: "var(--body)" }}>{n.label}</p>
              </div>
            ))}
          </div>
          <p style={{ textAlign: "center", marginTop: "clamp(48px, 6vw, 72px)" }}>
            <Link href="/dashboard/tool-3" className="ul" style={{ fontSize: "15px", fontWeight: 500 }}>Gözcü&apos;nün tüm ölçümleri →</Link>
          </p>
        </section>
      </div>

      <Footer />
    </div>
  );
}
