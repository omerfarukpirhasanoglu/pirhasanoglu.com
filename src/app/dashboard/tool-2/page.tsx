"use client";

import { useState, useRef } from "react";
import { ChevronDown, Upload, Download, FileText, Type, Scissors } from "lucide-react";
import { API_CONFIG } from "@/src/config/api";
import {
  ToolHeader, Changelog, ErrorNote, TechGrid,
  label, resultCard, primaryButton, ghostButton,
} from "@/src/components/ui/ToolParts";

// ─── Interfaces ───────────────────────────────────────────────────────────────

interface ChunkInfo { index: number; text: string; n_sentences: number; start_sent: number; end_sent: number; }
interface BoundaryInfo { position: number; probability: number; }
interface ChunkResponse { chunks: ChunkInfo[]; boundaries: BoundaryInfo[]; n_chunks: number; n_sentences: number; threshold_used: number; processing_ms: number; language_detected: string; }
interface ChunkWithEmbedding extends ChunkInfo { embedding: number[]; }
interface FileChunkResponse { filename: string; file_type: string; chunks: ChunkWithEmbedding[]; boundaries: BoundaryInfo[]; n_chunks: number; n_sentences: number; threshold_used: number; processing_ms: number; language_detected: string; }

// ─── Changelog ────────────────────────────────────────────────────────────────

const CHANGELOG = [
  {
    version: "v1.1", date: "Mayıs 2026", current: true,
    items: [
      "Doğrudan doküman inputu desteği eklendi.",
      "Chunk çıktısıyla birlikte embedding üretimi sağlandı; çıktı RAG gibi downstream görevlerde hazır kullanılabiliyor.",
    ],
    meta: { Context_window: "20", threshold: "0.70" },
  },
  {
    version: "v1.0", date: "Mayıs 2026", current: false,
    items: [
      "mE5-small üzerine Cross-Sentence Attention mimarisi kuruldu.",
      "Wikipedia TR/EN ve OpenWebText'ten 52.000+ segment ile eğitildi.",
      "ONNX formatına export edilerek production'a deploy edildi.",
      "Sliding window inference ile uzun doküman desteği sağlandı.",
    ],
    meta: {  Context_window: "20", threshold: "0.70" },
  },
];

const EXAMPLE_TEXTS = [
  {
    label: "(TR)",
    text: `Yapay zeka, insan zekasını taklit eden bilgisayar sistemlerini ifade eder. Bu sistemler öğrenme, problem çözme ve dil anlama gibi görevleri yerine getirebilir. Makine öğrenmesi, yapay zekanın en önemli alt dallarından biridir.\n\nYıldızlar ömürlerini tamamladıklarında kütleleri yeterliyse devasa bir süpernova yaşarlar. Bu patlama demir elementine kadar olan atomları oluşturabilir. Bu esnada atomların çekirdeğine uygulanan basınç ile birleşen proton ve elektronlar yoğun bir nötron yıldızını oluşturur. Eğer hala kütle yeterliyse tekrar çöküş yaşanır ve nötron yıldızı da patlar. İşte Altın ve Gümüş gibi ağır elementler de burada oluşur. Bu ikinci patlama sonrası artık elimizde bir karadelik vardır.\n\nİklim değişikliği, Dünya genelinde ciddi sonuçlar doğurmaktadır. Kutup buzulları erimekte, deniz seviyeleri yükselmektedir. Bilim insanları, emisyonların acilen azaltılması gerektiği konusunda hemfikirdir.`,
  },
  {
    label: "(EN)",
    text: `Quantum mechanics describes the behavior of matter at the atomic and subatomic scale. Unlike classical physics, quantum systems can exist in multiple states simultaneously. This principle, known as superposition, is fundamental to quantum computing.\n\nThe Renaissance was a cultural movement that began in Italy during the 14th century. It spread throughout Europe and marked the transition from the Middle Ages to modernity. Artists like Leonardo da Vinci and Michelangelo defined this era.\n\nArtificial intelligence refers to computer systems that mimic human intelligence. These systems can perform tasks such as learning, problem-solving, and language understanding. Machine learning is one of the most important subfields of artificial intelligence.`,
  },
];

