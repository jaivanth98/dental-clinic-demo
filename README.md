# Dental Clinic Demo Kit

A complete, config-driven **dental clinic website** with a live AI chat receptionist built in.
Pre-loaded with a sample clinic (**BrightSmile Dental**). Rebrand it for a real prospect in
**under 30 minutes** — then deploy it, record a 60-second Loom, and send it as your cold-outreach demo.

> This is the "niche demo kit" from the business plan: build the template once, then each new
> demo is a *data change*, not a rebuild.

---

## Quick start

```bash
cd ai-support-demo

# 1. Add your Anthropic API key (for the AI chat)
#    Edit .env.local:
#    ANTHROPIC_API_KEY=sk-ant-...

# 2. Run
npm run dev
```

Open http://localhost:3000. The chat opens itself after a few seconds — try asking
"How much is a cleaning?".

---

## What's on the page

A full single-page clinic site with anchored sections:
**Hero → trust stats → Services → Why us → Doctors → Reviews → Booking form → FAQ → Contact + map**,
plus a floating **WhatsApp** button and the **AI chat receptionist** (bottom-right).

---

## Rebrand for a new clinic (< 30 min)

Edit **two files only** — nothing in `app/` changes.

### 1. `config/business.ts` — everything you see

- **Brand:** `businessName`, `logoText`, `primaryColor`, `accentColor`
- **Contact:** `phoneDisplay` / `phoneHref`, `whatsappNumber`, `email`, `addressLines`, `city`, `mapQuery`, `hours`
- **Content:** `hero`, `stats`, `services`, `whyUs`, `doctors`, `testimonials`, `faqs`, `booking`
- **Chat persona:** `agentName`, `welcomeMessage`, `suggestedQuestions`
- **Photos:** `hero.image` and each `doctors[].photo` take a URL. Leave `""` for the built-in
  illustration / initials avatar. For a prospect, paste real photos from their Google listing.

The map needs no API key — just change `mapQuery` to the clinic's name/address.

### 2. `config/knowledge.md` — the chat's brain

Plain-English facts about the clinic (services, prices, hours, FAQs). The AI answers **only**
from this file and hands off to a lead form when it doesn't know. Keep it accurate.

### Per-niche presets

Previous demos are kept in `config/presets/` (e.g. the old `kuralo.ts` SaaS demo). To start a
new niche without losing this one, copy `config/business.ts` to `config/presets/<clinic>.ts`
first.

---

## Deploy a prospect demo (free)

Push to GitHub and import into **Vercel** or **Netlify**. Add `ANTHROPIC_API_KEY` as an
environment variable. Give each prospect its own subdomain, e.g. `smilecare.demo.yourbrand.in`.

> The demo shows the **design and idea** only. Finished content, SEO, integrations and the
> admin panel come **after** the 50% advance.

---

## How it works (for you)

- **Next.js 16 + React 19 + Tailwind v4.**
- `config/business.ts` is the single source of truth for all page content.
- The chat (`app/api/chat/route.ts`) streams **Claude** and answers strictly from
  `config/knowledge.md`; out-of-scope questions trigger a lead-capture form.
- Booking requests hit `app/api/booking/route.ts` and are logged to the server console
  (in-memory for the demo). Wire this to email / a sheet / WhatsApp for production.
- Captured leads: `GET /api/leads`. Booking requests: `GET /api/booking`.
