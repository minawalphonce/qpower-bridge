# QPower Website — Full Rebuild Prompt

**Company:** QPower Systems AB, Stockholm, Sweden. Website: qpower.se. Contact: contact@qpower.se.

**Mission:** Build the official marketing website for QPower, a company that makes EV charging infrastructure software. The site is read-only (no CMS, no backend) — it fetches public JSON from an AWS S3 bucket. All write operations happen in a separate Tauri desktop app (not part of this repo).

---

## Tech Stack

- **React 19** + **Vite 6** + **TypeScript** (strict)
- **Tailwind CSS v4** via `@tailwindcss/vite` plugin (no `tailwind.config.js` — v4 uses CSS-first config)
- **React Router v6** — `createBrowserRouter`, real URL routing (no hash routing), `BrowserRouter` pattern with CloudFront handling 404→index.html for SPA support
- **Lucide React** for all icons
- No UI library (shadcn, MUI, etc.) — all components hand-rolled with Tailwind
- `@/` path alias mapped to `./src/` in both `vite.config.ts` and `tsconfig.json`

**`vite.config.ts`:**
```ts
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': path.resolve(__dirname, './src') } },
});
```

**`tsconfig.json`** paths: `"@/*": ["./src/*"]`

**`.env.example`:**
```
VITE_S3_PUBLIC_BASE_URL=
VITE_AWS_REGION=
VITE_S3_BUCKET=
```

---

## Folder Structure

```
src/
  app/
    App.tsx          # Layout shell: ScrollToTop + Navbar + <Outlet /> + Footer
    router.tsx       # createBrowserRouter with all routes
  assets/
    images/
      platform/      # 7 Ra operator console screenshots (PNG)
      app/           # 6 Seth mobile app screenshots (PNG)
  components/
    layout/
      Navbar.tsx     # NavLink-based nav, products dropdown, no props (uses AppContext)
      Footer.tsx     # Newsletter form, links, useAppContext()
    KonshuCalculator.tsx       # Mini pricing calculator embedded in PlatformPage
    KonshuPlatformScreens.tsx  # Interactive OCPP console simulator UI
    PlatformScreenshotsGallery.tsx  # Tab gallery with 7 real Ra screenshots
    AppScreenshotsShowcase.tsx      # Phone frame with 6 real Seth screenshots
  context/
    AppContext.tsx    # Modal state + currency — renders modals at root, exports useAppContext()
  features/
    csms/
      types.ts       # CSMS entity types: Station, Session, Tariff, RfidToken, Connector, etc.
  pages/
    HomePage.tsx
    PlatformPage.tsx
    MobileAppPage.tsx
    SimulatorsPage.tsx
    PricingPage.tsx
    AboutPage.tsx
    NotFoundPage.tsx
  services/
    s3.ts            # Read-only S3 fetch helper
  types/
    index.ts         # CostCalculationResult, CostCalculatorState
  main.tsx           # Entry: AppProvider wraps RouterProvider
```

---

## AppContext

Central context eliminates all prop drilling. Renders all modals at root level (above router). Exposes:
- `openDemo(topic?: string)` — opens demo request modal
- `openTrial()` — opens free trial signup modal
- `openDownload(tool?: string)` — opens simulator download modal
- `currency` / `setCurrency` — `'EUR' | 'USD' | 'SEK'`

**`main.tsx`:**
```tsx
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppProvider>
      <RouterProvider router={router} />
    </AppProvider>
  </StrictMode>,
);
```

---

## Routes

| Path | Component |
|------|-----------|
| `/` | `HomePage` |
| `/platform` | `PlatformPage` |
| `/app` | `MobileAppPage` |
| `/simulators` | `SimulatorsPage` |
| `/pricing` | `PricingPage` |
| `/about` | `AboutPage` |
| `*` | `NotFoundPage` |

