import { Link } from 'react-router-dom';
import {
  Server, Sparkles, ShieldCheck, Globe2, Cpu,
  ArrowRight, Sliders, Award, Zap, Building2,
  Activity, Lock, RefreshCw, CreditCard, KeyRound,
  Users, Receipt, Mail,
} from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import PlatformScreenshotsGallery from '@/components/PlatformScreenshotsGallery';

const HARDWARE_PARTNERS = [
  'ABB E-Mobility', 'Alfen', 'Kempower', 'Zaptec', 'Easee',
  'Schneider Electric', 'Wallbox', 'EVBox', 'Tritium',
  'Delta Electronics', 'Compleo', 'Enel X',
];

const PILLARS = [
  {
    icon: Server,
    title: 'OCPP Station Management',
    badge: 'OCPP 1.6 / 2.0.1 / 2.1',
    desc: 'Connect any charger from any vendor via OCPP 1.6-J, 2.0.1, or 2.1 over WebSocket. Heartbeat monitoring, remote reboot, unlock connector, firmware diagnostics, and full OCPP variable management through the Ra console.',
  },
  {
    icon: Globe2,
    title: 'OCPI Roaming Integration',
    badge: 'OCPI 2.2.1 / 2.3',
    desc: 'Full CPO-side OCPI implementation — credentials handshake, location sync, session push, tariff exchange, and authorization token management. Live audit stream shows every API call with status code and payload.',
  },
  {
    icon: Building2,
    title: 'Multi-Tenant CSO Architecture',
    badge: 'White-Label Ready',
    desc: 'Every Charge Station Operator gets an isolated tenant with their own OCPI identity (country code + party ID), branding, default currency, timezone, and locale. The Ra operator console is fully white-labeled per CSO.',
  },
  {
    icon: Lock,
    title: 'Security Profile Management',
    badge: 'Profiles 0 – 3',
    desc: 'Apply OCPP security profiles per station — from no-auth (Profile 0) through Basic Auth (1), TLS with CSMS-signed certificates (2), to full Mutual TLS (3). Certificate integrity is tracked and renewal is managed in-console.',
  },
  {
    icon: Activity,
    title: 'Real-Time Session Tracking',
    badge: 'Live Event Log',
    desc: 'Every charging session is fully audited — charging state machine transitions, meter readings, authorization details, stop reason, and a live OCPP message stream per station. Export session logs to CSV at any time.',
  },
  {
    icon: CreditCard,
    title: 'Payments & Billing',
    badge: 'Stripe · Swish · Wallet',
    desc: 'Accept card, Swish, and wallet payments per tenant, with configurable providers per market, automated hold-and-capture, refunds, and scheduled payouts straight to your bank account.',
  },
  {
    icon: KeyRound,
    title: 'SSO & Access Control',
    badge: 'SAML / OIDC',
    desc: 'Operator staff sign in via enterprise SSO or email, with role-based permissions, group assignments, and full multi-tenant isolation across every CSO and eMSP instance.',
  },
  {
    icon: Users,
    title: 'Customer & Fleet Directory',
    badge: 'Unified Identity',
    desc: 'One customer identity across app, web, RFID, and QR — with vehicle and payment token linkage, and invoice-based fleet accounts for company drivers.',
  },
  {
    icon: Receipt,
    title: 'Subscription & Usage Billing',
    badge: 'Metered Plans',
    desc: 'Tenant subscription plans with usage-based metrics and rates, automated invoicing, and a running usage ledger per billable metric — all configurable per market.',
  },
  {
    icon: Mail,
    title: 'Automated Email & Notifications',
    badge: 'Visual Template Designer',
    desc: 'Transactional emails for invites, invoices, and alerts, built with a visual drag-and-drop template designer and delivered through a multi-provider pipeline.',
  },
  {
    icon: Zap,
    title: 'Smart Charging',
    badge: 'In Development',
    desc: 'Smart charging profile management via SetChargingProfile is under active development. The Ra UI tab is live — power schedule configuration will be available in an upcoming release.',
  },
];

