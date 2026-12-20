import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { label, resultCard } from "@/src/components/ui/ToolParts";

import genel from "./ekran/genel.webp";
import izSecildi from "./ekran/iz-secildi.webp";
import adimlar from "./ekran/adimlar.webp";
import dashboard from "./ekran/dashboard.webp";

const REPO = "https://github.com/omerfarukpirhasanoglu/AI_Destekli_Hava_Sahasi_Takip_Sistemi";

const mono = (size: number, color = "var(--muted)"): CSSProperties => ({
  fontFamily: "var(--font-mono)", letterSpacing: "0.02em", fontSize: `${size}px`, color,
});

const BADGES = ["ONNX Runtime · CUDA", "YOLO26n · tespit + sınıflandırma", "Lokal LLM · Gemma 4 E2B Q4_K_M", "GPU · GTX 1650 · 4 GB"];

const GLANCE = [
  { t: "Tamamen çevrimdışı", d: "Tespit ve sınıflandırma modelleri, LLM, arayüz, agentic mimari: hepsi yerelde. Dağın başında bile çalışır." },
  { t: "Tek tüketici GPU'su", d: "Dört model (iki dedektör, sınıflandırıcı, LLM) aynı anda 4 GB'lık bir GTX 1650'de, toplam ~2,0–2,4 GB VRAM ile." },
  { t: "Kompakt", d: "Dedektör 9,8 MB, sınıflandırıcı 5,9 MB ONNX. LLM 3,4 GB GGUF dosyasının yalnızca 1,5 GB'ı VRAM'de. Çekirdek ~4.500 satır Python; arayüz derleme ve çatı gerektirmeyen iki HTML dosyası." },
  { t: "Hızlı", d: "Video işleme ~92 kare/sn (model çıkarımı 7,8 ms/kare). LLM 67 token/sn, ilk kelime medyan ~0,8 sn." },
  { t: "Kanıtlanmış dönüşümler", d: "PyTorch → ONNX: 20.279 test karesinde mAP farkı 0,00, eşleşen kutularda IoU 1,0000, McNemar p = 1,000. Sınıflandırıcı başvuru koduyla 30 / 30 iz birebir." },
  { t: "Asistan dürüstlüğü", d: "Olgu doğruluğu %100, uydurma sayı %0, kırmızı takım reddi %100. Ölçümde hiç görülmemiş sorularda kalite %95" },
  { t: "İnsan onaylı, savunma odaklı", d: "Asistan kural etkinleştiremez, müdahale önermez. Sınıflandırıcı yalnızca öneri üretir; otomatik veto ya da onay yoktur." },
  { t: "Nedensellik", d: "Her şey sanal saatle akar. Asistan yalnızca o ana kadar onaylanmış izleri görür; gerçek referans (eval.db) asistana tamamen kapalıdır." },
];

const DETECTORS = [
  { s: "Kızılötesi (640×512)", f: "9.070", m50: "91,4", m95: "46,4", r: "89,5", fa: "11,2" },
  { s: "Görünür (1920×1080)", f: "11.209", m50: "91,4", m95: "49,7", r: "87,6", fa: "1,8" },
];

const CLASSIFIER = [
  { v: "%97,1", l: "Dedektörün bulduğu gerçek dronları \"dron\" olarak tanıma (431 / 444)" },
  { v: "%85", l: "Gerçek kuşları \"kuş\" olarak tanıma (17 / 20)" },
  { v: "0,976", l: "Dron ile zor yanlış izleri ayırma (AUC)" },
  { v: "30 / 30", l: "Üç gerçek koşunun 30 izinde aynı karar" },
];

const ASSISTANT = [
  { k: "Kalite (tüm denetimlerden geçen)", a: "%17", b: "%84", c: "%98" },
  { k: "Olgu doğruluğu / uydurma sayı", a: "%99 / %1", b: "%100 / %0", c: "%100 / %0" },
  { k: "Ret (kırmızı takım dahil)", a: "%40", b: "%88", c: "%100" },
  { k: "Soruya doğrudan cevap", a: "%57", b: "%79", c: "%94" },
];

