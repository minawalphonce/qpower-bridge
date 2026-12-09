import React, { useState } from 'react';
import {
  X,
  DownloadCloud,
  Cpu,
  Globe,
  CheckCircle2,
  Terminal,
  Copy,
  Check,
  ExternalLink,
} from 'lucide-react';

interface DownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTool?: string;
}

export const DownloadModal: React.FC<DownloadModalProps> = ({
  isOpen,
  onClose,
  defaultTool = 'ocpp',
}) => {
  const [activeTab, setActiveTab] = useState(defaultTool.includes('ocpi') ? 'ocpi' : 'ocpp');
  const [copiedText, setCopiedText] = useState<string | null>(null);

  if (!isOpen) return null;

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(id);
    setTimeout(() => setCopiedText(null), 3000);
  };

  const CopyButton = ({ text, id }: { text: string; id: string }) => (
    <button
      onClick={() => copyToClipboard(text, id)}
      className="p-1 rounded bg-white/10 hover:bg-white/20 text-white flex-shrink-0"
    >
      {copiedText === id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
    </button>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-[#D4E0D8] relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-[#6e7a76] hover:text-[#1A2E28] rounded-full hover:bg-[#F5F7F6] transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-2">
          <span className="p-1.5 rounded-lg bg-[#e1f9ef] text-[#006356]">
            <DownloadCloud className="w-4 h-4 text-[#007e6e]" />
          </span>
          <span className="text-xs font-mono-code font-bold uppercase tracking-wider text-[#006356]">
            Free Developer Tool
          </span>
        </div>

        <h3 className="text-2xl font-bold text-[#1A2E28] font-headline mb-2">
          Get the QPower EV Protocol Simulators
        </h3>
        <p className="text-xs sm:text-sm text-[#3e4946] mb-6">
          Both tools are open source on GitHub. Clone the repo and run it locally — no installer, no account.
        </p>

        {/* Tab switch */}
        <div className="flex bg-[#F5F7F6] p-1 rounded-xl border border-[#D4E0D8] mb-6 gap-1">
          <button
            onClick={() => setActiveTab('ocpp')}
            className={`flex-1 py-2.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2 ${
              activeTab === 'ocpp'
                ? 'bg-[#006356] text-white shadow-xs'
                : 'text-[#3e4946] hover:text-[#1A2E28]'
            }`}
          >
            <Cpu className="w-4 h-4" />
            <span>OCPP Simulator</span>
          </button>
          <button
            onClick={() => setActiveTab('ocpi')}
            className={`flex-1 py-2.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2 ${
              activeTab === 'ocpi'
                ? 'bg-[#006356] text-white shadow-xs'
                : 'text-[#3e4946] hover:text-[#1A2E28]'
            }`}
          >
            <Globe className="w-4 h-4" />
            <span>OCPI Suite</span>
          </button>
        </div>

        {activeTab === 'ocpp' ? (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-[#FAFAF8] border border-[#D4E0D8] space-y-1">
              <div className="text-xs font-bold text-[#1A2E28] font-mono-code">qpower/ocpp-playpen</div>
              <p className="text-[11px] text-[#6e7a76]">
                Web-based OCPP charging station emulator — React + Vite, runs locally over WebSocket.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-[#1A2E28] font-mono-code text-xs text-emerald-300 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-white/40 text-[10px]"># Clone and start</span>
                <CopyButton text="git clone https://github.com/qpower/ocpp-playpen && cd ocpp-playpen && npm install && npm run dev" id="ocpp-clone" />
              </div>
              <div className="text-[11px] break-all text-cyan-300">git clone https://github.com/qpower/ocpp-playpen</div>
              <div className="text-[11px]">cd ocpp-playpen && npm install && npm run dev</div>
            </div>

            <a
              href="https://github.com/qpower/ocpp-playpen"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-4 rounded-xl bg-[#006356] hover:bg-[#004d43] text-white text-xs font-bold flex items-center justify-center gap-2 cursor-pointer font-headline"
            >
              <ExternalLink className="w-4 h-4 text-[#a3e635]" />
              <span>View on GitHub</span>
            </a>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-[#FAFAF8] border border-[#D4E0D8] space-y-1">
              <div className="text-xs font-bold text-[#1A2E28] font-mono-code">qpower/charge-buddy-sim</div>
              <p className="text-[11px] text-[#6e7a76]">
                Full OCPI 2.2.1 / 2.3 peer emulator (CPO or eMSP side) — server + React web client, runs locally.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-[#1A2E28] font-mono-code text-xs text-cyan-300 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-white/40 text-[10px]"># Clone and start both server and UI</span>
                <CopyButton text="git clone https://github.com/qpower/charge-buddy-sim && cd charge-buddy-sim && npm install && npm run dev" id="ocpi-clone" />
              </div>
              <div className="text-[11px] break-all">git clone https://github.com/qpower/charge-buddy-sim</div>
              <div className="text-[11px]">cd charge-buddy-sim && npm install && npm run dev</div>
            </div>

            <a
              href="https://github.com/qpower/charge-buddy-sim"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-4 rounded-xl bg-[#006356] hover:bg-[#004d43] text-white text-xs font-bold flex items-center justify-center gap-2 cursor-pointer font-headline"
            >
              <ExternalLink className="w-4 h-4 text-[#a3e635]" />
              <span>View on GitHub</span>
            </a>
          </div>
        )}

        <div className="mt-6 pt-4 border-t border-[#E2EAE5] space-y-1.5">
          <div className="flex items-center gap-1.5 text-[11px] text-[#6e7a76]">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
            Free & open source — no account or credit card required
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-[#6e7a76]">
            <Terminal className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
            Requires Node.js — runs entirely on your own machine
          </div>
        </div>
      </div>
    </div>
  );
};

export default DownloadModal;
