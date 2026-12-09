import { useState } from 'react';
import {
  Cpu, Globe, DownloadCloud, Terminal,
  CheckCircle2, Copy, Check, ExternalLink,
} from 'lucide-react';
import { useAppContext } from '@/context/AppContext';

export default function SimulatorsPage() {
  const { openDownload } = useAppContext();
  const [activeTab, setActiveTab] = useState<'ocpp' | 'ocpi'>('ocpp');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const CopyButton = ({ text, id }: { text: string; id: string }) => (
    <button onClick={() => copy(text, id)} className="p-1 rounded bg-white/10 hover:bg-white/20 text-white flex-shrink-0">
      {copiedId === id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
    </button>
  );

  return (
    <div className="py-12 sm:py-16 bg-[#FAFAF8] space-y-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e1f9ef] border border-[#bdc9c5]/60 text-xs font-bold text-[#006356] uppercase tracking-wider font-mono-code">
            <Cpu className="w-3.5 h-3.5 text-[#007e6e]" />
            Free Developer Tools — No Account Required
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#1A2E28] tracking-tight font-headline">
            OCPP & OCPI Simulators
          </h1>
          <p className="text-base sm:text-lg text-[#3e4946] leading-relaxed">
            Two standalone tools — an OCPP charging station simulator and a full OCPI roaming suite — built to test your CSMS or eMSP without physical hardware. Both are free, open, and include a web UI.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={() => openDownload('ocpp')}
              className="px-6 py-3 rounded-xl bg-[#006356] hover:bg-[#004d43] text-white text-xs font-bold font-headline flex items-center gap-2 shadow-md transition-all cursor-pointer"
            >
              <DownloadCloud className="w-4 h-4 text-[#a3e635]" />
              Download Simulators
            </button>
          </div>
        </div>

        {/* Tab switcher */}
        <div className="flex justify-center">
          <div className="bg-[#E2EAE5] p-1.5 rounded-2xl flex items-center gap-2 border border-[#D4E0D8]">
            {[
              { id: 'ocpp', icon: Cpu,   label: 'OCPP Simulator (ocpp-playpen)' },
              { id: 'ocpi', icon: Globe,  label: 'OCPI Suite (charge-buddy-sim)' },
            ].map(({ id, icon: Icon, label }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id as 'ocpp' | 'ocpi')}
                className={`px-6 py-2.5 rounded-xl text-xs font-bold font-headline transition-all cursor-pointer flex items-center gap-2 ${
                  activeTab === id ? 'bg-[#006356] text-white shadow-sm' : 'text-[#3e4946] hover:text-[#1A2E28]'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* OCPP Simulator */}
        {activeTab === 'ocpp' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-in fade-in duration-150">
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-[#D4E0D8] space-y-6 shadow-xs">
              <div className="flex items-center gap-2 text-xs font-bold font-mono-code text-[#006356] uppercase">
                <Cpu className="w-4 h-4 text-[#007e6e]" />
                ocpp-playpen — Web-Based OCPP Station Emulator
              </div>
              <h2 className="text-2xl font-bold text-[#1A2E28] font-headline">
                Simulate Any OCPP Charging Station
              </h2>
              <p className="text-xs sm:text-sm text-[#3e4946] leading-relaxed">
                A React + Vite web application with a built-in server that emulates a physical charging station over WebSocket. Point it at any CSMS URL — including your QPower trial tenant — and trigger the full OCPP message lifecycle.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono-code">
                {[
                  { title: 'Full OCPP Message Coverage', desc: 'BootNotification, Heartbeat, Authorize, StartTransaction, MeterValues, StatusNotification, StopTransaction.' },
                  { title: 'Web UI + Server', desc: 'React frontend with real-time message log. No desktop install — runs in your browser via a local Node server.' },
                  { title: 'Custom Station Identity', desc: 'Set chargeBoxId, vendor, model, firmware version, and connector count via the UI.' },
                  { title: 'Live Protocol Debugger', desc: 'See every outbound request and inbound response in a scrollable JSON log — timestamped and colour-coded.' },
                ].map(({ title, desc }) => (
                  <div key={title} className="p-3.5 rounded-xl bg-[#FAFAF8] border border-[#D4E0D8] space-y-1">
                    <div className="font-bold text-[#1A2E28]">{title}</div>
                    <div className="text-[#6e7a76] text-[11px] leading-relaxed">{desc}</div>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => openDownload('ocpp')}
                  className="px-5 py-2.5 rounded-xl bg-[#006356] hover:bg-[#004d43] text-white text-xs font-bold font-headline flex items-center gap-2 cursor-pointer transition-colors"
                >
                  <DownloadCloud className="w-4 h-4 text-[#a3e635]" />
                  Download ocpp-playpen
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#1A2E28] text-white rounded-3xl p-6 sm:p-8 space-y-5 shadow-xl">
              <div className="flex justify-between items-center text-xs font-mono-code text-white/80">
                <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
                  <Terminal className="w-4 h-4" />
                  Quick Start
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">Node + Vite</span>
              </div>
              <p className="text-xs text-white/70">Clone, install, and run against your CSMS:</p>

              <div className="p-3 rounded-xl bg-black/60 font-mono-code text-xs text-emerald-300 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-white/40 text-[10px]"># Clone and start</span>
                  <CopyButton text="git clone https://github.com/qpower/ocpp-playpen && cd ocpp-playpen && npm install && npm run dev" id="clone" />
                </div>
                <div className="text-[11px] break-all text-cyan-300">
                  git clone https://github.com/qpower/ocpp-playpen
                </div>
                <div className="text-[11px]">cd ocpp-playpen && npm install && npm run dev</div>
              </div>

              <div className="p-3 rounded-xl bg-black/60 font-mono-code text-xs text-emerald-300 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-white/40 text-[10px]"># Point at your trial tenant's CSMS URL</span>
                  <CopyButton text="wss://<your-tenant>.qpower.io/ocpp16" id="url" />
                </div>
                <div className="text-[11px] break-all text-amber-300">CSMS URL: wss://&lt;your-tenant&gt;.qpower.io/ocpp16</div>
              </div>

              <div className="pt-2 text-xs text-white/60 space-y-1.5 font-mono-code text-[11px]">
                <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Free & open source</div>
                <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> No telemetry or tracking</div>
                <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Works with OCPP 1.6, 2.0.1, and 2.1 CSMS</div>
              </div>
            </div>
          </div>
        )}

        {/* OCPI Simulator */}
        {activeTab === 'ocpi' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-in fade-in duration-150">
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-[#D4E0D8] space-y-6 shadow-xs">
              <div className="flex items-center gap-2 text-xs font-bold font-mono-code text-[#006356] uppercase">
                <Globe className="w-4 h-4 text-[#007e6e]" />
                charge-buddy-sim — Full OCPI Roaming Suite (2.2.1 & 2.3)
              </div>
              <h2 className="text-2xl font-bold text-[#1A2E28] font-headline">
                Complete OCPI Peer Emulation
              </h2>
              <p className="text-xs sm:text-sm text-[#3e4946] leading-relaxed">
                A server + React web client that acts as a full OCPI 2.2.1 / 2.3 peer — CPO or eMSP side. Test credential handshakes, push locations, exchange session events, issue commands, and validate CDRs without connecting to a real roaming hub.
              </p>
              <div className="space-y-2">
                <div className="text-[11px] font-bold text-[#1A2E28] font-mono-code uppercase tracking-wider">Covered OCPI Modules</div>
                <div className="flex flex-wrap gap-2">
                  {['Credentials', 'Versions', 'Locations', 'Sessions', 'CDRs', 'Tariffs', 'Tokens', 'Commands'].map((m) => (
                    <span key={m} className="px-2.5 py-1 rounded-lg text-xs font-mono-code font-bold bg-[#e1f9ef] text-[#006356] border border-[#bdc9c5]/40">{m}</span>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono-code">
                {[
                  { title: 'Credential Handshake', desc: 'Full CREDENTIALS push/get/delete with version negotiation. Validate your CPO onboarding flow end-to-end.' },
                  { title: 'Location & EVSE Sync', desc: 'Push and pull Location objects with EVSE/connector arrays including status and physical_reference.' },
                  { title: 'CDR & Tariff Validation', desc: 'Post CDRs and verify tariff calculation — kWh price, session fee, and idle penalty — against your billing engine.' },
                  { title: 'Command Simulation', desc: 'Send START_SESSION and STOP_SESSION commands and observe the async result callback flow.' },
                ].map(({ title, desc }) => (
                  <div key={title} className="p-3.5 rounded-xl bg-[#FAFAF8] border border-[#D4E0D8] space-y-1">
                    <div className="font-bold text-[#1A2E28]">{title}</div>
                    <div className="text-[#6e7a76] text-[11px] leading-relaxed">{desc}</div>
                  </div>
                ))}
              </div>
              <button
                onClick={() => openDownload('ocpi')}
                className="px-5 py-2.5 rounded-xl bg-[#006356] hover:bg-[#004d43] text-white text-xs font-bold font-headline flex items-center gap-2 cursor-pointer transition-colors"
              >
                <DownloadCloud className="w-4 h-4 text-[#a3e635]" />
                Download charge-buddy-sim
              </button>
            </div>

            <div className="lg:col-span-5 bg-[#1A2E28] text-white rounded-3xl p-6 sm:p-8 space-y-5 shadow-xl">
              <div className="flex justify-between items-center text-xs font-mono-code text-white/80">
                <span className="flex items-center gap-1.5 text-cyan-400 font-bold">
                  <Terminal className="w-4 h-4" />
                  Quick Start
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300">Node + Vite</span>
              </div>
              <p className="text-xs text-white/70">Clone and run the server + React UI concurrently:</p>

              <div className="p-3 rounded-xl bg-black/60 font-mono-code text-xs text-cyan-300 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-white/40 text-[10px]"># Clone and start both server and UI</span>
                  <CopyButton text="git clone https://github.com/qpower/charge-buddy-sim && cd charge-buddy-sim && npm install && npm run dev" id="ocpi-clone" />
                </div>
                <div className="text-[11px] break-all">git clone https://github.com/qpower/charge-buddy-sim</div>
                <div className="text-[11px]">cd charge-buddy-sim && npm install && npm run dev</div>
              </div>

              <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs font-mono-code text-white/80 space-y-1.5">
                <div className="font-bold text-white text-[11px]">Local endpoints served:</div>
                {[
                  'GET  /ocpi/versions',
                  'GET  /ocpi/2.2.1/credentials',
                  'GET  /ocpi/2.2.1/locations',
                  'POST /ocpi/2.2.1/sessions',
                  'POST /ocpi/2.2.1/cdrs',
                  'POST /ocpi/2.2.1/commands/START_SESSION',
                ].map((e) => (
                  <div key={e} className="text-[10px] text-white/60">{e}</div>
                ))}
              </div>

              <div className="pt-2 text-xs text-white/60 space-y-1.5 font-mono-code text-[11px]">
                <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Free & open source</div>
                <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Compatible with OCPI 2.2.1 and 2.3 CPO or eMSP</div>
                <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Web UI — no Postman required</div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