`App.tsx` layout shell: sticky `Navbar` at top, `<Outlet />` in middle, `Footer` at bottom. `ScrollToTop` component resets scroll on route change.

---

## Design System

**Colors (all custom, no Tailwind palette):**
- Background: `#FAFAF8` (warm off-white)
- Dark primary: `#1A2E28` (deep forest green — used for hero sections, dark cards, navbar text)
- Brand green: `#006356` (buttons, links, active states)
- Mid green: `#007e6e` (icon accents, hover)
- Light green bg: `#e1f9ef` (tag backgrounds, icon wells)
- Border: `#D4E0D8`
- Body text: `#3e4946`
- Muted text: `#6e7a76`
- Accent lime: `#a3e635` (icon accent on dark backgrounds, arrow icons in CTAs)
- In-development badge: amber (`bg-amber-50 border-amber-200 text-amber-700`)

**Typography:**
- `font-headline` — display/heading font (set in CSS via `@font-face` or `@theme`)
- `font-mono-code` — monospace for tags, badges, code blocks
- Body: system sans

**Patterns:**
- Rounded corners: `rounded-2xl` (cards), `rounded-3xl` (feature panels, large blocks), `rounded-xl` (buttons, small cards)
- Dark CTA sections: `bg-[#1A2E28] text-white rounded-3xl p-8 sm:p-10`
- Tag/badge pill: `inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e1f9ef] border border-[#bdc9c5]/60 text-xs font-bold text-[#006356] uppercase tracking-wider font-mono-code`
- Primary button: `px-6 py-3 rounded-xl bg-[#006356] hover:bg-[#004d43] text-white text-xs font-bold font-headline`
- Secondary button: `px-6 py-3 rounded-xl bg-white hover:bg-[#F5F7F6] text-[#1A2E28] text-xs font-bold font-headline border border-[#D4E0D8]`

---

## Product Suite (accurate, from source code)

**QPower** is the company. They make:

### Konshu — Charge Management System (CSMS)

The core B2B product. Multi-tenant, serverless on AWS (Lambda via a thin WebSocket proxy called `nun`).

Confirmed features:
- **OCPP 1.6-J, 2.0.1, 2.1** via WebSocket (full message lifecycle)
- **OCPI 2.2.1 + 2.3 CPO** — credentials handshake, location sync, session push, tariff exchange, token auth, commands, live audit stream
- **Multi-tenant CSO architecture** — each Charge Station Operator gets isolated OCPI identity (country code + party ID), branding, currency, timezone
- **Site topology** — CSO → Sites → ChargingStations → ChargePoints → Connectors
- **Station lifecycle** — Discovered → Pending → Accepted/Rejected
- **OCPP variable management** — get/set per OCPP 2.x device model
- **Security profiles 0–3** — none → Basic Auth → TLS with CSMS certs → Mutual TLS, with cert management
- **Real-time OCPP message stream** per station
- **Full session audit** — state machine transitions, meter readings, auth details, stop reason
- **Smart Charging** — UI tab exists in operator console, implementation in progress (show with amber "In Development" badge)
- **Ra** — the white-label operator console. Same platform, different branding per CSO deployment. Confirmed white-label deployments named: "CSMS Console", "PowerGrid", "VoltManage", "CSMS Pro", "CSMS Portal", "Sobek", "CSMS Panel"
- **DO NOT claim DLM (Dynamic Load Management)** — not found in any repo

**NOT a feature to claim:** any specific connector count stats, active network numbers, or uptime SLA percentages — no real data is available.

### Seth — Driver & Fleet Mobile App

React Native (Expo). White-label capable (custom name, icon, branding, App Store/Play submission).

Confirmed features:
- Live charger map with real-time availability + filters (speed, connector type, availability)
- QR scan to start session
- Set Charging Goal (kWh dial before starting)
- Live session HUD: SoC ring, kWh, live power curve, voltage, cost, elapsed time, remote stop
- My Garage (vehicle management, range tracking)
- Payment methods: **PayPal, Stripe, Swish, Apple Pay, Google Pay, RFID fleet cards, in-app wallet, credit/debit card**
- Partial refunds (shown inline in transaction history)
- Multi-language (Swedish confirmed from white-label screenshot)
- Spending & reporting — per-session history, fleet usage reports

