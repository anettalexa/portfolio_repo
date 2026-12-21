import React, { useMemo, useState } from 'react';
import { PredictionPoint } from '../../types/emissions';

interface PredictionCardProps {
  points: PredictionPoint[];
  highlightedPeriodGroup: 0 | 1 | 2 | null;
}

const SVG_W = 540;
const SVG_H = 224;
const PAD_LEFT = 36;
const PAD_RIGHT = 14;
const PAD_TOP = 18;
const PAD_BOTTOM = 26;

const Y_TICKS = [600, 450, 300, 150, 0];

export const PredictionCard: React.FC<PredictionCardProps> = ({
  points,
  highlightedPeriodGroup,
}) => {
  // Default pinned month index is 6 (Jul / June 2022) to match the original design verbatim
  const [pinnedIndex, setPinnedIndex] = useState<number>(6);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [showCurrent, setShowCurrent] = useState<boolean>(true);
  const [showPrediction, setShowPrediction] = useState<boolean>(true);

  const activeIndex = hoveredIndex ?? pinnedIndex;

  const plotW = SVG_W - PAD_LEFT - PAD_RIGHT;
  const plotH = SVG_H - PAD_TOP - PAD_BOTTOM;

  const getX = (idx: number) =>
    PAD_LEFT + (idx / Math.max(points.length - 1, 1)) * plotW;

  const getY = (val: number) =>
    PAD_TOP + (1 - Math.max(0, Math.min(600, val)) / 600) * plotH;

  const currentPath = useMemo(
    () =>
      points
        .map((p, i) => `${i === 0 ? 'M' : 'L'} ${getX(i).toFixed(1)} ${getY(p.currentPlot).toFixed(1)}`)
        .join(' '),
    [points]
  );

  const predictionPath = useMemo(
    () =>
      points
        .map(
          (p, i) =>
            `${i === 0 ? 'M' : 'L'} ${getX(i).toFixed(1)} ${getY(p.predictionPlot).toFixed(1)}`
        )
        .join(' '),
    [points]
  );

  const activePt = points[activeIndex] ?? points[6];
  const activeX = getX(activeIndex);
  const activeCurrentY = getY(activePt.currentPlot);
  const activePredY = getY(activePt.predictionPlot);
  const topDotY = Math.min(
    showCurrent ? activeCurrentY : Infinity,
    showPrediction ? activePredY : Infinity
  );
  const safeTopDotY = Number.isFinite(topDotY) ? topDotY : activePredY;

  // Tooltip geometry inside SVG coordinates so pointer notch stays pixel-locked to the dot
  const tooltipW = 160;
  const tooltipH = 60;
  const rawTipX = activeX - tooltipW / 2;
  const clampedTipX = Math.max(PAD_LEFT + 2, Math.min(SVG_W - PAD_RIGHT - tooltipW, rawTipX));
  const tipY = Math.max(2, safeTopDotY - tooltipH - 13);
  const notchX = Math.max(clampedTipX + 12, Math.min(clampedTipX + tooltipW - 12, activeX));

  // Highlighted period band from Scopes cross-filter
  const periodBand = useMemo(() => {
    if (highlightedPeriodGroup === null) return null;
    const startIdx = highlightedPeriodGroup * 4;
    const endIdx = startIdx + 3;
    const x1 = Math.max(PAD_LEFT, getX(startIdx) - 10);
    const x2 = Math.min(SVG_W - PAD_RIGHT, getX(endIdx) + 10);
    return { x: x1, width: Math.max(10, x2 - x1) };
  }, [highlightedPeriodGroup, points.length]);

  return (
    <section
      aria-label="CO2 Emissions Prediction"
      className="carbon-card px-6 py-5 flex flex-col justify-between h-full"
    >
      {/* Header + Inline Series Legend */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
        <h2 className="carbon-heading text-[13.5px] leading-none">PREDICTION</h2>

        <div className="flex items-center gap-5 text-[11px] text-[#222222]">
          <button
            type="button"
            onClick={() => setShowCurrent((v) => !v)}
            className={`flex items-center gap-2 cursor-pointer transition-opacity whitespace-nowrap ${
              showCurrent ? 'opacity-100' : 'opacity-35 line-through'
            }`}
          >
            <span className="inline-block w-5 h-[1.5px] bg-[#2A76B5]" />
            <span>Current level of CO2</span>
          </button>

          <button
            type="button"
            onClick={() => setShowPrediction((v) => !v)}
            className={`flex items-center gap-2 cursor-pointer transition-opacity whitespace-nowrap ${
              showPrediction ? 'opacity-100' : 'opacity-35 line-through'
            }`}
          >
            <span className="inline-block w-5 border-t-[1.5px] border-dashed border-[#2A76B5]" />
            <span>Prediction of CO2</span>
          </button>
        </div>
      </div>

      {/* Line Chart SVG */}
      <div className="w-full flex-1 flex items-center">
        <svg
          viewBox={`0 0 ${SVG_W} ${SVG_H}`}
          className="w-full h-auto max-h-[232px] overflow-visible select-none"
          role="img"
          aria-label={`Monthly CO2 level and prediction line chart. ${activePt.fullLabel}: Current ${activePt.currentKg} kg CO2, Prediction ${activePt.predictionKg} kg CO2.`}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          {/* Optional Period Cross-Filter Band */}
          {periodBand && (
            <rect
              x={periodBand.x}
              y={PAD_TOP}
              width={periodBand.width}
              height={plotH}
              fill="#2A76B5"
              fillOpacity={0.07}
              rx={2}
            />
          )}

          {/* Horizontal Y Gridlines & Labels */}
          {Y_TICKS.map((tick) => {
            const y = getY(tick);
            return (
              <g key={tick}>
                <line
                  x1={PAD_LEFT}
                  y1={y}
                  x2={SVG_W - PAD_RIGHT}
                  y2={y}
                  stroke="#EFEFEF"
                  strokeWidth={1}
                  strokeDasharray={tick === 0 ? undefined : '3 3'}
                />
                <text
                  x={0}
                  y={y + 3.5}
                  fontSize={10.5}
                  fill="#333333"
                  className="tabular-nums"
                >
                  {tick}
                </text>
              </g>
            );
          })}

          {/* Prediction Dashed Line */}
          {showPrediction && (
            <path
              d={predictionPath}
              fill="none"
              stroke="#2A76B5"
              strokeWidth={1.65}
              strokeDasharray="6 5"
              className="transition-all duration-300"
            />
          )}

          {/* Current Solid Line */}
          {showCurrent && (
            <path
              d={currentPath}
              fill="none"
              stroke="#2A76B5"
              strokeWidth={1.65}
              className="transition-all duration-300"
            />
          )}

          {/* Vertical Dashed Marker Line */}
          {(showCurrent || showPrediction) && (
            <line
              x1={activeX}
              y1={safeTopDotY}
              x2={activeX}
              y2={PAD_TOP + plotH}
              stroke="#555555"
              strokeWidth={1.15}
              strokeDasharray="5 5"
            />
          )}

          {/* Active Data Point Dots (Orange outline, white center) */}
          {showPrediction && (
            <circle
              cx={activeX}
              cy={activePredY}
              r={4.5}
              fill="#FFFFFF"
              stroke="#DD773A"
              strokeWidth={2}
            />
          )}
          {showCurrent && (
            <circle
              cx={activeX}
              cy={activeCurrentY}
              r={4.5}
              fill="#FFFFFF"
              stroke="#DD773A"
              strokeWidth={2}
            />
          )}

          {/* Crisp Black-Bordered Tooltip with Bottom Pointer Notch */}
          {(showCurrent || showPrediction) && (
            <g className="pointer-events-none">
              {/* Shadow subtle */}
              <rect
                x={clampedTipX + 1}
                y={tipY + 1.5}
                width={tooltipW}
                height={tooltipH}
                fill="rgba(0,0,0,0.06)"
                rx={1}
              />
              {/* Main box */}
              <rect
                x={clampedTipX}
                y={tipY}
                width={tooltipW}
                height={tooltipH}
                fill="#FFFFFF"
                stroke="#222222"
                strokeWidth={0.95}
                rx={1}
              />
              {/* Pointer triangle */}
              <polygon
                points={`${notchX - 5},${tipY + tooltipH - 0.5} ${notchX + 5},${
                  tipY + tooltipH - 0.5
                } ${notchX},${tipY + tooltipH + 6.5}`}
                fill="#FFFFFF"
                stroke="#222222"
                strokeWidth={0.95}
              />
              {/* White cover over top seam of triangle */}
              <line
                x1={notchX - 4.4}
                y1={tipY + tooltipH}
                x2={notchX + 4.4}
                y2={tipY + tooltipH}
                stroke="#FFFFFF"
                strokeWidth={1.5}
              />
              <text
                x={clampedTipX + 10}
                y={tipY + 15}
                fontSize={10}
                fill="#333333"
              >
                {activePt.fullLabel}
              </text>
              <text
                x={clampedTipX + 10}
                y={tipY + 33}
                fontSize={12.5}
                fontWeight={500}
                fill="#111111"
                className="tabular-nums"
              >
                Current {activePt.currentKg} kg CO2
              </text>
              <text
                x={clampedTipX + 10}
                y={tipY + 50}
                fontSize={12.5}
                fontWeight={500}
                fill="#111111"
                className="tabular-nums"
              >
                Prediction {activePt.predictionKg} kg CO2
              </text>
            </g>
          )}

          {/* X-axis Month Labels & Interactive Hover Hit Columns */}
          {points.map((pt, idx) => {
            const x = getX(idx);
            const colW = plotW / points.length;
            const isSelected = idx === activeIndex;
            return (
              <g key={pt.month}>
                <text
                  x={x}
                  y={SVG_H - 5}
                  textAnchor="middle"
                  fontSize={10.5}
                  fontWeight={isSelected ? 600 : 400}
                  fill={pt.isFuture ? '#9B9B9B' : '#1A1A1A'}
                  className="cursor-pointer"
                  onClick={() => setPinnedIndex(idx)}
                >
                  {pt.month}
                </text>
                <rect
                  x={x - colW / 2}
                  y={PAD_TOP}
                  width={colW}
                  height={plotH + PAD_BOTTOM}
                  fill="transparent"
                  className="cursor-crosshair"
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onClick={() => setPinnedIndex(idx)}
                />
              </g>
            );
          })}
        </svg>
      </div>
    </section>
  );
};
