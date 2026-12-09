import {
  Smartphone, Sparkles, Zap, MapPin, CreditCard,
  ArrowRight, Car, QrCode, Activity, Globe2,
  RefreshCw, BarChart3,
} from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import AppScreenshotsShowcase from '@/components/AppScreenshotsShowcase';

const FEATURES = [
  {
    icon: MapPin,
    title: 'Live Charger Map',
    desc: 'Full-screen map with real-time connector availability. Filter by speed, connector type (CCS2, CHAdeMO, Type 2), or availability. Tap any pin to see max kW, connector count, and get directions.',
  },
  {
    icon: QrCode,
    title: 'QR Scan to Start',
    desc: 'Scan the on-charger QR code to immediately view the EVSE, set a kWh charging goal, confirm your vehicle and payment method, then start the session — no account login required for ad-hoc drivers.',
  },
  {
    icon: Activity,
    title: 'Live Session HUD',
    desc: 'Real-time SoC ring, delivered kWh, live power curve (kW AC or DC), voltage, elapsed time, remaining estimate, and running cost. One tap to remotely end the session at any time.',
  },
  {
    icon: Car,
    title: 'My Garage',
    desc: 'Drivers register their vehicles with range estimates. The app tracks charging history per vehicle and surfaces range-relevant nearby stations automatically.',
  },
  {
    icon: CreditCard,
    title: 'Flexible Payments',
    desc: 'Card payments via Stripe, Swish, and in-app wallet top-ups, plus RFID fleet cards for authorized fleet billing. Partial refunds are supported and shown inline in transaction history.',
  },
  {
    icon: Globe2,
    title: '100% White-Label',
    desc: 'Ships under your brand on the App Store today, with Android in development. Custom name, icon, colors, and "Powered by" label. Multi-language support — Swedish, English, and more.',
  },
  {
    icon: BarChart3,
    title: 'Spending & Reporting',
    desc: 'Drivers see a full transaction history with per-session cost, kWh, and timestamps. Fleet managers get consolidated monthly usage reports per vehicle or RFID card.',
  },
  {
    icon: RefreshCw,
    title: 'Set Charging Goal',
    desc: 'Before starting, drivers dial in a kWh target or a time limit. The session stops automatically when the goal is reached — no manual monitoring needed.',
  },
];

const PAYMENT_METHODS = [
  'Stripe (Card)', 'Swish', 'In-App Wallet', 'RFID Fleet Card',
];

export default function MobileAppPage() {
  const { openDemo } = useAppContext();

  return (
    <div className="py-12 sm:py-16 bg-[#FAFAF8] space-y-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e1f9ef] border border-[#bdc9c5]/60 text-xs font-bold text-[#006356] uppercase tracking-wider font-mono-code">
            <Smartphone className="w-3.5 h-3.5 text-[#007e6e]" />
            QPower Driver & Fleet App
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#1A2E28] tracking-tight font-headline">
            QPower EV Charging App
          </h1>
          <p className="text-base sm:text-lg text-[#3e4946] leading-relaxed">
            The native iOS charging app built on the QPower EV Platform. Ships as the QPower-branded app or fully white-labeled under your own name and design — available now on the App Store, with Android in development.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={() => openDemo('QPower White-Label App')}
              className="px-6 py-3 rounded-xl bg-[#006356] hover:bg-[#004d43] text-white text-xs font-bold font-headline flex items-center gap-2 shadow-md transition-all cursor-pointer"
            >
              Request App Demo
              <ArrowRight className="w-4 h-4 text-[#a3e635]" />
            </button>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <a
              href="https://apps.apple.com/se/app/qpower/id1661528690"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-xl bg-black hover:bg-[#1a1a1a] text-white transition-colors"
            >
              <svg viewBox="0 0 384 512" className="w-7 h-7 fill-white" aria-hidden="true">
                <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/>
              </svg>
              <span className="text-left leading-tight">
                <span className="block text-[9px] font-medium tracking-wide">Download on the</span>
                <span className="block text-lg font-semibold -mt-0.5 font-headline">App Store</span>
              </span>
            </a>
          </div>
        </div>

        {/* Real screenshots */}
        <AppScreenshotsShowcase />

        {/* Payment methods callout */}
        <div className="bg-[#1A2E28] text-white rounded-3xl p-8 sm:p-10 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-xs font-mono-code text-[#a3e635] font-bold uppercase">No lock-in on payment processors</span>
              <h3 className="text-xl sm:text-2xl font-extrabold font-headline">Accepted Payment Methods</h3>
              <p className="text-xs sm:text-sm text-white/70">
                The app connects to multiple payment providers through our own payment service layer. Operators choose which methods to enable per deployment.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {PAYMENT_METHODS.map((m) => (
              <span key={m} className="px-3 py-1.5 rounded-xl bg-white/10 border border-white/10 text-xs font-mono-code font-bold text-white">
                {m}
              </span>
            ))}
          </div>
        </div>

        {/* Feature grid */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1A2E28] font-headline">
              Built for Real Driver Workflows
            </h2>
            <p className="text-xs sm:text-sm text-[#3e4946] mt-2">
              Every feature below is live in the current app — not a roadmap item.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="p-5 rounded-2xl bg-white border border-[#D4E0D8] hover:border-[#007e6e] transition-all hover:shadow-md space-y-3">
                <div className="w-10 h-10 rounded-xl bg-[#e1f9ef] text-[#006356] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#1A2E28] font-headline">{title}</h3>
                <p className="text-xs text-[#3e4946] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* White-label CTA */}
        <div className="bg-[#1A2E28] text-white rounded-3xl p-8 sm:p-12 shadow-xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl">
            <span className="text-xs font-mono-code text-[#a3e635] font-bold uppercase">Your Brand, Our Infrastructure</span>
            <h3 className="text-2xl sm:text-3xl font-extrabold font-headline">
              Launch Your Own EV Charging App
            </h3>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
              We handle the full build, App Store submission, payment processor connection, and ongoing maintenance. You own the brand, we run the stack.
            </p>
          </div>
          <button
            onClick={() => openDemo('QPower White-Label Branding Consultation')}
            className="px-6 py-3.5 rounded-xl bg-[#006356] hover:bg-[#007e6e] text-white text-xs font-bold font-headline flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer whitespace-nowrap"
          >
            Schedule Branding Review
            <ArrowRight className="w-4 h-4 text-[#a3e635]" />
          </button>
        </div>

      </div>
    </div>
  );
}
