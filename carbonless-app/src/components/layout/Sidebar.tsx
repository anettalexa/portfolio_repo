import React from 'react';
import { NavSectionId } from '../../types/emissions';

interface SidebarProps {
  activeSection: NavSectionId;
  onSelectSection: (section: NavSectionId) => void;
}

const NAV_ITEMS: { id: NavSectionId; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'energy', label: 'Energy' },
  { id: 'emissions', label: 'Emissions' },
  { id: 'production', label: 'Production' },
  { id: 'analytics', label: 'Analytics' },
];

const SidebarIcon: React.FC<{ id: NavSectionId; active: boolean }> = ({
  id,
  active,
}) => {
  const fill = active ? '#000000' : '#7D7D7D';

  switch (id) {
    case 'overview':
      return (
        <svg viewBox="0 0 20 20" className="w-[18px] h-[18px]" fill={fill}>
          <rect x="2" y="2" width="6.5" height="6.5" rx="0.5" />
          <rect x="11.5" y="2" width="6.5" height="6.5" rx="0.5" />
          <rect x="2" y="11.5" width="6.5" height="6.5" rx="0.5" />
          <rect x="11.5" y="11.5" width="6.5" height="6.5" rx="0.5" />
        </svg>
      );
    case 'energy':
      return (
        <svg viewBox="0 0 20 20" className="w-[18px] h-[18px]" fill={fill}>
          <path d="M11.6 1.8 4.4 11.2h4.7L8.2 18.2l7.4-9.5h-4.7l.7-6.9z" />
        </svg>
      );
    case 'emissions':
      return (
        <svg viewBox="0 0 22 20" className="w-[20px] h-[19px]" fill={fill}>
          <path d="M16.8 11.6H5.6a3.4 3.4 0 0 1-.4-6.77A4.9 4.9 0 0 1 14.6 3.9a3.9 3.9 0 0 1 2.2 7.7z" />
          <path
            d="M7.2 13.4v3.4m0 0-1.2-1.2m1.2 1.2 1.2-1.2M11 13.4v3.4m0 0-1.2-1.2m1.2 1.2 1.2-1.2M14.8 13.4v3.4m0 0-1.2-1.2m1.2 1.2 1.2-1.2"
            stroke={fill}
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      );
    case 'production': {
      const arrowPath =
        'M15.98 13.7 17.37 16.1H14v-1.7L10.6 17.45 14 20.5v-1.7h5.85Q22.05 18.8 20.95 16.89L18.32 12.35Z';
      return (
        <svg viewBox="0 0 24 24" className="w-[20px] h-[20px]" fill={fill}>
          <path d={arrowPath} />
          <path d={arrowPath} transform="rotate(120 12 13)" />
          <path d={arrowPath} transform="rotate(240 12 13)" />
        </svg>
      );
    }
    case 'analytics':
      return (
        <svg viewBox="0 0 20 20" className="w-[18px] h-[18px]" fill={fill}>
          <rect x="2.5" y="11" width="3.4" height="6.5" rx="0.5" />
          <rect x="8.3" y="7" width="3.4" height="10.5" rx="0.5" />
          <rect x="14.1" y="3" width="3.4" height="14.5" rx="0.5" />
        </svg>
      );
  }
};

export const Sidebar: React.FC<SidebarProps> = ({
  activeSection,
  onSelectSection,
}) => {
  return (
    <aside
      aria-label="Primary Navigation"
      className="w-[56px] bg-white border-r border-[#EAEAEA] shadow-[1px_0_6px_rgba(0,0,0,0.03)] flex flex-col pt-5 shrink-0 z-20"
    >
      <nav className="flex flex-col">
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectSection(item.id)}
              title={item.label}
              aria-label={item.label}
              aria-current={isActive ? 'page' : undefined}
              className={`group relative w-full h-[54px] flex items-center justify-center transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-black ${
                isActive ? 'bg-[#F2F2F2]' : 'bg-white hover:bg-[#F7F7F7]'
              }`}
            >
              <SidebarIcon id={item.id} active={isActive} />
              {/* Subtle Hover Label Tooltip */}
              <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-150 absolute left-[62px] bg-[#111111] text-white text-[11px] font-medium px-2.5 py-1 whitespace-nowrap z-30 shadow-sm">
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
};