### Simulators — Free Developer Tools

**ocpp-playpen**: React + Vite web UI + Node server. Emulates a physical OCPP charging station over WebSocket. Point at any CSMS. Covers: BootNotification, Heartbeat, Authorize, StartTransaction, MeterValues, StatusNotification, StopTransaction. Custom station identity (chargeBoxId, vendor, model, firmware version, connector count). Live JSON message log.

**charge-buddy-sim**: Full OCPI 2.2.1 peer emulator (CPO or eMSP side). Covered modules: **Credentials, Versions, Locations, Sessions, CDRs, Tariffs, Tokens, Commands**. Validates credential handshakes, location push/pull, CDR + tariff calculation, async command result callbacks. React UI — no Postman required.

Both are free, no account required, open source.

---

## Pages — Content Requirements

### HomePage
- Hero: Large headline ("The Operating System for EV Charging"), sub-headline about Konshu + Seth + open standards. One hero image (real photo, not AI-generated). Primary CTA: "Start Free Trial", secondary: "Schedule Demo". No hero background switcher — single image.
- Product cards grid: Platform (→`/platform`), Driver App (→`/app`), Simulators (→`/simulators`) — use `Link` not `onNavigate` callbacks
- Standards section: OCPP 1.6 / 2.0.1 / 2.1, OCPI 2.2.1 / 2.3 — no invented numbers

### PlatformPage
- Header: "The Konshu EV Platform" — "Konshu" is the product name
- Real screenshot gallery (`PlatformScreenshotsGallery`) at top
- Interactive OCPP console simulator (`KonshuPlatformScreens`) — UI demo, not connected to real backend
- 6 feature pillars (grid): OCPP Station Management, OCPI Roaming, Multi-Tenant CSO, Security Profiles 0-3, Real-Time Session Tracking, Smart Charging (amber "In Development" badge)
- Mini pricing calculator (`KonshuCalculator`)
- Hardware partner logos grid: ABB E-Mobility, Alfen, Kempower, Zaptec, Easee, Schneider Electric, Wallbox, EVBox, Tritium, Delta Electronics, Compleo, Enel X

### MobileAppPage
- Header: "Seth EV Charging App"
- Real phone frame screenshot showcase (`AppScreenshotsShowcase`)
- Payment methods callout dark panel — all PSPs listed
- 8-feature grid (all confirmed, no roadmap items flagged unless actually on roadmap)
- White-label CTA block

### SimulatorsPage
- Tab switcher: OCPP Simulator vs OCPI Suite
- Each tab: description card + terminal quick-start dark card with copy buttons
- "Free & open source / No account required" framing

### PricingPage — AWS/Azure-style Component Calculator

This is the main pricing interaction. Build as a sticky two-column layout: left = component selectors, right = live cost summary panel.

**Components (each independently selectable):**

1. **Konshu CSMS** (required — always on): tiered per station/month
   - 1–50 stations: €4.50/station/mo
   - 51–200 stations: €3.50/station/mo
   - 201+: €2.50/station/mo
   - Input: number slider or stepper for station count

2. **Seth Driver App** (optional toggle):
   - €199/mo base (includes 500 drivers)
   - €0.15/driver/mo above 500
   - Input: driver count stepper

3. **OCPI Roaming Peers** (optional toggle):
   - €49/peer/mo
   - Input: peer count stepper (1–20)

4. **Billing Engine** (optional toggle):
   - €29/CSO/mo
   - Input: CSO count stepper

5. **Support Tier** (radio: Community / Standard / Priority):
   - Community: €0
   - Standard: €99/mo
   - Priority: €349/mo

