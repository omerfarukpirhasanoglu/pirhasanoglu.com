"use client";

import { useState, useEffect, useRef } from "react";
import { UploadCloud, ChevronDown } from "lucide-react";
import { API_CONFIG } from "@/src/config/api";
import {
  ToolHeader, Changelog, ErrorNote, TechGrid,
  label, resultCard, primaryButton,
} from "@/src/components/ui/ToolParts";

// ─── Interfaces ───────────────────────────────────────────────────────────────

interface DigerOlasilik { stil: string; guven_yuzdesi: number; }
interface StilSonucu { tahmin: string; guven: number; diger_olasiliklar: DigerOlasilik[]; }
interface DominantRenk { rgb: number[]; yuzde: number; isim: string; notr: boolean; }
interface GenelIstatistikler { ort_doygunluk: number; ort_parlaklik: number; renk_cesitliligi: number; notr_oran: number; }
interface UyumAnalizi { tur: string; skor: number; }
interface RenkAnalizi { dominant_colors: DominantRenk[]; genel_istatistikler: GenelIstatistikler; uyum_analizi: UyumAnalizi; stil_tahmini: string; }
interface AnalysisResult {
  status: string; dosya_boyutu_mb: number; cikarim_suresi_ms: number;
  stil: StilSonucu; renk_analizi: RenkAnalizi;
  // Agent katmanından gelen alanlar
  thread_id: string;
  agent_status: "needs_clarification" | "completed";
  question?: string;
  final_response?: string;
}

// ─── Changelog ────────────────────────────────────────────────────────────────

const CHANGELOG = [
  {
    version: "v1.3", date: "Temmuz 2026", current: true,
    items: [
      "Statik uyum açıklamaları kaldırıldı. yerini metrikleri bağlama göre yorumlayan bir LLM katmanı aldı.",
      "Model artık tek başına değil, LangGraph tabanlı bir agent içinde çalışıyor: gerektiğinde kombinin amacını soruyor, yanıta göre yeniden değerlendiriyor.",
      "Cihaz bazlı geçmiş eklendi. tekrar eden analizlerde LLM geçmiş tercihleri bağlam olarak kullanıyor.",
      "Yorumlama iki aşamalı: LLM önce taslak yorum üretiyor, ayrı bir öz-eleştiri adımı tutarlılığı denetliyor.",
    ],
    meta: { accuracy: "93.85%", epochs: "20", inference: "+LLM gecikmesi" },
  },
  {
    version: "v1.2", date: "Mart 2026", current: false,
    items: [
      "ONNX formatına geçildi, boyut %80 azaldı, çıkarım süresi dramatik şekilde kısaldı.",
      "Çok daha detaylı renk/ton analizi ve yapıcı geri dönüşler eklendi.",
      "Train pipeline güncellenerek daha yüksek doğruluk için yeniden eğitildi.",
    ],
    meta: { accuracy: "93.85%", epochs: "20", inference: "−6000ms" },
  },
  {
    version: "v1.1", date: "Mart 2026", current: false,
    items: [
      "Veri seti kaynaklı sınıf yanlılığı sorunu giderildi.",
      "Preprocessing yükü GPU'ya kaydırılarak CPU darboğazı çözüldü.",
      "Dominant palet çıkarımı ~%13 iyileştirildi.",
    ],
    meta: { accuracy: "87.9%", epochs: "20", inference: "−6000ms" },
  },
  {
    version: "v1.0", date: "Şubat 2026", current: false,
    items: [
      "İlk CNN mimarisi kuruldu.",
      "2 fazlı transfer learning pipeline'ı uygulandı.",
      "Renk analizi ve dominant palet çıkarımı eklendi.",
    ],
    meta: { accuracy: "87.9%", epochs: "20", inference: "~8100ms" },
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function rgbToCss(rgb: number[]) { return `rgb(${rgb[0]},${rgb[1]},${rgb[2]})`; }

function getDeviceId(): string {
  if (typeof window === "undefined") return "";
  let id = localStorage.getItem("device_id");
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem("device_id", id);
  }
  return id;
}

function useTypewriter(text: string, trigger: boolean, speed = 18) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!trigger || !text) return;
    const timeout = setTimeout(() => {
      if (timerRef.current) clearInterval(timerRef.current);
      setDisplayed(""); setDone(false);
      let i = 0;
      timerRef.current = setInterval(() => {
        i++;
        setDisplayed(text.slice(0, i));
        if (i >= text.length) { clearInterval(timerRef.current!); setDone(true); }
      }, speed);
    }, 300);
    return () => clearTimeout(timeout);
  }, [trigger, text]);

  useEffect(() => () => { if (timerRef.current) clearInterval(timerRef.current); }, []);
  return { displayed, done };
}

