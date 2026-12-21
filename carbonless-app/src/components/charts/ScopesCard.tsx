import React, { useState } from 'react';
import { ScopeKey, ScopePeriodItem } from '../../types/emissions';

interface ScopesCardProps {
  items: ScopePeriodItem[];
  selectedPeriodGroup: 0 | 1 | 2 | null;
  onSelectPeriodGroup: (group: 0 | 1 | 2 | null) => void;
}

const SCOPE_META: { key: ScopeKey; label: string; color: string }[] = [
  { key: 'scope1', label: 'Scope 1', color: '#F6C884' },
  { key: 'scope2', label: 'Scope 2', color: '#EC9952' },
  { key: 'scope3', label: 'Scope 3', color: '#E25433' },
  { key: 'offset', label: 'Offset', color: '#2F7DB5' },
];

const Y_TICKS = [100, 80, 60, 40, 20, 0];

const SVG_W = 280;
const SVG_H = 212;
const PAD_LEFT = 14;
const PAD_RIGHT = 44;
const PAD_TOP = 16;
const PAD_BOTTOM = 26;

export const ScopesCard: React.FC<ScopesCardProps> = ({
  items,
  selectedPeriodGroup,
  onSelectPeriodGroup,
}) => {
  const [visibleScopes, setVisibleScopes] = useState<Record<ScopeKey, boolean>>({
    scope1: true,
    scope2: true,
    scope3: true,
    offset: true,
  });
  const [hoveredPeriodIdx, setHoveredPeriodIdx] = useState<number | null>(null);

  const plotW = SVG_W - PAD_LEFT - PAD_RIGHT;
  const plotH = SVG_H - PAD_TOP - PAD_BOTTOM;

  const getY = (pct: number) => PAD_TOP + (1 - pct / 100) * plotH;

  const toggleScope = (key: ScopeKey) => {
    setVisibleScopes((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const barW = 11.5;

  return (
    <section
      aria-label="Emissions by Scope"
      className="carbon-card px-6 py-5 flex flex-col justify-between h-full"
    >
      <div className="flex items-center justify-between mb-2">
        <h2 className="carbon-heading text-[13.5px] leading-none">SCOPES</h2>
        {selectedPeriodGroup !== null && (
          <button
            type="button"
            onClick={() => onSelectPeriodGroup(null)}
            className="text-[11px] font-medium text-[#555555] hover:text-black underline underline-offset-2 cursor-pointer whitespace-nowrap"
          >
            Clear period
          </button>
        )}
      </div>

      {/* Grouped Stacked Bar Chart */}
      <div className="relative flex-1 flex items-center justify-center my-1">
        <svg
          viewBox={`0 0 ${SVG_W} ${SVG_H}`}
          className="w-full h-auto max-h-[218px] overflow-visible select-none"
          role="img"
          aria-label="Scope 1, 2, 3 and Offset emissions breakdown by four-month periods"
        >
          {/* Horizontal Gridlines & Right Y-Axis */}
          {Y_TICKS.map((tick) => {
            const y = getY(tick);
            return (
              <g key={tick}>
                <line
                  x1={PAD_LEFT}
                  y1={y}
                  x2={SVG_W - PAD_RIGHT}
                  y2={y}
                  stroke="#EDEDED"
                  strokeWidth={1}
                />
                <text
                  x={SVG_W - PAD_RIGHT + 10}
                  y={y + 3.5}
                  fontSize={10.5}
                  fill="#333333"
                  className="tabular-nums"
                >
                  {tick === 0 ? '0' : `${tick}%`}
                </text>
              </g>
            );
          })}

          {/* 3 Period Column Pairs */}
          {items.map((item, idx) => {
            const groupCenterX = PAD_LEFT + ((idx + 0.5) / items.length) * plotW;
            const stackedX = groupCenterX - barW;
            const offsetX = groupCenterX;

            const s3Val = visibleScopes.scope3 ? item.scope3 : 0;
            const s2Val = visibleScopes.scope2 ? item.scope2 : 0;
            const s1Val = visibleScopes.scope1 ? item.scope1 : 0;
            const offVal = visibleScopes.offset ? item.offset : 0;

            const s3H = (s3Val / 100) * plotH;
            const s2H = (s2Val / 100) * plotH;
            const s1H = (s1Val / 100) * plotH;
            const offH = (offVal / 100) * plotH;

            const baseY = PAD_TOP + plotH;
            const s3Y = baseY - s3H;
            const s2Y = s3Y - s2H;
            const s1Y = s2Y - s1H;
            const offY = baseY - offH;

            const isSelected = selectedPeriodGroup === item.groupIndex;
            const isDimmed =
              selectedPeriodGroup !== null && selectedPeriodGroup !== item.groupIndex;

            return (
              <g
                key={item.period}
                className="cursor-pointer"
                opacity={isDimmed ? 0.35 : 1}
                onMouseEnter={() => setHoveredPeriodIdx(idx)}
                onMouseLeave={() => setHoveredPeriodIdx(null)}
                onClick={() =>
                  onSelectPeriodGroup(isSelected ? null : item.groupIndex)
                }
              >
                {/* Invisible wider hit zone */}
                <rect
                  x={groupCenterX - 24}
                  y={PAD_TOP}
                  width={48}
                  height={plotH + PAD_BOTTOM}
                  fill={isSelected ? 'rgba(47,125,181,0.06)' : 'transparent'}
                  rx={2}
                />

                {/* Scope 3 (Bottom red-orange) */}
                {s3H > 0 && (
                  <rect
                    x={stackedX}
                    y={s3Y}
                    width={barW}
                    height={s3H}
                    fill="#E25433"
                    className="svg-bar-transition"
                  />
                )}
                {/* Scope 2 (Middle warm orange) */}
                {s2H > 0 && (
                  <rect
                    x={stackedX}
                    y={s2Y}
                    width={barW}
                    height={s2H}
                    fill="#EC9952"
                    className="svg-bar-transition"
                  />
                )}
                {/* Scope 1 (Top pale apricot) */}
                {s1H > 0 && (
                  <rect
                    x={stackedX}
                    y={s1Y}
                    width={barW}
                    height={s1H}
                    fill="#F6C884"
                    className="svg-bar-transition"
                  />
                )}
                {/* Offset (Right adjacent blue bar) */}
                {offH > 0 && (
                  <rect
                    x={offsetX}
                    y={offY}
                    width={barW}
                    height={offH}
                    fill="#2F7DB5"
                    className="svg-bar-transition"
                  />
                )}

                {/* X-Axis Period Label */}
                <text
                  x={groupCenterX}
                  y={SVG_H - 6}
                  textAnchor="middle"
                  fontSize={10}
                  fontWeight={isSelected ? 700 : 400}
                  fill={isSelected ? '#000000' : '#333333'}
                >
                  {item.period}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Crisp Black-Bordered Hover Tooltip */}
        {hoveredPeriodIdx !== null && items[hoveredPeriodIdx] && (
          <div className="absolute top-1 left-2 z-20 bg-white border border-[#222222] px-2.5 py-1.5 text-[10.5px] text-[#111111] shadow-sm pointer-events-none tabular-nums">
            <div className="font-bold mb-0.5">
              {items[hoveredPeriodIdx].period} ({items[hoveredPeriodIdx].totalTonnes} t)
            </div>
            <div className="flex items-center gap-2 text-[#333333]">
              <span>S1: {items[hoveredPeriodIdx].scope1}%</span>
              <span>S2: {items[hoveredPeriodIdx].scope2}%</span>
              <span>S3: {items[hoveredPeriodIdx].scope3}%</span>
            </div>
            <div className="text-[#2F7DB5] font-medium">
              Offset: {items[hoveredPeriodIdx].offset}%
            </div>
          </div>
        )}
      </div>

      {/* Bottom 4-item Legend */}
      <div className="flex flex-wrap items-center justify-center gap-x-3.5 gap-y-1.5 pt-2">
        {SCOPE_META.map((meta) => {
          const isOn = visibleScopes[meta.key];
          return (
            <button
              key={meta.key}
              type="button"
              onClick={() => toggleScope(meta.key)}
              className={`flex items-center gap-1.5 text-[11px] text-[#333333] cursor-pointer transition-opacity whitespace-nowrap ${
                isOn ? 'opacity-100' : 'opacity-35 line-through'
              }`}
            >
              <span
                className="w-2.5 h-2.5 inline-block shrink-0"
                style={{ backgroundColor: meta.color }}
              />
              <span>{meta.label}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
};
