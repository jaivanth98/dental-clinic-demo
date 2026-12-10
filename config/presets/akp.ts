// ============================================================
//  PRESET: AKP Dental (Manapparai + Trichy, India) — ₹ / +91
//  ------------------------------------------------------------
//  Real Indian prospect demo. To use it, copy this file's
//  `business` object back into config/business.ts and restore
//  config/presets/akp.knowledge.md into config/knowledge.md.
// ============================================================

const business = {
  // ---------- Core brand ----------
  businessName: "AKP Dental",
  shortName: "AKP",
  logoText: "AKP", // 2–3 chars shown in the logo chip
  tagline: "Advanced, painless dentistry in Manapparai & Trichy.",

  // ---------- Brand colours (any valid CSS colour) ----------
  primaryColor: "#0b2621", // spruce — buttons, chat header, solid fills
  accentColor: "#0e8f6e", // deep mint — accent text, highlights

  // ---------- Contact ----------
  phoneDisplay: "+91 92444 00820", // Manapparai mobile (from akpdental.com)
  phoneHref: "tel:+919244400820",
  whatsappNumber: "919244400820", // country code + number, digits only
  whatsappMessage: "Hi AKP Dental, I'd like to book an appointment.",
  email: "info@akpdental.com", // VERIFY — guessed from their domain
  // Street address, shown in Contact + footer
  addressLines: ["57/6, Madurai Road (above Indian Bank)", "Manapparai 621306"],
  city: "Manapparai",
  // Google Maps embed — just change the q=... query to the clinic's address.
  mapQuery: "AKP Dental, Madurai Road, Manapparai",

  // Opening hours (shown in Contact + chat knowledge)
  hours: [
    { days: "Mon – Sat", time: "9:00 AM – 8:30 PM" },
    { days: "Sunday", time: "Consultation by appointment" },
    { days: "Emergencies", time: "Call anytime" },
  ],

  // Small social proof line under the logo / in the hero
  rating: { score: "4.8", count: "180+" },

  // ---------- Hero ----------
  hero: {
    eyebrow: "Manapparai & Trichy · Since 2001",
    headline: "Advanced dentistry that feels completely painless.",
    sub: "From implants and Invisalign to painless root canals — AKP Dental brings Trichy's first digital-dentistry experience to Manapparai. Book your visit online in under a minute.",
    primaryCta: { label: "Book an appointment", href: "#book" },
    secondaryCta: { label: "Call the clinic", href: "tel:+919244400820" },
    // Optional hero photo URL. Leave "" to use the built-in illustration.
    image: "",
  },

  // ---------- Trust stats (the strip under the hero) ----------
  stats: [
    { value: "20+", label: "Years of experience" },
    { value: "4.8★", label: "Google rating" },
    { value: "2", label: "Clinics: Manapparai & Trichy" },
    { value: "Same day", label: "Emergency care" },
  ],

  // ---------- Services ----------
  services: [
    { icon: "🦾", name: "Dental Implants", desc: "All-on-4, zygoma and computer-guided implants — permanent, natural-looking teeth.", price: "" },
    { icon: "😁", name: "Invisalign & Braces", desc: "Clear aligners and braces to straighten teeth beautifully, at any age.", price: "" },
    { icon: "🩹", name: "Root Canal Treatment", desc: "Modern, single-sitting root canals — comfortable and nearly painless.", price: "" },
    { icon: "✨", name: "Smile Design & Whitening", desc: "Digital smile design and in-clinic whitening for a confident smile.", price: "" },
    { icon: "👑", name: "Crowns, Bridges & Fillings", desc: "Tooth-coloured fillings, crowns and bridges that look and feel natural.", price: "" },
    { icon: "👶", name: "Kids' & Senior Care", desc: "Gentle pediatric and geriatric dentistry — the whole family, under one roof.", price: "" },
  ],

  // ---------- Why choose us ----------
  whyUs: [
    { icon: "💻", title: "Digital dentistry", desc: "The first clinic in Trichy to go fully digital — 3D scans and guided, precise treatment." },
    { icon: "😌", title: "Painless & gentle", desc: "Minimally invasive, conservative techniques that preserve your natural teeth." },
    { icon: "🏆", title: "20+ years, 4.8★", desc: "A trusted name since 2001, with a specialist for every treatment." },
    { icon: "📍", title: "Two clinics near you", desc: "Manapparai and Trichy (Anna Nagar), open Monday to Saturday till 8:30 PM." },
  ],

  // ---------- Doctors / team ----------
  doctors: [
    { name: "Dr. K. Madhu", role: "Founder · Oral & Maxillofacial Surgeon", creds: "Implantologist", bio: "Leads AKP Dental since 2001. An accomplished oral & maxillofacial surgeon and implantologist, known for advanced implant work including all-on-4 and zygoma implants.", photo: "" },
    { name: "Dr. Kamatchi", role: "Orthodontist", creds: "Dentofacial Orthopedician", bio: "Specialist in Invisalign, braces and dentofacial orthopedics, straightening smiles for patients of every age.", photo: "" },
  ],

  // ---------- Testimonials ----------
  testimonials: [
    { name: "Paste a real Google review", location: "AKP · 4.8★, 180+ reviews", rating: 5, text: "Placeholder — copy one of AKP's real Google reviews here before sending. Reviews that mention painless treatment or implants convert best." },
    { name: "Add a second review", location: "from Google", rating: 5, text: "Placeholder — a short, specific review in the patient's own words works far better than a generic line." },
    { name: "Add a third review", location: "from Google", rating: 5, text: "Placeholder — three short reviews across different treatments (implants, braces, cleaning) build the most trust." },
  ],

  // ---------- FAQ ----------
  faqs: [
    { q: "Do you do dental implants and Invisalign?", a: "Yes — AKP specialises in advanced implants (including all-on-4 and zygoma) and Invisalign clear aligners, with computer-guided planning for precision." },
    { q: "Does treatment hurt?", a: "We're known for painless, minimally invasive care using modern anaesthesia and digital techniques. Most patients are surprised how comfortable it is." },
    { q: "Where are your clinics?", a: "Two locations: Manapparai (57/6 Madurai Road, above Indian Bank) and Trichy (Anna Nagar). Both open Monday to Saturday till 8:30 PM." },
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
      "Kids' / Senior care",
      "Something else / Emergency",
    ],
  },

  // ---------- AI chat widget (the receptionist) ----------
  agentName: "Deepa",
  agentRole: "AKP Dental front desk",
  welcomeMessage:
    "Vanakkam! 👋 I'm Deepa from AKP Dental. I can help with appointments, implants, Invisalign, timings or directions — what can I do for you?",
  suggestedQuestions: [
    "Do you do dental implants?",
    "Where are your clinics?",
    "Can I book an appointment this week?",
  ],
  autoOpenChatMs: 0,

  // Lead-capture copy (shown when the bot hands off to a human)
  leadFormTitle: "Leave your details",
  leadFormSubtitle: "Our front desk will call you back shortly during clinic hours.",
  humanHandoffLabel: "Talk to the front desk",

  // ---------- Footer ----------
  poweredByLabel: "Built by Jaivanth",
};

export default business;
export type Business = typeof business;
