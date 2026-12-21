import React, { useEffect, useRef, useState } from 'react';
import { OFFICES, TIMEFRAMES } from '../../data/emissionsData';
import {
  NavSectionId,
  OfficeId,
  TimeframeId,
} from '../../types/emissions';

interface FilterToolbarProps {
  activeSection: NavSectionId;
  selectedOffice: OfficeId;
  onSelectOffice: (office: OfficeId) => void;
  selectedTimeframe: TimeframeId;
  onSelectTimeframe: (tf: TimeframeId) => void;
  liveEnabled: boolean;
  onToggleLive: () => void;
  onExportCSV: () => void;
  onExportJSON: () => void;
  onPrint: () => void;
}

const SECTION_TITLES: Record<NavSectionId, string> = {
  overview: 'OVERVIEW',
  energy: 'ENERGY CONSUMPTION',
  emissions: 'CO2 EMISSIONS',
  production: 'PRODUCTION & WASTE',
  analytics: 'SCOPES & ANALYTICS',
};

const CalendarGridIcon: React.FC = () => (
  <svg
    viewBox="0 0 16 16"
    className="w-[14px] h-[14px] shrink-0"
    fill="none"
    stroke="#000000"
    strokeWidth="1.5"
    strokeLinecap="square"
  >
    <rect x="2" y="3" width="12" height="11" rx="0.5" />
    <line x1="2" y1="6.5" x2="14" y2="6.5" />
    <line x1="5" y1="1.5" x2="5" y2="3.5" />
    <line x1="11" y1="1.5" x2="11" y2="3.5" />
    <rect x="4.5" y="8.5" width="1.5" height="1.5" fill="#000000" stroke="none" />
    <rect x="7.25" y="8.5" width="1.5" height="1.5" fill="#000000" stroke="none" />
    <rect x="10" y="8.5" width="1.5" height="1.5" fill="#000000" stroke="none" />
    <rect x="4.5" y="11" width="1.5" height="1.5" fill="#000000" stroke="none" />
    <rect x="7.25" y="11" width="1.5" height="1.5" fill="#000000" stroke="none" />
  </svg>
);

const ExportTrayIcon: React.FC = () => (
  <svg
    viewBox="0 0 16 16"
    className="w-[14px] h-[14px] shrink-0"
    fill="none"
    stroke="#000000"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M8 10V2.5" />
    <path d="M5 5.3 8 2.3l3 3" />
    <path d="M2.5 10.5v2.3a.8.8 0 0 0 .8.8h9.4a.8.8 0 0 0 .8-.8v-2.3" />
  </svg>
);

const CaretDown: React.FC<{ open?: boolean }> = ({ open }) => (
  <svg
    viewBox="0 0 10 6"
    className={`w-[9px] h-[6px] shrink-0 transition-transform duration-150 ${
      open ? 'rotate-180' : ''
    }`}
    fill="#000000"
  >
    <path d="M0 0.5h10L5 5.8 0 0.5z" />
  </svg>
);

