# Raitha Sahayaka — Complete Scratch-to-End Logic, Data & Architecture Handbook Plan

A structured blueprint for delivering the complete end-to-end technical breakdown of **Raitha Sahayaka** directly in chat—covering product vision, every mathematical formula, all 5 Precision Farming AI/ML modules, dataset schemas, backend APIs, Cloud SQL persistence, Firebase authentication, voice/PWA systems, and hackathon pitch/viva talking points—with **zero source code modifications**.

## User Review & Critical Decisions

> [!IMPORTANT]
> Your Phase 1 preferences are locked in below. Approving this plan will generate the full scratch-to-end documentation directly in our chat without editing any application code.

- **Delivery Format (Confirmed)**: Detailed, structured breakdown delivered directly in chat.
- **Depth & Audience (Confirmed)**: **All of the above** — combines Hackathon Judge / Technical Viva depth, Complete Formulas & Dataset Schemas, Developer API & Architecture Reference, and Pitch Deck Executive Flow in one master guide.
- **Voice Assistant Status (Confirmed)**: Keep the 11-language Voice Assistant intact (no removal or code changes).
- **Zero Code Changes (Confirmed)**: Pure documentation and knowledge handoff; the running application remains completely untouched.

---

## 1. Overview & Core Concept

- **What It Delivers**: A single authoritative, scratch-to-end walkthrough explaining how Raitha Sahayaka works from the moment a farmer opens the app to live ML inference, real-time APMC market pricing, net-realisation math, offline PDF generation, and Cloud SQL storage.
- **Target Audience / Persona**:
  - **Hackathon Presenters & Judges**: Need crisp problem-solution framing, originality vs. existing platforms, live validation proof, and anticipated Q&A answers.
  - **Technical Viva / Evaluators**: Need exact equations (Gini impurity, Gaussian Naive Bayes log-likelihood, L2 Ridge normal equations, FAO-56 evapotranspiration, Spatial Grad-CAM, Net Realisation formula) and zero-leakage test protocols.
  - **Engineers / Developers**: Need full-stack request/response lifecycles, relational database schemas, authentication middleware flows, and localStorage vs. PostgreSQL sync boundaries.
- **Key Value**: Equips you to explain every calculation, dataset column, algorithm hyperparameter, and architectural choice confidently from first principles.

---

## 2. Handbook Presentation & Structural Design

Because this deliverable is presented directly in chat rather than as a new UI screen, its visual hierarchy is engineered for fast scanning during live demos and exam/hackathon preparation:

- **Progressive 8-Part Reading Flow**:
  1. **Executive Pitch & System Vision**: The farmer problem, why existing tools fall short, and how Raitha Sahayaka unifies all 5 Precision Farming AI/ML pillars with Karnataka's real APMC economy.
  2. **End-to-End System Architecture**: Complete client-server-cloud-AI topology with request lifecycles and offline PWA strategy.
  3. **Complete Data Dictionary & Schemas**: Every static agronomic dataset (120 crops, 31 districts, 23 APMCs, 320 regional ML samples, 12 FPOs, 5 schemes, 7 diseases, 11 languages) plus all 4 Cloud SQL PostgreSQL tables and client-side persistence keys.
  4. **Precision Farming AI/ML Deep Dive (Modules A–E)**: Exact math, training steps, zero-leakage split logic, hyperparameters, and verified benchmark numbers for Random Forest, CART, Gaussian Naive Bayes, Weighted KNN, Soft-Voting Ensemble, RF Regressor, L2 Ridge Regression, 16×16 Spatial Grad-CAM CV, Rule+ML FAO-56 Irrigation, and 5-Fold / Cross-Region Validation.
  5. **Core Farm Commerce & Advisory Logic**: Net Realisation equation (Haversine road distance, vehicle trips, hamali, 1.5% APMC cess), live APMC sync ticker engine, 8-stage Direct Marketplace & QR E-Pass verification, Weather & Spray Advisory, Crop Season Timeline, and Offline PDF generation.
  6. **AI Advisor, Multimodal Vision & Neural Voice Pipeline**: Gemini multi-turn chat with Google Search and Maps grounding separation, 2-stage Leaf Pathology inference + fallback catalog, and Studio AI Kannada/11-language TTS + Web Speech recognition intent router.
  7. **Backend API & Security Contract**: Every Express REST route, Firebase ID token verification & user upsert middleware, and secret handling.
  8. **Hackathon Judge Q&A & Live Demo Script**: Step-by-step 3-minute demo flow plus crisp answers to tough technical questions (data leakage, lab-to-field domain shift, offline reliability, scalability).
