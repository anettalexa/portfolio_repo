import React from 'react';
import { OFFICES } from '../../data/emissionsData';
import {
  DashboardDataset,
  EmissionSourceId,
  NavSectionId,
  OfficeId,
  TelemetryEvent,
} from '../../types/emissions';
import { PredictionCard } from '../charts/PredictionCard';
import { ProductionCard } from '../charts/ProductionCard';
import { ScopesCard } from '../charts/ScopesCard';
import { TotalCo2EmissionCard } from '../charts/TotalCo2EmissionCard';
import { TotalConsumptionCard } from '../charts/TotalConsumptionCard';

interface SecondarySectionViewProps {
  section: Exclude<NavSectionId, 'overview'>;
  dataset: DashboardDataset;
  telemetryLog: TelemetryEvent[];
  selectedSource: EmissionSourceId | null;
  onSelectSource: (source: EmissionSourceId | null) => void;
  selectedPeriodGroup: 0 | 1 | 2 | null;
  onSelectPeriodGroup: (group: 0 | 1 | 2 | null) => void;
  onSelectOffice: (office: OfficeId) => void;
  selectedOffice: OfficeId;
}

export const SecondarySectionView: React.FC<SecondarySectionViewProps> = ({
  section,
  dataset,
  telemetryLog,
  selectedSource,
  onSelectSource,
  selectedPeriodGroup,
  onSelectPeriodGroup,
  onSelectOffice,
  selectedOffice,
}) => {
  if (section === 'energy') {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5">
          <TotalConsumptionCard
            metrics={dataset.consumption}
            selectedSource={selectedSource}
            onSelectSource={onSelectSource}
          />
        </div>
        <div className="lg:col-span-7 carbon-card px-6 py-5 flex flex-col">
          <h2 className="carbon-heading text-[13.5px] leading-none mb-4">
            LIVE UTILITY METER FEED
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-[12.5px]">
              <thead>
                <tr className="border-b border-[#E5E5E5] text-[#666666] text-[11px] uppercase font-display">
                  <th className="py-2.5 pr-3 font-bold">Time</th>
                  <th className="py-2.5 pr-3 font-bold">Office</th>
                  <th className="py-2.5 pr-3 font-bold">Meter</th>
                  <th className="py-2.5 pr-3 font-bold text-right">Reading</th>
                  <th className="py-2.5 font-bold text-right">Variance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F1F1] tabular-nums">
                {telemetryLog.slice(0, 8).map((ev) => (
                  <tr key={ev.id} className="hover:bg-[#FAFAFA]">
                    <td className="py-2.5 pr-3 text-[#666666] whitespace-nowrap">
                      {ev.timestamp}
                    </td>
                    <td className="py-2.5 pr-3 font-medium text-[#111111] whitespace-nowrap">
                      {ev.officeName}
                    </td>
                    <td className="py-2.5 pr-3 text-[#444444]">{ev.metric}</td>
                    <td className="py-2.5 pr-3 text-right font-semibold text-[#111111] whitespace-nowrap">
                      {ev.value}
                    </td>
                    <td
                      className={`py-2.5 text-right font-semibold whitespace-nowrap ${
                        ev.positive ? 'text-[#2E7DB5]' : 'text-[#DE7B3C]'
                      }`}
                    >
                      {ev.delta}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  if (section === 'emissions') {
    const totalTonnes = dataset.emissions.reduce((acc, e) => acc + e.value, 0);
    return (
      <div className="space-y-5">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <TotalCo2EmissionCard
            items={dataset.emissions}
            selectedSource={selectedSource}
            onSelectSource={onSelectSource}
          />
          <PredictionCard
            points={dataset.prediction}
            highlightedPeriodGroup={selectedPeriodGroup}
          />
        </div>

        <div className="carbon-card px-6 py-5">
          <h2 className="carbon-heading text-[13.5px] leading-none mb-4">
            SOURCE BREAKDOWN ({totalTonnes} T TOTAL)
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-[12.5px]">
              <thead>
                <tr className="border-b border-[#E5E5E5] text-[#666666] text-[11px] uppercase font-display">
                  <th className="py-2.5 pr-4 font-bold">Source</th>
                  <th className="py-2.5 pr-4 font-bold text-right">Emissions</th>
                  <th className="py-2.5 pr-4 font-bold text-right">Portfolio Share</th>
                  <th className="py-2.5 font-bold text-right">YoY Trend</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F1F1] tabular-nums">
                {dataset.emissions.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() =>
                      onSelectSource(selectedSource === item.id ? null : item.id)
                    }
                    className={`cursor-pointer hover:bg-[#FAFAFA] ${
                      selectedSource === item.id ? 'bg-[#F4F8FB]' : ''
                    }`}
                  >
                    <td className="py-2.5 pr-4 flex items-center gap-2.5 font-medium text-[#111111]">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: item.color }}
                      />
                      {item.label}
                    </td>
                    <td className="py-2.5 pr-4 text-right font-semibold text-[#111111]">
                      {item.value} t
                    </td>
                    <td className="py-2.5 pr-4 text-right text-[#444444]">
                      {Math.round((item.value / Math.max(totalTonnes, 1)) * 100)}%
                    </td>
                    <td
                      className={`py-2.5 text-right font-semibold ${
                        item.deltaPct <= 0 ? 'text-[#2E7DB5]' : 'text-[#DE7B3C]'
                      }`}
                    >
                      {item.deltaPct > 0 ? `+${item.deltaPct}%` : `${item.deltaPct}%`}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  if (section === 'production') {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5">
          <ProductionCard materials={dataset.production} />
        </div>
        <div className="lg:col-span-7 carbon-card px-6 py-5">
          <h2 className="carbon-heading text-[13.5px] leading-none mb-4">
            MATERIAL FOOTPRINT & RECOVERY
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-[12.5px]">
              <thead>
                <tr className="border-b border-[#E5E5E5] text-[#666666] text-[11px] uppercase font-display">
                  <th className="py-2.5 pr-3 font-bold">Material</th>
                  <th className="py-2.5 pr-3 font-bold text-right">Weight</th>
                  <th className="py-2.5 pr-3 font-bold text-right">Share</th>
                  <th className="py-2.5 pr-3 font-bold text-right">CO2e Impact</th>
                  <th className="py-2.5 font-bold text-right">Recycled</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F1F1] tabular-nums">
                {dataset.production.map((m) => (
                  <tr key={m.id} className="hover:bg-[#FAFAFA]">
                    <td className="py-3 pr-3 flex items-center gap-2.5 font-medium text-[#111111]">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: m.color }}
                      />
                      {m.label}
                    </td>
                    <td className="py-3 pr-3 text-right font-semibold text-[#111111]">
                      {m.kg} kg
                    </td>
                    <td className="py-3 pr-3 text-right text-[#444444]">
                      {m.pct}%
                    </td>
                    <td className="py-3 pr-3 text-right text-[#333333]">
                      {(m.kg * m.co2FactorKg).toFixed(1)} kg CO2e
                    </td>
                    <td className="py-3 text-right font-semibold text-[#2E7DB5]">
                      {m.recycledPct}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  // analytics section
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <div className="lg:col-span-5">
        <ScopesCard
          items={dataset.scopes}
          selectedPeriodGroup={selectedPeriodGroup}
          onSelectPeriodGroup={onSelectPeriodGroup}
        />
      </div>
      <div className="lg:col-span-7 carbon-card px-6 py-5">
        <h2 className="carbon-heading text-[13.5px] leading-none mb-4">
          OFFICE PORTFOLIO BENCHMARK
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[12.5px]">
            <thead>
              <tr className="border-b border-[#E5E5E5] text-[#666666] text-[11px] uppercase font-display">
                <th className="py-2.5 pr-3 font-bold">Office</th>
                <th className="py-2.5 pr-3 font-bold">Location</th>
                <th className="py-2.5 pr-3 font-bold text-right">Staff</th>
                <th className="py-2.5 font-bold text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F1F1] tabular-nums">
              {OFFICES.filter((o) => o.id !== 'all').map((office) => {
                const isSelected = selectedOffice === office.id;
                return (
                  <tr
                    key={office.id}
                    onClick={() =>
                      onSelectOffice(isSelected ? 'all' : office.id)
                    }
                    className={`cursor-pointer hover:bg-[#FAFAFA] ${
                      isSelected ? 'bg-[#F4F8FB]' : ''
                    }`}
                  >
                    <td className="py-3 pr-3 font-semibold text-[#111111]">
                      {office.shortLabel}
                    </td>
                    <td className="py-3 pr-3 text-[#555555]">{office.city}</td>
                    <td className="py-3 pr-3 text-right text-[#333333]">
                      {office.employees}
                    </td>
                    <td
                      className={`py-3 text-right font-semibold ${
                        office.status === 'Elevated'
                          ? 'text-[#DE7B3C]'
                          : 'text-[#2E7DB5]'
                      }`}
                    >
                      {office.status}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
