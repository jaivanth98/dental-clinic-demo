import business from "@/config/business";

function Stars({ n }: { n: number }) {
  return (
    <div className="flex gap-0.5 text-mint" aria-label={`${n} out of 5`}>
      {Array.from({ length: n }).map((_, i) => (
        <svg key={i} className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.05 2.93c.3-.92 1.6-.92 1.9 0l1.3 4.02a1 1 0 00.95.69h4.22c.97 0 1.37 1.24.59 1.81l-3.42 2.48a1 1 0 00-.36 1.12l1.3 4.02c.3.92-.75 1.69-1.54 1.12l-3.42-2.48a1 1 0 00-1.18 0l-3.42 2.48c-.78.57-1.83-.2-1.53-1.12l1.3-4.02a1 1 0 00-.36-1.12L1.74 9.45c-.78-.57-.38-1.81.59-1.81h4.22a1 1 0 00.95-.69l1.3-4.02z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [featured, ...rest] = business.testimonials;

  return (
    <section
      id="reviews"
      className="relative overflow-hidden text-porcelain py-20 sm:py-28"
      style={{
        background:
          "radial-gradient(70% 90% at 82% 8%, #16564a40 0%, transparent 55%), linear-gradient(180deg, #0c2b25 0%, var(--color-spruce) 100%)",
      }}
    >
      {/* arch watermark — the motif at architectural scale */}
      <svg
        className="absolute -bottom-28 -left-24 w-[70%] max-w-3xl pointer-events-none"
        viewBox="0 0 600 360"
        fill="none"
        aria-hidden="true"
      >
        <path d="M30 40 C 90 470, 510 470, 570 40" stroke="var(--color-mint)" strokeOpacity="0.1" strokeWidth="2.5" />
        <path d="M100 40 C 150 400, 450 400, 500 40" stroke="var(--color-mint)" strokeOpacity="0.07" strokeWidth="2" />
      </svg>
      <div className="aurora" style={{ width: 520, height: 520, top: -200, right: -140, opacity: 0.12 }} />

      <div className="relative max-w-5xl mx-auto px-6">
        <p className="inline-flex items-center gap-2.5 text-sm text-mint font-medium">
          <svg width="26" height="14" viewBox="0 0 26 14" fill="none" aria-hidden="true">
            <path d="M2 2 C 3 13, 23 13, 24 2" stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
          </svg>
          In their words
        </p>

        {/* Featured */}
        <figure className="mt-8">
          <Stars n={featured.rating} />
          <blockquote className="mt-5 font-display text-2xl sm:text-4xl leading-[1.3] text-porcelain">
            “{featured.text}”
          </blockquote>
          <figcaption className="mt-6 text-porcelain/70">
            <span className="font-semibold text-porcelain">{featured.name}</span> · {featured.location}
          </figcaption>
        </figure>

        {/* Supporting */}
        <div className="mt-14 grid sm:grid-cols-2 gap-10 border-t border-white/10 pt-12">
          {rest.map((t) => (
            <figure key={t.name}>
              <Stars n={t.rating} />
              <blockquote className="mt-4 text-[15px] leading-relaxed text-porcelain/85">
                “{t.text}”
              </blockquote>
              <figcaption className="mt-4 text-sm text-porcelain/60">
                <span className="font-semibold text-porcelain/90">{t.name}</span> · {t.location}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
