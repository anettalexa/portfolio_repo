import React, { useMemo, useState } from 'react';
import { MaterialId, ProductionMaterialItem } from '../../types/emissions';

interface ProductionCardProps {
  materials: ProductionMaterialItem[];
}

const CX = 132;
const CY = 92;
const RADIUS = 62;

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describePieSlice(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number
) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
  return `M ${cx} ${cy} L ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${r} ${r} 0 ${largeArc} 0 ${end.x.toFixed(2)} ${end.y.toFixed(2)} Z`;
}

export const ProductionCard: React.FC<ProductionCardProps> = ({ materials }) => {
  const [hoveredId, setHoveredId] = useState<MaterialId | null>(null);
  const [selectedId, setSelectedId] = useState<MaterialId | null>(null);

  const activeId = hoveredId ?? selectedId;

  const slices = useMemo(() => {
    let cursor = 0;
    return materials.map((m) => {
      const startAngle = cursor;
      const sweep = (m.pct / 100) * 360;
      const endAngle = cursor + sweep;
      const midAngle = startAngle + sweep / 2;
      cursor = endAngle;

      // Leader line anchor points matching the clean elbow callouts in the original design
      const edgePt = polarToCartesian(CX, CY, RADIUS, midAngle);
      const bendPt = polarToCartesian(CX, CY, RADIUS + 12, midAngle);
      const isRightSide = midAngle > 0 && midAngle < 180;
      const labelEndX = isRightSide ? bendPt.x + 14 : bendPt.x - 16;
      const labelTextX = isRightSide ? labelEndX + 3 : labelEndX - 3;

      // Pop-out offset when hovered/selected
      const popRad = ((midAngle - 90) * Math.PI) / 180;
      const popX = Math.cos(popRad) * 4.5;
      const popY = Math.sin(popRad) * 4.5;

      return {
        ...m,
        startAngle,
        endAngle,
        midAngle,
        path: describePieSlice(CX, CY, RADIUS, startAngle, endAngle),
        edgePt,
        bendPt,
        labelEndX,
        labelTextX,
        isRightSide,
        popX,
        popY,
      };
    });
  }, [materials]);

  const activeSlice = slices.find((s) => s.id === activeId) ?? null;

  return (
    <section
      aria-label="Production Material Breakdown"
      className="carbon-card px-6 py-5 flex flex-col justify-between h-full"
    >
      <h2 className="carbon-heading text-[13.5px] leading-none mb-1">
        PRODUCTION
      </h2>

      {/* Pie Chart with Leader Lines */}
      <div className="relative flex-1 flex items-center justify-center">
        <svg
          viewBox="0 0 264 182"
          className="w-full h-auto max-h-[192px] overflow-visible select-none"
          role="img"
          aria-label="Production material share pie chart for Paper, Plastic, Metal, and Glass"
        >
          {slices.map((slice) => {
            const isHighlighted = activeId === null || activeId === slice.id;
            const isPopped = activeId === slice.id;

            return (
              <g
                key={slice.id}
                className="cursor-pointer transition-all duration-200"
                style={{
                  transform: isPopped
                    ? `translate(${slice.popX.toFixed(1)}px, ${slice.popY.toFixed(1)}px)`
                    : 'translate(0px, 0px)',
                }}
                opacity={isHighlighted ? 1 : 0.45}
                onMouseEnter={() => setHoveredId(slice.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() =>
                  setSelectedId((prev) => (prev === slice.id ? null : slice.id))
                }
              >
                {/* Leader Line */}
                <polyline
                  points={`${slice.edgePt.x.toFixed(1)},${slice.edgePt.y.toFixed(1)} ${slice.bendPt.x.toFixed(1)},${slice.bendPt.y.toFixed(1)} ${slice.labelEndX.toFixed(1)},${slice.bendPt.y.toFixed(1)}`}
                  fill="none"
                  stroke="#B8B8B8"
                  strokeWidth={0.95}
                />

                {/* Percentage Label */}
                <text
                  x={slice.labelTextX}
                  y={slice.bendPt.y + 3.5}
                  textAnchor={slice.isRightSide ? 'start' : 'end'}
                  fontSize={11}
                  fontWeight={isPopped ? 700 : 400}
                  fill="#222222"
                  className="tabular-nums"
                >
                  {slice.pct}%
                </text>

                {/* Pie Slice */}
                <path d={slice.path} fill={slice.color} />
              </g>
            );
          })}
        </svg>

        {/* Crisp Tooltip on Hover/Select */}
        {activeSlice && (
          <div className="absolute bottom-1 right-1 z-20 bg-white border border-[#222222] px-2.5 py-1.5 text-[10.5px] text-[#111111] shadow-sm pointer-events-none tabular-nums">
            <div className="font-bold">{activeSlice.label}</div>
            <div>
              CO2e: {(activeSlice.kg * activeSlice.co2FactorKg).toFixed(1)} kg
            </div>
            <div className="text-[#2F7DB5]">Recycled: {activeSlice.recycledPct}%</div>
          </div>
        )}
      </div>

      {/* Bottom 4-Column Material Summary */}
      <div className="grid grid-cols-4 gap-2 pt-2">
        {materials.map((m) => {
          const isDimmed = activeId !== null && activeId !== m.id;
          const isSelected = selectedId === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onMouseEnter={() => setHoveredId(m.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => setSelectedId((prev) => (prev === m.id ? null : m.id))}
              className={`flex flex-col items-center text-center cursor-pointer transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-black rounded-[2px] py-0.5 ${
                isDimmed ? 'opacity-40' : 'opacity-100'
              }`}
            >
              <span
                className={`w-3 h-3 rounded-full mb-1.5 transition-transform duration-150 ${
                  isSelected ? 'scale-115 ring-2 ring-offset-1 ring-black/40' : ''
                }`}
                style={{ backgroundColor: m.color }}
              />
              <span className="text-[12.5px] font-bold text-[#111111] tabular-nums leading-tight whitespace-nowrap">
                {m.kg} kg
              </span>
              <span className="text-[11px] text-[#555555] leading-tight mt-0.5">
                {m.label}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
};
