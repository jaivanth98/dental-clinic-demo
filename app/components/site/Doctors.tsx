import business from "@/config/business";

function initials(name: string) {
  return name
    .replace(/^Dr\.?\s+/i, "")
    .split(/\s+/)
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function Doctors() {
  return (
    <section id="doctors" className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2.5 text-sm text-mint-ink font-medium">
            <svg width="26" height="14" viewBox="0 0 26 14" fill="none" aria-hidden="true">
              <path d="M2 2 C 3 13, 23 13, 24 2" stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
            </svg>
            The people who&apos;ll look after you
          </p>
          <h2 className="mt-4 text-3xl sm:text-[2.6rem] leading-[1.08] text-spruce">
            A small team you&apos;ll get to know
          </h2>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {business.doctors.map((d) => (
            <article key={d.name}>
              <div className="relative aspect-[4/5] rounded-[1.5rem] overflow-hidden bg-bone border border-line flex items-center justify-center">
                {/* faint arch backdrop */}
                <svg viewBox="0 0 200 120" className="absolute bottom-0 w-full" fill="none" aria-hidden="true">
                  <path d="M10 20 C 20 150, 180 150, 190 20" stroke="var(--color-mint)" strokeOpacity="0.35" strokeWidth={3} />
                </svg>
                {d.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={d.photo} alt={d.name} className="absolute inset-0 w-full h-full object-cover" />
                ) : (
                  <span className="relative z-10 w-28 h-28 rounded-full bg-spruce text-porcelain flex items-center justify-center text-3xl font-display">
                    {initials(d.name)}
                  </span>
                )}
              </div>
              <h3 className="mt-5 font-display text-2xl text-spruce">{d.name}</h3>
              <p className="mt-1 text-[15px] font-semibold text-mint-ink">{d.role}</p>
              <p className="text-sm text-muted/80">{d.creds}</p>
              <p className="mt-3 text-[15px] text-muted leading-relaxed">{d.bio}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
