import business from "@/config/business";
import CountUp from "./CountUp";

export default function TrustBar() {
  return (
    <section
      className="relative overflow-hidden text-porcelain"
      style={{
        background:
          "radial-gradient(110% 170% at 50% -45%, #16564a 0%, transparent 52%), var(--color-spruce)",
      }}
    >
      <div className="aurora" style={{ width: 460, height: 460, top: -250, right: -90, opacity: 0.16 }} />
      <div className="relative max-w-6xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 divide-y divide-x divide-white/10 sm:divide-y-0">
        {business.stats.map((s) => (
          <div key={s.label} className="px-4 py-5 md:py-2 text-center md:text-left">
            <CountUp
              value={s.value}
              className="font-display text-4xl sm:text-5xl text-mint tracking-tight"
            />
            <p className="mt-2 text-sm text-porcelain/60">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
