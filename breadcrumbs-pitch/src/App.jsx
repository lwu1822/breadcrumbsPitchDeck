import { useCallback, useEffect, useRef, useState } from "react";
import { slides, meta } from "./content/slides.js";
import { layouts } from "./slides/layouts.jsx";
import Icon from "./components/Icon.jsx";

const W = 1600;
const H = 900;

const readHash = () => {
  const n = parseInt(window.location.hash.replace(/\D/g, ""), 10);
  return Number.isFinite(n) ? Math.min(Math.max(n - 1, 0), slides.length - 1) : 0;
};

export default function App() {
  const [index, setIndex] = useState(readHash);
  const [scale, setScale] = useState(1);
  const [showNotes, setShowNotes] = useState(false);
  const [isFs, setIsFs] = useState(false);
  const rootRef = useRef(null);
  const touch = useRef(null);

  const go = useCallback((n) => setIndex((i) => Math.min(Math.max(typeof n === "function" ? n(i) : n, 0), slides.length - 1)), []);
  const next = useCallback(() => go((i) => i + 1), [go]);
  const prev = useCallback(() => go((i) => i - 1), [go]);

  const toggleFs = useCallback(() => {
    if (!document.fullscreenElement) rootRef.current?.requestFullscreen?.().catch(() => {});
    else document.exitFullscreen?.();
  }, []);

  // Scale the fixed 16:9 stage to fit any viewport
  useEffect(() => {
    const fit = () => {
      const el = rootRef.current;
      if (!el) return;
      const pad = document.fullscreenElement ? 0 : 24;
      setScale(Math.min((el.clientWidth - pad) / W, (el.clientHeight - pad - 44) / H));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(rootRef.current);
    const onFs = () => { setIsFs(!!document.fullscreenElement); fit(); };
    document.addEventListener("fullscreenchange", onFs);
    return () => { ro.disconnect(); document.removeEventListener("fullscreenchange", onFs); };
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key;
      if (["ArrowRight", "ArrowDown", "PageDown", " ", "Enter"].includes(k)) { e.preventDefault(); next(); }
      else if (["ArrowLeft", "ArrowUp", "PageUp", "Backspace"].includes(k)) { e.preventDefault(); prev(); }
      else if (k === "Home") go(0);
      else if (k === "End") go(slides.length - 1);
      else if (k === "f" || k === "F") toggleFs();
      else if (k === "n" || k === "N") setShowNotes((v) => !v);
      else if (/^[1-9]$/.test(k)) go(parseInt(k, 10) - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, go, toggleFs]);

  // Sync URL hash (#/3) so you can deep-link a slide
  useEffect(() => {
    const h = `#/${index + 1}`;
    if (window.location.hash !== h) {
      try { window.history.replaceState(null, "", h); } catch { /* sandboxed preview */ }
    }
    document.title = `${index + 1}/${slides.length} · ${meta.title}`;
  }, [index]);
  useEffect(() => {
    const onHash = () => setIndex(readHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const s = slides[index];
  const Layout = layouts[s.layout];
  const progress = ((index + 1) / slides.length) * 100;

  return (
    <div
      className={`deck ${isFs ? "is-fs" : ""}`}
      ref={rootRef}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touch.current == null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
        touch.current = null;
      }}
    >
      <div className="stage-wrap" style={{ width: W * scale, height: H * scale }}>
        <div className="stage" style={{ width: W, height: H, transform: `scale(${scale})` }}>
          {Layout ? <Layout key={s.id} s={s} /> : <div className="slide">Unknown layout “{s.layout}”</div>}
          <div className={`stage-progress ${s.layout === "title" ? "hide" : ""}`}>
            <div style={{ width: `${progress}%` }} />
          </div>
          <div className={`slide-num ${["title", "experience", "beyond"].includes(s.layout) ? "light" : ""}`}>
            <b>{String(index + 1).padStart(2, "0")}</b> / {String(slides.length).padStart(2, "0")}
          </div>
        </div>
      </div>

      <nav className="controls" aria-label="Slide controls">
        <button onClick={prev} disabled={index === 0} aria-label="Previous slide">
          <Icon name="arrowRight" size={18} className="flip" />
        </button>
        <div className="dots">
          {slides.map((sl, i) => (
            <button key={sl.id} className={i === index ? "on" : i < index ? "past" : ""} onClick={() => go(i)} aria-label={`Go to slide ${i + 1}`} />
          ))}
        </div>
        <button onClick={next} disabled={index === slides.length - 1} aria-label="Next slide">
          <Icon name="arrowRight" size={18} />
        </button>
        <span className="sep" />
        <button onClick={() => setShowNotes((v) => !v)} className={showNotes ? "active" : ""} aria-label="Toggle speaker notes" title="Speaker notes (N)">N</button>
        <button onClick={toggleFs} aria-label="Toggle fullscreen" title="Fullscreen (F)">
          <Icon name="expand" size={18} />
        </button>
      </nav>

      {showNotes && (
        <aside className="notes">
          <b>Slide {index + 1} notes</b>
          <p>{s.notes || "No notes yet. Add them in src/content/slides.js"}</p>
        </aside>
      )}
    </div>
  );
}
