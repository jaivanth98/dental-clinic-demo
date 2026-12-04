import business from "@/config/business";
import SmileArch from "./SmileArch";

export default function Hero() {
  const { hero, rating } = business;

  return (
    <section id="home" className="relative overflow-hidden">
      <div className="aurora" style={{ width: 620, height: 620, top: -160, right: -130, opacity: 0.14 }} aria-hidden="true" />
      <div className="relative max-w-6xl mx-auto px-6 pt-14 pb-20 lg:pt-20 grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-6 items-center">
        {/* Copy */}
        <div className="max-w-xl">
          <p className="reveal reveal-1 inline-flex items-center gap-2.5 text-sm text-mint-ink font-medium">
            <ArchGlyph />
            {hero.eyebrow}
          </p>

          <h1 className="reveal reveal-2 mt-5 text-[2.4rem] sm:text-[3.4rem] leading-[1.06] text-spruce [text-wrap:balance]">
            {hero.headline}
          </h1>

          <p className="reveal reveal-3 mt-6 text-lg text-muted leading-relaxed max-w-[52ch]">
            {hero.sub}
          </p>

          <div className="reveal reveal-4 mt-9 flex flex-wrap items-center gap-3">
            <a
              href={hero.primaryCta.href}
              className="inline-flex items-center gap-2 text-[15px] font-semibold text-porcelain bg-spruce px-7 py-4 rounded-full transition-all hover:-translate-y-0.5 hover:bg-spruce-700"
            >
              {hero.primaryCta.label}
            </a>
            <a
              href={hero.secondaryCta.href}
              className="inline-flex items-center gap-2 text-[15px] font-semibold text-spruce px-6 py-4 rounded-full border border-line bg-bone transition-all hover:-translate-y-0.5 hover:border-spruce/30"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.95.68l1.5 4.5a1 1 0 01-.5 1.2l-2.26 1.1a11 11 0 005.1 5.1l1.1-2.26a1 1 0 011.2-.5l4.5 1.5a1 1 0 01.68.95V19a2 2 0 01-2 2h-1C9.72 21 3 14.28 3 6V5z" />
              </svg>
              {hero.secondaryCta.label}
            </a>
          </div>

          <p className="reveal reveal-5 mt-8 text-sm text-muted">
            Rated <span className="font-semibold text-spruce">{rating.score}★</span> by{" "}
            {rating.count} patients in {business.addressLines[1].split(",")[0]}.
          </p>
        </div>

        {/* Signature visual */}
        <div className="relative">
          {hero.image ? (
            <div className="aspect-square rounded-[2rem] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={hero.image} alt={business.businessName} className="w-full h-full object-cover" />
            </div>
          ) : (
            <SmileArch className="w-full max-w-md mx-auto" />
          )}
        </div>
      </div>
    </section>
  );
}

function ArchGlyph() {
  return (
    <svg width="26" height="14" viewBox="0 0 26 14" fill="none" aria-hidden="true">
      <path d="M2 2 C 3 13, 23 13, 24 2" stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
    </svg>
  );
}
