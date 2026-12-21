import React, { useState } from 'react';
import {
  ConsumptionId,
  ConsumptionMetric,
  EmissionSourceId,
} from '../../types/emissions';

interface TotalConsumptionCardProps {
  metrics: ConsumptionMetric[];
  selectedSource: EmissionSourceId | null;
  onSelectSource: (source: EmissionSourceId | null) => void;
}

const GaugeIcon: React.FC<{ id: ConsumptionId }> = ({ id }) => {
  switch (id) {
    case 'electricity':
      return (
        <svg viewBox="0 0 24 24" className="w-[21px] h-[21px]" fill="none" stroke="#111111" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 18h6" />
          <path d="M10 21h4" />
          <path d="M12 2a7 7 0 0 0-4.4 12.4c.7.6 1.1 1.5 1.2 2.4h6.4c.1-.9.5-1.8 1.2-2.4A7 7 0 0 0 12 2z" />
          <path d="M12.5 7.5 10.5 11h2.5l-1.5 3.5" strokeWidth="1.35" />
        </svg>
      );
    case 'water':
      return (
        <svg viewBox="0 0 24 24" className="w-[21px] h-[21px]" fill="none" stroke="#111111" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3.2C12 3.2 6.2 10.1 6.2 14.3a5.8 5.8 0 0 0 11.6 0C17.8 10.1 12 3.2 12 3.2z" />
          <path d="M9.4 15.1a2.7 2.7 0 0 0 2.6 2.2" strokeWidth="1.25" />
        </svg>
      );
    case 'gas':
      return (
        <svg viewBox="0 0 24 24" className="w-[21px] h-[21px]" fill="none" stroke="#111111" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3c.5 3.2-2.2 4.8-2.2 7.2 0 1.2.8 2 1.8 2 1.2 0 2-1.1 2-2.5 1.9 1.6 3.1 4 3.1 6.3A5.7 5.7 0 0 1 6.3 16c0-3.4 2.4-6.3 3.7-8.2.5-.8 1.4-2.8 2-4.8z" />
        </svg>
      );
    case 'heating':
      return (
        <svg viewBox="0 0 24 24" className="w-[21px] h-[21px]" fill="none" stroke="#111111" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 13.8V5.2a2.2 2.2 0 0 1 4.4 0v8.6a3.6 3.6 0 1 1-4.4 0z" />
          <circle cx="11.2" cy="16.7" r="1.2" fill="#111111" stroke="none" />
          <path d="M11.2 9.5v6.5" strokeWidth="1.3" />
          <path d="M16.2 8.2c.8-.6 1.6.6 2.4 0" />
          <path d="M16.2 11.4c.8-.6 1.6.6 2.4 0" />
        </svg>
      );
  }
};

export const TotalConsumptionCard: React.FC<TotalConsumptionCardProps> = ({
  metrics,
  selectedSource,
  onSelectSource,
}) => {
  const [hoveredId, setHoveredId] = useState<ConsumptionId | null>(null);

  const radius = 49;
  const circumference = 2 * Math.PI * radius;
  // Horseshoe open at bottom: 268 degrees total sweep
  const totalSweepRatio = 268 / 360;
  const maxArcLen = circumference * totalSweepRatio;

  return (
    <section
      aria-label="Total Consumption"
      className="carbon-card px-6 py-5 flex flex-col justify-between h-full"
    >
      <h2 className="carbon-heading text-[13.5px] leading-none mb-3">
        TOTAL CONSUMPTION
      </h2>

      <div className="grid grid-cols-2 gap-x-3 gap-y-4 my-auto place-items-center">
        {metrics.map((metric) => {
          const isReduction = metric.changePct <= 0;
          const strokeColor = isReduction ? '#2E7DB5' : '#E38343';
          const pctColor = isReduction ? '#3884B8' : '#DE7B3C';
          const activeArcLen = maxArcLen * Math.max(0.12, Math.min(1, metric.arcProgress));
          const isLinkedSelected = selectedSource === metric.linkedEmission;
          const isDimmed = selectedSource !== null && !isLinkedSelected;
          const isHovered = hoveredId === metric.id;

          return (
            <button
              key={metric.id}
              type="button"
              onMouseEnter={() => setHoveredId(metric.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() =>
                onSelectSource(isLinkedSelected ? null : metric.linkedEmission)
              }
              className={`relative w-[118px] h-[118px] flex items-center justify-center cursor-pointer transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-black rounded-full ${
                isDimmed ? 'opacity-35' : 'opacity-100'
              }`}
              aria-label={`${metric.label}: ${metric.value} ${metric.unit}, ${metric.changePct > 0 ? '+' : ''}${metric.changePct}%`}
            >
              <svg
                viewBox="0 0 116 116"
                className="w-full h-full overflow-visible"
              >
                {/* Faint subtle track on hover/selection only to preserve exact open-arc original look */}
                {(isHovered || isLinkedSelected) && (
                  <circle
                    cx={58}
                    cy={58}
                    r={radius}
                    fill="none"
                    stroke="#EFEFEF"
                    strokeWidth={4.5}
                    strokeDasharray={`${maxArcLen} ${circumference}`}
                    strokeLinecap="round"
                    transform="rotate(136 58 58)"
                  />
                )}
                {/* Colored Horseshoe Progress Arc */}
                <circle
                  cx={58}
                  cy={58}
                  r={radius}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth={isHovered || isLinkedSelected ? 5.4 : 4.4}
                  strokeDasharray={`${activeArcLen} ${circumference}`}
                  strokeLinecap="butt"
                  transform="rotate(136 58 58)"
                  className="svg-arc-transition"
                />
              </svg>

              {/* Centered Icon + Value + Label + Delta */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pt-2.5 select-none">
                <div className="mb-1.5">
                  <GaugeIcon id={metric.id} />
                </div>
                <span className="text-[13px] font-bold text-[#111111] tabular-nums leading-tight">
                  {metric.value} {metric.unit}
                </span>
                <span className="text-[11px] text-[#444444] leading-tight mt-0.5">
                  {metric.label}
                </span>
                <span
                  className="text-[11px] font-medium tabular-nums leading-tight mt-0.5"
                  style={{ color: pctColor }}
                >
                  {metric.changePct > 0 ? `+${metric.changePct}%` : `${metric.changePct}%`}
                </span>
              </div>

              {/* Hover Mini Detail Tooltip */}
              {isHovered && (
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 z-20 bg-white border border-[#222222] px-2 py-1 text-[10.5px] text-[#111111] whitespace-nowrap shadow-sm pointer-events-none tabular-nums">
                  Target: {metric.targetValue} {metric.unit}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
};
