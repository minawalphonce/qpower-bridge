import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { QPowerLogo } from '@/components/Logo';
import { useAppContext } from '@/context/AppContext';
import { Menu, X, Sparkles } from 'lucide-react';

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `px-3.5 py-2 rounded-xl text-xs font-bold font-headline transition-colors cursor-pointer ${
    isActive
      ? 'bg-[#e1f9ef] text-[#006356]'
      : 'text-[#3e4946] hover:text-[#1A2E28] hover:bg-[#F5F7F6]'
  }`;

export default function Navbar() {
  const { openDemo, openTrial } = useAppContext();
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeAll = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#D4E0D8]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          <Link to="/" onClick={closeAll} className="flex items-center focus:outline-none flex-shrink-0">
            <QPowerLogo size={42} />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1.5 xl:gap-3">
            <NavLink to="/" end className={navLinkClass}>Home</NavLink>

            <NavLink to="/platform" className={navLinkClass}>EV Platform</NavLink>
            <NavLink to="/app" className={navLinkClass}>Driver App</NavLink>
            <NavLink to="/simulators" className={navLinkClass}>Free Tools</NavLink>
            <NavLink to="/pricing" className={navLinkClass}>Pricing</NavLink>
            <NavLink to="/about" className={navLinkClass}>About</NavLink>
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={() => openDemo()}
              className="px-4 py-2.5 rounded-xl bg-white hover:bg-[#F5F7F6] text-[#1A2E28] text-xs font-bold border border-[#D4E0D8] transition-colors cursor-pointer font-headline"
            >
              Book a Demo
            </button>
            <button
              onClick={openTrial}
              className="px-4 py-2.5 rounded-xl bg-[#006356] hover:bg-[#004d43] text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer font-headline"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#a3e635]" />
              Start Free Trial
            </button>
          </div>

          {/* Mobile trigger */}
          <div className="lg:hidden flex items-center gap-2">
            <button onClick={openTrial} className="px-3 py-1.5 rounded-lg bg-[#006356] text-white text-[11px] font-bold font-headline">
              Start Trial
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-xl text-[#1A2E28] hover:bg-[#F5F7F6] transition-colors"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-[#D4E0D8] px-4 pt-2 pb-6 space-y-3 animate-in fade-in">
          <div className="space-y-1">
            {[
              { to: '/', label: 'Home', end: true },
              { to: '/platform', label: 'QPower EV Platform' },
              { to: '/app', label: 'QPower Driver App' },
              { to: '/simulators', label: 'Free OCPP / OCPI Simulators' },
              { to: '/pricing', label: 'Pricing' },
              { to: '/about', label: 'About QPower' },
            ].map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                onClick={closeAll}
                className={({ isActive }) =>
                  `block w-full p-2.5 rounded-xl text-left font-bold text-xs ${
                    isActive ? 'bg-[#e1f9ef] text-[#006356]' : 'text-[#1A2E28]'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </div>
          <div className="pt-3 border-t border-[#E2EAE5] space-y-2">
            <button
              onClick={() => { closeAll(); openTrial(); }}
              className="w-full py-2.5 rounded-xl bg-[#006356] text-white text-xs font-bold flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-[#a3e635]" />
              Start 30-Day Free Trial
            </button>
            <button
              onClick={() => { closeAll(); openDemo(); }}
              className="w-full py-2.5 rounded-xl bg-white border border-[#D4E0D8] text-[#1A2E28] text-xs font-bold"
            >
              Book a Demo
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
