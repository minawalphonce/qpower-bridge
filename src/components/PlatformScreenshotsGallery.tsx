import React, { useState } from 'react';
import {
  Server, SlidersHorizontal, MapPin, Building2,
  Lock, ShieldCheck, ChevronRight, Zap,
  Activity, Layers, ArrowRight, Globe, RefreshCw,
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';

import stationDetailImg   from '../assets/images/platform/station-detail.png';
import sitesListImg        from '../assets/images/platform/sites-list.png';
import stationConfigImg    from '../assets/images/platform/station-config.png';
import securityProfilesImg from '../assets/images/platform/security-profiles.png';
import sessionDetailsImg   from '../assets/images/platform/session-details.png';
import csoManagementImg    from '../assets/images/platform/cso-management.png';
import ocpiIntegrationImg  from '../assets/images/platform/ocpi-integration.png';

type ScreenId = 'station' | 'sites' | 'config' | 'security' | 'session' | 'cso' | 'ocpi';

interface Screen {
  id: ScreenId;
  title: string;
  subtitle: string;
  badge: string;
  image: string;
  icon: React.ElementType;
  description: string;
  keyFeatures: string[];
}

const SCREENS: Screen[] = [
  {
    id: 'station',
    title: 'Live Station Detail',
    subtitle: 'Real-time transaction monitor & OCPP message stream',
    badge: 'OCPP 1.6 / 2.0.1 / 2.1',
    image: stationDetailImg,
    icon: Activity,
    description: 'Full station telemetry in one view — active transaction power curve, connector status, energy delivered, SoC, and a live OCPP WebSocket message stream for real-time protocol debugging.',
    keyFeatures: [
      'Live kW power delivery and delivered kWh per connector',
      'Active transaction with SoC ring and elapsed time',
      'Streaming OCPP JSON console (BootNotification, StatusNotification, MeterValues…)',
      'Remote commands: Unlock Connector, Soft Reset, Hard Reset',
    ],
  },
  {
    id: 'sites',
    title: 'Charging Sites Management',
    subtitle: 'Multi-site network overview with live map',
    badge: 'Multi-Tenant',
    image: sitesListImg,
    icon: MapPin,
    description: 'Manage your entire charging network from a single view. Sites display live status — Active, Maintenance, or Inactive — with a real-time map pinpointing each location and connector density.',
    keyFeatures: [
      'Network-wide site list with status badges (Active / Maintenance / Inactive)',
      'Real-time geo map with per-site connector count',
      'Search and filter by site name, city, or status',
      'One-click navigation to site detail and provisioning controls',
    ],
  },
  {
    id: 'config',
    title: 'Station Variable Configuration',
    subtitle: 'Fine-grained OCPP parameter management',
    badge: 'OCPP Device Model',
    image: stationConfigImg,
    icon: SlidersHorizontal,
    description: 'Read and write OCPP variables directly from the console — HeartbeatInterval, metering sample rates, authorization flow, charging profiles, and diagnostics. Editable vs station-reported fields are clearly distinguished.',
    keyFeatures: [
      'Grouped variable editor: Connectivity, Metering, Authorization, Charging',
      'Editable (operator-set) vs read-only (station-reported) field separation',
      'Smart Charging profile management',
      'Live latency indicator and firmware version display',
    ],
  },
  {
    id: 'security',
    title: 'Security Profile Management',
    subtitle: 'OCPP security profiles 0 – 3 with certificate management',
    badge: 'Mutual TLS Ready',
    image: securityProfilesImg,
    icon: Lock,
    description: 'Select and apply OCPP security profiles per station — from no-auth to full Mutual TLS — with certificate integrity checks and in-console credential rotation. Supports all four OCPP security profile levels.',
    keyFeatures: [
      'Profile 0: No auth (development / lab use)',
      'Profile 1: Basic Auth — single-credential password protection',
      'Profile 2: TLS (Default) — industry standard, CSMS-signed certificates',
      'Profile 3: Mutual TLS — full station-and-CSMS certificate authentication',
    ],
  },
  {
    id: 'session',
    title: 'Session Details & Event Timeline',
    subtitle: 'Full transaction audit trail with meter diagnostics',
    badge: 'OCPP 2.0.1 Events',
    image: sessionDetailsImg,
    icon: Zap,
    description: 'Every charging session is fully traceable — from start to stop — with a chronological event timeline, meter diagnostic readings, and authorization details. Export logs or stop a live session directly from the console.',
    keyFeatures: [
      'Charging state machine: EV Connected → Authorizing → Charging → Finishing',
      'Event timeline with TransactionEvent, ChargingStateChanged entries',
      'Meter diagnostics: voltage, current, power factor, signal strength',
      'Authorization info: token type, RFID/EMAID, auth method',
    ],
  },
  {
    id: 'cso',
    title: 'CSO Management & Branding',
    subtitle: 'Multi-tenant operator onboarding with white-label configuration',
    badge: 'White-Label Ready',
    image: csoManagementImg,
    icon: Building2,
    description: 'Each Charge Station Operator (CSO) gets their own isolated tenant with custom branding, default currency, timezone, locale, and a live list of their associated stations. The platform is white-labeled per operator.',
    keyFeatures: [
      'Per-CSO branding: logo URL, thumbnail, display name',
      'OCPI CPO identity: country code, party ID, public website',
      'Default currency, timezone, and locale per operator',
      'Live station roster with model, status, and last-ping time',
    ],
  },
  {
    id: 'ocpi',
    title: 'OCPI Roaming Integration',
    subtitle: 'Live audit stream with per-module configuration',
    badge: 'OCPI 2.2.1 / 2.3',
    image: ocpiIntegrationImg,
    icon: Globe,
    description: 'Connect to any OCPI roaming hub — Hubject, Gireve, or peer-to-peer eMSPs — with per-module toggles for Locations, Sessions, Tariffs, and Authorization. A live audit stream shows every OCPI call in real time.',
    keyFeatures: [
      'Module toggles: Locations, Sessions, Tariffs, Authorization (enable/disable per integration)',
      'Live audit log: endpoint, status code, payload snippet — exportable to CSV',
      'Service health panel: 30-day uptime, avg response time, sync error count',
      'Quick actions: Bulk Push Activities, Force Sync All',
    ],
  },
];

export const PlatformScreenshotsGallery: React.FC = () => {
  const { openDemo: onOpenDemo, openTrial: onOpenTrial } = useAppContext();
  const [selectedTab, setSelectedTab] = useState<ScreenId>('station');

  const activeScreen = SCREENS.find((s) => s.id === selectedTab)!;
  const Icon = activeScreen.icon;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold font-mono-code text-[#006356] uppercase">
            <Layers className="w-4 h-4 text-[#007e6e]" />
            QPower Operator Console
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1A2E28] font-headline">
            Inside the Operator Console
          </h2>
          <p className="text-xs sm:text-sm text-[#3e4946] max-w-2xl">
            Browse the screens your team will use every day, white-labeled for your brand and deployed per operator.
          </p>
        </div>
        <button
          onClick={onOpenTrial}
          className="px-4 py-2.5 rounded-xl bg-[#006356] hover:bg-[#004d43] text-white text-xs font-bold font-headline transition-colors cursor-pointer shadow-xs whitespace-nowrap"
        >
          Start Free Trial
        </button>
      </div>

      {/* Tab selector — wraps to multiple rows instead of a single scrolling strip */}
      <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-[#F0F4F2] border border-[#D4E0D8]">
        {SCREENS.map(({ id, title, icon: TabIcon }) => (
          <button
            key={id}
            onClick={() => setSelectedTab(id)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold font-headline whitespace-nowrap transition-all cursor-pointer ${
              selectedTab === id
                ? 'bg-white text-[#006356] shadow-sm'
                : 'text-[#6e7a76] hover:text-[#1A2E28] hover:bg-white/50'
            }`}
          >
            <TabIcon className="w-3.5 h-3.5" />
            {title}
          </button>
        ))}
      </div>

      {/* Main content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Screenshot */}
        <div className="lg:col-span-8 rounded-2xl overflow-hidden border border-[#D4E0D8] shadow-lg bg-white">
          <img
            src={activeScreen.image}
            alt={activeScreen.title}
            className="w-full h-auto block"
          />
        </div>

        {/* Info panel */}
        <div className="lg:col-span-4 space-y-5">
          <div className="p-5 rounded-2xl bg-white border border-[#D4E0D8] space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="w-10 h-10 rounded-xl bg-[#e1f9ef] text-[#006356] flex items-center justify-center flex-shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-mono-code font-bold px-2 py-1 rounded-lg bg-[#FAFAF8] border border-[#D4E0D8] text-[#006356] text-right">
                {activeScreen.badge}
              </span>
            </div>

            <div>
              <h3 className="text-base font-bold text-[#1A2E28] font-headline">{activeScreen.title}</h3>
              <p className="text-[11px] text-[#007e6e] font-mono-code mt-0.5">{activeScreen.subtitle}</p>
            </div>

            <p className="text-xs text-[#3e4946] leading-relaxed">{activeScreen.description}</p>

            <div className="pt-1 space-y-2">
              {activeScreen.keyFeatures.map((f) => (
                <div key={f} className="flex items-start gap-2 text-xs text-[#3e4946]">
                  <ChevronRight className="w-3.5 h-3.5 text-[#007e6e] flex-shrink-0 mt-0.5" />
                  <span>{f}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Protocol note */}
          <div className="p-3 rounded-xl bg-[#e1f9ef]/60 border border-[#bdc9c5]/40 flex items-center gap-2 text-xs text-[#006356] font-mono-code">
            <ShieldCheck className="w-4 h-4 flex-shrink-0" />
            <span>OCPP 1.6-J · 2.0.1 · 2.1 &nbsp;|&nbsp; OCPI 2.2.1 · 2.3</span>
          </div>

          <button
            onClick={onOpenDemo}
            className="w-full py-2.5 rounded-xl bg-[#006356] hover:bg-[#004d43] text-white text-xs font-bold font-headline flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            Request Live Platform Demo
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Thumbnail grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 pt-2">
        {SCREENS.map(({ id, title, image }) => (
          <button
            key={id}
            onClick={() => setSelectedTab(id)}
            className={`rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
              selectedTab === id
                ? 'border-[#007e6e] shadow-md'
                : 'border-[#D4E0D8] opacity-60 hover:opacity-100 hover:border-[#bdc9c5]'
            }`}
            title={title}
          >
            <img src={image} alt={title} className="w-full h-auto block" />
          </button>
        ))}
      </div>
    </div>
  );
};

export default PlatformScreenshotsGallery;
