"use client";

import { useEffect, useRef, useState } from "react";

// The signature motif: a smile set inside a round dental mirror. The arch
// strokes itself on while a mint "polish" dot travels along it. One
// orchestrated load moment — honours prefers-reduced-motion.
export default function SmileArch({ className = "" }: { className?: string }) {
  const pathRef = useRef<SVGPathElement>(null);
  const [len, setLen] = useState(1000);
  const [drawn, setDrawn] = useState(false);
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const p = pathRef.current;
    if (!p) return;
    setLen(p.getTotalLength());

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setReduce(true);
      setDrawn(true);
      return;
    }
    const r1 = requestAnimationFrame(() => requestAnimationFrame(() => setDrawn(true)));
    return () => cancelAnimationFrame(r1);
  }, []);

  return (
    <svg viewBox="0 0 420 420" className={className} fill="none" role="img" aria-label="A bright, healthy smile">
      <defs>
        <radialGradient id="mintGlow" cx="50%" cy="46%" r="42%">
          <stop offset="0%" stopColor="var(--color-mint)" stopOpacity="0.55" />
          <stop offset="100%" stopColor="var(--color-mint)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sheen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* dental-mirror disc */}
      <circle cx="210" cy="210" r="198" fill="var(--color-bone)" stroke="var(--color-line)" strokeWidth="1.5" />
      <circle cx="210" cy="210" r="176" fill="none" stroke="var(--color-line)" strokeWidth="1" strokeDasharray="2 7" />
      <ellipse cx="210" cy="120" rx="150" ry="70" fill="url(#sheen)" opacity="0.5" />
      <ellipse cx="210" cy="225" rx="150" ry="110" fill="url(#mintGlow)" />

      {/* the smile */}
      <path
        ref={pathRef}
        id="smile-arch"
        d="M120 165 C 145 320, 275 320, 300 165"
        stroke="var(--color-spruce)"
        strokeWidth={7}
        strokeLinecap="round"
        style={{
          strokeDasharray: len,
          strokeDashoffset: drawn ? 0 : len,
          transition: reduce ? "none" : "stroke-dashoffset 1.5s var(--ease) .15s",
        }}
      />

      {/* mint polish dot */}
      {!reduce && (
        <circle r="8.5" fill="var(--color-mint)">
          <animateMotion dur="1.5s" begin="0.15s" fill="freeze" keyPoints="0;1" keyTimes="0;1" calcMode="linear">
            <mpath href="#smile-arch" />
          </animateMotion>
        </circle>
      )}

      {/* sparkles */}
      {[
        { x: 305, y: 120, d: "0s", s: 11 },
        { x: 132, y: 150, d: "1.1s", s: 8 },
      ].map((sp, i) => (
        <path
          key={i}
          className="sparkle"
          style={{ animationDelay: sp.d, transformOrigin: `${sp.x}px ${sp.y}px` }}
          d={`M${sp.x} ${sp.y - sp.s} C ${sp.x + sp.s * 0.18} ${sp.y - sp.s * 0.18}, ${sp.x + sp.s * 0.18} ${sp.y - sp.s * 0.18}, ${sp.x + sp.s} ${sp.y} C ${sp.x + sp.s * 0.18} ${sp.y + sp.s * 0.18}, ${sp.x + sp.s * 0.18} ${sp.y + sp.s * 0.18}, ${sp.x} ${sp.y + sp.s} C ${sp.x - sp.s * 0.18} ${sp.y + sp.s * 0.18}, ${sp.x - sp.s * 0.18} ${sp.y + sp.s * 0.18}, ${sp.x - sp.s} ${sp.y} C ${sp.x - sp.s * 0.18} ${sp.y - sp.s * 0.18}, ${sp.x - sp.s * 0.18} ${sp.y - sp.s * 0.18}, ${sp.x} ${sp.y - sp.s} Z`}
          fill="var(--color-mint-ink)"
        />
      ))}
    </svg>
  );
}