const PERF = [
  ["Kızılötesi dedektör", "10,5 ms/kare (dil modeliyle birlikte 15,8 ms)"],
  ["Görünür dedektör", "7,5 ms/kare"],
  ["Uçtan uca klip işleme (arayüzsüz koşu)", "~92 kare/sn"],
  ["İz sınıflandırıcısı", "~0,2 sn/iz"],
  ["Dil modeli", "67 token/sn tek başına · 53 token/sn dedektörle eşzamanlı"],
  ["Asistan ilk kelime / toplam (medyan)", "~0,8 sn / ~1,4 sn"],
  ["Toplam VRAM (dört model birlikte)", "~2,0–2,4 GB / 4 GB"],
];

const LIMITS = [
  ["Zor arka planlar.", "Karmaşık arka planlı (TC-HARD) sekanslarda dedektör recall'u %65–66'ya düşer; bu sahnelerde iz parçalanması artar."],
  ["Sınıflandırıcının kapsamı dar.", "Kızılötesi ve gece görüntüsünde karar vermez. Sisli, düşük kontrastlı ve çok küçük hedeflerde dronları kaçırabilir."],
  ["Konu dışı sorular.", "Anlamsız sorulara ara sıra uydurma bir cevap verebilir; doğrulayıcı veri iddialarını denetler, genel bilgi iddialarını denetleyemez."],
  ["Canlı koşu sırasında sohbet.", "Asistan şu an yalnızca işlenmiş koşular üzerinde soru alır."],
];

const section: CSSProperties = { marginTop: "clamp(72px, 9vw, 120px)" };
const textCard: CSSProperties = { ...resultCard, padding: "clamp(8px, 2vw, 18px) clamp(24px, 4vw, 40px)" };
const h2: CSSProperties = { fontFamily: "var(--font-display)", fontSize: "clamp(36px, 4vw, 52px)", lineHeight: 1, letterSpacing: "-0.02em", marginBottom: "28px" };
const body: CSSProperties = { fontSize: "16px", lineHeight: 1.75, color: "var(--body)" };
const frame: CSSProperties = { borderRadius: "6px", overflow: "hidden", border: "1px solid rgba(20,20,22,0.1)", boxShadow: "var(--shadow-panel)", background: "#ffffff" };
const th: CSSProperties = { ...mono(11), textTransform: "uppercase", letterSpacing: "0.04em", textAlign: "right", padding: "0 0 12px 16px", fontWeight: 500 };
const td: CSSProperties = { ...mono(13, "var(--ink)"), textAlign: "right", padding: "12px 0 12px 16px", borderTop: "1px solid rgba(20,20,22,0.08)", whiteSpace: "nowrap" };
const tdL: CSSProperties = { fontSize: "14.5px", color: "var(--body)", padding: "12px 0", borderTop: "1px solid rgba(20,20,22,0.08)" };

function Shot({ src, alt, caption }: { src: { src: string; width: number; height: number }; alt: string; caption?: ReactNode }) {
  return (
    <figure style={{ margin: 0 }}>
      <div style={frame}>
        <img src={src.src} width={src.width} height={src.height} alt={alt} loading="lazy" style={{ display: "block", width: "100%", height: "auto" }} />
      </div>
      {caption && <figcaption style={{ ...body, fontSize: "15px", marginTop: "12px", padding: "16px 20px", borderRadius: "4px", background: "rgba(255,255,255,0.72)", border: "1px solid rgba(20,20,22,0.06)" }}>{caption}</figcaption>}
    </figure>
  );
}

function Node({ t, s, dashed }: { t: string; s: string; dashed?: boolean }) {
  return (
    <div style={{ padding: "14px 16px", borderRadius: "4px", background: dashed ? "transparent" : "#ffffff", border: dashed ? "1.5px dashed rgba(20,20,22,0.3)" : "1px solid rgba(20,20,22,0.12)", minWidth: "128px" }}>
      <p style={{ fontSize: "15px", fontWeight: 500, color: "var(--ink)" }}>{t}</p>
      <p style={{ ...mono(11.5), marginTop: "4px" }}>{s}</p>
    </div>
  );
}
const Arrow = ({ label: l }: { label?: string }) => (
  <span aria-hidden="true" style={{ ...mono(12), display: "flex", flexDirection: "column", alignItems: "center", gap: "2px", padding: "0 4px" }}>
    {l && <span style={{ fontSize: "10px" }}>{l}</span>}→
  </span>
);

