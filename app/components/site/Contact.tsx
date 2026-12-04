import business from "@/config/business";

export default function Contact() {
  const { hours, addressLines, phoneDisplay, phoneHref, email, mapQuery } = business;
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&z=15&output=embed`;

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-stretch">
        <div>
          <p className="inline-flex items-center gap-2.5 text-sm text-mint-ink font-medium">
            <svg width="26" height="14" viewBox="0 0 26 14" fill="none" aria-hidden="true">
              <path d="M2 2 C 3 13, 23 13, 24 2" stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
            </svg>
            Come say hello
          </p>
          <h2 className="mt-4 text-3xl sm:text-[2.6rem] leading-[1.08] text-spruce">
            Find us in {business.city}
          </h2>

          <dl className="mt-10 divide-y divide-line border-y border-line">
            <Row label="Address">
              {addressLines.map((l) => (
                <span key={l} className="block">{l}</span>
              ))}
            </Row>
            <Row label="Phone & WhatsApp">
              <a href={phoneHref} className="hover:text-mint-ink transition-colors">{phoneDisplay}</a>
            </Row>
            <Row label="Email">
              <a href={`mailto:${email}`} className="hover:text-mint-ink transition-colors">{email}</a>
            </Row>
            <Row label="Hours">
              <ul className="space-y-1">
                {hours.map((h) => (
                  <li key={h.days} className="flex justify-between gap-6 max-w-xs">
                    <span>{h.days}</span>
                    <span className="font-medium text-spruce">{h.time}</span>
                  </li>
                ))}
              </ul>
            </Row>
          </dl>

          <a
            href="#book"
            className="mt-9 inline-flex items-center gap-2 text-[15px] font-semibold text-porcelain bg-spruce px-7 py-4 rounded-full transition-all hover:-translate-y-0.5 hover:bg-spruce-700"
          >
            Book an appointment
          </a>
        </div>

        <div className="rounded-[2rem] overflow-hidden border border-line min-h-[360px] bg-bone">
          <iframe
            title="Clinic location map"
            src={mapSrc}
            className="w-full h-full min-h-[360px] grayscale-[0.2]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[7rem_1fr] sm:grid-cols-[9rem_1fr] gap-4 py-5">
      <dt className="text-sm font-medium text-muted">{label}</dt>
      <dd className="text-[15px] text-spruce leading-relaxed">{children}</dd>
    </div>
  );
}
