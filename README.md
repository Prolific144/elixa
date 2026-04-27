# ⚡ Elixa Smart Charging Solutions

> **Power when you need it. Anywhere.**
> Powerbank rental infrastructure for modern healthcare & public spaces — Nairobi, Kenya · 2026

---

## 📋 About

Elixa deploys IoT-enabled, self-service powerbank rental kiosks in hospitals and high-traffic public spaces. Patients and visitors scan a QR code, pay via M-Pesa, and get a fully charged 6,000mAh powerbank — returned to any station in the network. Zero capital cost to partner institutions. Fully automated operations.

**Founder & CEO:** Tony Kimathi
**Contact:** kimnjiru2708@gmail.com · +254 703 759 343 · Nairobi, Kenya

---

## 🗂 Repository Structure

```
elixa/
├── src/
│   ├── elixa_profile.jsx         ← Main landscape profile component
│   ├── main.jsx                  ← React entry point
│   └── index.css                 ← Optional (styles are inlined in component)
├── public/
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js v18+
- npm v9+

### Install & Run

```bash
cd C:\Users\HP\SnooG\apps\elixa
npm install
npm run dev
```

Open **http://localhost:5173** in your browser.

### First-time Vite Setup

If no `package.json` exists yet:

```bash
npm create vite@latest . -- --template react
npm install
```

Then update `src/main.jsx`:

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ElixaProfile from './elixa_profile.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode><ElixaProfile /></StrictMode>
)
```

---

## 🎨 Design System

| Token | Value | Usage |
|---|---|---|
| Primary | `#FF6B2B` Burnt Orange | CTAs, accents, headings |
| Dark | `#06080F` | Page background |
| Surface | `#0D1424` | Section backgrounds |
| Yellow | `#FFD600` | Stats, highlights |
| Cyan | `#00D4FF` | M-Pesa / secondary accent |
| White | `#F0F4FF` | Body text |
| Muted | `#7B90B2` | Secondary text |

**Fonts:** Bebas Neue (display) · Outfit (body) — loaded via Google Fonts.

---

## 🧩 Page Sections

| Section | Key Content |
|---|---|
| Hero | Full-bleed landscape, tagline, 4 key stats |
| About | Company origin, healthcare-insider founding story |
| Problem | 4 pain points — dead phones in critical moments |
| Solution | Scan → Pay → Unlock → Use → Return flow |
| Products | Core Station (12-slot) · Ad-Screen Kiosk (24-slot) · 6,000mAh Powerbank |
| Core Technology | IoT monitoring · Smart locking · Universal cables · Solar-ready |
| Business Model | Revenue Share · Fixed Lease · Hybrid · Digital Advertising |
| Value Proposition | For Hospitals · For Users · For Brand & ESG |
| Financial Projections | Ksh 50 unlock · Ksh 30/hr · Ksh 2,000 lost device fee |
| Sustainability | UN SDGs 7, 9, 11, 13 · Solar-ready · Circular economy |
| Pilot Programme | 30-day no-commitment pilot |
| Contact | Tony Kimathi, Founder & CEO |

---

## 💰 Pricing Model

| Fee | Amount |
|---|---|
| Unlock Fee | Ksh 50 |
| Hourly Rate | Ksh 30/hr |
| Lost / Unreturned Device | Ksh 2,000 |

---

## 🔑 Key Stats

- **0 KES** — Capital required from hospital partner
- **24/7** — Station uptime
- **60 sec** — Full rental process end-to-end
- **100%** — M-Pesa compatible
- **6,000 mAh** — Per powerbank unit
- **30 Days** — Pilot programme duration

---

## 🌱 Sustainability & SDG Alignment

- **Solar-Ready** — Stations support future solar panel integration
- **Circular Economy** — Shared-use model reduces device waste
- **Energy Efficiency** — Smart standby and IoT-managed charging cycles
- **UN SDGs:** 7 · 9 · 11 · 13

---

## 📦 Dependencies

| Package | Version | Purpose |
|---|---|---|
| `react` | ^18 | UI framework |
| `react-dom` | ^18 | DOM renderer |
| `vite` | ^5 | Dev server & bundler |
| `@vitejs/plugin-react` | ^4 | JSX support |

No third-party UI or icon libraries required — all styles are inlined.

---

## 🖨 PDF Export

Click **"Save as PDF"** (top-right) → print dialog → Save as PDF.
Best results: Landscape orientation · Disable headers & footers · Scale to fit.

---

## 📞 Contact

