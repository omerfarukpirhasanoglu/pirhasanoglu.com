"use client";

import { useEffect, useRef } from "react";

/**
 * Akış: imleç ile sayfadaki kütleler arasında akan eş-potansiyel halkalar.
 *
 * - Kütleler: `data-mass="derinlik,yarıçap"` taşıyan öğeler (başlıklar, kartlar…).
 * - `data-home`: imleç yokken odağın dinlendiği öğe.
 * - `data-akis-dark`: koyu zeminli bölüm (kapanış); orada halkalar açık renge döner.
 * - `scroll`: kayan kap (CSS seçici). Verilmezse pencere.
 *
 * Tuval ekrana sabittir ve yalnızca görünen alanı çizer; kütleler sayfa koordinatında tutulur,
 * böylece halkalar kaydırırken içerikle birlikte hareket eder ve sayfa boyunca sürer.
 */

type Mass = { x: number; y: number; d: number; s: number };
type Level = { v: number; a: number; wide: boolean };

const CELL = 10;      // alan ızgarası (px): halkalar bu çözünürlükte yuvarlak kalır
const N = 13;         // halka sayısı (yarısı)
const BW = 1.05;      // odak doygunluğu: küçüldükçe odak çevresi seyrekleşir, ara sıkışır
const STEP = 230;     // gecikme: bu kadar uzaklık zincirin bir halka gerisini görür
const CHAIN = 6;      // odak zinciri uzunluğu
const LAG = 0.3;      // zincir halkalarının takip süresi (s)
const FLOW = 0.55;    // halkaların akış hızı