// ─── Agent Interpretation ─────────────────────────────────────────────────────

function AgentInterpretation({
  result, onSubmitAnswer, isAnswering,
}: {
  result: AnalysisResult;
  onSubmitAnswer: (answer: string) => void;
  isAnswering: boolean;
}) {
  const [answer, setAnswer] = useState("");
  const isCompleted = result.agent_status === "completed";
  const { displayed, done } = useTypewriter(result.final_response ?? "", isCompleted);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!answer.trim() || isAnswering) return;
    onSubmitAnswer(answer.trim());
  };

  const canSend = !!answer.trim() && !isAnswering;

  return (
    <div style={{ padding: "clamp(22px, 2.6vw, 32px)", borderRadius: "20px", background: "linear-gradient(135deg, rgba(255,235,222,0.9), rgba(255,232,242,0.9))" }}>
      <p style={{ ...label, marginBottom: "12px" }}>Analiz Yorumu</p>

      <p className="italic-serif" style={{ fontSize: "clamp(19px, 1.8vw, 23px)", lineHeight: 1.55, color: "var(--body)", marginBottom: isCompleted ? 0 : "18px" }}>
        {isCompleted ? (
          <>
            {displayed}
            {!done && <span className="caret" />}
          </>
        ) : (
          result.question
        )}
      </p>

      {!isCompleted && (
        <form onSubmit={handleSubmit} style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
          <input
            type="text"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Örn. iş görüşmesi, gündelik, spor…"
            aria-label="Yanıtınız"
            disabled={isAnswering}
            style={{
              flex: "1 1 240px", minHeight: "48px", fontSize: "15px", color: "var(--ink)",
              background: "rgba(255,255,255,0.85)", border: "1px solid rgba(40,25,30,0.12)",
              borderRadius: "999px", padding: "0 20px", outline: "none",
            }}
          />
          <button type="submit" className="btn" disabled={!canSend} style={{ ...primaryButton(canSend), minHeight: "48px", padding: "0 26px" }}>
            {isAnswering ? "Gönderiliyor…" : "Gönder"}
          </button>
        </form>
      )}
    </div>
  );
}

// ─── Result Panel ─────────────────────────────────────────────────────────────

