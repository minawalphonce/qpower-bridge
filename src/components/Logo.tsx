import React from 'react';

interface LogoProps {
  className?: string;
  size?: number | string;
  showText?: boolean;
  textColor?: string;
  subtextColor?: string;
}

export const QPowerLogoIcon: React.FC<{ size?: number | string; className?: string }> = ({
  size = 48,
  className = '',
}) => {
  // Generate distinct circuit arcs radiating into a vortex like the QPower brand asset
  const rays = [
    { angle: 0, length: 78, r: 85, color: '#006654', nodeR: 3.2, nodeFill: false },
    { angle: 15, length: 82, r: 88, color: '#008770', nodeR: 2.8, nodeFill: true },
    { angle: 30, length: 74, r: 82, color: '#00a88f', nodeR: 3.5, nodeFill: false },
    { angle: 45, length: 86, r: 90, color: '#10b981', nodeR: 3.0, nodeFill: true },
    { angle: 60, length: 80, r: 84, color: '#22c55e', nodeR: 3.4, nodeFill: false },
    { angle: 75, length: 88, r: 92, color: '#4ade80', nodeR: 2.6, nodeFill: true },
    { angle: 90, length: 76, r: 83, color: '#84cc16', nodeR: 3.2, nodeFill: false },
    { angle: 105, length: 84, r: 89, color: '#a3e635', nodeR: 3.6, nodeFill: false },
    { angle: 120, length: 79, r: 86, color: '#65a30d', nodeR: 2.9, nodeFill: true },
    { angle: 135, length: 85, r: 91, color: '#16a34a', nodeR: 3.3, nodeFill: false },
    { angle: 150, length: 73, r: 80, color: '#059669', nodeR: 2.7, nodeFill: true },
    { angle: 165, length: 86, r: 93, color: '#0d9488', nodeR: 3.5, nodeFill: false },
    { angle: 180, length: 80, r: 87, color: '#0891b2', nodeR: 3.1, nodeFill: true },
    { angle: 195, length: 88, r: 94, color: '#0284c7', nodeR: 3.4, nodeFill: false },
    { angle: 210, length: 76, r: 83, color: '#0369a1', nodeR: 2.8, nodeFill: true },
    { angle: 225, length: 87, r: 92, color: '#1d4ed8', nodeR: 3.6, nodeFill: false },
    { angle: 240, length: 81, r: 88, color: '#2563eb', nodeR: 3.0, nodeFill: true },
    { angle: 255, length: 89, r: 95, color: '#3b82f6', nodeR: 3.3, nodeFill: false },
    { angle: 270, length: 78, r: 85, color: '#0284c7', nodeR: 2.7, nodeFill: true },
    { angle: 285, length: 85, r: 91, color: '#06b6d4', nodeR: 3.5, nodeFill: false },
    { angle: 300, length: 74, r: 82, color: '#0e7490', nodeR: 3.0, nodeFill: true },
    { angle: 315, length: 86, r: 90, color: '#008b77', nodeR: 3.4, nodeFill: false },
    { angle: 330, length: 79, r: 86, color: '#006e5d', nodeR: 2.8, nodeFill: true },
    { angle: 345, length: 87, r: 93, color: '#005445', nodeR: 3.2, nodeFill: false },
  ];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block flex-shrink-0 transition-transform duration-500 hover:rotate-45 ${className}`}
      aria-label="QPower Logo"
    >
      <defs>
        <radialGradient id="qpowerGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#007e6e" stopOpacity="0.08" />
          <stop offset="60%" stopColor="#06b6d4" stopOpacity="0.04" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="qpowerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#006356" />
          <stop offset="25%" stopColor="#22c55e" />
          <stop offset="50%" stopColor="#06b6d4" />
          <stop offset="75%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#006356" />
        </linearGradient>
      </defs>

      {/* Subtle background glow */}
      <circle cx="120" cy="120" r="110" fill="url(#qpowerGlow)" />

      {/* Center opening (hollow vortex center) */}
      <circle cx="120" cy="120" r="42" fill="none" stroke="#E2EAE5" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />

      {/* Multi-layered swirling curved circuit lines */}
      <g transform="translate(120, 120)">
        {rays.map((ray, i) => {
          const rad = (ray.angle * Math.PI) / 180;
          const swirlRad = ((ray.angle + 42) * Math.PI) / 180;
          const innerRad = ((ray.angle + 75) * Math.PI) / 180;

          // Outer start point
          const x1 = Math.cos(rad) * ray.r;
          const y1 = Math.sin(rad) * ray.r;

          // Control curve point
          const cx = Math.cos(swirlRad) * (ray.r * 0.72);
          const cy = Math.sin(swirlRad) * (ray.r * 0.72);

          // Inner vortex end point
          const x2 = Math.cos(innerRad) * 44;
          const y2 = Math.sin(innerRad) * 44;

          return (
            <g key={i}>
              {/* Circuit curved path */}
              <path
                d={`M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`}
                stroke={ray.color}
                strokeWidth={i % 3 === 0 ? 2.6 : i % 2 === 0 ? 2.0 : 1.6}
                strokeLinecap="round"
                opacity={0.88}
              />

              {/* Node terminal dot / ring on the outer end */}
              <circle
                cx={x1}
                cy={y1}
                r={ray.nodeR}
                fill={ray.nodeFill ? ray.color : '#FFFFFF'}
                stroke={ray.color}
                strokeWidth={1.8}
              />

              {/* Secondary micro-node along the mid-span */}
              {i % 2 === 0 && (
                <circle
                  cx={cx * 0.95}
                  cy={cy * 0.95}
                  r={1.5}
                  fill={ray.color}
                  opacity={0.8}
                />
              )}
            </g>
          );
        })}

        {/* Secondary inner ring layer with high-frequency fibers for that authentic dense organic swirl */}
        {Array.from({ length: 32 }).map((_, idx) => {
          const angle = (idx * 360) / 32;
          const rad = (angle * Math.PI) / 180;
          const swirl = ((angle + 55) * Math.PI) / 180;
          const r1 = 68 + (idx % 4) * 6;
          const x1 = Math.cos(rad) * r1;
          const y1 = Math.sin(rad) * r1;
          const x2 = Math.cos(swirl) * 45;
          const y2 = Math.sin(swirl) * 45;

          const colors = ['#007e6e', '#06b6d4', '#3b82f6', '#10b981', '#0284c7'];
          const col = colors[idx % colors.length];

          return (
            <path
              key={`inner-${idx}`}
              d={`M ${x1} ${y1} Q ${x1 * 0.6 + x2 * 0.4} ${y1 * 0.6 + y2 * 0.4} ${x2} ${y2}`}
              stroke={col}
              strokeWidth={1.2}
              strokeLinecap="round"
              opacity={0.65}
            />
          );
        })}
      </g>
    </svg>
  );
};

export const QPowerLogo: React.FC<LogoProps> = ({
  className = '',
  size = 42,
  showText = true,
  textColor = 'text-[#1A2E28]',
  subtextColor = 'text-[#007e6e]',
}) => {
  return (
    <div className={`flex items-center gap-3 select-none flex-nowrap flex-shrink-0 ${className}`}>
      <QPowerLogoIcon size={size} />
      {showText && (
        <div className="flex flex-col leading-none whitespace-nowrap flex-shrink-0">
          <div className="flex items-center gap-1.5 whitespace-nowrap flex-shrink-0">
            <span className={`text-2xl font-extrabold tracking-tight font-headline ${textColor} whitespace-nowrap`}>
              Q<span className="text-[#007e6e]">Power</span>
            </span>
            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#e1f9ef] text-[#006356] uppercase tracking-wider font-mono-code border border-[#bdc9c5]/40 whitespace-nowrap inline-flex items-center justify-center flex-shrink-0">
              EV OS
            </span>
          </div>
          <span className={`text-[11px] font-medium tracking-wide ${subtextColor} uppercase font-mono-code mt-0.5 whitespace-nowrap`}>
            Complete EV Platform
          </span>
        </div>
      )}
    </div>
  );
};

export default QPowerLogo;
