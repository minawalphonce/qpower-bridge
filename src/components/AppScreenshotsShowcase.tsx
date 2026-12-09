import React, { useState } from 'react';
import {
  Smartphone, MapPin, Zap, CreditCard,
  Activity, QrCode, ChevronRight, ArrowRight,
  Sparkles, Car,
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';

import homeImg          from '../assets/images/app/home.png';
import mapImg           from '../assets/images/app/map.png';
import activeSessionImg from '../assets/images/app/active-session.png';
import startSessionImg  from '../assets/images/app/start-session.png';
import locationImg      from '../assets/images/app/location-detail.png';
import paymentImg       from '../assets/images/app/payment.png';

type ScreenId = 'home' | 'map' | 'session' | 'start' | 'location' | 'payment';

interface Screen {
  id: ScreenId;
  label: string;
  icon: React.ElementType;
  image: string;
  headline: string;
  description: string;
  features: string[];
}

const SCREENS: Screen[] = [
  {
    id: 'home',
    label: 'Home',
    icon: Car,
    image: homeImg,
    headline: 'Smart Home Dashboard',
    description: 'Drivers see their full picture at a glance — registered vehicles with range estimates, any active charging sessions with live cost and kWh, and nearby stations sorted by distance.',
    features: [
      'My Garage: registered vehicles with current range',
      'Active session card: live kWh, cost, and status',
      'Nearby stations with distance',
      'Route planner: From / To destination input',
    ],
  },
  {
    id: 'map',
    label: 'Map',
    icon: MapPin,
    image: mapImg,
    headline: 'Live Charger Map',
    description: 'Full-screen map with real-time charger availability. Filter by connector type, charging speed, or availability status. Tap any pin to see connector count, max kW, and estimated wait.',
    features: [
      'Real-time availability per connector',
      'Filter: Available, Fast Charge, connector type',
      'Station card: name, distance, kW, available connectors',
      'Get Directions integration',
    ],
  },
  {
    id: 'start',
    label: 'Start Charging',
    icon: QrCode,
    image: startSessionImg,
    headline: 'Set Goal & Start',
    description: 'Before starting, drivers set a kWh or time target, confirm their vehicle and payment method. 350 kW DC, CCS2, CHAdeMO, and AC Type 2 all supported. Stripe, Swish, and in-app wallet accepted.',
    features: [
      'Connector detail: standard (CCS2, CHAdeMO, Type 2), power type, max kW',
      'Set Charging Goal: kWh dial or time target',
      'Vehicle selector from My Garage',
      'Payment method selector: card, Swish, or wallet',
    ],
  },
  {
    id: 'session',
    label: 'Live Session',
    icon: Activity,
    image: activeSessionImg,
    headline: 'Real-Time Session HUD',
    description: 'Once connected, the live HUD shows a SoC ring with percentage and kWh delivered, a live power curve, elapsed and remaining time, voltage, and a running cost estimate. One tap to end the session remotely.',
    features: [
      'SoC ring: battery percentage + delivered kWh',
      'Live power curve feed (kW AC/DC)',
      'Time elapsed and time remaining',
      'Voltage, cost estimate, and instant remote stop',
    ],
  },
  {
    id: 'location',
    label: 'Location Detail',
    icon: MapPin,
    image: locationImg,
    headline: 'Full Location Info',
    description: 'Each location shows address, parking type, access restrictions, and a live per-EVSE status list. Multi-language supported — the app is fully localised for operators deploying in their market.',
    features: [
      'Address, parking type, and access restrictions',
      'Live EVSE list with connector type and status',
      'Multi-language UI (EN, SV, and more)',
      '"Powered by" operator branding at the bottom',
    ],
  },
  {
    id: 'payment',
    label: 'Payment',
    icon: CreditCard,
    image: paymentImg,
    headline: 'Transaction History & Refunds',
    description: 'Complete payment history per card or wallet — charging sessions, fast charge sessions, and partial refunds all tracked. Operators can issue refunds directly from the operator console.',
    features: [
      'Per-method transaction history with timestamps',
      'Session types: standard, fast charge',
      'Partial refunds shown inline',
      'Status badges: Captured, Completed, Refunded',
    ],
  },
];

export const AppScreenshotsShowcase: React.FC = () => {
  const { openDemo: onOpenDemo } = useAppContext();
  const [activeTab, setActiveTab] = useState<ScreenId>('home');

  const screen = SCREENS.find((s) => s.id === activeTab)!;
  const Icon = screen.icon;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold font-mono-code text-[#006356] uppercase">
            <Smartphone className="w-4 h-4 text-[#007e6e]" />
            QPower Driver & Fleet App
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1A2E28] font-headline">
            Inside the Driver App
          </h2>
          <p className="text-xs sm:text-sm text-[#3e4946] max-w-2xl">
            Browse the screens your drivers use every day, white-labeled for your brand on iOS, with Android in development.
          </p>
        </div>
        <button
          onClick={() => onOpenDemo('QPower Mobile App')}
          className="px-4 py-2.5 rounded-xl bg-white border border-[#D4E0D8] hover:bg-[#F5F7F6] text-[#1A2E28] text-xs font-bold font-headline transition-colors cursor-pointer whitespace-nowrap"
        >
          Request App Demo
        </button>
      </div>

      {/* Tab bar */}
      <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-[#F0F4F2] border border-[#D4E0D8] overflow-x-auto">
        {SCREENS.map(({ id, label, icon: TabIcon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold font-headline whitespace-nowrap transition-all cursor-pointer flex-shrink-0 ${
              activeTab === id
                ? 'bg-white text-[#006356] shadow-sm'
                : 'text-[#6e7a76] hover:text-[#1A2E28] hover:bg-white/50'
            }`}
          >
            <TabIcon className="w-3.5 h-3.5" />
            {label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Phone screenshot */}
        <div className="lg:col-span-4 flex justify-center">
          <div className="relative w-64 sm:w-72">
            {/* Phone frame */}
            <div className="rounded-[2.5rem] overflow-hidden border-4 border-[#1A2E28] shadow-2xl bg-white aspect-[9/19.5]">
              <img
                src={screen.image}
                alt={screen.headline}
                className="w-full h-full object-cover object-top block"
              />
            </div>
            {/* Notch decoration */}
            <div className="absolute top-3 left-1/2 -translate-x-1/2 w-20 h-1.5 bg-[#1A2E28] rounded-full" />
          </div>
        </div>

        {/* Info */}
        <div className="lg:col-span-8 space-y-6">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#e1f9ef] text-[#006356] flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#1A2E28] font-headline">{screen.headline}</h3>
                <p className="text-xs text-[#007e6e] font-mono-code">{screen.label} screen</p>
              </div>
            </div>
            <p className="text-sm text-[#3e4946] leading-relaxed">{screen.description}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {screen.features.map((f) => (
              <div key={f} className="flex items-start gap-2 p-3 rounded-xl bg-[#FAFAF8] border border-[#E2EAE5]">
                <ChevronRight className="w-3.5 h-3.5 text-[#007e6e] flex-shrink-0 mt-0.5" />
                <span className="text-xs text-[#3e4946]">{f}</span>
              </div>
            ))}
          </div>

          {/* Payment providers callout on the 'start' screen */}
          {activeTab === 'start' && (
            <div className="p-4 rounded-xl bg-[#1A2E28] text-white space-y-2">
              <div className="text-[11px] font-mono-code text-[#a3e635] font-bold uppercase">Accepted Payment Methods</div>
              <div className="flex flex-wrap gap-2 text-xs font-mono-code">
                {['Stripe (Card)', 'Swish', 'In-App Wallet', 'RFID / Fleet Card'].map((p) => (
                  <span key={p} className="px-2.5 py-1 rounded-lg bg-white/10 border border-white/10 text-white">
                    {p}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => onOpenDemo('QPower White-Label App')}
              className="px-5 py-2.5 rounded-xl bg-[#006356] hover:bg-[#004d43] text-white text-xs font-bold font-headline flex items-center gap-2 cursor-pointer transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#a3e635]" />
              White-Label Enquiry
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Screen strip */}
      <div className="flex gap-3 overflow-x-auto pb-2">
        {SCREENS.map(({ id, label, image }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`flex-shrink-0 w-20 aspect-[9/19.5] rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
              activeTab === id
                ? 'border-[#007e6e] shadow-md'
                : 'border-[#D4E0D8] opacity-50 hover:opacity-90 hover:border-[#bdc9c5]'
            }`}
            title={label}
          >
            <img src={image} alt={label} className="w-full h-full object-cover object-top block" />
          </button>
        ))}
      </div>
    </div>
  );
};

export default AppScreenshotsShowcase;