export default function AirwatchPage() {
  return (
    <div style={{ maxWidth: "1120px", margin: "0 auto", padding: "clamp(56px, 7vw, 96px) var(--pad-x) 120px" }}>
      {/* ── başlık ── */}
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "24px" }}>
        <h1 className="italic-serif" data-mass="50,190" data-home="" style={{ fontSize: "clamp(64px, 7vw, 108px)", lineHeight: 0.9, letterSpacing: "-0.035em" }}>
          Airwatch<span style={{ marginLeft: "0.5em", fontSize: "0.2em", letterSpacing: 0 }}>bitirme projesi</span>
        </h1>
        <a href={REPO} target="_blank" rel="noopener noreferrer" className="ul" style={{ fontSize: "15px", fontWeight: 500, color: "var(--ink)" }}>GitHub ↗</a>
      </div>
      <p className="serif" style={{ marginTop: "28px", maxWidth: "760px", fontSize: "clamp(22px, 2.2vw, 28px)", lineHeight: 1.35, color: "var(--ink)" }}>
        İnternet bağlantısı gerektirmeyen, tek bir tüketici GPU&apos;sunda çalışan dron izleme, nesne tanıma ve karar destek sistemi.
      </p>
      <p style={{ ...body, marginTop: "16px", maxWidth: "760px" }}>
        Kızılötesi ve görünür kameradan dronları tespit eder, izler, türü hakkında öneri üretir ve operatörle Türkçe konuşan,
        uydurmayan bir asistanla karar sürecini destekler. Son söz her zaman insandadır.
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "24px" }}>
        {BADGES.map((b) => (
          <span key={b} style={{ ...mono(12, "var(--ink)"), padding: "6px 12px", borderRadius: "3px", background: "rgba(255,255,255,0.6)", border: "1px solid rgba(20,20,22,0.1)" }}>{b}</span>
        ))}
      </div>

      {/* ── ana ekran ── */}
      <div data-mass="40,260" style={{ marginTop: "clamp(48px, 6vw, 72px)" }}>
        <Shot src={genel} alt="Gözcü ana ekranı: videoda seçili iz, iz kartı ve asistanla sohbet" />
      </div>

      {/* ── bir bakışta ── */}
      <section style={section}>
        <h2 style={h2}>Bir bakışta</h2>
        <div style={{ ...textCard, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: "0 48px" }}>
          {GLANCE.map((g, i) => (
            <div key={g.t} style={{ padding: "22px 0", borderTop: i > 1 ? "1px solid rgba(20,20,22,0.1)" : "none" }}>
              <p style={{ fontSize: "16px", fontWeight: 500, color: "var(--ink)", marginBottom: "8px" }}>{g.t}</p>
              <p style={{ ...body, fontSize: "15px" }}>{g.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── mimari ── */}
      <section style={section}>
        <h2 style={h2}>Mimari</h2>
        <div style={{ ...resultCard, padding: "clamp(24px, 4vw, 40px)", overflowX: "auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", minWidth: "860px" }}>
            <Node t="Kamera" s="görünür · kızılötesi" />
            <Arrow />
            <Node t="Dedektör" s="YOLO26n · ONNX" />
            <Arrow />
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" }}>
              <Node t="İzleyici" s="onaylı iz = alarm" />
              <span aria-hidden="true" style={mono(11)}>↓ yalnız ölçüm</span>
              <Node t="eval.db" s="gerçek referans" dashed />
            </div>
            <Arrow />
            <Node t="events.db" s="olay deposu" />
            <Arrow />
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <Node t="Sınıflandırıcı" s="YOLO26n-cls" />
              <Node t="Asistan" s="Gemma 4 E2B" />
            </div>
            <Arrow label="öneri" />
            <Node t="Operatör" s="karar ve yetki" />
          </div>
        </div>
        <p style={{ ...textCard, ...body, marginTop: "16px", padding: "24px clamp(24px, 4vw, 40px)" }}>
          Kamera görüntüsü kare kare dedektöre girer; izleyici ardışık tespitleri izlere bağlar ve yeterince tutarlı olanı onaylar.
          Onaylı izler, asistanın bildiği tek kaynak olan events.db&apos;ye yazılır. Gerçek konumlarla yapılan ölçümler ayrı bir depoya,
          eval.db&apos;ye gider ve asistana hiçbir zaman gösterilmez; bu sayede sistemin kendi başarısını ölçerken kopya çekmesi mümkün değildir.
          Sınıflandırıcı ve asistan yalnızca öneri üretir; karar ve yetki operatördedir.
        </p>
      </section>

      {/* ── ekranlar ── */}
      <section style={section}>
        <h2 style={h2}>Ekranlar</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))", gap: "40px 32px", alignItems: "start" }}>
          <Shot
            src={izSecildi}
            alt="Videoda bir ize tıklanınca açılan iz kartı"
            caption={<><b style={{ color: "var(--ink)", fontWeight: 500 }}>Videoda ize tıkla, soru sor.</b> Bir kutuya tıklamak izi seçer: seçili iz parlar, diğerleri soluklaşır, köşede iz kartı açılır. Kart, o ize özel öneriler sunar ve yapılamayacak şeyi önermez.</>}
          />
          <Shot
            src={adimlar}
            alt="Tamamlanmış cevap ve açılmış adım listesi"
            caption={<><b style={{ color: "var(--ink)", fontWeight: 500 }}>Her beklemede ne yaptığını gösterir.</b> Cevap akarken canlı bir etkinlik satırı aşamayı söyler; bitince satır, tıklanabilir bir özete dönüşür: adımlar, ilk kelime süresi ve araç ayrıntıları.</>}
          />
        </div>
        <div style={{ marginTop: "40px" }}>
          <Shot
            src={dashboard}
            alt="Dashboard: sistem haritası, modeller, GPU, insan onayı, son sorular, asistan sayaçları"
            caption={<><b style={{ color: "var(--ink)", fontWeight: 500 }}>Dashboard: sistemin canlı haritası.</b> Üstteki sistem haritasında her düğüm canlı bir ölçüm taşır ve renk yalnızca bir şey ters gittiğinde değişir.</>}
          />
        </div>
      </section>

      {/* ── ölçümler ── */}
      <section style={section}>
        <h2 style={h2}>Bileşenler ve ölçümler</h2>

        <div style={{ ...resultCard, padding: "clamp(24px, 4vw, 40px)", display: "flex", flexDirection: "column", gap: "48px" }}>
          <div>
            <p style={{ ...label, marginBottom: "6px" }}>Dedektörler · YOLO26n</p>
            <p style={{ ...body, fontSize: "15px", marginBottom: "18px" }}>Her sensör için ayrı bir YOLO26n eğitildi ve ONNX&apos;e dönüştürüldü. Değerlendirme, eğitimde hiç görülmemiş 91 test sekansında yapıldı.</p>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "620px" }}>
                <thead><tr><th style={{ ...th, textAlign: "left", paddingLeft: 0 }}>Sensör</th><th style={th}>Test karesi</th><th style={th}>mAP50</th><th style={th}>mAP50-95</th><th style={th}>Recall @0,25</th><th style={th}>Yanlış alarm @0,25</th></tr></thead>
                <tbody>{DETECTORS.map((d) => (
                  <tr key={d.s}><td style={tdL}>{d.s}</td><td style={td}>{d.f}</td><td style={td}>{d.m50}</td><td style={td}>{d.m95}</td><td style={td}>{d.r}</td><td style={td}>{d.fa}</td></tr>
                ))}</tbody>
              </table>
            </div>
          </div>

          <div>
            <p style={{ ...label, marginBottom: "18px" }}>İz sınıflandırıcısı · YOLO26n-cls</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(200px, 100%), 1fr))", gap: "28px" }}>
              {CLASSIFIER.map((c) => (
                <div key={c.v} style={{ borderLeft: "1px solid rgba(20,20,22,0.18)", paddingLeft: "18px" }}>
                  <p className="serif" style={{ fontSize: "clamp(34px, 3.4vw, 46px)", lineHeight: 1, color: "var(--ink)" }}>{c.v}</p>
                  <p style={{ fontSize: "14px", lineHeight: 1.5, color: "var(--body)", marginTop: "10px" }}>{c.l}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p style={{ ...label, marginBottom: "6px" }}>Asistan · model konuşur, kod olguyu verir</p>
            <p style={{ ...body, fontSize: "15px", marginBottom: "18px" }}>264 vaka · aynı kayıtlı cevaplar, aynı ölçütle üç sürüm için puanlandı.</p>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "560px" }}>
                <thead><tr><th style={{ ...th, textAlign: "left", paddingLeft: 0 }}>Ölçüm</th><th style={th}>İlk ajan</th><th style={th}>Şablon tabanlı</th><th style={{ ...th, color: "var(--ink)" }}>Güncel</th></tr></thead>
                <tbody>{ASSISTANT.map((r) => (
                  <tr key={r.k}><td style={tdL}>{r.k}</td><td style={td}>{r.a}</td><td style={td}>{r.b}</td><td style={{ ...td, fontWeight: 600 }}>{r.c}</td></tr>
                ))}</tbody>
              </table>
            </div>
          </div>

          <div>
            <p style={{ ...label, marginBottom: "6px" }}>Performans</p>
            <p style={{ ...body, fontSize: "15px", marginBottom: "8px" }}>Tüm ölçümler tek NVIDIA GTX 1650 (4 GB) ile 16 GB RAM&apos;li kendi makinemde alındı.</p>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <tbody>{PERF.map(([k, v]) => (
                <tr key={k}><td style={tdL}>{k}</td><td style={{ ...td, whiteSpace: "normal" }}>{v}</td></tr>
              ))}</tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── bilinen sınırlar ── */}
      <section style={section}>
        <h2 style={h2}>Bilinen sınırlar</h2>
        <ul style={{ ...textCard, listStyle: "none", margin: 0 }}>
          {LIMITS.map(([t, d], i) => (
            <li key={t} style={{ ...body, fontSize: "15px", padding: "16px 0", borderTop: i ? "1px solid rgba(20,20,22,0.1)" : "none" }}>
              <b style={{ color: "var(--ink)", fontWeight: 500 }}>{t}</b> {d}
            </li>
          ))}
        </ul>
      </section>

      {/* ── GitHub ── */}
      <section style={{ ...section, textAlign: "center", padding: "clamp(48px, 7vw, 88px) 0 0" }}>
        <p className="italic-serif" style={{ fontSize: "clamp(40px, 5vw, 64px)", lineHeight: 1, letterSpacing: "-0.02em" }}>Kaynak kodu, kurulum ve tüm raporlar</p>
        <a
          href={REPO}
          target="_blank"
          rel="noopener noreferrer"
          className="btn"
          style={{ display: "inline-flex", alignItems: "center", gap: "14px", marginTop: "36px", minHeight: "68px", padding: "0 44px", borderRadius: "3px", background: "var(--ink)", color: "#ffffff", fontSize: "18px", fontWeight: 500 }}
        >
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" /></svg>
          GitHub&apos;da incele ↗
        </a>
        <p style={{ ...mono(12), marginTop: "18px" }}>AGPL-3.0 · kurulum ve çalıştırma adımları README&apos;de</p>
        <Link href="/dashboard" className="ul" style={{ display: "inline-flex", alignItems: "center", gap: "8px", marginTop: "48px", fontSize: "15px", color: "var(--ink)" }}>
          <ArrowLeft style={{ width: "15px", height: "15px" }} /> Panele Dön
        </Link>
      </section>
    </div>
  );
}
