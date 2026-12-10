// ============================================================
//  DENTAL CLINIC DEMO KIT  —  config/business.ts
//  ------------------------------------------------------------
//  REBRAND FOR A NEW CLINIC IN UNDER 30 MINUTES.
//  Edit ONLY this file + config/knowledge.md (the chat brain).
//
//  >>> DUBAI DEMO (AED). "Lumina Dental Clinic" is a NEUTRAL
//      SAMPLE clinic — not a real business. Use it to show any
//      Dubai dental prospect what their site could look like,
//      then swap name/phone/address/prices for the real clinic.
//      BEFORE SENDING to a specific clinic: (1) change businessName,
//      logoText, phone, WhatsApp, email, address, mapQuery, (2) paste
//      2–3 of THEIR real Google reviews, (3) use their real "from"
//      prices if published (the AED figures below are indicative).
//      India preset saved at config/presets/akp.ts (+ akp.knowledge.md).
// ============================================================

const business = {
  // ---------- Core brand ----------
  businessName: "Lumina Dental Clinic",
  shortName: "Lumina",
  logoText: "LD", // 2–3 chars shown in the logo chip
  tagline: "Advanced, painless dentistry in {{city}}.",

  // ---------- Brand colours (any valid CSS colour) ----------
  primaryColor: "#0b2621", // spruce — buttons, chat header, solid fills
  accentColor: "#0e8f6e", // deep mint — accent text, highlights

  // ---------- Contact ----------
  phoneDisplay: "+971 4 123 4567", // PLACEHOLDER — replace with the clinic's number
  phoneHref: "tel:+97141234567",
  whatsappNumber: "97141234567", // country code + number, digits only (PLACEHOLDER)
  whatsappMessage: "Hi Lumina Dental, I'd like to book an appointment.",
  email: "hello@luminadental.ae", // PLACEHOLDER — replace with the clinic's email
  // Street address, shown in Contact + footer
  addressLines: ["Jumeirah Beach Road, Villa 12", "Jumeirah 1, Dubai"],
  city: "Dubai",
  // Google Maps embed — just change the q=... query to the clinic's address.
  mapQuery: "Jumeirah Beach Road, Dubai",

  // Opening hours (shown in Contact + chat knowledge)
  hours: [
    { days: "Mon – Sat", time: "9:00 AM – 9:00 PM" },
    { days: "Sunday", time: "10:00 AM – 6:00 PM" },
    { days: "Emergencies", time: "Call anytime" },
  ],

  // Small social proof line under the logo / in the hero
  rating: { score: "4.9", count: "320+" },

  // ---------- Hero ----------
  hero: {
    eyebrow: "Jumeirah, Dubai · Since 2012",
    headline: "Advanced dentistry that feels completely painless.",
    sub: "From implants and Invisalign to painless root canals — Lumina brings digital, spa-calm dentistry to Jumeirah. Book your visit online in under a minute.",
    primaryCta: { label: "Book an appointment", href: "#book" },
    secondaryCta: { label: "Call the clinic", href: "tel:+97141234567" },
    // Optional hero photo URL. Leave "" to use the built-in illustration.
    image: "",
  },

  // ---------- Trust stats (the strip under the hero) ----------
  stats: [
    { value: "12+", label: "Years in Dubai" },
    { value: "4.9★", label: "Google rating" },
    { value: "40+", label: "Nationalities treated" },
    { value: "Same day", label: "Emergency care" },
  ],

  // ---------- Services ----------
  // price is a short "from" line. AED figures below are INDICATIVE
  // sample ranges — replace with the clinic's real prices if published.
  services: [
    { icon: "🦾", name: "Dental Implants", desc: "All-on-4, zygoma and computer-guided implants — permanent, natural-looking teeth.", price: "From AED 4,000" },
    { icon: "😁", name: "Invisalign & Braces", desc: "Clear aligners and braces to straighten teeth beautifully, at any age.", price: "From AED 14,000" },
    { icon: "🩹", name: "Root Canal Treatment", desc: "Modern, single-sitting root canals — comfortable and nearly painless.", price: "From AED 1,200" },
    { icon: "✨", name: "Smile Design & Whitening", desc: "Digital smile design and in-clinic whitening for a confident smile.", price: "From AED 900" },
    { icon: "👑", name: "Crowns, Bridges & Fillings", desc: "Tooth-coloured fillings, crowns and bridges that look and feel natural.", price: "From AED 800" },
    { icon: "👶", name: "Kids' & Family Care", desc: "Gentle pediatric and family dentistry — the whole family, under one roof.", price: "From AED 250" },
  ],

  // ---------- Why choose us ----------
  whyUs: [
    { icon: "💻", title: "Digital dentistry", desc: "3D scans, digital smile design and computer-guided implants for precise, predictable results." },
    { icon: "😌", title: "Painless & gentle", desc: "Minimally invasive, conservative techniques that preserve your natural teeth." },
    { icon: "🌍", title: "For every patient", desc: "A multilingual team that has cared for patients from 40+ nationalities across Dubai." },
    { icon: "📍", title: "Right in Jumeirah", desc: "Easy to reach on Jumeirah Beach Road, open Monday to Saturday till 9:00 PM." },
  ],

  // ---------- Doctors / team ----------
  doctors: [
    { name: "Dr. Omar Haddad", role: "Clinical Director · Implantologist", creds: "Oral & Maxillofacial", bio: "Leads Lumina's implant programme, including all-on-4 and computer-guided placement, with a focus on calm, pain-free treatment.", photo: "" },
    { name: "Dr. Leila Rahman", role: "Orthodontist", creds: "Invisalign Diamond Provider", bio: "Specialist in Invisalign and braces, straightening smiles for teens and adults with discreet, modern aligners.", photo: "" },
  ],

  // ---------- Testimonials ----------
  // >>> PLACEHOLDERS — replace with 2–3 of the REAL clinic's Google reviews before sending.
  testimonials: [
    { name: "Paste a real Google review", location: "4.9★ on Google", rating: 5, text: "Placeholder — copy one of the clinic's real Google reviews here before sending. Reviews that mention painless treatment or implants convert best." },
    { name: "Add a second review", location: "from Google", rating: 5, text: "Placeholder — a short, specific review in the patient's own words works far better than a generic line." },
    { name: "Add a third review", location: "from Google", rating: 5, text: "Placeholder — three short reviews across different treatments (implants, Invisalign, cleaning) build the most trust." },
  ],

  // ---------- FAQ (shown on the page; the chat uses knowledge.md) ----------
  faqs: [
    { q: "Do you do dental implants and Invisalign?", a: "Yes — Lumina specialises in advanced implants (including all-on-4) and Invisalign clear aligners, with computer-guided planning for precision." },
    { q: "Does treatment hurt?", a: "We're known for painless, minimally invasive care using modern anaesthesia and digital techniques. Most patients are surprised how comfortable it is." },
    { q: "Where are you located?", a: "On Jumeirah Beach Road, Jumeirah 1, Dubai — open Monday to Saturday till 9:00 PM, and Sundays 10:00 AM to 6:00 PM." },
    { q: "How do I book an appointment?", a: "Use the booking form on this page, call us, or message us on WhatsApp — we'll confirm your slot quickly during clinic hours." },
  ],

  // ---------- Booking form ----------
  booking: {
    title: "Book your appointment",
    subtitle: "Pick a service and we'll confirm your slot within a few minutes during clinic hours.",
    services: [
      "Dental Implants consultation",
      "Invisalign / Braces consultation",
      "Root Canal",
      "Smile Design / Whitening",
      "Check-up & Cleaning",
      "Kids' / Family care",
      "Something else / Emergency",
    ],
  },

  // ---------- AI chat widget (the receptionist) ----------
  agentName: "Maya",
  agentRole: "Lumina Dental front desk",
  welcomeMessage:
    "Hi there! 👋 I'm Maya from Lumina Dental. I can help with appointments, implants, Invisalign, pricing, timings or directions — what can I do for you?",
  suggestedQuestions: [
    "How much are dental implants?",
    "Do you offer Invisalign?",
    "Can I book an appointment this week?",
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