export const FilterToolbar: React.FC<FilterToolbarProps> = ({
  activeSection,
  selectedOffice,
  onSelectOffice,
  selectedTimeframe,
  onSelectTimeframe,
  liveEnabled,
  onToggleLive,
  onExportCSV,
  onExportJSON,
  onPrint,
}) => {
  const [openDropdown, setOpenDropdown] = useState<
    'office' | 'timeframe' | 'export' | null
  >(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpenDropdown(null);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenDropdown(null);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const currentOffice =
    OFFICES.find((o) => o.id === selectedOffice) ?? OFFICES[0];
  const currentTimeframe =
    TIMEFRAMES.find((t) => t.id === selectedTimeframe) ?? TIMEFRAMES[0];

  return (
    <div
      ref={containerRef}
      className="flex flex-wrap items-center justify-between gap-4 mb-5"
    >
      {/* Left Main Heading */}
      <h1 className="carbon-heading text-[21px] leading-none">
        {SECTION_TITLES[activeSection]}
      </h1>

      {/* Right 3 Crisp Black-Bordered Controls */}
      <div className="flex flex-wrap items-center gap-3">
        {/* 1. ALL OFFICES Filter */}
        <div className="relative">
          <button
            type="button"
            onClick={() =>
              setOpenDropdown((prev) => (prev === 'office' ? null : 'office'))
            }
            aria-haspopup="listbox"
            aria-expanded={openDropdown === 'office'}
            className="carbon-btn h-[36px] px-3.5 text-[11.5px] flex items-center gap-2.5 cursor-pointer whitespace-nowrap shrink-0"
          >
            <CalendarGridIcon />
            <span>{currentOffice.label}</span>
            <CaretDown open={openDropdown === 'office'} />
          </button>

          {openDropdown === 'office' && (
            <div
              role="listbox"
              aria-label="Filter by office"
              className="absolute right-0 top-[42px] w-[240px] bg-white border-[1.5px] border-black shadow-lg z-30 py-1"
            >
              {OFFICES.map((office) => {
                const active = office.id === selectedOffice;
                return (
                  <button
                    key={office.id}
                    type="button"
                    role="option"
                    aria-selected={active}
                    onClick={() => {
                      onSelectOffice(office.id);
                      setOpenDropdown(null);
                    }}
                    className={`w-full text-left px-3.5 py-2.5 flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                      active
                        ? 'bg-[#111111] text-white'
                        : 'bg-white text-[#111111] hover:bg-[#F3F3F3]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-[11.5px] font-display font-bold uppercase tracking-wide truncate">
                        {office.label}
                      </div>
                      <div
                        className={`text-[10.5px] truncate ${
                          active ? 'text-white/75' : 'text-[#666666]'
                        }`}
                      >
                        {office.city} · {office.employees} staff
                      </div>
                    </div>
                    {active && (
                      <span className="text-[11px] font-bold shrink-0">✓</span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* 2. THIS YEAR Timeframe Filter */}
        <div className="relative">
          <button
            type="button"
            onClick={() =>
              setOpenDropdown((prev) =>
                prev === 'timeframe' ? null : 'timeframe'
              )
            }
            aria-haspopup="listbox"
            aria-expanded={openDropdown === 'timeframe'}
            className="carbon-btn h-[36px] px-3.5 text-[11.5px] flex items-center gap-2.5 cursor-pointer whitespace-nowrap shrink-0"
          >
            <CalendarGridIcon />
            <span>{currentTimeframe.label}</span>
            <CaretDown open={openDropdown === 'timeframe'} />
          </button>

          {openDropdown === 'timeframe' && (
            <div
              role="listbox"
              aria-label="Filter by timeframe"
              className="absolute right-0 top-[42px] w-[236px] bg-white border-[1.5px] border-black shadow-lg z-30 py-1"
            >
              {TIMEFRAMES.map((tf) => {
                const active = tf.id === selectedTimeframe;
                return (
                  <button
                    key={tf.id}
                    type="button"
                    role="option"
                    aria-selected={active}
                    onClick={() => {
                      onSelectTimeframe(tf.id);
                      setOpenDropdown(null);
                    }}
                    className={`w-full text-left px-3.5 py-2.5 flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                      active
                        ? 'bg-[#111111] text-white'
                        : 'bg-white text-[#111111] hover:bg-[#F3F3F3]'
                    }`}
                  >
                    <div>
                      <div className="text-[11.5px] font-display font-bold uppercase tracking-wide">
                        {tf.label}
                      </div>
                      <div
                        className={`text-[10.5px] ${
                          active ? 'text-white/75' : 'text-[#666666]'
                        }`}
                      >
                        {tf.subtitle}
                      </div>
                    </div>
                    {active && (
                      <span className="text-[11px] font-bold shrink-0">✓</span>
                    )}
                  </button>
                );
              })}

              {/* Real-time stream toggle tucked cleanly inside dropdown */}
              <div className="border-t border-[#E6E6E6] mt-1 pt-2 px-3.5 pb-2 flex items-center justify-between">
                <span className="text-[11px] text-[#444444]">
                  Real-time updates
                </span>
                <button
                  type="button"
                  onClick={onToggleLive}
                  className="text-[11px] font-bold uppercase text-black underline cursor-pointer"
                >
                  {liveEnabled ? 'On' : 'Paused'}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* 3. EXPORT Button */}
        <div className="relative">
          <button
            type="button"
            onClick={() =>
              setOpenDropdown((prev) => (prev === 'export' ? null : 'export'))
            }
            aria-haspopup="menu"
            aria-expanded={openDropdown === 'export'}
            className="carbon-btn h-[36px] px-3.5 text-[11.5px] flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
          >
            <ExportTrayIcon />
            <span>EXPORT</span>
          </button>

          {openDropdown === 'export' && (
            <div
              role="menu"
              aria-label="Export options"
              className="absolute right-0 top-[42px] w-[205px] bg-white border-[1.5px] border-black shadow-lg z-30 py-1"
            >
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  onExportCSV();
                  setOpenDropdown(null);
                }}
                className="w-full text-left px-3.5 py-2.5 text-[12px] font-medium text-[#111111] hover:bg-[#F3F3F3] cursor-pointer transition-colors"
              >
                Download CSV Report
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  onExportJSON();
                  setOpenDropdown(null);
                }}
                className="w-full text-left px-3.5 py-2.5 text-[12px] font-medium text-[#111111] hover:bg-[#F3F3F3] cursor-pointer transition-colors"
              >
                Download JSON Snapshot
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  onPrint();
                  setOpenDropdown(null);
                }}
                className="w-full text-left px-3.5 py-2.5 text-[12px] font-medium text-[#111111] hover:bg-[#F3F3F3] cursor-pointer transition-colors border-t border-[#EFEFEF]"
              >
                Print / Save as PDF
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
