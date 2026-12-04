// ============================================================
//  DENTAL CLINIC DEMO KIT  —  config/business.ts
//  ------------------------------------------------------------
//  REBRAND FOR A NEW CLINIC IN UNDER 30 MINUTES.
//  Edit ONLY this file + config/knowledge.md (the chat brain).
//  Nothing in app/ needs to change.
//
//  To keep a previous demo, copy this file into
//  config/presets/<name>.ts first.
//  Saved presets: config/presets/brightsmile.ts, kuralo.ts
//
//  >>> THIS IS A FICTIONAL SAMPLE (Kaveri Dental Care, Trichy)
//      built to show what a personalised prospect demo looks
//      like. Swap in a real clinic's details before sending.
// ============================================================

const business = {
  // ---------- Core brand ----------
  businessName: "Kaveri Dental Care",
  shortName: "Kaveri",
  logoText: "KD", // 2–3 chars shown in the logo chip
  tagline: "Gentle, modern dentistry in {{city}}.",

  // ---------- Brand colours (any valid CSS colour) ----------
  primaryColor: "#0b2621", // spruce — buttons, chat header, solid fills
  accentColor: "#0e8f6e", // deep mint — accent text, highlights

  // ---------- Contact ----------
  phoneDisplay: "+91 90470 12345", // PLACEHOLDER — swap for the real number
  phoneHref: "tel:+919047012345",
  whatsappNumber: "919047012345", // country code + number, digits only
  whatsappMessage: "Hi Kaveri Dental Care, I'd like to book an appointment.",
  email: "frontdesk@kaveridental.in",
  // Street address, shown in Contact + footer
  addressLines: ["12, 10th Cross West", "Thillai Nagar, Tiruchirappalli 620018"],
  city: "Trichy",
  // Google Maps embed — just change the q=... query to the clinic's address.
  // (No API key needed; works in an <iframe>.)
  mapQuery: "Thillai Nagar, Tiruchirappalli, Tamil Nadu",

  // Opening hours (shown in Contact + chat knowledge)
  hours: [
    { days: "Mon – Sat", time: "9:30 AM – 9:00 PM" },
    { days: "Sunday", time: "10:00 AM – 1:00 PM" },
    { days: "Emergencies", time: "Call anytime" },
  ],

  // Small social proof line under the logo / in the hero
  rating: { score: "4.8", count: "180+" },

  // ---------- Hero ----------
  hero: {
    eyebrow: "Now accepting new patients in Thillai Nagar",
    headline: "Trichy's gentle choice for a healthier smile.",
    sub: "Painless check-ups, same-day appointments and honest, upfront pricing — from a Thillai Nagar team that treats you like family. Book online in under a minute.",
    primaryCta: { label: "Book an appointment", href: "#book" },
    secondaryCta: { label: "Call the clinic", href: "tel:+919047012345" },
    // Optional hero photo URL. Leave "" to use the built-in illustration.
    image: "",
  },

  // ---------- Trust stats (the strip under the hero) ----------
  stats: [
    { value: "12,000+", label: "Smiles cared for" },
    { value: "4.8★", label: "Google rating" },
    { value: "15+", label: "Years in Trichy" },
    { value: "Same day", label: "Emergency slots" },
  ],

  // ---------- Services ----------
  // icon is any emoji; price is a short "from" line (optional).
  services: [
    { icon: "🦷", name: "Dental Check-up & Cleaning", desc: "A thorough exam, scaling and polishing to keep your teeth and gums healthy.", price: "from ₹400" },
    { icon: "✨", name: "Teeth Whitening", desc: "Safe, in-clinic whitening for a noticeably brighter smile in a single visit.", price: "from ₹5,000" },
    { icon: "🪥", name: "Braces & Aligners", desc: "Metal, ceramic and clear aligners to straighten teeth at any age.", price: "from ₹22,000" },
    { icon: "🦾", name: "Dental Implants", desc: "Permanent, natural-looking replacements for missing teeth.", price: "from ₹20,000" },
    { icon: "🩹", name: "Root Canal Treatment", desc: "Modern, single-sitting root canals — comfortable and nearly painless.", price: "from ₹3,500" },
    { icon: "👶", name: "Kids' Dentistry", desc: "Gentle, friendly care that helps children build healthy habits for life.", price: "from ₹300" },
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
    { name: "Dr. Senthil Kumar", role: "Chief Dental Surgeon", creds: "BDS, MDS (Prosthodontics)", bio: "15+ years restoring smiles in Trichy, with a special focus on implants and full-mouth rehabilitation.", photo: "" },
    { name: "Dr. Priya Lakshmi", role: "Orthodontist", creds: "BDS, MDS (Orthodontics)", bio: "Braces and clear-aligner specialist who has straightened smiles for patients of every age.", photo: "" },
    { name: "Dr. Arun Prakash", role: "Endodontist & Pediatric Dentist", creds: "BDS, MDS (Endodontics)", bio: "Known for painless root canals and a calm, friendly way with anxious patients and children.", photo: "" },
  ],

  // ---------- Testimonials ----------
  testimonials: [
    { name: "Deepa Ramesh", location: "Srirangam", rating: 5, text: "I used to dread the dentist. The team here is so gentle — my root canal was genuinely painless. The best clinic in Trichy I've been to." },
    { name: "Mohammed Ashraf", location: "Cantonment", rating: 5, text: "Booked online in the morning and got a same-day slot. Clean, modern clinic and very honest about the pricing before starting." },
    { name: "Kavitha Sundar", location: "K.K. Nagar", rating: 5, text: "Took my 7-year-old here and she actually enjoyed it. Dr. Arun is wonderful with kids. We've found our family dentist." },
  ],

  // ---------- FAQ (shown on the page; the chat uses knowledge.md) ----------
  faqs: [
    { q: "Do I need an appointment, or can I walk in?", a: "Both work! You can book online or by phone, and we also keep same-day slots open for emergencies and walk-ins." },
    { q: "Does a root canal hurt?", a: "With modern anaesthesia and single-sitting techniques, most patients feel little to nothing. We'll make sure you're comfortable throughout." },
    { q: "Do you offer EMI or payment plans?", a: "Yes — for treatments like implants, braces and aligners we offer no-cost EMI options. Ask us at your visit." },
    { q: "Are you open on Sundays?", a: "We're open Monday to Saturday till 9 PM, Sunday mornings 10 AM–1 PM, and reachable for emergencies anytime. See our hours in the Contact section." },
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
  agentName: "Divya",
  agentRole: "Kaveri front desk",
  welcomeMessage:
    "Vanakkam! 👋 I'm Divya from Kaveri Dental Care. I can help with appointments, treatments, prices or timings — what can I do for you?",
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