// ─── Chunk Card ───────────────────────────────────────────────────────────────

function ChunkCard({ chunk, boundary, isLast }: { chunk: ChunkInfo; boundary?: BoundaryInfo; isLast: boolean; }) {
  const prob = boundary?.probability ?? 0;
  const probPercent = Math.round(prob * 100);

  return (
    <div>
      <div style={{ padding: "4px 0" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", marginBottom: "10px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ ...label, color: "var(--accent)" }}>Chunk {chunk.index + 1}</span>
            <span className="mono" style={{ fontSize: "11px", padding: "3px 9px", borderRadius: "3px", background: "#f1f1ef", color: "var(--muted)" }}>
              {chunk.n_sentences} cümle
            </span>
          </div>
          <span className="mono" style={{ fontSize: "11px", color: "var(--muted)" }}>
            {chunk.start_sent}–{chunk.end_sent}
          </span>
        </div>
        <p className="serif" style={{ fontSize: "18px", lineHeight: 1.6, color: "var(--body)" }}>
          {chunk.text}
        </p>
      </div>

      {!isLast && boundary && (
        <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "16px 0", color: "var(--accent)" }}>
          <span style={{ flex: 1, borderTop: `1px dashed rgba(20,20,22,${0.25 + prob * 0.6})` }} />
          <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
            <Scissors style={{ width: "13px", height: "13px", opacity: 0.35 + prob * 0.65 }} />
            <span className="mono" style={{ fontSize: "12px" }}>{probPercent}%</span>
          </span>
          <span style={{ flex: 1, borderTop: `1px dashed rgba(20,20,22,${0.25 + prob * 0.6})` }} />
        </div>
      )}
    </div>
  );
}

// ─── Result Panel ─────────────────────────────────────────────────────────────