**Tony Kimathi** — Founder & CEO
📍 Nairobi, Kenya · 📧 kimnjiru2708@gmail.com · 📞 +254 703 759 343

---

*© 2026 Elixa Smart Charging Solutions. All rights reserved. — Confidential, for recipient use only.*

---
---

# ✍️ LANDSCAPE PROFILE COPY
### Concise, high-impact copy for each section of the redesigned burnt-orange landscape layout

---

## COVER SLIDE

**Headline:**
ELIXA SMART CHARGING SOLUTIONS

**Subheadline:**
Power Bank Rental Infrastructure for Modern Healthcare & Public Spaces

**Tagline:**
*Power when you need it. Anywhere.*

**Byline:**
Company Profile · 2026 · Nairobi, Kenya

---

## SLIDE 2 — ABOUT US

**Section Label:** Who We Are

**Headline:**
Built for Healthcare. Built for Kenya.

**Body (55 words):**
Elixa is a Nairobi-based technology company delivering on-demand, IoT-enabled powerbank rental infrastructure — starting with hospitals. Our founder comes from a clinical and hospital operations background. We understand the rhythms, sensitivities, and constraints of a healthcare facility from the inside — and we've built Elixa to work seamlessly within them.

**Tagline block:**
*Keeping Kenya's digital economy charged.*

---

## SLIDE 3 — VISION · MISSION · VALUES

**Vision:**
To become the essential power layer for Africa's digital economy — where reliable energy is always within reach.

**Mission:**
To deploy IoT-enabled, sustainable powerbank rental networks in high-traffic environments, ensuring uninterrupted mobile connectivity for healthcare, commerce, and daily life.

**Motto:**
*Power when you need it. Anywhere.*

**Core Values (4 pills):**
Reliability · Accessibility · Sustainability · Innovation

---

## SLIDE 4 — THE PROBLEM

**Section Label:** The Challenge

**Headline:**
Power Poverty in Critical Spaces

**Intro (30 words):**
In Kenya's mobile-first economy, a dead battery is not an inconvenience — it's a barrier to emergency contact, M-Pesa payments, and digital healthcare.

**4 Pain Points:**

🔴 **Communication Breakdown**
Patients and visitors lose contact with family and caregivers at the most critical moments.

🔴 **Financial Paralysis**
Dead phones delay M-Pesa payments for medication, consultation fees, and transport.

🔴 **Operational Inefficiency**
Healthcare professionals relying on mobile devices face costly, avoidable downtime.

🔴 **Safety Hazard**
Overcrowding at wall sockets creates trip hazards and strains electrical infrastructure.

**Closing line:**
*As Kenya deepens its reliance on mobile money and digital health records, access to power has become essential infrastructure — not a luxury.*

---

## SLIDE 5 — THE SOLUTION

**Section Label:** How It Works

**Headline:**
The Smart Charging Ecosystem

**Intro (25 words):**
Fully automated, self-service stations. No app. No registration. Just scan, pay, and charge — in under 60 seconds.

**5-Step Flow:**

① **Scan** — Point any smartphone at the station QR code.
② **Pay** — Instant payment via M-Pesa STK Push or Paybill.
③ **Unlock** — Smart lock releases a fully charged powerbank.
④ **Use** — USB-C, Lightning, and Micro-USB cables built in.
⑤ **Return** — Return to any Elixa station. Deposit refunded automatically.

---

## SLIDE 6 — PRODUCTS

**Section Label:** The Elixa Station Range

**Headline:**
Two Stations. Every Environment.

**Product 1 — Core Unit**
*12-slot compact station*
Plug-in, tamper-proof, no renovation needed. Ideal for corridors, wards, and outpatient areas. M-Pesa and cash payments.

**Product 2 — Ad-Screen Kiosk**
*24-slot with HD advertising display*
Premium lobby unit with QR, card, and M-Pesa payment. Generates additional revenue through on-screen advertising.

**Product 3 — The Powerbank**
*6,000mAh · Universal cables*
Fast-charge. Built-in USB-C, Lightning, and Micro-USB. Hospital-branded. Travels with the patient anywhere in the facility.

---

## SLIDE 7 — CORE TECHNOLOGY

**Section Label:** Built Different

**Headline:**
IoT-Powered. Secure. Scalable.

**4 Feature Blocks:**

⚡ **IoT Real-Time Monitoring**
Battery health, location tracking, and inventory management — managed remotely, 24/7.

🔒 **Secure Smart Locking**
Tamper-proof, theft-deterrent hardware. No manual supervision required.

