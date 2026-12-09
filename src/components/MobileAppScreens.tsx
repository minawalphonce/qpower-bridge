import React, { useState } from 'react';
import { 
  MapPin, 
  Zap, 
  BatteryCharging, 
  CreditCard, 
  Navigation, 
  Clock, 
  ShieldCheck, 
  Smartphone, 
  Sliders, 
  QrCode, 
  Wifi, 
  Signal, 
  ChevronRight,
  Sparkles,
  ArrowRight
} from 'lucide-react';

export const MobileAppScreens: React.FC = () => {
  const [appScreen, setAppScreen] = useState<'charging' | 'map' | 'wallet' | 'route'>('charging');

  return (
    <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
      {/* Interactive Screen Selector & Details */}
      <div className="w-full lg:w-1/2 space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e1f9ef] border border-[#bdc9c5]/60 text-xs font-bold text-[#006356] font-mono-code">
          <Smartphone className="w-3.5 h-3.5 text-[#007e6e]" />
          <span>Driver & Fleet Mobile Application</span>
        </div>

        <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1A2E28] font-headline tracking-tight">
          Turnkey White-Label Driver Experience
        </h3>

        <p className="text-sm sm:text-base text-[#3e4946] leading-relaxed">
          Deliver an ultra-fast, branded mobile app for your drivers. Available with custom app store branding (your logo, colors, and fonts), Apple Pay, Google Pay, and seamless NFC/QR charging activation.
        </p>

        {/* Feature screen selection buttons */}
        <div className="grid grid-cols-2 gap-3 pt-2">
          <button
            onClick={() => setAppScreen('charging')}
            className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
              appScreen === 'charging'
                ? 'bg-[#e1f9ef] border-[#007e6e] shadow-xs'
                : 'bg-white border-[#D4E0D8] hover:border-[#bdc9c5]'
            }`}
          >
            <div className="flex items-center gap-2 font-bold text-xs text-[#1A2E28] font-headline mb-1">
              <Zap className="w-4 h-4 text-[#007e6e]" />
              <span>Live Charging HUD</span>
            </div>
            <p className="text-[11px] text-[#3e4946]">Real-time power kW, SoC % & remote stop.</p>
          </button>

          <button
            onClick={() => setAppScreen('map')}
            className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
              appScreen === 'map'
                ? 'bg-[#e1f9ef] border-[#007e6e] shadow-xs'
                : 'bg-white border-[#D4E0D8] hover:border-[#bdc9c5]'
            }`}
          >
            <div className="flex items-center gap-2 font-bold text-xs text-[#1A2E28] font-headline mb-1">
              <MapPin className="w-4 h-4 text-[#007e6e]" />
              <span>Live Station Map</span>
            </div>
            <p className="text-[11px] text-[#3e4946]">Live occupancy, speed filters & reservation.</p>
          </button>

          <button
            onClick={() => setAppScreen('wallet')}
            className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
              appScreen === 'wallet'
                ? 'bg-[#e1f9ef] border-[#007e6e] shadow-xs'
                : 'bg-white border-[#D4E0D8] hover:border-[#bdc9c5]'
            }`}
          >
            <div className="flex items-center gap-2 font-bold text-xs text-[#1A2E28] font-headline mb-1">
              <CreditCard className="w-4 h-4 text-[#007e6e]" />
              <span>Digital RFID & Wallet</span>
            </div>
            <p className="text-[11px] text-[#3e4946]">Apple Pay, Google Pay & roaming passes.</p>
          </button>

          <button
            onClick={() => setAppScreen('route')}
            className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
              appScreen === 'route'
                ? 'bg-[#e1f9ef] border-[#007e6e] shadow-xs'
                : 'bg-white border-[#D4E0D8] hover:border-[#bdc9c5]'
            }`}
          >
            <div className="flex items-center gap-2 font-bold text-xs text-[#1A2E28] font-headline mb-1">
              <Navigation className="w-4 h-4 text-[#007e6e]" />
              <span>EV Route Planner</span>
            </div>
            <p className="text-[11px] text-[#3e4946]">Smart stop calculation based on vehicle battery.</p>
          </button>
        </div>

        <div className="p-4 rounded-xl bg-white border border-[#D4E0D8] flex items-center justify-between text-xs font-mono-code">
          <span className="text-[#3e4946]">Ready for iOS App Store & Google Play in 14 days</span>
          <span className="font-bold text-[#007e6e]">White-Label Ready</span>
        </div>
      </div>

      {/* Realistic Smartphone Mockup */}
      <div className="w-full lg:w-auto flex justify-center">
        <div className="w-[300px] sm:w-[320px] rounded-[44px] bg-[#111815] p-3 shadow-2xl border-[5px] border-[#2C3B35] relative">
          {/* Phone Island Notch */}
          <div className="absolute top-6 left-1/2 -translate-x-1/2 w-28 h-4 bg-black rounded-full z-20 flex items-center justify-between px-3">
            <div className="w-2 h-2 rounded-full bg-emerald-500/80" />
            <div className="w-2 h-2 rounded-full bg-white/20" />
          </div>

          {/* Screen Content */}
          <div className="rounded-[36px] bg-[#FAFAF8] text-[#1A2E28] overflow-hidden min-h-[580px] flex flex-col justify-between border border-[#D4E0D8]/40">
            {/* Status Bar */}
            <div className="px-6 pt-3 pb-2 flex justify-between items-center text-[10px] font-mono-code text-[#1A2E28]/70">
              <span className="font-bold">09:41</span>
              <div className="flex items-center gap-1.5">
                <Signal className="w-3 h-3" />
                <Wifi className="w-3 h-3" />
                <div className="w-4 h-2 rounded-xs border border-current flex items-center p-0.5">
                  <div className="w-full h-full bg-current rounded-xs" />
                </div>
              </div>
            </div>

            {/* Dynamic Screen Contents */}
            <div className="p-4 flex-1 flex flex-col justify-between">
              {appScreen === 'charging' && (
                <div className="space-y-4 animate-in fade-in">
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="text-[10px] uppercase font-mono-code text-[#006356] font-bold">Fast Charging Active</div>
                      <div className="text-sm font-bold font-headline">Stockholm Arlanda Hub</div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-mono-code font-bold">
                      CCS2 • Post 02
                    </span>
                  </div>

                  {/* Battery Circular HUD */}
                  <div className="relative w-40 h-40 mx-auto flex items-center justify-center my-2">
                    <div className="absolute inset-0 rounded-full border-8 border-[#D4E0D8]" />
                    <div className="absolute inset-0 rounded-full border-8 border-[#007e6e] border-t-transparent border-r-transparent rotate-45 animate-spin-slow" />
                    <div className="text-center">
                      <div className="text-3xl font-extrabold font-mono-code text-[#1A2E28]">78%</div>
                      <div className="text-[10px] text-emerald-600 font-bold font-mono-code flex items-center justify-center gap-1">
                        <BatteryCharging className="w-3 h-3" />
                        +145 kW
                      </div>
                      <div className="text-[9px] text-[#6e7a76]">12 min remaining</div>
                    </div>
                  </div>

                  {/* Session Metrics */}
                  <div className="grid grid-cols-2 gap-2 text-xs font-mono-code">
                    <div className="p-2.5 rounded-xl bg-white border border-[#D4E0D8]">
                      <div className="text-[10px] text-[#6e7a76]">Delivered Energy</div>
                      <div className="font-bold text-[#1A2E28]">38.4 kWh</div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white border border-[#D4E0D8]">
                      <div className="text-[10px] text-[#6e7a76]">Current Cost</div>
                      <div className="font-bold text-[#006356]">€18.43</div>
                    </div>
                  </div>

                  <button className="w-full py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs font-headline flex items-center justify-center gap-1.5 shadow-sm">
                    <span>Stop Charging Session</span>
                  </button>
                </div>
              )}

              {appScreen === 'map' && (
                <div className="space-y-3 animate-in fade-in">
                  <div className="text-xs font-bold font-headline flex items-center justify-between">
                    <span>Available Nearby Hubs</span>
                    <span className="text-[10px] font-mono-code text-[#007e6e]">Filters (CCS 150kW+)</span>
                  </div>

                  <div className="h-32 rounded-xl bg-[#e1f9ef] border border-[#bdc9c5]/60 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#006356_1px,transparent_1px)] [background-size:8px_8px]" />
                    <div className="p-2 rounded-xl bg-white shadow-md border border-[#D4E0D8] text-center z-10">
                      <div className="text-[11px] font-bold text-[#1A2E28]">4 / 6 Chargers Free</div>
                      <div className="text-[9px] text-emerald-600 font-mono-code">300 kW Ultra-Fast</div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="p-2.5 rounded-xl bg-white border border-[#D4E0D8] text-xs space-y-1">
                      <div className="flex justify-between font-bold">
                        <span>Central Station Superhub</span>
                        <span className="text-emerald-600">0.8 km</span>
                      </div>
                      <div className="text-[10px] text-[#6e7a76] font-mono-code">6x CCS2 (300kW) • 0.45 €/kWh</div>
                    </div>

                    <div className="p-2.5 rounded-xl bg-white border border-[#D4E0D8] text-xs space-y-1">
                      <div className="flex justify-between font-bold">
                        <span>West Port Park & Charge</span>
                        <span className="text-emerald-600">2.4 km</span>
                      </div>
                      <div className="text-[10px] text-[#6e7a76] font-mono-code">12x Type 2 (22kW) • 0.28 €/kWh</div>
                    </div>
                  </div>
                </div>
              )}

              {appScreen === 'wallet' && (
                <div className="space-y-3 animate-in fade-in">
                  <div className="text-xs font-bold font-headline">Digital RFID & Payment Cards</div>

                  {/* Virtual Card */}
                  <div className="p-4 rounded-2xl bg-gradient-to-br from-[#006356] to-[#1A2E28] text-white shadow-md space-y-3 font-mono-code">
                    <div className="flex justify-between items-center text-[10px]">
                      <span>QPOWER ROAMING PASS</span>
                      <Zap className="w-3.5 h-3.5 text-[#a3e635]" />
                    </div>
                    <div className="text-sm tracking-widest pt-2">SE • 9942 • 8831</div>
                    <div className="flex justify-between text-[10px] text-white/70">
                      <span>AUTO-PAY ACTIVE</span>
                      <span>Apple Pay / Hubject</span>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-white border border-[#D4E0D8] text-xs space-y-2">
                    <div className="text-[11px] font-bold">Recent Receipts (Downloadable PDF)</div>
                    <div className="flex justify-between text-[10px] font-mono-code text-[#6e7a76]">
                      <span>Aug 29 • Arlanda Hub (42 kWh)</span>
                      <span className="font-bold text-[#1A2E28]">€20.16</span>
                    </div>
                  </div>
                </div>
              )}

              {appScreen === 'route' && (
                <div className="space-y-3 animate-in fade-in">
                  <div className="text-xs font-bold font-headline">Stockholm ➔ Gothenburg Route</div>
                  <div className="p-3 rounded-xl bg-white border border-[#D4E0D8] text-xs space-y-2 font-mono-code">
                    <div className="flex items-center gap-2 text-[11px]">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      <span>Depart: 100% Battery (460 km range)</span>
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-[#006356] font-bold">
                      <Zap className="w-3.5 h-3.5" />
                      <span>Stop 1: Jönköping FastHub (18 min charge)</span>
                    </div>
                    <div className="flex items-center gap-2 text-[11px]">
                      <span className="w-2 h-2 rounded-full bg-blue-500" />
                      <span>Arrive: 62% Battery</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom App Navigation Bar */}
            <div className="bg-white border-t border-[#D4E0D8] px-4 py-2 flex justify-around items-center text-[10px] font-mono-code text-[#6e7a76]">
              <button onClick={() => setAppScreen('map')} className={`flex flex-col items-center ${appScreen === 'map' ? 'text-[#007e6e] font-bold' : ''}`}>
                <MapPin className="w-4 h-4" />
                <span>Map</span>
              </button>
              <button onClick={() => setAppScreen('charging')} className={`flex flex-col items-center ${appScreen === 'charging' ? 'text-[#007e6e] font-bold' : ''}`}>
                <Zap className="w-4 h-4" />
                <span>Charge</span>
              </button>
              <button onClick={() => setAppScreen('wallet')} className={`flex flex-col items-center ${appScreen === 'wallet' ? 'text-[#007e6e] font-bold' : ''}`}>
                <CreditCard className="w-4 h-4" />
                <span>Wallet</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileAppScreens;