6. **Billing Cycle** toggle: Monthly vs Annual (15% discount on annual)

Right panel: Live line items per selected component, subtotal, annual savings callout if annual selected, "Export Quote" button (downloads JSON).

Below calculator: Simple plan cards — Starter / Business / Enterprise — with "Contact sales" for Enterprise.

Currency selector (EUR/USD/SEK) from `useAppContext()`.

### AboutPage
- Stockholm, Sweden HQ
- Mission: open standards (OCPP, OCPI), no vendor lock-in
- Team section: placeholder for team photos (user will provide)
- Contact: contact@qpower.se
- No invented founding year, employee counts, or customer stats

### NotFoundPage
- Clean 404 with link back to home

---

## Screenshot Galleries

### Platform gallery (`PlatformScreenshotsGallery`)

Tab-based. 7 screens. Each tab shows large screenshot + info panel (title, description, key detail list). Thumbnail strip below for navigation.

Screen names and what they show:
1. `station-detail` — Live OCPP message stream for a single station, real-time heartbeat/status events
2. `sites-list` — All sites with map, station count per site, CSO filter
3. `station-config` — OCPP variable get/set panel (OCPP 2.x device model)
4. `security-profiles` — Profile 0–3 selector with cert status
5. `session-details` — Full session event log, meter readings, auth, stop reason, export CSV
6. `cso-management` — Tenant management with OCPI identity, branding config, white-label preview
7. `ocpi-integration` — Live OCPI peer list, audit log with HTTP method + status + payload

### Mobile app showcase (`AppScreenshotsShowcase`)

Phone frame mockup. 6 screens with tab navigation. "Start Charging" tab shows payment methods callout panel.

Screen names:
1. `home` — My Garage / recent sessions
2. `map` — Live charger map with availability pins
3. `start-session` — kWh goal dial + payment method + QR scan
4. `active-session` — Live HUD with SoC ring and power curve
5. `location-detail` — EVSE list, connector types, pricing
6. `payment` — Transaction history with partial refund entries

---

## S3 Service

```ts
// src/services/s3.ts
const BASE_URL = (import.meta.env.VITE_S3_PUBLIC_BASE_URL as string) ?? '';
async function fetchJson<T>(key: string): Promise<T> {
  const res = await fetch(`${BASE_URL}/${key}`);
  if (!res.ok) throw new Error(`S3 fetch failed: ${key} (${res.status})`);
  return res.json() as Promise<T>;
}
export const s3 = { fetchJson };
```

---

## Navbar

- Logo: "QPower" wordmark left
- Products dropdown (hover/click): Platform → `/platform`, Driver App → `/app`, Simulators → `/simulators`
- Top-level links: Pricing → `/pricing`, About → `/about`
- Right side: Currency selector (EUR/USD/SEK), "Start Trial" button (calls `openTrial()`)
- `NavLink` with active state styling (underline or color change)
- Mobile: hamburger menu with same links

## Footer

- Logo + tagline
- Links columns: Products, Company, Developers
- Newsletter signup form (email input, submit)
- Legal: © QPower Systems AB, Stockholm
- Bottom row: currency selector

---

## Tone & Copy Rules

- Technical but accessible — write for CPO technical leads and fleet managers, not general consumers
- No invented statistics ("12,480 connectors", "99.98% uptime", "50+ countries") — QPower is a young company, no inflated claims
- "Confirmed features" sections say "Every feature listed is live in production" — only include features actually confirmed from source code or screenshots
- Smart Charging always gets the amber "In Development" badge, never claimed as production-ready
- DLM never appears anywhere on the site
- Payment providers: always list all of them — PayPal, Stripe, Swish, Apple Pay, Google Pay, RFID, wallet — never imply Stripe is the only one
- Konshu is the CSMS product name. Ra is the operator console name (internal/white-label — Ra is a real name but the console appears under CSO's brand in deployments). Seth is the mobile app name.
