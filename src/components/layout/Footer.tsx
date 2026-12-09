import React from 'react';
import { Link } from 'react-router-dom';
import { QPowerLogo } from '@/components/Logo';
import { useAppContext } from '@/context/AppContext';
import { Mail, MapPin, Github, Linkedin, Twitter, Sparkles } from 'lucide-react';

const NAV_LINKS = [
  { to: '/platform', label: 'QPower EV Platform', badge: 'Core', badgeClass: 'bg-emerald-500/20 text-emerald-400' },
  { to: '/pricing', label: 'QPower Cost Calculator' },
  { to: '/app', label: 'QPower Driver Mobile App' },
  { to: '/simulators', label: 'OCPP 1.6/2.0.1/2.1 Simulator', badge: 'Free', badgeClass: 'bg-white/10 text-white/90' },
  { to: '/simulators', label: 'OCPI 2.2.1/2.3 Simulator', badge: 'Free', badgeClass: 'bg-white/10 text-white/90' },
];

const PROTOCOLS = [
  { dot: 'bg-emerald-400', label: 'OCPP 1.6-JSON (Core & Smart)' },
  { dot: 'bg-emerald-400', label: 'OCPP 2.0.1 & 2.1 Device Model' },
  { dot: 'bg-cyan-400',    label: 'OCPI 2.2.1 & 2.3 Roaming Hub' },
  { dot: 'bg-cyan-400',    label: 'ISO 15118-20 Plug & Charge (Roadmap)' },
  { dot: 'bg-[#a3e635]',  label: 'GDPR Compliant' },
];

export default function Footer() {
  const { openTrial, currency } = useAppContext();

  return (
    <footer className="bg-[#1A2E28] text-white pt-16 pb-12 border-t border-[#20342e]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">

          {/* Brand col */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-block">
              <QPowerLogo size={40} textColor="text-white" subtextColor="text-emerald-400" />
            </Link>
            <p className="text-xs sm:text-sm text-white/70 max-w-sm leading-relaxed">
              QPower is the EV platform technology company providing a complete real-time EV Platform, driver mobile applications, smart fleet management, and open protocol developer simulators.
            </p>
            <div className="pt-2 space-y-2 text-xs font-mono-code text-white/80">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                <span>Stockholm, Sweden (HQ) • European Cleantech Hub</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                <a href="mailto:contact@qpower.se" className="hover:text-emerald-300 transition-colors">
                  contact@qpower.se
                </a>
              </div>
            </div>
            <div className="pt-2 flex items-center gap-3 text-white/70">
              <span className="text-[10px] uppercase font-mono-code text-emerald-400 font-bold">Follow:</span>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 transition-colors" aria-label="GitHub">
                <Github className="w-4 h-4" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 transition-colors" aria-label="Twitter/X">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Products col */}
          <div className="space-y-3 text-xs">
            <h4 className="font-bold text-white uppercase tracking-wider font-mono-code text-xs text-emerald-400">Products</h4>
            <ul className="space-y-2 text-white/70">
              {NAV_LINKS.map(({ to, label, badge, badgeClass }) => (
                <li key={label}>
                  <Link to={to} className="hover:text-white transition-colors flex items-center gap-1">
                    {label}
                    {badge && (
                      <span className={`text-[9px] px-1 py-0.5 rounded font-mono-code ${badgeClass}`}>{badge}</span>
                    )}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <button onClick={openTrial} className="text-emerald-300 font-bold hover:underline flex items-center gap-1 cursor-pointer">
                  <Sparkles className="w-3 h-3 text-[#a3e635]" />
                  Start 30-Day Free Trial
                </button>
              </li>
            </ul>
          </div>

          {/* Protocols col */}
          <div className="space-y-3 text-xs">
            <h4 className="font-bold text-white uppercase tracking-wider font-mono-code text-xs text-emerald-400">Protocols & Standards</h4>
            <ul className="space-y-2 text-white/70 font-mono-code text-[11px]">
              {PROTOCOLS.map(({ dot, label }) => (
                <li key={label} className="flex items-center gap-1.5">
                  <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${dot}`} />
                  {label}
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <div>© {new Date().getFullYear()} QPower AB. Stockholm, Sweden. Open EV Platform Technologies.</div>
          <div className="flex items-center gap-4 text-[11px] font-mono-code">
            <Link to="/about" className="hover:text-white transition-colors">About Us</Link>
            <span>•</span>
            <Link to="/pricing" className="hover:text-white transition-colors">Pricing ({currency})</Link>
            <span>•</span>
            <Link to="/about" className="hover:text-white transition-colors">Security & Compliance</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