export default function AkisField({ scroll }: { scroll?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const scroller: HTMLElement | null = scroll ? document.querySelector<HTMLElement>(scroll) : null;
    const scrollTop = () => (scroller ? scroller.scrollTop : window.scrollY);
    const scrollLeft = () => (scroller ? scroller.scrollLeft : window.scrollX);
    const area = (): ParentNode => scroller ?? document;

    let W = 0, H = 0, dpr = 1, CC = 0, CR = 0;
    let FC = new Float32Array(0), S = new Float32Array(0), TN = new Float32Array(0);
    let masses: Mass[] = [];
    let home = { x: 0, y: 0 };
    let dark: { top: number; h: number } | null = null;
    const pointer = { x: 0, y: 0, on: false };
    let chain: { x: number; y: number }[] = [];
    let t = 0, phase = 0, raf = 0, last = performance.now();
    const buckets: number[][] = [];

    // sayfa koordinatı (kayan kabın içeriğine göre)
    const docRect = (el: Element) => {
      const b = el.getBoundingClientRect();
      const o = scroller ? scroller.getBoundingClientRect() : { left: 0, top: 0 };
      return { x: b.left - o.left + scrollLeft() + b.width / 2, y: b.top - o.top + scrollTop() + b.height / 2, top: b.top - o.top + scrollTop(), h: b.height };
    };

    const measure = () => {
      masses = [];
      area().querySelectorAll<HTMLElement>("[data-mass]").forEach((el) => {
        const [d, s] = (el.dataset.mass || "30,200").split(",").map(Number);
        const r = docRect(el);
        masses.push({ x: r.x, y: r.y, d, s });
      });
      const h = area().querySelector("[data-home]");
      home = h ? docRect(h) : { x: (scroller?.clientWidth ?? window.innerWidth) / 2, y: 420 };
      const dk = area().querySelector("[data-akis-dark]");
      dark = dk ? (({ top, h }) => ({ top, h }))(docRect(dk)) : null;
      if (!chain.length) chain = Array.from({ length: CHAIN }, () => ({ x: home.x, y: home.y }));
    };

    const resize = () => {
      W = window.innerWidth; H = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      cv.style.width = W + "px"; cv.style.height = H + "px";
      CC = Math.ceil(W / CELL) + 1; CR = Math.ceil(H / CELL) + 1;
      FC = new Float32Array(CC * CR); S = new Float32Array(CC * CR); TN = new Float32Array(CR);
      measure();
    };

    // zeminin parlaklığı (0 siyah, 1 beyaz). Koyu bölümde --dusk gradyanının duraklarını izler.
    // Halkalar bu değere göre renk alır: açık zeminde mürekkep, koyu zeminde açık gri;
    // zemin orta griye yaklaşınca soluklaşıp kaybolur, böylece geçişte şerit oluşmaz.
    const DUSK = [[0, 0.848], [0.16, 0.722], [0.32, 0.54], [0.5, 0.306], [0.68, 0.15], [0.86, 0.08], [1, 0.08]];
    const groundAt = (y: number) => {
      if (!dark || y <= dark.top) return 0.88;
      const f = Math.min(1, (y - dark.top) / dark.h);
      for (let k = 1; k < DUSK.length; k++) {
        if (f <= DUSK[k][0]) {
          const [f0, l0] = DUSK[k - 1], [f1, l1] = DUSK[k];
          return l0 + ((l1 - l0) * (f - f0)) / (f1 - f0);
        }
      }
      return 0.08;
    };

    const draw = (dt: number) => {
      t += dt;
      const sy = scrollTop(), sx = scrollLeft();
      const idle = !pointer.on;
      // imleç sayfa koordinatına (kaydırınca da doğru yerde kalır)
      const tx = idle ? home.x + Math.sin(t * 0.23) * 60 : pointer.x + sx;
      const ty = idle ? home.y + 40 + Math.cos(t * 0.19) * 30 : pointer.y + sy;
      const e0 = 1 - Math.exp(-dt * (idle ? 1.4 : 8));
      chain[0].x += (tx - chain[0].x) * e0; chain[0].y += (ty - chain[0].y) * e0;
      const ef = 1 - Math.exp(-dt / LAG);
      for (let k = 1; k < CHAIN; k++) { chain[k].x += (chain[k - 1].x - chain[k].x) * ef; chain[k].y += (chain[k - 1].y - chain[k].y) * ef; }
      phase = (phase + dt * FLOW) % 1;

      const breathe = 1 + Math.sin(t * 0.8) * 0.04;
      const f0 = chain[0], KL = CHAIN - 1;
      for (let r = 0; r < CR; r++) {
        const y = r * CELL + sy;
        TN[r] = groundAt(y);
        for (let c = 0; c < CC; c++) {
          const i = r * CC + c, x = c * CELL + sx;
          // içeriğin alanı
          let fb = 0;
          for (const m of masses) { const dx = x - m.x, dy = y - m.y; fb += (m.d * m.s) / Math.sqrt(dx * dx + dy * dy + m.s * m.s); }
          // imlecin alanı: uzak noktalar zincirin gerisini, yani imlecin biraz önceki yolunu görür
          let s = Math.hypot(x - f0.x, y - f0.y) / STEP;
          if (s > KL) s = KL;
          const k = Math.floor(s), u = s - k, a = chain[k], b = chain[Math.min(KL, k + 1)];
          const dx = x - (a.x + (b.x - a.x) * u), dy = y - (a.y + (b.y - a.y) * u);
          FC[i] = (130 * 60) / Math.sqrt(dx * dx + dy * dy + 3600);
          // odaklar arası akış: odakta doyar (seyrek, hızlı), arada sıkışır (yavaş)
          S[i] = N * Math.tanh(Math.log((FC[i] + 0.5) / (fb * breathe + 0.5)) / BW);
        }
      }

      const levels: Level[] = [];
      for (let k = N; k >= -N; k--) {
        const v = k - phase;
        if (v <= -N + 0.2 || v >= N - 0.2) continue;
        const edge = Math.min(1, (N - Math.abs(v)) / 1.6), mid = 1 - Math.abs(v) / N;
        levels.push({ v, a: (0.16 + 0.5 * mid) * edge, wide: mid > 0.72 });
      }
      levels.sort((p, q) => p.v - q.v);
      contours(levels);
    };

    // marching squares: her düzey için halka parçaları, aynı tonda olanlar tek seferde çizilir
    const contours = (levels: Level[]) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      for (const b of buckets) if (b) b.length = 0;
      const NL = levels.length;
      if (!NL) return;
      const vs = levels.map((l) => l.v);
      const keys = levels.map((l) => (l.wide ? 16 : 0) + Math.min(15, Math.floor((l.a / 0.9) * 16)));
      const first = (x: number) => { let lo = 0, hi = NL; while (lo < hi) { const m = (lo + hi) >> 1; if (vs[m] < x) lo = m + 1; else hi = m; } return lo; };
      const put = (key: number, x1: number, y1: number, x2: number, y2: number) => { (buckets[key] || (buckets[key] = [])).push(x1, y1, x2, y2); };
      for (let r = 0; r < CR - 1; r++) {
        const y0 = r * CELL, y1 = y0 + CELL, ti = Math.round(TN[r] * 31);
        for (let c = 0; c < CC - 1; c++) {
          const i = r * CC + c;
          const a = S[i], b = S[i + 1], cc = S[i + CC + 1], d = S[i + CC];
          const lo = Math.min(a, b, cc, d), hi = Math.max(a, b, cc, d);
          let j = first(lo);
          if (j >= NL || vs[j] > hi) continue;
          const x0 = c * CELL, x1 = x0 + CELL;
          for (; j < NL && vs[j] <= hi; j++) {
            const L = vs[j];
            const code = (a > L ? 8 : 0) | (b > L ? 4 : 0) | (cc > L ? 2 : 0) | (d > L ? 1 : 0);
            if (code === 0 || code === 15) continue;
            const key = ti * 32 + keys[j];
            const T = x0 + ((L - a) / (b - a)) * CELL, R = y0 + ((L - b) / (cc - b)) * CELL;
            const B = x0 + ((L - d) / (cc - d)) * CELL, Lf = y0 + ((L - a) / (d - a)) * CELL;
            switch (code) {
              case 1: case 14: put(key, x0, Lf, B, y1); break;
              case 2: case 13: put(key, B, y1, x1, R); break;
              case 3: case 12: put(key, x0, Lf, x1, R); break;
              case 4: case 11: put(key, T, y0, x1, R); break;
              case 6: case 9: put(key, T, y0, B, y1); break;
              case 7: case 8: put(key, x0, Lf, T, y0); break;
              case 5: put(key, x0, Lf, T, y0); put(key, B, y1, x1, R); break;
              case 10: put(key, T, y0, x1, R); put(key, x0, Lf, B, y1); break;
            }
          }
        }
      }
      ctx.lineCap = "round";
      for (let key = 0; key < buckets.length; key++) {
        const s = buckets[key];
        if (!s || !s.length) continue;
        const ai = key & 15, wide = (key >> 4) & 1, ground = (key >> 5) / 31;
        const lightGround = ground >= 0.5;
        const c = Math.min(1, Math.abs(ground - 0.5) / 0.3), fade = c * c * (3 - 2 * c);
        const alpha = ((ai + 0.5) / 16) * 0.9 * fade;
        if (alpha < 0.01) continue;
        ctx.strokeStyle = lightGround ? `rgba(20,20,22,${alpha.toFixed(3)})` : `rgba(225,224,220,${alpha.toFixed(3)})`;
        ctx.lineWidth = wide ? 1.35 : 0.85;
        ctx.beginPath();
        for (let q = 0; q < s.length; q += 4) { ctx.moveTo(s[q], s[q + 1]); ctx.lineTo(s[q + 2], s[q + 3]); }
        ctx.stroke();
      }
    };

    const onMove = (e: PointerEvent) => { pointer.x = e.clientX; pointer.y = e.clientY; pointer.on = true; };
    const onOut = (e: PointerEvent) => { if (!e.relatedTarget) pointer.on = false; };

    // hareket azaltma: tek kare çizer, kaydırınca ve yeniden boyutlanınca yeniler
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const still = () => draw(0.016);
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      draw(dt);
      raf = requestAnimationFrame(tick);
    };
    const run = () => {
      cancelAnimationFrame(raf);
      if (mq.matches) { still(); return; }
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };

    // içerik değişince (sayfa geçişi, sonuç paneli, yazı efekti) kütleleri yeniden ölç
    let mt = 0;
    const remeasure = () => { clearTimeout(mt); mt = window.setTimeout(() => { measure(); if (mq.matches) still(); }, 150); };
    const mo = new MutationObserver(remeasure);
    mo.observe(scroller ?? document.body, { childList: true, subtree: true });
    const ro = new ResizeObserver(remeasure);
    ro.observe(scroller ?? document.body);
    const onResize = () => { resize(); if (mq.matches) still(); };
    const onScroll = () => { if (mq.matches) still(); };

    resize();
    run();
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerout", onOut);
    (scroller ?? window).addEventListener("scroll", onScroll, { passive: true });
    mq.addEventListener?.("change", run);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(mt);
      mo.disconnect();
      ro.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onOut);
      (scroller ?? window).removeEventListener("scroll", onScroll);
      mq.removeEventListener?.("change", run);
    };
  }, [scroll]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      style={{ position: "fixed", left: 0, top: 0, zIndex: 1, pointerEvents: "none" }}
    />
  );
}