🔌 **Universal Compatibility**
USB-C, Lightning, and Micro-USB integrated. Every device. Every user.

🌱 **Green-Ready Architecture**
Designed for future solar panel integration and circular battery management.

---

## SLIDE 8 — BUSINESS MODEL

**Section Label:** Zero Risk. Shared Upside.

**Headline:**
We Bear the Cost. You Share the Reward.

**Intro (20 words):**
Elixa covers 100% of hardware, installation, and maintenance. Your facility earns passive commission from day one.

**Partnership Models (Left column):**

**Revenue Share Model**
Zero upfront cost. We install and maintain; rental revenue is split monthly.

**Fixed Lease Model**
Pay a fixed monthly fee, retain 100% of usage revenue. Best for high-traffic facilities.

**Hybrid Model**
Lower fixed fee + smaller revenue share. Balanced risk for growing facilities.

**Revenue Streams (Right column):**

**Pay-Per-Use Rentals** — Ksh 50 unlock + Ksh 30/hr per user

**Corporate Subscriptions** — Bulk packages for hospital staff and institutions

**Digital Advertising** — HD screen ad space for pharma, insurance, and telecom partners

---

## SLIDE 9 — VALUE PROPOSITION

**Section Label:** Why Elixa

**Headline:**
Value Across Every Stakeholder

**For Hospitals:**
Passive revenue stream. Enhanced patient satisfaction scores. Faster M-Pesa bill settlements. Zero operational burden on staff. Full monthly transparency reports.

**For Users:**
Instant charging anywhere in the facility. No app, no registration, no desk wait. Pay the same way they pay for everything — M-Pesa.

**For Brand & ESG:**
Visible commitment to patient experience. Alignment with UN SDGs 7, 9, 11, and 13. Green-ready infrastructure with solar upgrade pathway.

---

## SLIDE 10 — FINANCIAL PROJECTIONS

**Section Label:** The Numbers

**Headline:**
Simple Pricing. Predictable Revenue.

**3 Key Figures:**
- **Ksh 50** — Unlock Fee per rental
- **Ksh 30/hr** — Hourly Rate
- **Ksh 2,000** — Lost / Unreturned Device Fee

**Supporting line:**
*By tracking segment-level performance across every station, Elixa drives consistent revenue results while adapting to facility demand in real time.*

---

## SLIDE 11 — SUSTAINABILITY

**Section Label:** Our Commitment

**Headline:**
Small Steps. Big Impact.

**3 Pillars:**

🌞 **Solar-Ready Infrastructure**
Every station is designed for seamless solar panel integration as renewable infrastructure matures across Kenya.

♻️ **Circular Economy**
Shared-use powerbanks eliminate single-use charging waste. Batteries are managed, maintained, and responsibly recycled.

⚡ **Energy Efficiency**
Smart standby modes and IoT-managed charging cycles minimise energy draw across the entire network.

**UN SDG Badges:** SDG 7 · SDG 9 · SDG 11 · SDG 13

---

## SLIDE 12 — PILOT PROGRAMME

**Section Label:** Start Here

**Headline:**
30 Days. No Commitment. Full Proof.

**Intro (20 words):**
No paperwork beyond a simple letter of agreement. No financial outlay. Just let us prove the concept in your facility.

**4-Week Timeline:**

📍 **Week 1 — Site Survey**
Elixa team identifies optimal kiosk placement: outpatient, maternity, lobby. Your team: 1–2 hours maximum.

🔧 **Week 1 — Installation**
1–2 kiosks installed at agreed locations. Plug-in. Tamper-proof. No drilling or renovation.

📊 **Weeks 2–4 — Live Operations**
Elixa manages all collections, M-Pesa reconciliation, and maintenance. Daily logs available on request.

🤝 **Day 30 — Joint Review**
Full usage data, revenue generated, and an expansion proposal — with zero pressure to commit.

---

## SLIDE 13 — CONTACT

**Section Label:** Let's Talk Partnership

**Headline:**
Ready to Bring Elixa to Your Facility?

**Body:**
Contact us to schedule a free site assessment and pilot proposal. No commitment. No cost. Just a conversation about what's possible.

**Contact Block:**
Tony Kimathi — Founder & CEO
📍 Nairobi, Kenya
📞 +254 703 759 343
📧 kimnjiru2708@gmail.com

**CTA Button:**
✉ Get in Touch →

---

*© 2026 Elixa Smart Charging Solutions · Confidential — For Recipient Use Only*