function ResultPanel({
  result, onSubmitAnswer, isAnswering,
}: {
  result: AnalysisResult;
  onSubmitAnswer: (answer: string) => void;
  isAnswering: boolean;
}) {
  const [showTech, setShowTech] = useState(false);

  const techItems = [
    { label: "Çıkarım", value: `${result.cikarim_suresi_ms} ms` },
    { label: "Dosya", value: `${result.dosya_boyutu_mb} MB` },
    { label: "Doygunluk", value: `%${result.renk_analizi.genel_istatistikler.ort_doygunluk}` },
    { label: "Parlaklık", value: `%${result.renk_analizi.genel_istatistikler.ort_parlaklik}` },
    { label: "Çeşitlilik", value: `${result.renk_analizi.genel_istatistikler.renk_cesitliligi}` },
    { label: "Nötr Oran", value: `%${result.renk_analizi.genel_istatistikler.notr_oran}` },
  ];

  const colors = result.renk_analizi.dominant_colors;

  return (
    <section style={{ ...resultCard, display: "flex", flexDirection: "column", gap: "40px" }}>

      {/* Dominant palet */}
      <div>
        <p style={{ ...label, marginBottom: "14px" }}>Dominant Palet</p>
        <div style={{ display: "flex", height: "64px", borderRadius: "14px", overflow: "hidden" }}>
          {colors.map((r, i) => (
            <div key={i} title={`${r.isim} %${r.yuzde}`} style={{ flex: r.yuzde, background: rgbToCss(r.rgb) }} />
          ))}
        </div>
        <div className="mono" style={{ display: "flex", marginTop: "10px", fontSize: "11px", color: "var(--muted)" }}>
          {colors.map((r, i) => (
            <span key={i} style={{ flex: r.yuzde, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", paddingRight: "6px" }}>
              {r.yuzde >= 8 ? `${r.isim} %${r.yuzde}` : `%${r.yuzde}`}
            </span>
          ))}
        </div>
      </div>

      {/* İki sütun */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))", gap: "40px 56px" }}>

        {/* Stil tahmini */}
        <div>
          <p style={{ ...label, marginBottom: "8px" }}>Stil Tahmini</p>
          <h2 className="italic-serif" style={{ fontSize: "clamp(60px, 6vw, 88px)", lineHeight: 0.95 }}>
            {result.stil.tahmin}
          </h2>
          <p className="mono" style={{ fontSize: "12px", color: "#3e3646", margin: "10px 0 26px" }}>
            {result.renk_analizi.stil_tahmini} · %{result.stil.guven} güven
          </p>

          <p style={{ ...label, marginBottom: "12px" }}>Diğer Olasılıklar</p>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {result.stil.diger_olasiliklar.map((item) => (
              <div key={item.stil} style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <span style={{ fontSize: "14px", color: "var(--body)", width: "110px", flexShrink: 0 }}>{item.stil}</span>
                <span style={{ flex: 1, height: "4px", background: "rgba(23,20,42,0.07)", borderRadius: "2px", overflow: "hidden" }}>
                  <span style={{ display: "block", width: `${item.guven_yuzdesi}%`, height: "100%", borderRadius: "2px", background: "linear-gradient(90deg, #ff7a3d, #ff86b8)" }} />
                </span>
                <span className="mono" style={{ fontSize: "12px", color: "#3e3646", width: "38px", textAlign: "right" }}>%{item.guven_yuzdesi}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Uyum */}
        <div>
          <p style={{ ...label, marginBottom: "8px" }}>Uyum Skoru</p>
          <p className="italic-serif" style={{ fontSize: "clamp(60px, 6vw, 88px)", lineHeight: 0.95 }}>
            {result.renk_analizi.uyum_analizi.skor}
            <span className="mono" style={{ fontStyle: "normal", fontSize: "14px", color: "#3e3646" }}> / 100</span>
          </p>
          <span className="mono" style={{ display: "inline-block", marginTop: "14px", fontSize: "12px", padding: "5px 12px", borderRadius: "999px", background: "rgba(200,16,93,0.08)", color: "var(--accent)" }}>
            {result.renk_analizi.uyum_analizi.tur}
          </span>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "26px" }}>
            {colors.map((r, i) => (
              <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
                <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: rgbToCss(r.rgb), boxShadow: "inset 0 0 0 1px rgba(23,20,42,0.08)" }} />
                <span className="mono" style={{ fontSize: "11px", color: "var(--muted)" }}>%{r.yuzde}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* LLM */}
      <AgentInterpretation result={result} onSubmitAnswer={onSubmitAnswer} isAnswering={isAnswering} />

      {/* Teknik detaylar */}
      <div style={{ borderTop: "1px solid rgba(23,20,42,0.08)", paddingTop: "18px" }}>
        <button
          type="button"
          onClick={() => setShowTech(p => !p)}
          aria-expanded={showTech}
          style={{ display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "44px", background: "none", border: "none", cursor: "pointer", padding: 0, fontSize: "14px", fontWeight: 500, color: "var(--ink)" }}
        >
          Teknik Detaylar
          <ChevronDown style={{ width: "15px", height: "15px", transform: showTech ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s" }} />
        </button>
        {showTech && <div style={{ marginTop: "14px" }}><TechGrid items={techItems} /></div>}
      </div>
    </section>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function ChromaPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showChangelog, setShowChangelog] = useState(false);
  const [isAnswering, setIsAnswering] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) { setSelectedFile(file); setError(null); setResult(null); setPreviewUrl(URL.createObjectURL(file)); }
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;
    setIsLoading(true); setError(null); setResult(null);
    const formData = new FormData();
    formData.append("file", selectedFile);
    formData.append("device_id", getDeviceId());
    try {
      const url = `${API_CONFIG.CHROMA_API_URL}${API_CONFIG.ENDPOINTS.ANALYZE_IMAGE}`;
      const response = await fetch(url, { method: "POST", body: formData });
      const data = await response.json().catch(() => null);
      if (!response.ok) throw new Error(data?.detail ?? `Sunucu hatası: ${response.status}`);
      setResult(data as AnalysisResult);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Bilinmeyen bir hata oluştu.");
    } finally { setIsLoading(false); }
  };

  const handleSubmitAnswer = async (answer: string) => {
    if (!result?.thread_id) return;
    setIsAnswering(true); setError(null);
    try {
      const url = `${API_CONFIG.CHROMA_API_URL}${API_CONFIG.ENDPOINTS.SUBMIT_ANSWER}`;
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ thread_id: result.thread_id, answer }),
      });
      const data = await response.json().catch(() => null);
      if (!response.ok) throw new Error(data?.detail ?? `Sunucu hatası: ${response.status}`);
      setResult(data as AnalysisResult);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Bilinmeyen bir hata oluştu.");
    } finally { setIsAnswering(false); }
  };

  const canAnalyze = !!selectedFile && !isLoading;

  return (
    <div style={{ maxWidth: "1040px", margin: "0 auto", padding: "clamp(48px, 6vw, 80px) var(--pad-x) 96px" }}>

      <ToolHeader
        name="Chroma"
        version="v1.3"
        description="Keras tabanlı CNN Görüntü sınıflandırma ve stil analizi modelimin deterministik metriklerinin gücü ve inşa ettiğim Agentic workflowun bağlamsal LLM yorum gücü birleştirildi."
        changelogOpen={showChangelog}
        onToggleChangelog={() => setShowChangelog(p => !p)}
      />

      {showChangelog && (
        <Changelog
          entries={CHANGELOG.map(e => ({
            version: e.version, date: e.date, current: e.current, items: e.items,
            metaText: `acc ${e.meta.accuracy} · ${e.meta.epochs} epoch · ${e.meta.inference}`,
          }))}
        />
      )}

      {/* Upload alanı + analiz */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", alignItems: "stretch", marginBottom: "40px" }}>
        <label
          className="drop"
          style={{
            flex: "1 1 460px", minWidth: 0, position: "relative", display: "flex", alignItems: "center", gap: "22px",
            minHeight: "148px", padding: "24px 28px", borderRadius: "24px",
            border: "1.5px dashed rgba(40,25,30,0.22)", background: "rgba(255,255,255,0.42)", cursor: "pointer",
          }}
        >
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            aria-label="Görüntü seç"
            style={{ position: "absolute", inset: 0, opacity: 0, cursor: "pointer", zIndex: 10 }}
          />
          {previewUrl ? (
            <>
              <span style={{ width: "96px", height: "96px", flexShrink: 0, borderRadius: "16px", overflow: "hidden", boxShadow: "0 10px 30px -16px rgba(60,30,20,0.5)" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={previewUrl} alt="Önizleme" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </span>
              <span style={{ display: "flex", flexDirection: "column", gap: "6px", minWidth: 0 }}>
                <span style={{ fontSize: "16px", fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{selectedFile?.name}</span>
                <span className="mono" style={{ fontSize: "12px", color: "var(--muted)" }}>JPEG · PNG · WEBP · Max 5MB</span>
              </span>
            </>
          ) : (
            <>
              <span style={{ width: "72px", height: "72px", flexShrink: 0, borderRadius: "18px", background: "rgba(255,255,255,0.8)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <UploadCloud style={{ width: "28px", height: "28px", color: "var(--muted)" }} />
              </span>
              <span style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <span style={{ fontSize: "16px", fontWeight: 500 }}>Görüntü seçmek için tıklayın veya sürükleyin</span>
                <span className="mono" style={{ fontSize: "12px", color: "var(--muted)" }}>JPEG · PNG · WEBP · Max 5MB</span>
              </span>
            </>
          )}
        </label>

        <div style={{ flex: "0 1 260px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "10px" }}>
          <button type="button" className="btn" onClick={handleAnalyze} disabled={!canAnalyze} style={primaryButton(canAnalyze)}>
            {isLoading ? "Analiz Ediliyor…" : "Analiz Et"}
          </button>
          <p style={{ textAlign: "center", fontSize: "13px", color: "var(--muted)" }}>
            Chroma bir yapay zeka modelidir ve hata yapabilir.
          </p>
        </div>
      </div>

      {error && <ErrorNote>{error}</ErrorNote>}

      {result && (
        <ResultPanel result={result} onSubmitAnswer={handleSubmitAnswer} isAnswering={isAnswering} />
      )}
    </div>
  );
}
