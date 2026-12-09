import { Link } from 'react-router-dom';
import {
  Server, Smartphone, Cpu, Calculator,
  Sparkles, ShieldCheck, ArrowRight,
  Globe2, Layers, DownloadCloud,
} from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import AppScreenshotsShowcase from '@/components/AppScreenshotsShowcase';
import PlatformScreenshotsGallery from '@/components/PlatformScreenshotsGallery';

import heroImg from '@/assets/images/ev_hero_urban_hub_1788370765555.jpg';

export default function HomePage() {
  const { openDemo, openTrial, openDownload } = useAppContext();

  return (
    <div className="space-y-20 pb-16">

      {/* Hero */}
      <section className="relative overflow-hidden pt-16 sm:pt-24 pb-20 text-white min-h-[640px] flex items-center">
        <div className="absolute inset-0 z-0">
          <img
            src={heroImg}
            alt="QPower EV Charging Infrastructure"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b1b16]/95 via-[#0e241e]/85 to-[#0b1b16]/75" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#091612] via-transparent to-[#091612]/60" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="text-center max-w-4xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#006356]/90 border border-[#a3e635]/40 text-xs font-bold text-[#e1f9ef] uppercase tracking-wider font-mono-code backdrop-blur-md shadow-lg">
              <span className="w-2 h-2 rounded-full bg-[#a3e635] animate-ping" />
              The Open EV Software Platform • Stockholm, Sweden
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight font-headline leading-[1.1] drop-shadow-sm">
              The Operating System for EV Charging Operators
            </h1>

            <p className="text-base sm:text-xl text-white/85 max-w-2xl mx-auto leading-relaxed">
              QPower provides the software backbone for modern electric mobility: the{' '}
              <strong className="text-white">QPower EV Platform</strong> for charge point operators,
              white-label driver mobile apps, and free developer protocol test tools.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                onClick={openTrial}
                className="px-7 py-4 rounded-xl bg-[#007e6e] hover:bg-[#006356] text-white text-xs sm:text-sm font-bold font-headline flex items-center gap-2 shadow-lg transition-all cursor-pointer border border-[#a3e635]/30 hover:scale-[1.02]"
              >
                <Sparkles className="w-4 h-4 text-[#a3e635]" />
                Start 30-Day Free QPower Trial
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => openDemo()}
                className="px-7 py-4 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-bold font-headline border border-white/30 backdrop-blur-md transition-all cursor-pointer"
              >
                Book a Technical Demo
              </button>
            </div>

            {/* Metrics */}
            <div className="pt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto text-left font-mono-code">
              {[
                { label: 'Standards', value: 'OCPP & OCPI', sub: '100% Open & Interoperable', subClass: 'text-[#a3e635]' },
                { label: 'Coverage', value: 'EU-Wide', sub: 'Multi-Market, Multi-Currency', subClass: 'text-white/70' },
                { label: 'Infrastructure', value: 'AWS Serverless', sub: 'Auto-Healing Engine · EU-Hosted', subClass: 'text-emerald-400' },
                { label: 'Pricing', value: 'From €2.50', sub: 'per charger / month', subClass: 'text-[#a3e635]' },
              ].map(({ label, value, sub, subClass }) => (
                <div key={label} className="p-4 rounded-2xl bg-black/40 border border-white/15 backdrop-blur-md shadow-lg">
                  <div className="text-[11px] text-white/70 uppercase">{label}</div>
                  <div className="text-base font-bold text-white">{value}</div>
                  <div className={`text-[10px] ${subClass}`}>{sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Driver Mobile App showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AppScreenshotsShowcase />
      </section>

      {/* Operator CSMS screenshots */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <PlatformScreenshotsGallery />
      </section>

      {/* Product portfolio */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold font-mono-code text-[#006356] uppercase">
            <Layers className="w-4 h-4 text-[#007e6e]" />
            Structured Product Portfolio
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1A2E28] font-headline">
            Complete EV Charging Software Suite
          </h2>
          <p className="text-sm sm:text-base text-[#3e4946]">
            Explore our specialized products designed for charge point operators, eMSPs, fleet managers, and developers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* EV Platform */}
          <div className="p-8 rounded-3xl bg-white border border-[#D4E0D8] hover:border-[#007e6e] transition-all hover:shadow-lg flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div className="w-12 h-12 rounded-2xl bg-[#e1f9ef] text-[#006356] flex items-center justify-center shadow-2xs">
                  <Server className="w-6 h-6" />
                </div>
                <span className="text-xs font-mono-code font-bold px-2.5 py-1 rounded-full bg-[#006356] text-white">Flagship Platform</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-[#1A2E28] font-headline">QPower EV Platform</h3>
                <p className="text-xs font-semibold text-[#007e6e] font-mono-code mt-0.5">Real-Time EV Station & Fleet Orchestration</p>
              </div>
              <p className="text-xs sm:text-sm text-[#3e4946] leading-relaxed">
                Connect and manage all your AC and DC chargers with multi-vendor OCPP 1.6/2.0.1 compliance, dynamic load management (DLM), time-of-use tariffs, and automated self-healing.
              </p>
              <div className="pt-2 flex flex-wrap gap-2 font-mono-code text-[11px]">
                {['OCPP 1.6-J & 2.0.1', 'Dynamic Tariffs', 'Smart DLM'].map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-lg bg-[#FAFAF8] border border-[#D4E0D8] text-[#1A2E28]">{t}</span>
                ))}
              </div>
            </div>
            <div className="pt-4 border-t border-[#E2EAE5] flex items-center justify-between">
              <Link to="/platform" className="text-xs font-bold text-[#006356] font-headline flex items-center gap-1.5 hover:underline">
                Explore EV Platform <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <button onClick={openTrial} className="px-4 py-2 rounded-xl bg-[#006356] text-white text-xs font-bold font-headline hover:bg-[#004d43] cursor-pointer">
                Start Trial
              </button>
            </div>
          </div>

          {/* Driver App */}
          <div className="p-8 rounded-3xl bg-white border border-[#D4E0D8] hover:border-[#007e6e] transition-all hover:shadow-lg flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div className="w-12 h-12 rounded-2xl bg-[#e1f9ef] text-[#006356] flex items-center justify-center shadow-2xs">
                  <Smartphone className="w-6 h-6" />
                </div>
                <span className="text-xs font-mono-code font-bold px-2.5 py-1 rounded-full bg-[#0284c7] text-white">Turnkey Mobile App</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-[#1A2E28] font-headline">QPower Driver Mobile App</h3>
                <p className="text-xs font-semibold text-[#007e6e] font-mono-code mt-0.5">White-Label iOS & Android Applications</p>
              </div>
              <p className="text-xs sm:text-sm text-[#3e4946] leading-relaxed">
                Provide your drivers with an ultra-smooth experience: real-time station availability, one-tap QR/NFC start, live kW charging telemetry, card & Swish payments, and RFID fleet cards.
              </p>
              <div className="pt-2 flex flex-wrap gap-2 font-mono-code text-[11px]">
                {['iOS & Android', 'Stripe & Swish', 'Custom Branding'].map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-lg bg-[#FAFAF8] border border-[#D4E0D8] text-[#1A2E28]">{t}</span>
                ))}
              </div>
            </div>
            <div className="pt-4 border-t border-[#E2EAE5] flex items-center justify-between">
              <Link to="/app" className="text-xs font-bold text-[#006356] font-headline flex items-center gap-1.5 hover:underline">
                View Mobile App Details <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <button onClick={() => openDemo('Mobile App Demo')} className="px-4 py-2 rounded-xl bg-[#FAFAF8] border border-[#D4E0D8] text-[#1A2E28] text-xs font-bold font-headline hover:bg-[#F5F7F6] cursor-pointer">
                Request Demo
              </button>
            </div>
          </div>

          {/* Simulators */}
          <div className="p-8 rounded-3xl bg-white border border-[#D4E0D8] hover:border-[#007e6e] transition-all hover:shadow-lg flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div className="w-12 h-12 rounded-2xl bg-[#e1f9ef] text-[#006356] flex items-center justify-center shadow-2xs">
                  <Cpu className="w-6 h-6" />
                </div>
                <span className="text-xs font-mono-code font-bold px-2.5 py-1 rounded-full bg-[#a3e635] text-[#1A2E28]">Free Developer Tools</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-[#1A2E28] font-headline">Protocol Simulators (OCPP & OCPI)</h3>
                <p className="text-xs font-semibold text-[#007e6e] font-mono-code mt-0.5">Free, Open-Source Web Tools on GitHub</p>
              </div>
              <p className="text-xs sm:text-sm text-[#3e4946] leading-relaxed">
                100% free and open source — simulate charging stations (OCPP 1.6/2.0.1) and roaming endpoints (OCPI 2.2.1) without physical hardware.
              </p>
              <div className="pt-2 flex flex-wrap gap-2 font-mono-code text-[11px]">
                {['Free & Open Source', 'Web UI + Node.js', 'On GitHub'].map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-lg bg-[#FAFAF8] border border-[#D4E0D8] text-[#1A2E28]">{t}</span>
                ))}
              </div>
            </div>
            <div className="pt-4 border-t border-[#E2EAE5] flex items-center justify-between">
              <Link to="/simulators" className="text-xs font-bold text-[#006356] font-headline flex items-center gap-1.5 hover:underline">
                Explore Simulators <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <button onClick={() => openDownload('ocpp')} className="px-4 py-2 rounded-xl bg-[#e1f9ef] text-[#006356] text-xs font-bold font-headline hover:bg-[#d6ede4] cursor-pointer flex items-center gap-1.5">
                <DownloadCloud className="w-3.5 h-3.5" /> Free Download
              </button>
            </div>
          </div>

        </div>

        {/* Pricing Calculator — not a 4th product, but a core capability in its own right */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0b1b16] to-[#1A2E28] text-white p-8 sm:p-12 shadow-xl">
          <div className="relative z-10 flex flex-col lg:flex-row items-center gap-10">
            <div className="flex-1 space-y-4 text-center lg:text-left">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono-code font-bold uppercase tracking-wider text-[#a3e635]">
                <Calculator className="w-4 h-4" /> Live Pricing Engine
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold font-headline">
                Configure Your Network, See the Cost Instantly
              </h3>
              <p className="text-sm text-white/80 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Add charge points, pick your market, and toggle optional modules the way you'd build an estimate in a cloud pricing calculator &mdash; the monthly and annual subscription cost updates live, drawn directly from our own catalog and pricing APIs.
              </p>
              <div className="flex justify-center lg:justify-start pt-2">
                <Link
                  to="/pricing"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#a3e635] text-[#1A2E28] text-xs font-bold font-headline hover:bg-white transition-all"
                >
                  Open Pricing Calculator <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="flex-1 w-full max-w-sm">
              <div className="text-[10px] font-mono-code uppercase tracking-wider text-white/50 mb-2 text-center lg:text-left">
                Example Estimate
              </div>
              <div className="rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md p-5 space-y-3 font-mono-code text-xs">
                <div className="flex justify-between text-white/70"><span>Base EV Platform</span><span>€49 / mo</span></div>
                <div className="flex justify-between text-white/70"><span>50 Charge Points</span><span>€125 / mo</span></div>
                <div className="flex justify-between text-white/70"><span>Smart DLM Module</span><span>€29 / mo</span></div>
                <div className="h-px bg-white/15" />
                <div className="flex justify-between text-white font-bold text-sm"><span>Estimated Total</span><span>€203 / mo</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trial CTA banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#1A2E28] text-white rounded-3xl p-8 sm:p-12 shadow-xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl">
            <span className="text-xs font-mono-code text-[#a3e635] font-bold uppercase">Instant Cloud Provisioning</span>
            <h3 className="text-2xl sm:text-4xl font-extrabold font-headline">Ready to Upgrade Your EV Network?</h3>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
              Start your 30-day free QPower trial or book a session with our protocol specialists to see how QPower eliminates vendor lock-in.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <button
              onClick={openTrial}
              className="px-6 py-3.5 rounded-xl bg-[#006356] hover:bg-[#007e6e] text-white text-xs font-bold font-headline flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-[#a3e635]" />
              Start Free QPower Trial
            </button>
            <button
              onClick={() => openDemo()}
              className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold font-headline flex items-center justify-center gap-2 border border-white/20 transition-all cursor-pointer"
            >
              Book a Demo
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
