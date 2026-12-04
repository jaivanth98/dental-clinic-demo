"use client";

import { useState } from "react";

interface Props {
  onSubmit: (name: string, email: string, question: string) => Promise<void>;
  captured?: boolean;
  primaryColor: string;
  title: string;
  subtitle: string;
}

export default function LeadForm({ onSubmit, captured, primaryColor, title, subtitle }: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [question, setQuestion] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (captured) {
    return (
      <div className="mx-1 rounded-xl bg-green-50 border border-green-200 px-4 py-3 text-sm text-green-700 flex items-center gap-2">
        <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
        </svg>
        Message sent! We'll be in touch soon.
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !question.trim()) return;
    setSubmitting(true);
    await onSubmit(name.trim(), email.trim(), question.trim());
    setSubmitting(false);
  };

  return (
    <div className="mx-1 rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
      <div className="px-4 py-3 border-b border-gray-100" style={{ background: primaryColor + "10" }}>
        <p className="font-semibold text-sm text-gray-800">{title}</p>
        <p className="text-xs text-gray-500 mt-0.5">{subtitle}</p>
      </div>
      <form onSubmit={handleSubmit} className="px-4 py-3 space-y-2.5">
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Your name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Jane Smith"
            required
            className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 bg-gray-50 focus:bg-white transition-all"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Email address</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="jane@example.com"
            required
            className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 bg-gray-50 focus:bg-white transition-all"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Your question</label>
          <textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="What would you like help with?"
            required
            rows={2}
            className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 bg-gray-50 focus:bg-white transition-all resize-none"
          />
        </div>
        <button
          type="submit"
          disabled={submitting || !name.trim() || !email.trim() || !question.trim()}
          className="w-full py-2 rounded-lg text-sm font-semibold text-white transition-all disabled:opacity-50 hover:opacity-90"
          style={{ background: primaryColor }}
        >
          {submitting ? "Sending…" : "Send message"}
        </button>
      </form>
    </div>
  );
}
