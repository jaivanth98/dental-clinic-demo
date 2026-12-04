"use client";

import { useEffect, useState, type ReactNode } from "react";
import business from "@/config/business";
import {
  ChatDemo,
  VoiceDemo,
  TranslateDemo,
  SentimentDemo,
  SummaryDemo,
  DraftDemo,
  VisionDemo,
  FaqDemo,
} from "./demos";

interface Feature {
  id: string;
  icon: string;
  title: string;
  tagline: string;
  badge: string;
  live: boolean;
  render: () => ReactNode;
}

const FEATURES: Feature[] = [
  { id: "chat", icon: "💬", title: "AI Live Chat", tagline: "Answers instantly from your knowledge base.", badge: "Live", live: true, render: () => <ChatDemo /> },
  { id: "voice", icon: "🎙️", title: "Voice Assistant", tagline: "Customers can just talk — it listens and speaks back.", badge: "Live", live: true, render: () => <VoiceDemo /> },
  { id: "translate", icon: "🌍", title: "Instant Translation", tagline: "Understand and reply in 30+ languages.", badge: "Live", live: true, render: () => <TranslateDemo /> },
  { id: "sentiment", icon: "❤️", title: "Sentiment & Intent", tagline: "Triage every message by mood and urgency.", badge: "Live", live: true, render: () => <SentimentDemo /> },
  { id: "summary", icon: "📝", title: "Conversation Summary", tagline: "Turn long threads into a quick recap.", badge: "Live", live: true, render: () => <SummaryDemo /> },
  { id: "draft", icon: "✍️", title: "Auto-Reply Drafting", tagline: "Turn a customer message into a ready reply.", badge: "Live", live: true, render: () => <DraftDemo /> },
  { id: "vision", icon: "📷", title: "Screenshot Understanding", tagline: "Customers send an image — it reads it.", badge: "Live", live: true, render: () => <VisionDemo /> },
  { id: "faq", icon: "📚", title: "FAQ from a URL", tagline: "Point it at a page, get a starter FAQ.", badge: "Live", live: true, render: () => <FaqDemo /> },
  {
    id: "handoff",
    icon: "🤝",
    title: "Smart Human Handoff",
    tagline: "Captures a lead when the bot can't help.",
    badge: "Built-in",
    live: false,
    render: () => (
      <div className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
        <p>
          When {business.agentName} hits a question it can’t answer from the knowledge base, it never
          dead-ends the customer. Instead it offers to connect them to a human and collects their
          name + email so your team can follow up.
        </p>
        <p className="text-slate-500 dark:text-slate-400">
          👉 See it live: open the chat widget in the corner and ask something off-topic (e.g. “Do
          you offer custom enterprise contracts?”). The lead-capture form appears right in the chat.
        </p>
      </div>
    ),
  },
];

export default function FeatureShowcase() {
  const [active, setActive] = useState<Feature | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="h-full flex flex-col items-center justify-center px-6 max-w-5xl mx-auto">
      <div className="text-center mb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-2">
          Real AI for customer care
        </h1>
        <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400">
          Click any card to try the actual feature — powered live by Claude.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 w-full">
        {FEATURES.map((f) => (
          <button
            key={f.id}
            onClick={() => setActive(f)}
            className="text-left bg-white dark:bg-slate-900 rounded-xl p-4 shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-md hover:-translate-y-0.5 transition-all group"
          >
            <div className="flex items-start justify-between">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center text-xl mb-3"
                style={{ background: business.primaryColor + "1f" }}
              >
                {f.icon}
              </div>
              <span
                className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                  f.live ? "text-white" : "bg-slate-500/15 text-slate-400"
                }`}
                style={f.live ? { background: business.primaryColor } : {}}
              >
                {f.live && <span className="inline-block w-1.5 h-1.5 rounded-full bg-white/90 mr-1 align-middle animate-pulse" />}
                {f.badge}
              </span>
            </div>
            <h3 className="font-semibold text-slate-900 dark:text-white text-sm mb-1 flex items-center gap-1">
              {f.title}
              <svg className="w-3.5 h-3.5 text-slate-300 dark:text-slate-600 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{f.tagline}</p>
          </button>
        ))}
      </div>

      {/* Modal */}
      {active && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setActive(null)} />
          <div className="relative w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl">
            <div className="sticky top-0 flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900">
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center text-xl"
                  style={{ background: business.primaryColor + "1f" }}
                >
                  {active.icon}
                </div>
                <div>
                  <h2 className="font-semibold text-slate-900 dark:text-white leading-none">{active.title}</h2>
                  <p className="text-xs text-slate-400 mt-1">{active.tagline}</p>
                </div>
              </div>
              <button
                onClick={() => setActive(null)}
                className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 p-1"
                aria-label="Close"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-5">{active.render()}</div>
          </div>
        </div>
      )}
    </div>
  );
}
