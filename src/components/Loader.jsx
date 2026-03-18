import { useEffect, useState } from "react";

/*
  2-phase preloader:

  Phase 1 (0 → 2.2s)  — Minimal intro
    • Logo "BL." scales in letter by letter
    • Mono tagline types in
    • Thin progress bar fills from 0 → 100%

  Phase 2 (2.2s → 4.2s) — Reveal
    • Left panel slides off-screen to the left
    • Right panel slides off-screen to the right
    • Portfolio content underneath is revealed
    • After panels clear, component unmounts
*/

export default function Loader() {
  const [phase, setPhase]   = useState(0); // 0 = phase1, 1 = phase2, 2 = done
  const [count, setCount]   = useState(0); // 0–100 counter

  useEffect(() => {
    /* Count up 0 → 100 over 2s */
    let n = 0;
    const interval = setInterval(() => {
      n += 1;
      setCount(n);
      if (n >= 100) clearInterval(interval);
    }, 20);

    /* Phase 1 → Phase 2 */
    const t1 = setTimeout(() => setPhase(1), 2200);

    /* Phase 2 → unmount */
    const t2 = setTimeout(() => setPhase(2), 4400);

    return () => {
      clearInterval(interval);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (phase === 2) return null;

  return (
    <>
      <style>{`
        /* ── Phase 1: full-screen intro ── */
        .pre-wrap {
          position: fixed;
          inset: 0;
          z-index: 10000;
          pointer-events: all;
        }

        /* Left panel */
        .pre-panel {
          position: absolute;
          top: 0;
          bottom: 0;
          width: 50%;
          background: var(--bg, #050608);
          transition: transform 0.9s cubic-bezier(0.76, 0, 0.24, 1);
          will-change: transform;
        }

        .pre-panel.left  { left: 0; transform: translateX(0); }
        .pre-panel.right { right: 0; transform: translateX(0); }

        /* Phase 2: panels split apart */
        .pre-wrap.split .pre-panel.left  { transform: translateX(-100%); }
        .pre-wrap.split .pre-panel.right { transform: translateX(100%);  }

        /* Center content — sits in a relative container spanning both panels */
        .pre-center {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 28px;
          z-index: 1;
          pointer-events: none;
          transition: opacity 0.3s ease;
        }

        .pre-wrap.split .pre-center { opacity: 0; }

        /* ── Logo ── */
        .pre-logo {
          font-family: 'Syne', sans-serif;
          font-size: clamp(52px, 8vw, 96px);
          font-weight: 800;
          letter-spacing: -0.04em;
          background: linear-gradient(135deg, #6C63FF, #00E5C0);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: preLogoIn 0.8s cubic-bezier(0.34,1.56,0.64,1) forwards;
          opacity: 0;
        }

        @keyframes preLogoIn {
          from { opacity: 0; transform: scale(0.6) translateY(20px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }

        /* ── Name line ── */
        .pre-name {
          font-family: 'DM Mono', monospace;
          font-size: clamp(10px, 1.2vw, 13px);
          letter-spacing: 0.4em;
          text-transform: uppercase;
          color: rgba(240,238,252,0.4);
          animation: preFadeIn 0.6s ease 0.5s forwards;
          opacity: 0;
        }

        @keyframes preFadeIn {
          to { opacity: 1; }
        }

        /* ── Counter + bar row ── */
        .pre-bottom {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          width: min(320px, 80vw);
          animation: preFadeIn 0.6s ease 0.7s forwards;
          opacity: 0;
        }

        .pre-counter-row {
          display: flex;
          justify-content: space-between;
          width: 100%;
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.2em;
          color: rgba(240,238,252,0.25);
        }

        .pre-count {
          font-size: 11px;
          color: rgba(240,238,252,0.5);
          font-weight: 500;
          transition: none;
        }

        /* progress track */
        .pre-track {
          width: 100%;
          height: 1px;
          background: rgba(255,255,255,0.06);
          overflow: hidden;
        }

        .pre-fill {
          height: 100%;
          background: linear-gradient(90deg, #6C63FF, #00E5C0);
          transition: width 0.05s linear;
        }

        /* ── Tagline ── */
        .pre-tagline {
          font-family: 'DM Mono', monospace;
          font-size: clamp(9px, 1vw, 11px);
          letter-spacing: 0.35em;
          text-transform: uppercase;
          color: rgba(240,238,252,0.18);
          animation: preFadeIn 0.6s ease 1.0s forwards;
          opacity: 0;
          margin-top: 4px;
        }

        /* ── Diagonal texture lines on panels ── */
        .pre-panel::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: repeating-linear-gradient(
            -45deg,
            rgba(255,255,255,0.012) 0px,
            rgba(255,255,255,0.012) 1px,
            transparent 1px,
            transparent 24px
          );
        }

        /* ── Thin border between panels ── */
        .pre-panel.left::after {
          content: '';
          position: absolute;
          top: 0; bottom: 0; right: 0;
          width: 1px;
          background: linear-gradient(
            to bottom,
            transparent,
            rgba(108,99,255,0.3) 30%,
            rgba(0,229,192,0.3) 70%,
            transparent
          );
        }

        /* ── Accent corner marks ── */
        .pre-corner {
          position: absolute;
          width: 20px;
          height: 20px;
          opacity: 0.3;
          animation: preFadeIn 0.4s ease 0.3s forwards;
          opacity: 0;
        }

        .pre-corner.tl { top: 32px;  left: 32px;  border-top: 1px solid #6C63FF; border-left: 1px solid #6C63FF; }
        .pre-corner.tr { top: 32px;  right: 32px; border-top: 1px solid #00E5C0; border-right: 1px solid #00E5C0; }
        .pre-corner.bl { bottom: 32px; left: 32px;  border-bottom: 1px solid #6C63FF; border-left: 1px solid #6C63FF; }
        .pre-corner.br { bottom: 32px; right: 32px; border-bottom: 1px solid #00E5C0; border-right: 1px solid #00E5C0; }

        /* ── Phase 2 wipe flash ── */
        .pre-flash {
          position: absolute;
          inset: 0;
          background: rgba(108,99,255,0.04);
          opacity: 0;
          z-index: 2;
          pointer-events: none;
          transition: opacity 0.15s ease;
        }

        .pre-wrap.split .pre-flash {
          animation: flashOnce 0.25s ease forwards;
        }

        @keyframes flashOnce {
          0%   { opacity: 1; }
          100% { opacity: 0; }
        }
      `}</style>

      <div className={`pre-wrap${phase === 1 ? " split" : ""}`}>

        {/* Left panel */}
        <div className="pre-panel left" />

        {/* Right panel */}
        <div className="pre-panel right" />

        {/* Flash on split */}
        <div className="pre-flash" />

        {/* Corner accents */}
        <div className="pre-corner tl" />
        <div className="pre-corner tr" />
        <div className="pre-corner bl" />
        <div className="pre-corner br" />

        {/* Center content */}
        <div className="pre-center">

          <div className="pre-logo">BL.</div>
          <div className="pre-name">Bharat Lalwani</div>

          <div className="pre-bottom">
            <div className="pre-counter-row">
              <span>Portfolio 2026</span>
              <span className="pre-count">{String(count).padStart(3, "0")}</span>
            </div>
            <div className="pre-track">
              <div className="pre-fill" style={{ width: `${count}%` }} />
            </div>
          </div>

          <div className="pre-tagline">Full Stack · Web3 · Problem Solver</div>

        </div>

      </div>
    </>
  );
}