- **Formatting & Visual Rhythm**:
  - Clean numbered sections, scannable specification tables, monospace formula blocks, and ASCII data-flow diagrams instead of dense walls of prose.
  - Clear distinction between **live computed values** (e.g., in-browser Random Forest, 5-Fold CV, Net Profit math, Canvas Grad-CAM) and **external/cloud services** (Gemini API, Cloud SQL PostgreSQL, Firebase Auth).

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1 — Single Unified Master Guide in Chat**:
  - *Chosen Approach*: Deliver all 8 sections cleanly formatted in one comprehensive chat reference.
  - *Why*: Matches your confirmed preference for immediate readability and easy copy-pasting into slides, reports, or viva notes without cluttering the app UI.
  - *Alternatives Considered*: Building a new in-app Documentation tab or standalone PDF exporter (skipped per your preference).
- **Decision 2 — Exact Verified Numbers Only**:
  - *Chosen Approach*: Pull every dataset count, database column, API route, and ML benchmark score strictly from the live codebase (e.g., 120 crops, 23 APMCs, 31 districts, 320 ML samples, 86.7%–95.0% classifier accuracy, R² 0.996–0.997, 90% cross-region accuracy).
  - *Why*: Ensures 100% consistency if a judge inspects the live app or source code alongside your presentation.
- **Decision 3 — Preserve Existing Voice Assistant & App State**:
  - *Chosen Approach*: Perform zero edits to application files; document the existing 11-language Voice Assistant and all active tabs as currently deployed.
  - *Why*: Keeps the verified, compiled build stable ahead of your hackathon.

---

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

### End-to-End System Architecture Diagram

```
┌──────────────────────────────────────────────────────────────────────────────┐
│                     CLIENT LAYER (React 19 + Vite + PWA)                     │
│  ┌─────────────────────┐  ┌──────────────────────┐  ┌─────────────────────┐  │
│  │  Precision ML Lab   │  │  Farm Market & Ops   │  │  AI, Voice & Export │  │
│  │  • RF / CART / GNB  │  │  • 23 APMC Live Desk │  │  • Gemini Chat UI   │  │
│  │  • KNN / Ensemble   │  │  • Net Profit Engine │  │  • Crop Doctor Cam  │  │
│  │  • RF & Ridge Yield │  │  • Direct Market +QR │  │  • 11-Lang Voice UI │  │
│  │  • Spatial Grad-CAM │  │  • Weather / FPOs    │  │  • Offline jsPDF    │  │
│  │  • 5-Fold & Zone CV │  │  • Irrigation/Season │  │  • Workbox SW Cache │  │
│  └──────────┬──────────┘  └──────────┬───────────┘  └──────────┬──────────┘  │
└─────────────┼────────────────────────┼─────────────────────────┼─────────────┘
              │ In-Browser ML          │ REST / Bearer Auth      │ Audio / AI
              ▼                        ▼                         ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│                SERVER LAYER (Node.js + Express on Port 3000)                 │
│  ┌─────────────────────┐  ┌──────────────────────┐  ┌─────────────────────┐  │
│  │ Auth Middleware     │  │ Domain & Data Routes │  │ AI & Voice Proxies  │  │
│  │ • Firebase Admin    │  │ • /api/db/lots       │  │ • /api/ai/chat      │  │
│  │   ID Token Verify   │  │ • /api/db/alerts     │  │ • /api/ai/diagnose  │  │
│  │ • Auto User Upsert  │  │ • /api/apmc/live-    │  │ • /api/ai/tts       │  │
│  │   into Cloud SQL    │  │   rates              │  │   (LRU Audio Cache) │  │
│  └──────────┬──────────┘  └──────────┬───────────┘  └──────────┬──────────┘  │
└─────────────┼────────────────────────┼─────────────────────────┼─────────────┘
              ▼                        ▼                         ▼
┌───────────────────────┐  ┌────────────────────────┐  ┌───────────────────────┐
│   Firebase Auth       │  │ Cloud SQL (PostgreSQL) │  │  Google Gemini SDK    │
│ • Google Sign-In      │  │ • users                │  │ • Search Grounding    │
│ • Mobile OTP Fallback │  │ • marketplace_lots     │  │ • Maps Grounding      │
│ • JWT Bearer Tokens   │  │ • price_alerts         │  │ • Multimodal Vision   │
└───────────────────────┘  │ • chat_messages        │  └───────────────────────┘
                           └────────────────────────┘
```

