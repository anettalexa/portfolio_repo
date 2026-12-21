import React, { useState } from 'react';
import { EmissionSourceId, EmissionSourceItem } from '../../types/emissions';

interface TotalCo2EmissionCardProps {
  items: EmissionSourceItem[];
  selectedSource: EmissionSourceId | null;
  onSelectSource: (source: EmissionSourceId | null) => void;
}

const RADII = [96, 86, 76, 66, 56, 46];
const CENTER = 110;

export const TotalCo2EmissionCard: React.FC<TotalCo2EmissionCardProps> = ({
  items,
  selectedSource,
  onSelectSource,
}) => {
  const [hoveredSource, setHoveredSource] = useState<EmissionSourceId | null>(null);

  const activeSourceId = hoveredSource ?? selectedSource;
  const activeItem =
    items.find((i) => i.id === activeSourceId) ?? items[0];

  const maxVal = Math.max(...items.map((i) => i.value), 1);
  // Keep exact visual arc proportions for baseline (120 t ≈ 66% of circle)
  const scaleCeiling = Math.max(maxVal * 1.48, 1);

  const handleToggle = (id: EmissionSourceId) => {
    onSelectSource(selectedSource === id ? null : id);
  };

  return (
    <section
      aria-label="Total CO2 Emission"
      className="carbon-card px-6 py-5 flex flex-col justify-between h-full"
    >
      <div className="flex items-center justify-between mb-2">
        <h2 className="carbon-heading text-[13.5px] leading-none">
          TOTAL CO2 EMISSION
        </h2>
        {selectedSource && (
          <button
            type="button"
            onClick={() => onSelectSource(null)}
            className="text-[11px] font-medium text-[#555555] hover:text-black underline underline-offset-2 cursor-pointer whitespace-nowrap"
          >
            Reset filter
          </button>
        )}
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10 my-auto py-1">
        {/* Concentric Radial Arc Chart */}
        <div className="relative w-[212px] h-[212px] lg:w-[224px] lg:h-[224px] shrink-0 flex items-center justify-center">
          <svg
            viewBox="0 0 220 220"
            className="w-full h-full overflow-visible"
            role="img"
            aria-label={`Concentric CO2 emissions chart showing ${activeItem.value} tonnes for ${activeItem.label}`}
          >
            {items.map((item, idx) => {
              const r = RADII[idx] ?? 46;
              const circumference = 2 * Math.PI * r;
              const fraction = Math.min(0.92, Math.max(0.08, item.value / scaleCeiling));
              const dashOffset = circumference * (1 - fraction);
              const isHighlighted = activeSourceId === null || activeSourceId === item.id;
              const isDirectlyHovered = hoveredSource === item.id || selectedSource === item.id;

              return (
                <g
                  key={item.id}
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredSource(item.id)}
                  onMouseLeave={() => setHoveredSource(null)}
                  onClick={() => handleToggle(item.id)}
                >
                  {/* Full circular light track */}
                  <circle
                    cx={CENTER}
                    cy={CENTER}
                    r={r}
                    fill="none"
                    stroke="#F2F2F2"
                    strokeWidth={5.5}
                  />
                  {/* Colored arc starting at 6 o'clock (rotate 90deg) and sweeping clockwise */}
                  <circle
                    cx={CENTER}
                    cy={CENTER}
                    r={r}
                    fill="none"
                    stroke={item.color}
                    strokeWidth={isDirectlyHovered ? 6.8 : 5.5}
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={dashOffset}
                    transform={`rotate(90 ${CENTER} ${CENTER})`}
                    opacity={isHighlighted ? 1 : 0.24}
                    className="svg-arc-transition"
                  />
                </g>
              );
            })}
          </svg>

          {/* Center Value */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none">
            <span className="font-display font-bold text-[22px] tracking-tight text-[#1A1A1A] tabular-nums leading-none">
              {activeItem.value} T
            </span>
            {activeSourceId && (
              <span className="text-[10px] font-medium text-[#666666] mt-1 max-w-[74px] text-center truncate">
                {activeItem.label}
              </span>
            )}
          </div>
        </div>

        {/* 6-Item Vertical Legend */}
        <ul className="flex flex-col gap-2.5 shrink-0 min-w-[165px]">
          {items.map((item) => {
            const isDimmed = activeSourceId !== null && activeSourceId !== item.id;
            const isSelected = selectedSource === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onMouseEnter={() => setHoveredSource(item.id)}
                  onMouseLeave={() => setHoveredSource(null)}
                  onClick={() => handleToggle(item.id)}
                  className={`w-full flex items-center gap-3 text-left py-0.5 rounded-[2px] transition-opacity duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-black ${
                    isDimmed ? 'opacity-40' : 'opacity-100'
                  }`}
                >
                  <span
                    className={`w-3 h-3 rounded-full shrink-0 transition-transform duration-150 ${
                      isSelected ? 'scale-115 ring-2 ring-offset-1 ring-black/40' : ''
                    }`}
                    style={{ backgroundColor: item.color }}
                  />
                  <span
                    className={`text-[12.5px] tabular-nums leading-tight truncate ${
                      isSelected
                        ? 'font-bold text-black'
                        : 'font-normal text-[#333333] hover:text-black'
                    }`}
                  >
                    {item.value} t {item.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};
