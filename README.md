<div align="center">

<img src="public/favicon.svg" alt="Kisan Sangwari logo" width="96" />

# Kisan Sangwari (किसान संगवारी)

**Apan Gaon, Apan Yantra: farm machinery rental, installments and rural civic tools for Chhattisgarh.**

[**Live Demo**](https://kisan-sangwari.vercel.app/) · [**GitHub**](https://github.com/shashwat05-stack/kisan-sangwari)

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![Deployed on Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=white)

</div>

> **Note:** This is a hackathon prototype. All machines, prices, schemes, mandi rates and users are **sample/demo data**. No real payments, KYC checks or government integrations are performed. It is an independent civic-tech project and is **not affiliated with any government body**.

---

## Table of Contents
- [The Problem](#the-problem)
- [Our Solution](#our-solution)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Project Structure](#project-structure)
- [Deployment](#deployment)
- [Roadmap](#roadmap)
- [Limitations](#limitations)
- [Author](#author)

---

## The Problem

Most small and mid-size farmers in Chhattisgarh cannot afford high-end machinery such as tractors, rotavators, harvesters, paddy transplanters and drones.

- Crops are seasonal (Kharif and Rabi), so a machine is needed for only a few days each season.
- Buying a machine is very costly, with poor return on investment for a single farmer.
- Machine owners have idle assets and no easy, trusted way to find renters.
- Farmers also struggle to find scheme information, fair prices and quick crop advice in their own language.

## Our Solution

**Kisan Sangwari** is a digital marketplace where:

1. **Farmers rent machinery per hour or per acre**, directly from owners, with transparent pricing and no middlemen.
2. **Rent can be paid in installments** tied to the harvest cycle, with a strict limit of **3 machines with pending installments** per farmer. Beyond that, new installment bookings are blocked and a notice is shown.
3. **Owners list their tractors and equipment**, track machine status, manage orders and build a personal portfolio.
4. The platform adds **scheme awareness, fair price discovery, weather and crop advice, and a community voice**, all designed for low-literacy users, in three languages.

## Features

### Machinery marketplace
- **Rent Equipment:** search and filter by district, machine type, operator, fuel and price; per-hour and per-acre rates; verified owner badges; subsidy (SMAM) tags.
- **Pay in Installments:** 2 to 4 part plans linked to harvest time, with a live calculator and the 3-machine pending limit.
- **List Your Machine:** owners add machines, set rates and manage availability.
- **Bookings:** Upcoming, Ongoing, Completed, Cancelled and Installments Due, with printed-style receipts.
- **Emergency acre-pooling:** nearby farmers share a machine before a storm to split cost and save the crop.

### Civic and advisory tools
- **Sarkari Yojana:** a plain-language directory of Chhattisgarh and central agricultural schemes, with eligibility, document checklists and how to apply.
- **Van-Mitra & Mandi:** crowd-reported local crop rates, forest produce rates and land/lease benchmarks across districts.
- **Kisan Chaupal:** a village issue board for canal water, power, seed or fertiliser shortages, with upvotes and WhatsApp sharing.
- **Mausam:** weather and rain alerts with seasonal outlook.
- **Fasal Doctor AI:** photo-based crop and pest diagnosis, with a prescription card and a live video-call mode.
- **Kisan Bazaar:** buy and sell fertilisers, pesticides and seeds.

### Accessibility and inclusion
- **3 languages:** English, हिंदी and छत्तीसगढ़ी, switchable from the header.
- **Sangwari Voice Co-Pilot:** a floating mic for hands-free navigation and form filling (uses the browser's Speech Recognition and Speech Synthesis, Hindi).
- **Listen buttons (🔊 सुनव)** on cards, and **"गाँव ग्रुप म भेजव"** WhatsApp sharing.
- Text-size controls (A- / A / A+), high-contrast and theme options.
- **Krishi Map:** an interactive map of Chhattisgarh's 33 districts coloured by crop area.
- Login with a phone number and OTP (demo).

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, Tailwind CSS |
| Routing and state | React Router |
| Maps | Interactive SVG map of Chhattisgarh's districts |
| Voice | Web Speech API (SpeechRecognition and SpeechSynthesis, `hi-IN`) |
| AI | Gemini API for Fasal Doctor (with a demo simulation fallback) |
| Hosting | Vercel |

## Getting Started

### Prerequisites
- Node.js 18 or newer
- npm

### Run locally

```bash
# 1. Clone the repository
git clone https://github.com/shashwat05-stack/kisan-sangwari.git
cd kisan-sangwari

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open the local URL shown in the terminal (usually `http://localhost:5173`).

### Production build

```bash
npm run build
npm run preview
```

### Demo login
Use any mobile number and the demo OTP **`123456`**.

## Environment Variables

The app runs without any keys, and AI features fall back to a demo simulation. To use the real Gemini API, create a `.env` file:

```env
GEMINI_API_KEY=your_key_here
```

> ⚠️ Never put a secret key in a variable that starts with `VITE_`. Those values are bundled into the browser code and can be read by anyone. Call Gemini from a server-side function instead.

## Project Structure

```
kisan-sangwari/
├── public/            # Static assets, favicon, data files
├── src/
│   ├── components/    # Reusable UI (Logo, cards, map, modals)
│   ├── pages/         # Home, Rent, Bookings, Schemes, Mandi, Chaupal, ...
│   ├── i18n/          # EN / हिंदी / छत्तीसगढ़ी translations
│   └── ...
├── index.html
├── package.json
└── vite.config.js
```

> The exact folders may differ slightly. Adjust this section to match the repository.

## Deployment

The project is deployed on **Vercel** with the Vite preset (build command `npm run build`, output directory `dist`).

If you use client-side routing, add a `vercel.json` so inner pages do not return a 404 on refresh:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

Every push to the `main` branch triggers a new production deployment.

## Roadmap

- [ ] Real backend and database (users, bookings, installments)
- [ ] Real payment gateway (UPI) and installment reminders by SMS/WhatsApp
- [ ] Real KYC through licensed verification services
- [ ] Live mandi and weather data feeds
- [ ] Chhattisgarhi-specific speech recognition
- [ ] Offline-first PWA support
- [ ] Machine owner earnings dashboard and analytics

## Limitations

- All data in the demo is sample data.
- Payments, OTP, KYC and notifications are simulated.
- Browser speech recognition does not natively support Chhattisgarhi, so voice commands use Hindi recognition with keyword mapping.
- Crop and fertiliser advice from Fasal Doctor AI is **advisory only**; farmers should confirm dosages with their local agriculture officer or KVK before spraying.

## Author

**Shashwat**
B.Tech Computer Science Engineering, Shri Shankaracharya Technical Campus (SSTC), Bhilai
GitHub: [@shashwat05-stack](https://github.com/shashwat05-stack)

---

<div align="center">

Made with 🌾 for the farmers of Chhattisgarh. **जय जवान, जय किसान, जय छत्तीसगढ़!**

</div>
