import business from "@/config/business";
import { SectionHeading } from "./Services";

export default function Faq() {
  return (
    <section className="py-20 sm:py-28 bg-bone border-y border-line">
      <div className="max-w-3xl mx-auto px-6">
        <SectionHeading eyebrow="Good to know" title="Questions, answered" />
        <div className="mt-12 border-t border-line">
          {business.faqs.map((f) => (
            <details key={f.q} className="group border-b border-line [&_summary]:list-none">
              <summary className="flex items-start justify-between gap-6 cursor-pointer py-5">
                <span className="font-display text-xl text-spruce">{f.q}</span>
                <span className="mt-1 w-7 h-7 rounded-full border border-spruce/30 flex items-center justify-center text-spruce transition-transform duration-300 group-open:rotate-45 flex-shrink-0">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" d="M7 1v12M1 7h12" />
                  </svg>
                </span>
              </summary>
              <p className="pb-5 -mt-1 text-[15px] text-muted leading-relaxed max-w-[60ch]">{f.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-8 text-[15px] text-muted">
          Still unsure? Ask {business.agentName} in the chat — bottom-right.
        </p>
      </div>
    </section>
  );
}
