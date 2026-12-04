import business from "@/config/business";

export default function WhyUs() {
  return (
    <section className="py-20 sm:py-28 bg-bone border-y border-line">
      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-16">
        <div className="lg:sticky lg:top-24 self-start">
          <p className="inline-flex items-center gap-2.5 text-sm text-mint-ink font-medium">
            <svg width="26" height="14" viewBox="0 0 26 14" fill="none" aria-hidden="true">
              <path d="M2 2 C 3 13, 23 13, 24 2" stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
            </svg>
            Why patients stay
          </p>
          <h2 className="mt-4 text-3xl sm:text-[2.6rem] leading-[1.08] text-spruce">
            Dentistry that finally feels calm
          </h2>
          <p className="mt-5 text-lg text-muted leading-relaxed max-w-[42ch]">
            We built {business.businessName} around the three things people say they wish every
            clinic had: comfort, speed, and a straight answer.
          </p>
          <a
            href="#book"
            className="mt-8 inline-flex items-center gap-2 text-[15px] font-semibold text-porcelain bg-spruce px-7 py-4 rounded-full transition-all hover:-translate-y-0.5 hover:bg-spruce-700"
          >
            Book your first visit
          </a>
        </div>

        <dl className="grid sm:grid-cols-2">
          {business.whyUs.map((w) => (
            <div key={w.title} className="border-t border-line pt-6 pb-8 sm:px-6 first:border-spruce/40">
              <span className="text-2xl" aria-hidden="true">{w.icon}</span>
              <dt className="mt-3 font-display text-xl text-spruce">{w.title}</dt>
              <dd className="mt-2 text-[15px] text-muted leading-relaxed">{w.desc}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
