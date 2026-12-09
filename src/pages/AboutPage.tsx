import {
  Building2, MapPin, Users, Target,
  ShieldCheck, Globe2, Mail, CheckCircle2, ArrowRight,
} from 'lucide-react';
import { useAppContext } from '@/context/AppContext';

const PILLARS = [
  {
    icon: Target,
    title: 'What We Do',
    subtitle: 'Software Backbone for EV Networks',
    description:
      'QPower architects and engineers the core cloud software infrastructure powering electric vehicle charging networks worldwide. From our high-throughput QPower EV Platform to free downloadable protocol simulators and turnkey mobile applications, we eliminate technical barriers in e-mobility.',
    badges: ['QPower EV Platform', 'Protocol Simulators', 'Driver Apps', 'Smart DLM Engine'],
  },
  {
    icon: Users,
    title: 'Who We Are',
    subtitle: 'Protocol Architects & Distributed Systems Engineers',
    description:
      'We are a team of veteran EV protocol specialists, distributed systems engineers, and cleantech pioneers. With deep roots in open standards (OCPP, OCPI, ISO 15118), we build fault-tolerant platforms that guarantee zero vendor lock-in for operators.',
    badges: ['Open Standards Experts', 'High-Availability Cloud', 'Developer-First'],
  },
  {
    icon: MapPin,
    title: 'Where We Are',
    subtitle: 'Nordic Cleantech Core & European Footprint',
    description:
      'Headquartered in Stockholm, Sweden — a world leader in clean energy and sustainable transportation — with distributed engineering hubs across Europe and live client deployments operating 24/7 across the Nordics and Europe.',
    badges: ['Stockholm, Sweden (HQ)', 'European Engineering', 'Nordic & EU Deployments'],
  },
];

const STANDARDS = [
  { name: 'OCPP 1.6-J, 2.0.1 & 2.1', desc: 'Full protocol support for smart charging, security profiles, and remote diagnostics.' },
  { name: 'OCPI 2.2.1 & 2.3', desc: 'Seamless roaming interoperability with Hubject, Gireve, and peer-to-peer eMSPs.' },
  { name: 'ISO 15118-2 / 20 (Roadmap)', desc: 'Plug & Charge automated vehicle-to-grid communication — on our protocol roadmap.' },
  { name: 'GDPR', desc: 'European enterprise data privacy and data residency standards.' },
];

export default function AboutPage() {
  const { openDemo } = useAppContext();

  return (
    <div className="py-12 sm:py-16 bg-[#FAFAF8] space-y-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e1f9ef] border border-[#bdc9c5]/60 text-xs font-bold text-[#006356] uppercase tracking-wider font-mono-code">
            <Building2 className="w-3.5 h-3.5 text-[#007e6e]" />
            About QPower Systems
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#1A2E28] tracking-tight font-headline">
            Building the Open Software Backbone for Global Electrification
          </h1>
          <p className="text-base sm:text-lg text-[#3e4946] leading-relaxed">
            Learn what drives QPower, who creates our technologies, and where our platforms are shaping the future of EV infrastructure.
          </p>
        </div>

        {/* What / Who / Where */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PILLARS.map(({ icon: Icon, title, subtitle, description, badges }) => (
            <div key={title} className="bg-white rounded-2xl border border-[#D4E0D8] p-6 sm:p-8 hover:border-[#007e6e] transition-all hover:shadow-md flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#e1f9ef] text-[#006356] flex items-center justify-center mb-5 shadow-2xs">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-[#1A2E28] font-headline mb-1">{title}</h3>
                <div className="text-xs font-semibold text-[#007e6e] font-mono-code mb-3">{subtitle}</div>
                <p className="text-xs sm:text-sm text-[#3e4946] leading-relaxed mb-6">{description}</p>
              </div>
              <div className="pt-4 border-t border-[#E2EAE5] flex flex-wrap gap-1.5">
                {badges.map((b) => (
                  <span key={b} className="text-[10px] font-mono-code font-bold px-2 py-0.5 rounded-md bg-[#FAFAF8] border border-[#D4E0D8] text-[#3e4946]">
                    {b}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Standards matrix */}
        <div className="bg-[#1A2E28] text-white rounded-3xl p-8 sm:p-12 shadow-xl overflow-hidden">
          <div className="max-w-3xl space-y-3 mb-8">
            <div className="inline-flex items-center gap-2 text-xs font-mono-code text-[#a3e635] font-bold">
              <ShieldCheck className="w-4 h-4" />
              UNCOMPROMISING TECHNICAL EXCELLENCE
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold font-headline text-white">
              Open Protocol Compliance & Standards
            </h3>
            <p className="text-xs sm:text-sm text-white/80">
              We strictly adhere to open, non-proprietary standards to ensure your EV network remains interoperable, vendor-agnostic, and future-ready.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {STANDARDS.map(({ name, desc }) => (
              <div key={name} className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1.5">
                <div className="text-xs font-bold text-emerald-400 font-mono-code flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                  {name}
                </div>
                <p className="text-xs text-white/70 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact banner */}
        <div className="bg-white rounded-3xl border border-[#D4E0D8] p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-[#e1f9ef] text-[#006356]">
              <Globe2 className="w-8 h-8" />
            </div>
            <div>
              <h4 className="text-xl font-bold text-[#1A2E28] font-headline">Partner with QPower</h4>
              <p className="text-xs sm:text-sm text-[#3e4946] mt-0.5">
                Headquartered in Stockholm, Sweden. Our senior protocol team is ready to assist your team.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="mailto:contact@qpower.se"
              className="px-4 py-3 rounded-xl bg-[#FAFAF8] hover:bg-[#F5F7F6] text-[#1A2E28] text-xs font-bold border border-[#D4E0D8] flex items-center gap-2 transition-colors"
            >
              <Mail className="w-4 h-4 text-[#007e6e]" />
              contact@qpower.se
            </a>
            <button
              onClick={() => openDemo('General QPower Introduction')}
              className="px-5 py-3 rounded-xl bg-[#006356] hover:bg-[#004d43] text-white text-xs font-bold flex items-center gap-2 shadow-sm transition-all cursor-pointer font-headline"
            >
              Talk with an EV Protocol Specialist
              <ArrowRight className="w-4 h-4 text-[#a3e635]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
