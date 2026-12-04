"use client";

import { useEffect, useRef, useState } from "react";

// Counts a numeric value up once, when it scrolls into view. Non-numeric
// values (e.g. "Same day") render as-is. Reduced motion → final value.
export default function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const match = value.match(/^([\d.,]+)(.*)$/);

  const target = match ? parseFloat(match[1].replace(/,/g, "")) : 0;
  const suffix = match ? match[2] : "";
  const decimals = match && match[1].includes(".") ? match[1].split(".")[1].length : 0;
  const grouped = match ? match[1].includes(",") : false;

  const [n, setN] = useState(0);
  const done = useRef(false);

  useEffect(() => {
    if (!match) return;
    const el = ref.current;
    if (!el) return;

    const format = (v: number) => {
      const fixed = v.toFixed(decimals);
      if (!grouped) return fixed;
      const [int, dec] = fixed.split(".");
      const withCommas = int.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      return dec ? `${withCommas}.${dec}` : withCommas;
    };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const run = () => {
      if (done.current) return;
      done.current = true;
      if (reduce) {
        setN(target);
        return;
      }
      const dur = 1400;
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        setN(target * eased);
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && run()),
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!match) return <span className={className}>{value}</span>;

  const format = (v: number) => {
    const fixed = v.toFixed(decimals);
    if (!grouped) return fixed;
    const [int, dec] = fixed.split(".");
    const withCommas = int.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return dec ? `${withCommas}.${dec}` : withCommas;
  };

  return (
    <span ref={ref} className={className}>
      {format(n)}
      {suffix}
    </span>
  );
}
