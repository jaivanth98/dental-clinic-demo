// ============================================================
//  DENTAL CLINIC DEMO KIT  —  config/business.ts
//  ------------------------------------------------------------
//  REBRAND FOR A NEW CLINIC IN UNDER 30 MINUTES.
//  Edit ONLY this file + config/knowledge.md (the chat brain).
//  Nothing in app/ needs to change.
//
//  To keep a previous demo, copy this file into
//  config/presets/<name>.ts first. (Kuralo's old config is
//  already saved in config/presets/kuralo.ts.)
// ============================================================

const business = {
  // ---------- Core brand ----------
  businessName: "BrightSmile Dental",
  shortName: "BrightSmile",
  logoText: "BS", // 2–3 chars shown in the logo chip
  tagline: "Gentle, modern dentistry in {{city}}.",

  // ---------- Brand colours (any valid CSS colour) ----------
  primaryColor: "#0b2621", // spruce — buttons, chat header, solid fills
  accentColor: "#0e8f6e", // deep mint — accent text, highlights

  // ---------- Contact ----------
  phoneDisplay: "+91 98765 43210",
  phoneHref: "tel:+919876543210",
  whatsappNumber: "919876543210", // country code + number, digits only
  whatsappMessage: "Hi BrightSmile Dental, I'd like to book an appointment.",
  email: "hello@brightsmiledental.in",
  // Street address, shown in Contact + footer
  addressLines: ["No. 24, 100 Feet Road", "Indiranagar, Bengaluru 560038"],
  city: "Bengaluru",
  // Google Maps embed — just change the q=... query to the clinic's address.
  // (No API key needed; works in an <iframe>.)
  mapQuery: "BrightSmile Dental, Indiranagar, Bengaluru",

  // Opening hours (shown in Contact + chat knowledge)
  hours: [
    { days: "Mon – Fri", time: "9:00 AM – 8:00 PM" },
    { days: "Saturday", time: "9:00 AM – 6:00 PM" },
    { days: "Sunday", time: "Closed (emergencies only)" },
  ],

  // Small social proof line under the logo / in the hero
  rating: { score: "4.9", count: "320+" },

  // ---------- Hero ----------
  hero: {
    eyebrow: "Now accepting new patients",
    headline: "A healthier, brighter smile starts here.",
    sub: "Painless check-ups, same-day appointments and honest advice — from a team that treats you like family. Book online in under a minute.",
    primaryCta: { label: "Book an appointment", href: "#book" },
    secondaryCta: { label: "Call the clinic", href: "tel:+919876543210" },
    // Optional hero photo URL. Leave "" to use the built-in illustration.
    image: "",
  },

  // ---------- Trust stats (the strip under the hero) ----------
  stats: [
    { value: "15,000+", label: "Smiles cared for" },
    { value: "4.9★", label: "Google rating" },
    { value: "20+", label: "Years of experience" },
    { value: "Same day", label: "Emergency slots" },
  ],

  // ---------- Services ----------
  // icon is any emoji; price is a short "from" line (optional).
  services: [
    { icon: "🦷", name: "Dental Check-up & Cleaning", desc: "A thorough exam, scaling and polishing to keep your teeth and gums healthy.", price: "from ₹500" },
    { icon: "✨", name: "Teeth Whitening", desc: "Safe, in-clinic whitening for a noticeably brighter smile in a single visit.", price: "from ₹6,000" },
    { icon: "🪥", name: "Braces & Aligners", desc: "Metal, ceramic and clear aligners to straighten teeth at any age.", price: "from ₹25,000" },
    { icon: "🦾", name: "Dental Implants", desc: "Permanent, natural-looking replacements for missing teeth.", price: "from ₹22,000" },
    { icon: "🩹", name: "Root Canal Treatment", desc: "Modern, single-sitting root canals — comfortable and nearly painless.", price: "from ₹4,500" },
    { icon: "👶", name: "Kids' Dentistry", desc: "Gentle, friendly care that helps children build healthy habits for life.", price: "from ₹400" },
  ],

  // ---------- Why choose us ----------
  whyUs: [
    { icon: "😌", title: "Painless, gentle care", desc: "Modern techniques and sedation options mean most visits are completely comfortable." },
    { icon: "⏱️", title: "Same-day appointments", desc: "In pain today? Call us — we keep emergency slots open every single day." },
    { icon: "💬", title: "Honest, upfront pricing", desc: "You'll always know the cost before we start. No surprises, no upselling." },
    { icon: "🧼", title: "Strict hygiene & sterilisation", desc: "Hospital-grade sterilisation and single-use kits on every patient, every time." },
  ],

  // ---------- Doctors / team ----------
  // Add a photo URL to show a real photo; leave "" for an initials avatar.
  doctors: [
    { name: "Dr. Ananya Rao", role: "Chief Dental Surgeon", creds: "BDS, MDS (Prosthodontics)", bio: "20+ years restoring smiles, with a special focus on implants and full-mouth rehabilitation.", photo: "" },
    { name: "Dr. Vikram Shetty", role: "Orthodontist", creds: "BDS, MDS (Orthodontics)", bio: "Braces and clear-aligner specialist who has straightened thousands of smiles across all ages.", photo: "" },
    { name: "Dr. Meera Nair", role: "Endodontist & Pediatric Dentist", creds: "BDS, MDS (Endodontics)", bio: "Known for painless root canals and a calm, friendly way with anxious patients and children.", photo: "" },
  ],

  // ---------- Testimonials ----------
  testimonials: [
    { name: "Priya Menon", location: "Indiranagar", rating: 5, text: "I used to dread the dentist. The team here is so gentle and patient — my root canal was genuinely painless. Highly recommend!" },
    { name: "Rahul Verma", location: "Koramangala", rating: 5, text: "Booked online in the morning and got an emergency slot the same afternoon. Clean, modern clinic and very honest about pricing." },
    { name: "Sana Kapoor", location: "HSR Layout", rating: 5, text: "Took my 6-year-old here and she actually enjoyed it. Dr. Meera is amazing with kids. We've found our family dentist." },
  ],

  // ---------- FAQ (shown on the page; the chat uses knowledge.md) ----------
  faqs: [
    { q: "Do I need an appointment, or can I walk in?", a: "Both work! You can book online or by phone, and we also keep same-day slots open for emergencies and walk-ins." },
    { q: "Does a root canal hurt?", a: "With modern anaesthesia and single-sitting techniques, most patients feel little to nothing. We'll make sure you're comfortable throughout." },
    { q: "Do you offer EMI or payment plans?", a: "Yes — for treatments like implants, braces and aligners we offer no-cost EMI options. Ask us at your visit." },
    { q: "Is the clinic open on weekends?", a: "We're open Monday to Saturday, and available for emergencies on Sunday. See our hours in the Contact section." },
  ],

  // ---------- Booking form ----------
  booking: {
    title: "Book your appointment",
    subtitle: "Pick a service and we'll confirm your slot within a few minutes during clinic hours.",
    // Service options in the dropdown
    services: [
      "Check-up & Cleaning",
      "Teeth Whitening",
      "Braces / Aligners consultation",
      "Dental Implants consultation",
      "Root Canal",
      "Kids' Dentistry",
      "Something else / Emergency",
    ],
  },

  // ---------- AI chat widget (the receptionist) ----------
  agentName: "Priya",
  agentRole: "BrightSmile front desk",
  welcomeMessage:
    "Hi! 👋 I'm Priya from BrightSmile Dental. I can help with appointments, treatments, prices or timings — what can I do for you?",
  suggestedQuestions: [
    "How much is a cleaning?",
    "Do you have slots this week?",
    "Is a root canal painful?",
  ],
  autoOpenChatMs: 0, // auto-open the chat this many ms after load (0 = never; keeps the hero clear)

  // Lead-capture copy (shown when the bot hands off to a human)
  leadFormTitle: "Leave your details",
  leadFormSubtitle: "Our front desk will call you back shortly during clinic hours.",
  humanHandoffLabel: "Talk to the front desk",

  // ---------- Footer ----------
  poweredByLabel: "Built by Jaivanth",
};

export default business;
export type Business = typeof business;