function ResultPanel({ result }: { result: ChunkResponse }) {
  const [showTech, setShowTech] = useState(false);

  const techItems = [
    { label: "İşlem", value: `${result.processing_ms} ms` },
    { label: "Cümle", value: `${result.n_sentences}` },
    { label: "Chunk", value: `${result.n_chunks}` },
    { label: "Threshold", value: result.threshold_used.toFixed(2) },
    { label: "Dil", value: result.language_detected.toUpperCase() },
    { label: "Sınır", value: `${result.boundaries.length}` },
  ];

  const getBoundary = (chunkIndex: number) =>
    result.boundaries.find(b => { const c = result.chunks[chunkIndex]; return b.position === c?.end_sent; });

  return (
    <section data-mass="40,260" style={resultCard}>

      {/* Header */}
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "12px", paddingBottom: "20px", borderBottom: "1px solid rgba(20,20,22,0.08)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <span className="italic-serif" style={{ fontSize: "clamp(32px, 3.4vw, 44px)", lineHeight: 1 }}>
            {result.n_chunks} anlamsal chunk
          </span>
          <div style={{ display: "flex", gap: "5px" }}>
            {result.boundaries.map((b, i) => (
              <div key={i} style={{ width: "7px", height: "7px", borderRadius: "50%", background: `rgba(20,20,22,${0.15 + b.probability * 0.75})` }} title={`%${Math.round(b.probability * 100)}`} />
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowTech(p => !p)}
          aria-expanded={showTech}
          style={{ display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "44px", background: "none", border: "none", cursor: "pointer", padding: 0, fontSize: "14px", fontWeight: 500, color: "var(--ink)" }}
        >
          Teknik Detaylar
          <ChevronDown style={{ width: "15px", height: "15px", transform: showTech ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s" }} />
        </button>
      </div>

      {showTech && <div style={{ marginTop: "20px" }}><TechGrid items={techItems} /></div>}

      {/* Chunk listesi */}
      <div style={{ marginTop: "26px" }}>
        {result.chunks.map((chunk, i) => (
          <ChunkCard key={chunk.index} chunk={chunk} boundary={getBoundary(i)} isLast={i === result.chunks.length - 1} />
        ))}
      </div>
      <p className="mono" style={{ marginTop: "26px", paddingTop: "16px", borderTop: "1px solid rgba(20,20,22,0.08)", fontSize: "12px", color: "var(--muted)" }}>
        mE5-small + Custom Transformer · Seam v1.1
      </p>
    </section>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function SeamPage() {
  const [mode, setMode] = useState<"text" | "file">("file");
  const [text, setText] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showChangelog, setShowChangelog] = useState(false);
  const [result, setResult] = useState<ChunkResponse | null>(null);
  const [fileResult, setFileResult] = useState<FileChunkResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleChunk = async () => {
    if (!text.trim()) return;
    setIsLoading(true); setError(null); setResult(null);
    try {
      const url = `${API_CONFIG.CHUNKER_API_URL}${API_CONFIG.ENDPOINTS.CHUNK_TEXT}`;
      const response = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text: text.trim() }) });
      if (!response.ok) { const err = await response.json().catch(() => ({})); throw new Error(err.detail ?? `Sunucu hatası: ${response.status}`); }
      setResult(await response.json());
    } catch (err: unknown) { setError(err instanceof Error ? err.message : "Bilinmeyen bir hata oluştu."); }
    finally { setIsLoading(false); }
  };

  const handleFileChunk = async () => {
    if (!file) return;
    setIsLoading(true); setError(null); setFileResult(null);
    try {
      const formData = new FormData(); formData.append("file", file);
      const url = `${API_CONFIG.CHUNKER_API_URL}${API_CONFIG.ENDPOINTS.CHUNK_FILE}`;
      const response = await fetch(url, { method: "POST", body: formData });
      if (!response.ok) { const err = await response.json().catch(() => ({})); throw new Error(err.detail ?? `Sunucu hatası: ${response.status}`); }
      setFileResult(await response.json());
    } catch (err: unknown) { setError(err instanceof Error ? err.message : "Bilinmeyen bir hata oluştu."); }
    finally { setIsLoading(false); }
  };

  const downloadJson = (data: FileChunkResponse) => {
    const blob = new Blob([JSON.stringify({ metadata: { filename: data.filename, n_chunks: data.n_chunks, n_sentences: data.n_sentences, language: data.language_detected, threshold: data.threshold_used, processing_ms: data.processing_ms, model: "intfloat/multilingual-e5-small", embedding_dim: 384 }, chunks: data.chunks.map(c => ({ index: c.index, text: c.text, n_sentences: c.n_sentences, embedding: c.embedding })) }, null, 2)], { type: "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `${data.filename.replace(/\.[^.]+$/, "")}_chunks.json`; a.click();
  };

  const isOverLimit = text.length > 50000;
  const canChunkText = !!text.trim() && !isLoading && !isOverLimit;
  const canChunkFile = !!file && !isLoading;

  const tabStyle = (active: boolean): React.CSSProperties => ({
    flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
    minHeight: "44px", borderRadius: "3px", border: "none", cursor: "pointer",
    fontSize: "14px", fontWeight: active ? 500 : 400,
    background: active ? "#ffffff" : "transparent",
    boxShadow: active ? "0 6px 20px -12px rgba(20,20,22,0.35)" : "none",
    color: active ? "var(--ink)" : "var(--muted)",
    transition: "all 0.2s",
  });

  const disclaimer = (
    <p style={{ textAlign: "center", fontSize: "13px", color: "var(--muted)" }}>Seam bir yapay zeka modelidir ve hata yapabilir.</p>
  );

  return (
    <div style={{ maxWidth: "1040px", margin: "0 auto", padding: "clamp(48px, 6vw, 80px) var(--pad-x) 96px" }}>

      <ToolHeader
        name="Seam"
        version="v1.1"
        description="PyTorch Transformer. RAG pipeline'ları için bilgi kaybı olmaksızın anlamsal metin bölütleme."
        changelogOpen={showChangelog}
        onToggleChangelog={() => setShowChangelog(p => !p)}
      />

      {showChangelog && (
        <Changelog
          entries={CHANGELOG.map(e => ({
            version: e.version, date: e.date, current: e.current, items: e.items,
            metaText: `Context_window ${e.meta.Context_window} · threshold ${e.meta.threshold}`,
          }))}
        />
      )}

      {/* Tab */}
      <div role="tablist" style={{ display: "flex", maxWidth: "360px", background: "rgba(255,255,255,0.45)", borderRadius: "3px", padding: "4px", gap: "4px", marginBottom: "24px" }}>
        {(["file", "text"] as const).map(m => (
          <button
            key={m}
            type="button"
            role="tab"
            aria-selected={mode === m}
            onClick={() => { setMode(m); setResult(null); setFileResult(null); setError(null); }}
            style={tabStyle(mode === m)}
          >
            {m === "file" ? <FileText style={{ width: "15px", height: "15px" }} /> : <Type style={{ width: "15px", height: "15px" }} />}
            {m === "file" ? "Dosya" : "Metin"}
          </button>
        ))}
      </div>

      {/* Metin modu */}
      {mode === "text" && (
        <>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "14px", flexWrap: "wrap" }}>
            <span style={label}>Örnek:</span>
            {EXAMPLE_TEXTS.map(ex => (
              <button
                key={ex.label}
                type="button"
                className="btn"
                onClick={() => { setText(ex.text); setResult(null); setError(null); textareaRef.current?.focus(); }}
                style={{ ...ghostButton, minHeight: "36px", padding: "0 14px", fontSize: "13px" }}
              >
                {ex.label}
              </button>
            ))}
          </div>

          <div style={{ position: "relative", marginBottom: "20px" }}>
            <textarea
              ref={textareaRef} value={text}
              onChange={e => { setText(e.target.value); setResult(null); setError(null); }}
              placeholder="Metni buraya yapıştırın…" rows={10}
              aria-label="Metin"
              style={{
                width: "100%", resize: "none", borderRadius: "6px", padding: "24px 26px 40px",
                fontFamily: "var(--font-display)", fontSize: "18px", lineHeight: 1.65, color: "var(--body)",
                background: "rgba(255,255,255,0.7)", border: `1px solid ${isOverLimit ? "rgba(200,50,50,0.4)" : "rgba(20,20,22,0.1)"}`,
                boxShadow: "var(--shadow-card)", outline: "none",
              }}
            />
            <span className="mono" style={{ position: "absolute", bottom: "16px", right: "22px", fontSize: "11px", color: isOverLimit ? "#b42323" : "var(--muted)" }}>
              {text.length.toLocaleString()} / 50.000
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px", marginBottom: "36px" }}>
            <button type="button" className="btn" onClick={handleChunk} disabled={!canChunkText} style={primaryButton(canChunkText)}>
              {isLoading ? "Analiz Ediliyor…" : "Chunk'la"}
            </button>
            {disclaimer}
          </div>

          {error && <ErrorNote>{error}</ErrorNote>}
          {result && <ResultPanel result={result} />}
        </>
      )}

      {/* Dosya modu */}
      {mode === "file" && (
        <>
          <input ref={fileInputRef} type="file" accept=".pdf,.docx" className="hidden"
            onChange={e => { const f = e.target.files?.[0] ?? null; setFile(f); setFileResult(null); setError(null); }} />

          <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", alignItems: "stretch", marginBottom: "36px" }}>
            <div
              role="button"
              tabIndex={0}
              className="drop"
              data-mass="30,180"
              onClick={() => fileInputRef.current?.click()}
              onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fileInputRef.current?.click(); } }}
              onDragOver={e => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={e => { e.preventDefault(); setIsDragging(false); const f = e.dataTransfer.files?.[0]; if (f && (f.name.endsWith(".pdf") || f.name.endsWith(".docx"))) { setFile(f); setFileResult(null); setError(null); } }}
              style={{
                flex: "1 1 460px", minWidth: 0, display: "flex", alignItems: "center", gap: "22px",
                minHeight: "148px", padding: "24px 28px", borderRadius: "6px", cursor: "pointer",
                border: `1.5px dashed ${isDragging ? "rgba(20,20,22,0.55)" : file ? "rgba(20,20,22,0.3)" : "rgba(20,20,22,0.22)"}`,
                background: isDragging ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.42)",
              }}
            >
              <span style={{ width: "72px", height: "72px", flexShrink: 0, borderRadius: "4px", background: "rgba(255,255,255,0.85)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {file
                  ? <FileText style={{ width: "28px", height: "28px", color: "var(--accent)" }} />
                  : <Upload style={{ width: "26px", height: "26px", color: "var(--muted)" }} />}
              </span>
              {file ? (
                <span style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "6px", minWidth: 0 }}>
                  <span style={{ fontSize: "16px", fontWeight: 500, maxWidth: "100%", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{file.name}</span>
                  <span className="mono" style={{ fontSize: "12px", color: "var(--muted)" }}>{(file.size / (1024 * 1024)).toFixed(2)} MB · {file.name.split(".").pop()?.toUpperCase()}</span>
                  <button
                    type="button"
                    onClick={e => { e.stopPropagation(); setFile(null); setFileResult(null); }}
                    style={{ ...ghostButton, minHeight: "36px", padding: "0 14px", fontSize: "13px", marginTop: "4px" }}
                  >
                    Değiştir
                  </button>
                </span>
              ) : (
                <span style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span style={{ fontSize: "16px", fontWeight: 500 }}>PDF veya DOCX sürükle ya da tıkla</span>
                  <span className="mono" style={{ fontSize: "12px", color: "var(--muted)" }}>Maks. 10 MB</span>
                </span>
              )}
            </div>

            <div style={{ flex: "0 1 260px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "10px" }}>
              <button type="button" className="btn" onClick={handleFileChunk} disabled={!canChunkFile} style={primaryButton(canChunkFile)}>
                {isLoading ? "İşleniyor…" : "Analiz ve Embedding"}
              </button>
              {disclaimer}
            </div>
          </div>

          {error && <ErrorNote>{error}</ErrorNote>}

          {fileResult && (
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "14px", padding: "20px 26px", borderRadius: "4px", background: "#f1f1ef", border: "1px solid rgba(20,20,22,0.06)" }}>
                <div>
                  <p style={{ ...label, color: "var(--accent)", marginBottom: "4px" }}>RAG İÇİN HAZIR</p>
                  <p className="mono" style={{ fontSize: "12px", color: "var(--muted)" }}>{fileResult.n_chunks} chunk · {fileResult.n_sentences} cümle · 384-dim embedding</p>
                </div>
                <button type="button" className="btn" onClick={() => downloadJson(fileResult)} style={{ ...ghostButton, background: "#ffffff" }}>
                  <Download style={{ width: "15px", height: "15px" }} />
                  JSON İndir
                </button>
              </div>
              <ResultPanel result={{ chunks: fileResult.chunks, boundaries: fileResult.boundaries, n_chunks: fileResult.n_chunks, n_sentences: fileResult.n_sentences, threshold_used: fileResult.threshold_used, processing_ms: fileResult.processing_ms, language_detected: fileResult.language_detected }} />
            </div>
          )}
        </>
      )}
    </div>
  );
}
