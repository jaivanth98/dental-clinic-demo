// ============================================================
// REBRAND IN UNDER 2 MINUTES
// Edit ONLY this file + config/knowledge.md to rebrand the demo
// for a brand-new client. Nothing else needs to change.
// ============================================================

const business = {
  // ---- Core brand ----
  businessName: "Kuralo",
  tagline: "AI customer support that answers in seconds.",
  subTagline:
    "Drop one widget on your site and let Kuralo handle the questions — trained on your docs, live 24/7.",

  // Brand colors — any valid CSS color (hex, hsl, rgb…)
  primaryColor: "#6366f1", // indigo — buttons, chat bubble, highlights
  accentColor: "#4338ca", // deep indigo — gradients, hover states

  // Initials shown in the logo chip (2–3 chars)
  logoText: "Ku",

  // ---- Homepage backdrop (kept intentionally minimal) ----
  // 2–3 small cards. Just enough to look real behind the chat.
  cards: [
    { icon: "⚡", title: "Answers instantly", desc: "Replies in seconds, 24/7 — no queues, no waiting on a human." },
    { icon: "📚", title: "Trained on your docs", desc: "Point it at your help center and it only answers from your content." },
    { icon: "🤝", title: "Hands off to humans", desc: "When it can't help, it captures the lead so your team can follow up." },
  ],

  // ---- Chat widget identity ----
  agentName: "Tara",
  agentRole: "Kuralo Support Agent",
  welcomeMessage:
    "Hey! 👋 I'm Tara, Kuralo's AI support agent. Ask me about pricing, setup, integrations, or how Kuralo works!",

  // Three clickable chips shown the moment the chat opens
  suggestedQuestions: [
    "How much does Kuralo cost?",
    "How long does setup take?",
    "What can I connect Kuralo to?",
  ],

  // ---- Lead-capture copy (shown when the bot needs a human) ----
  leadFormTitle: "Talk to the Kuralo team",
  leadFormSubtitle: "Leave your details and we'll get back to you within 1 business day.",
  humanHandoffLabel: "Talk to a human", // quick-action button in the composer

  // ---- Footer / widget branding ----
  poweredByLabel: "Powered by Kuralo",
};

export default business;
export type Business = typeof business;
