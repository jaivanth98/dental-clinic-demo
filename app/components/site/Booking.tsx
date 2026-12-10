"use client";

import { useState } from "react";
import business from "@/config/business";

export default function Booking() {
  const { booking } = business;
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: booking.services[0],
    date: "",
    note: "",
  });

  const update =
    (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || sending) return;
    setSending(true);
    try {
      await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    } catch {
      /* demo: still confirm */
    }
    setSending(false);
    setSubmitted(true);
  };

  const field =
    "w-full rounded-xl border border-line bg-porcelain px-4 py-3 text-[15px] text-spruce outline-none focus:border-mint-ink focus:bg-bone transition-colors";

  return (
    <section id="book" className="relative overflow-hidden py-20 sm:py-28">
      <div className="aurora" style={{ width: 520, height: 520, bottom: -200, left: -140, opacity: 0.12 }} aria-hidden="true" />
      <div className="relative max-w-5xl mx-auto px-6">
        <div className="grid md:grid-cols-5 rounded-[2rem] overflow-hidden border border-line bg-bone shadow-[0_30px_80px_-40px_rgba(11,38,33,0.35)]">
          {/* Left */}
          <div
            className="relative overflow-hidden md:col-span-2 text-porcelain p-9 flex flex-col justify-between"
            style={{
              background:
                "radial-gradient(90% 70% at 20% 0%, #17564a 0%, transparent 60%), var(--color-spruce)",
            }}
          >
            <svg className="absolute -bottom-16 -right-10 w-64 pointer-events-none" viewBox="0 0 300 200" fill="none" aria-hidden="true">
              <path d="M20 20 C 50 230, 250 230, 280 20" stroke="var(--color-mint)" strokeOpacity="0.14" strokeWidth="2.5" />
            </svg>
            <div>
              <h2 className="font-display text-3xl leading-tight">{booking.title}</h2>
              <p className="mt-4 text-porcelain/75 leading-relaxed">{booking.subtitle}</p>
            </div>
            <ul className="mt-10 space-y-3 text-[15px] text-porcelain/90">
              {["Free first consultation", "0% payment plans available", "Same-day emergency slots"].map(
                (t) => (
                  <li key={t} className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-mint flex-shrink-0" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4 10.5l4 4 8-9" />
                    </svg>
                    {t}
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Form */}
          <div className="md:col-span-3 p-9">
            {submitted ? (
              <div className="h-full min-h-[320px] flex flex-col items-center justify-center text-center">
                <span className="w-16 h-16 rounded-full bg-spruce text-mint flex items-center justify-center">
                  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <h3 className="mt-5 font-display text-2xl text-spruce">Request received</h3>
                <p className="mt-2 text-muted max-w-sm">
                  Thanks {form.name.split(" ")[0]} — our front desk will call {form.phone} to confirm
                  your {form.service.toLowerCase()} slot.
                </p>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <Labelled label="Full name">
                    <input required value={form.name} onChange={update("name")} className={field} placeholder="Your name" />
                  </Labelled>
                  <Labelled label="Phone">
                    <input required value={form.phone} onChange={update("phone")} className={field} placeholder="+91…" />
                  </Labelled>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Labelled label="Service">
                    <select value={form.service} onChange={update("service")} className={field}>
                      {booking.services.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </Labelled>
                  <Labelled label="Preferred date">
                    <input type="date" value={form.date} onChange={update("date")} className={field} />
                  </Labelled>
                </div>
                <Labelled label="Anything we should know?">
                  <textarea value={form.note} onChange={update("note")} rows={2} className={field} placeholder="Optional" />
                </Labelled>
                <button
                  type="submit"
                  disabled={sending}
                  className="w-full text-[15px] font-semibold text-porcelain bg-spruce py-4 rounded-full transition-all hover:bg-spruce-700 disabled:opacity-60"
                >
                  {sending ? "Sending…" : "Request appointment"}
                </button>
                <p className="text-sm text-center text-muted">
                  Prefer to talk? Call {business.phoneDisplay}.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Labelled({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-spruce mb-1.5">{label}</span>
      {children}
    </label>
  );
}