export default function PlatformPage() {
  const { openDemo, openTrial } = useAppContext();

  return (
    <div className="py-12 sm:py-16 bg-[#FAFAF8] space-y-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">

        {/* Header */}
        <div className="text-center max-w-4xl mx-auto space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e1f9ef] border border-[#bdc9c5]/60 text-xs font-bold text-[#006356] uppercase tracking-wider font-mono-code">
            <Server className="w-3.5 h-3.5 text-[#007e6e]" />
            QPower EV Platform — Charge Management System
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#1A2E28] tracking-tight font-headline">
            The QPower EV Platform
          </h1>
          <p className="text-base sm:text-lg text-[#3e4946] max-w-2xl mx-auto leading-relaxed">
            A production-grade, multi-tenant CSMS built for Charge Point Operators. OCPP 1.6 through 2.1, full OCPI 2.2.1/2.3 roaming, white-label operator console, and a serverless cloud architecture that scales per session.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={openTrial}
              className="px-6 py-3 rounded-xl bg-[#006356] hover:bg-[#004d43] text-white text-xs font-bold font-headline flex items-center gap-2 shadow-md transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-[#a3e635]" />
              Start 30-Day Free Trial
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => openDemo('QPower Platform Walkthrough')}
              className="px-6 py-3 rounded-xl bg-white hover:bg-[#F5F7F6] text-[#1A2E28] text-xs font-bold font-headline border border-[#D4E0D8] transition-colors cursor-pointer"
            >
              Schedule Live Demo
            </button>
          </div>
        </div>

        {/* Real screenshot gallery */}
        <PlatformScreenshotsGallery />

        {/* Feature pillars */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1A2E28] font-headline">
              Built for Production CPO Operations
            </h2>
            <p className="text-xs sm:text-sm text-[#3e4946] mt-2">
              Every feature below is confirmed and running in production — not aspirational marketing copy.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PILLARS.map(({ icon: Icon, title, badge, desc }) => (
              <div key={title} className="p-6 rounded-2xl bg-white border border-[#D4E0D8] hover:border-[#007e6e] transition-all hover:shadow-md flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <div className="w-10 h-10 rounded-xl bg-[#e1f9ef] text-[#006356] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className={`text-[10px] font-mono-code font-bold px-2 py-0.5 rounded border ${
                      badge === 'In Development'
                        ? 'bg-amber-50 border-amber-200 text-amber-700'
                        : 'bg-[#FAFAF8] border-[#D4E0D8] text-[#006356]'
                    }`}>
                      {badge}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#1A2E28] font-headline">{title}</h3>
                  <p className="text-xs text-[#3e4946] leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}

            {/* Trial CTA card */}
            <div className="p-6 rounded-2xl bg-[#1A2E28] text-white flex flex-col justify-between space-y-4 shadow-md">
              <div>
                <span className="text-[10px] font-mono-code text-[#a3e635] font-bold uppercase">Ready in minutes</span>
                <h3 className="text-lg font-bold font-headline mt-1">Connect Your First Charger</h3>
                <p className="text-xs text-white/70 mt-2">
                  Point any OCPP-capable charger at your trial CSMS URL and start a live session. No hardware? Use our OCPP simulator instead.
                </p>
              </div>
              <button
                onClick={openTrial}
                className="w-full py-2.5 rounded-xl bg-[#006356] hover:bg-[#007e6e] text-white text-xs font-bold font-headline flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#a3e635]" />
                Start Free QPower Trial
              </button>
            </div>
          </div>
        </div>

        {/* Pricing calculator — a dedicated calculator page is planned; link there for now */}
        <Link
          id="calculator"
          to="/pricing"
          className="group flex flex-col sm:flex-row items-center gap-5 p-6 rounded-3xl bg-white border border-[#D4E0D8] hover:border-[#007e6e] transition-all hover:shadow-md"
        >
          <div className="w-12 h-12 shrink-0 rounded-2xl bg-[#e1f9ef] text-[#006356] flex items-center justify-center">
            <Sliders className="w-6 h-6" />
          </div>
          <div className="flex-1 text-center sm:text-left">
            <div className="text-xs font-mono-code font-bold uppercase tracking-wider text-[#007e6e]">Live Pricing Engine</div>
            <h3 className="text-lg font-bold text-[#1A2E28] font-headline">Estimate Your Platform Cost</h3>
            <p className="text-xs sm:text-sm text-[#3e4946]">
              Configure your network and see the monthly cost per charge point update instantly.
            </p>
          </div>
          <span className="shrink-0 text-xs font-bold text-[#006356] font-headline flex items-center gap-1.5 group-hover:underline">
            Open Pricing Calculator <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </Link>

        {/* Hardware interoperability */}
        <div className="p-8 sm:p-10 rounded-3xl bg-white border border-[#D4E0D8] space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold font-mono-code text-[#006356] uppercase">
              <Award className="w-4 h-4 text-[#007e6e]" />
              Hardware Compatibility
            </div>
            <h3 className="text-2xl font-bold text-[#1A2E28] font-headline">
              Works with Any OCPP-Capable Hardware
            </h3>
            <p className="text-xs sm:text-sm text-[#3e4946]">
              If it speaks OCPP, the QPower EV Platform connects to it &mdash; no proprietary gateway, no vendor lock-in. Tested against hardware from these manufacturers:
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {HARDWARE_PARTNERS.map((brand) => (
              <div key={brand} className="p-3.5 rounded-xl bg-[#FAFAF8] border border-[#D4E0D8] text-center text-xs font-bold text-[#1A2E28] font-headline hover:bg-[#e1f9ef]/40 transition-colors">
                {brand}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
