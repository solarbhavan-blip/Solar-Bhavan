import React, { useState } from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { LOCATION_LANDMARKS } from '../data/defaults';
import type { SiteSettings } from '../types';

interface LocationMapProps {
  settings: SiteSettings;
}

export const LocationMap: React.FC<LocationMapProps> = ({ settings }) => {
  const [selectedId, setSelectedId] = useState('solar-bhavan');
  const active = LOCATION_LANDMARKS.find((l) => l.id === selectedId) || LOCATION_LANDMARKS[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#DFDCD3] bg-white">
      {/* Interactive Schematic Connectivity Map */}
      <div className="lg:col-span-7 bg-[#0F291E] relative min-h-[380px] p-6 flex flex-col justify-between">
        <div className="flex items-center justify-between gap-4 z-10">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#D2B262]">
              Interactive Vicinity Diagram
            </p>
            <p className="text-xs text-[#C8CFCB] mt-0.5">
              V.H. Road, Palakkad — click any landmark pin to inspect verified details
            </p>
          </div>
          <a
            href={settings.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-[#D2B262] text-[#091B13] hover:bg-[#DEC37C] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Get Directions</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <svg
          viewBox="0 0 100 100"
          className="w-full h-72 my-4"
          role="img"
          aria-label="Schematic connectivity diagram of Solar Bhavan and nearby Palakkad landmarks"
        >
          {/* Subtle architectural road grid */}
          <line x1="8" y1="52" x2="92" y2="52" stroke="#2D5A45" strokeWidth="2.4" />
          <line x1="50" y1="10" x2="50" y2="90" stroke="#224A38" strokeWidth="1.6" strokeDasharray="2 2" />
          <line x1="24" y1="34" x2="50" y2="52" stroke="#B8943F" strokeWidth="0.6" strokeDasharray="1.5 1.5" />
          <line x1="76" y1="36" x2="50" y2="52" stroke="#B8943F" strokeWidth="0.6" strokeDasharray="1.5 1.5" />
          <line x1="50" y1="52" x2="50" y2="78" stroke="#6E9983" strokeWidth="0.5" strokeDasharray="1.5 1.5" />

          {/* Road label */}
          <text x="12" y="49" fill="#9FB0A8" fontSize="2.8" fontFamily="IBM Plex Mono, monospace">
            V.H. ROAD
          </text>

          {/* Pins */}
          {LOCATION_LANDMARKS.map((lm) => {
            const isMain = lm.id === 'solar-bhavan';
            const isActive = lm.id === active.id;
            return (
              <g
                key={lm.id}
                onClick={() => setSelectedId(lm.id)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setSelectedId(lm.id);
                }}
              >
                <circle
                  cx={lm.x}
                  cy={lm.y}
                  r={isMain ? 5.2 : isActive ? 4.2 : 3}
                  fill={isMain ? '#D2B262' : isActive ? '#FAF9F6' : '#1E4A36'}
                  stroke={isActive ? '#D2B262' : '#85A394'}
                  strokeWidth="0.8"
                />
                {isMain && <circle cx={lm.x} cy={lm.y} r="2" fill="#091B13" />}
                <text
                  x={lm.x}
                  y={lm.y + (lm.y > 70 ? 8.5 : -6)}
                  textAnchor="middle"
                  fill={isActive || isMain ? '#FAF9F6' : '#B7C4BD'}
                  fontSize={isMain ? '3.3' : '2.7'}
                  fontWeight={isMain || isActive ? '600' : '400'}
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  {lm.name}
                </text>
              </g>
            );
          })}
        </svg>

        <p className="text-[11px] text-[#9FB0A8] leading-relaxed">
          Schematic connectivity view using verified landmark descriptions (not to geographic scale).
          Use Google Maps for live turn-by-turn navigation.
        </p>
      </div>

      {/* Selected Landmark Details */}
      <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-between gap-6">
        <div className="space-y-5">
          <div className="pb-4 border-b border-[#DFDCD3]">
            <p className="text-xs font-medium text-[#8C7030] mb-1">
              {active.type} · {active.distance}
            </p>
            <h3 className="text-xl font-bold text-[#113224]">{active.name}</h3>
            <p className="text-sm text-[#4B524E] mt-2 leading-relaxed">{active.note}</p>
          </div>

          <div className="divide-y divide-[#EAE8E1]">
            {LOCATION_LANDMARKS.map((lm) => (
              <button
                key={lm.id}
                type="button"
                onClick={() => setSelectedId(lm.id)}
                className={`w-full py-2.5 flex items-center justify-between gap-3 text-left transition-colors ${
                  lm.id === active.id ? 'text-[#113224]' : 'text-[#5C635F] hover:text-[#113224]'
                }`}
              >
                <span className="flex items-center gap-2 text-sm font-medium">
                  <MapPin className={`w-3.5 h-3.5 shrink-0 ${lm.id === active.id ? 'text-[#B8943F]' : 'text-[#8C9490]'}`} />
                  <span>{lm.name}</span>
                </span>
                <span className="font-mono text-xs tabular-nums shrink-0">{lm.distance}</span>
              </button>
            ))}
          </div>
        </div>

        <a
          href={settings.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 text-sm font-semibold bg-[#113224] text-[#FAF9F6] hover:bg-[#184532] transition-colors"
        >
          <span>Open Solar Bhavan in Google Maps</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
};