### Core Data Stores & State Mapping

| Layer | Storage / Engine | Entities & Scope |
|---|---|---|
| **Static Agronomic Catalog** | Client TypeScript Modules | 120 Crops (7 groups), 31 Karnataka Districts, 23 APMC Mandis, 4 Transport Vehicles, 12 FPOs, 6 Verified Buyers, 5 Govt Schemes, 7 Core Diseases, 11 Languages |
| **Precision ML Dataset** | Deterministic Generator + CSV I/O | 320 Regional Samples (10 crops × 32 plots across 4 Karnataka Agro-Climatic Zones) with `N, P, K, temp, humidity, pH, rainfall, irrigationEff, ndvi, season, region, crop, yieldQtlPerAcre` + Kaggle/Custom CSV import/export |
| **Relational Persistence** | Cloud SQL PostgreSQL + Drizzle ORM | `users` (Firebase UID PK), `marketplace_lots`, `price_alerts`, `chat_messages` (with JSON grounding sources) |
| **Offline & Client State** | Browser `localStorage` + Workbox PWA | Active marketplace lots cache, price alerts, planting dates per crop, offline service worker asset cache, client-side PDF generation |

### Interactive Logic Flows to Document in Full

- **Precision ML Inference Flow**: Field vector (`N, P, K, pH, Temp, Humidity, Rainfall, Season, NDVI, Moisture, 48h Rain`) → Z-score transform (fit strictly on train split) → Classifier (`RF / CART / GNB / KNN / Ensemble`) + Yield Regressor (`RF Regressor / Ridge`) → Gini MDI importances + Plain-language XAI + FAO-56 Rule+ML Irrigation & NPK dosages → PDF export.
- **Leaf Pathology & Grad-CAM Flow**: Image upload / specimen → Stage 1 Canvas `160×160` RGB spectral pass (`ExG`, necrosis, chlorosis) + `16×16` Gaussian-smoothed Jet Grad-CAM overlay → Stage 2 `/api/ai/diagnose` Gemini Vision JSON schema (4.5s timeout + deterministic UAS/CIBRC fallback).
- **Net Realisation & APMC Flow**: District + Crop + Load + Vehicle → Haversine road distance × trips × ₹/km + ₹1.50/kg hamali + 1.5% APMC cess → Ranked across all 23 APMCs → QR-verified read-only transaction receipt & offline A4 PDF export.
- **Multilingual AI & Voice Flow**: Web Speech API mic → Kannada/English intent router → Tab navigation or `/api/ai/chat` (Search vs. Maps grounding separation) → Cloud SQL history persistence → `/api/ai/tts` neural audio synthesis with clause splitting & in-memory cache.
