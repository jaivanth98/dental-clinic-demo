import business from "@/config/business";

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-28">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeading
          eyebrow="What we do"
          title="Complete care for every smile"
          sub="From a routine clean to implants and orthodontics — modern treatments, gentle hands, and a price you hear before we start."
        />

        <ul className="mt-14 border-t border-line">
          {business.services.map((s) => (
            <li
              key={s.name}
              className="group grid grid-cols-[auto_1fr_auto] items-center gap-5 sm:gap-8 border-b border-line py-7 px-3 -mx-3 rounded-2xl transition-colors hover:bg-bone"
            >
              <span className="text-2xl w-10 text-center" aria-hidden="true">
                {s.icon}
              </span>
              <div>
                <h3 className="font-display text-xl sm:text-2xl text-spruce">{s.name}</h3>
                <p className="mt-1 text-[15px] text-muted leading-relaxed max-w-[48ch]">{s.desc}</p>
              </div>
              {s.price && (
                <span className="justify-self-end text-right text-[15px] font-semibold text-spruce whitespace-nowrap group-hover:text-mint-ink transition-colors">
                  {s.price}
                </span>
              )}
            </li>
          ))}
        </ul>

        <p className="mt-6 text-sm text-muted">
          Starting prices. We confirm the exact cost after a free assessment — no surprises.
        </p>
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  sub,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  align?: "left" | "center";
}) {
  const center = align === "center";
  return (
    <div className={center ? "max-w-2xl mx-auto text-center" : "max-w-2xl"}>
      <p
        className={`inline-flex items-center gap-2.5 text-sm text-mint-ink font-medium ${
          center ? "justify-center" : ""
        }`}
      >
        <svg width="26" height="14" viewBox="0 0 26 14" fill="none" aria-hidden="true">
          <path d="M2 2 C 3 13, 23 13, 24 2" stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
        </svg>
        {eyebrow}
      </p>
      <h2 className="mt-4 text-3xl sm:text-[2.6rem] leading-[1.08] text-spruce">{title}</h2>
      {sub && <p className="mt-5 text-lg text-muted leading-relaxed">{sub}</p>}
    </div>
  );
}
