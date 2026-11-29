import React, { useState } from 'react';
import { EUCountryData } from '../types/pharmawood';

interface EUMapSvgProps {
  countries: EUCountryData[];
  selectedCountryCode?: string | null;
  onSelectCountry: (country: EUCountryData) => void;
  compact?: boolean;
}

export const EUMapSvg: React.FC<EUMapSvgProps> = ({
  countries,
  selectedCountryCode,
  onSelectCountry,
  compact = false,
}) => {
  const [hovered, setHovered] = useState<EUCountryData | null>(null);

  const getColor = (c: EUCountryData) => {
    if (c.policyStatus === 'Outreach Disabled') return '#CBD5D2';
    if (c.priority === 'Priority') return c.registered > 0 ? '#2C5058' : '#466B73';
    if (c.discovered >= 6) return '#466B73';
    if (c.discovered >= 2) return '#6F9299';
    return '#9FB8B3';
  };

  return (
    <div className="relative w-full bg-[#EDF3F1]/60 border border-[#DEE7E4] rounded-xl overflow-hidden">
      <svg
        viewBox="60 60 740 610"
        className={`w-full ${compact ? 'h-[260px]' : 'h-[430px]'} select-none`}
        role="img"
        aria-label="Interactive European Union pharmacy outreach coverage map"
      >
        {/* Subtle Sea Grid */}
        <defs>
          <pattern id="eu-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#DEE7E4" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect x="60" y="60" width="740" height="610" fill="url(#eu-grid)" />

        {/* Stylized Continental European Landmass Silhouette */}
        <path
          d="M 105 565 L 85 520 L 115 470 L 185 450 L 210 385 L 255 340 L 295 315 L 330 270 L 395 235 L 405 185 L 470 155 L 510 95 L 590 75 L 650 110 L 655 180 L 645 250 L 615 305 L 665 375 L 690 455 L 680 520 L 635 595 L 585 570 L 545 510 L 510 535 L 475 595 L 425 565 L 410 495 L 340 485 L 265 515 L 185 585 Z"
          fill="#FFFFFF"
          stroke="#C7D6D1"
          strokeWidth="1.5"
        />
        {/* Ireland silhouette */}
        <path
          d="M 140 245 L 175 230 L 188 265 L 165 290 L 142 275 Z"
          fill="#FFFFFF"
          stroke="#C7D6D1"
          strokeWidth="1.5"
        />

        {/* DACH Priority Corridor Ring */}
        <ellipse
          cx="448"
          cy="362"
          rx="74"
          ry="72"
          fill="#CBAA60"
          fillOpacity="0.08"
          stroke="#CBAA60"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />

        {/* Country Nodes */}
        {countries.map((c) => {
          const isSelected = selectedCountryCode === c.code;
          const isPriority = c.priority === 'Priority';
          const baseRadius = isPriority ? 18 : c.discovered >= 5 ? 13 : 9.5;
          const fill = getColor(c);

          return (
            <g
              key={c.code}
              className="cursor-pointer"
              onMouseEnter={() => setHovered(c)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => onSelectCountry(c)}
            >
              {isSelected && (
                <circle
                  cx={c.svgCoords.x}
                  cy={c.svgCoords.y}
                  r={baseRadius + 6}
                  fill="none"
                  stroke="#CBAA60"
                  strokeWidth="2.5"
                />
              )}
              <circle
                cx={c.svgCoords.x}
                cy={c.svgCoords.y}
                r={baseRadius}
                fill={fill}
                stroke={isPriority ? '#CBAA60' : '#FFFFFF'}
                strokeWidth={isPriority ? 2.2 : 1.5}
              />
              <text
                x={c.svgCoords.x}
                y={c.svgCoords.y + 3.5}
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize={isPriority ? '10.5' : '8.5'}
                fontWeight="700"
                fontFamily="JetBrains Mono, monospace"
              >
                {c.code}
              </text>
              {!compact && isPriority && (
                <text
                  x={c.svgCoords.x}
                  y={c.svgCoords.y + baseRadius + 13}
                  textAnchor="middle"
                  fill="#243A40"
                  fontSize="10"
                  fontWeight="600"
                >
                  {c.name} ({c.discovered})
                </text>
              )}
            </g>
          );
        })}
      </svg>

      {/* Legend */}
      <div className="px-3.5 py-2 border-t border-[#DEE7E4] bg-white/90 flex flex-wrap items-center justify-between gap-3 text-[11px] text-[#647B80]">
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#2C5058] ring-2 ring-[#CBAA60]" />
            <span>Priority Market (AT, DE)</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#466B73]" />
            <span>Active EU Expansion</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#9FB8B3]" />
            <span>Monitoring / Early Stage</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#CBD5D2]" />
            <span>Outreach Disabled</span>
          </span>
        </div>
        <span className="font-medium text-[#243A40]">Simulated EU Demonstration Coverage</span>
      </div>

      {/* Hover Tooltip */}
      {hovered && (
        <div className="absolute top-3 right-3 bg-white border border-[#DEE7E4] shadow-md rounded-lg p-3 w-56 pointer-events-none">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#243A40]">
              {hovered.flag} {hovered.name}
            </span>
            <span className="text-[10.5px] font-mono text-[#647B80]">{hovered.priority}</span>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-y-1 text-[11px] tabular-nums">
            <span className="text-[#647B80]">Discovered:</span>
            <span className="text-right font-mono font-semibold text-[#243A40]">{hovered.discovered}</span>
            <span className="text-[#647B80]">Verified:</span>
            <span className="text-right font-mono font-semibold text-[#243A40]">{hovered.verified}</span>
            <span className="text-[#647B80]">Eligible:</span>
            <span className="text-right font-mono font-semibold text-[#27866D]">{hovered.eligible}</span>
            <span className="text-[#647B80]">Registered:</span>
            <span className="text-right font-mono font-semibold text-[#2C5058]">{hovered.registered}</span>
          </div>
          <div className="mt-1.5 pt-1.5 border-t border-[#DEE7E4] text-[10.5px] text-[#647B80]">
            Policy: {hovered.policyStatus}
          </div>
        </div>
      )}
    </div>
  );
};
