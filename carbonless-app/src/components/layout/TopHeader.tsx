import React, { useEffect, useRef, useState } from 'react';
import {
  OfficeId,
  RealtimeAlert,
  TelemetryEvent,
} from '../../types/emissions';

interface TopHeaderProps {
  alerts: RealtimeAlert[];
  unreadAlertCount: number;
  onMarkAllRead: () => void;
  onSelectAlertOffice: (officeId: OfficeId, alertId: string) => void;
  liveEnabled: boolean;
  onToggleLive: () => void;
  intervalMs: number;
  onForceRefresh: () => void;
  telemetryLog: TelemetryEvent[];
  onGoHome: () => void;
  onLogOut: () => void;
}

export const TopHeader: React.FC<TopHeaderProps> = ({
  alerts,
  unreadAlertCount,
  onMarkAllRead,
  onSelectAlertOffice,
  liveEnabled,
  onToggleLive,
  intervalMs,
  onForceRefresh,
  telemetryLog,
  onGoHome,
  onLogOut,
}) => {
  const [openMenu, setOpenMenu] = useState<'alerts' | 'profile' | null>(null);
  const rightControlsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        rightControlsRef.current &&
        !rightControlsRef.current.contains(e.target as Node)
      ) {
        setOpenMenu(null);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenMenu(null);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  return (
    <header className="h-[56px] w-full bg-[#000000] text-white px-6 flex items-center justify-between shrink-0 z-40 relative">
      {/* Brand Wordmark */}
      <button
        type="button"
        onClick={onGoHome}
        className="font-display text-[24px] tracking-[-0.02em] leading-none flex items-baseline cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white rounded-[2px]"
        aria-label="Carbonless Home"
      >
        <span className="font-normal text-white">carbon</span>
        <span className="font-extralight text-white/90">less</span>
      </button>

      {/* Right Controls: Notification Bell + Maria Johnson Profile */}
      <div
        ref={rightControlsRef}
        className="flex items-center gap-6 shrink-0 relative"
      >
        {/* Bell Button */}
        <div className="relative">
          <button
            type="button"
            onClick={() =>
              setOpenMenu((prev) => (prev === 'alerts' ? null : 'alerts'))
            }
            aria-label={`Notifications, ${unreadAlertCount} unread`}
            aria-expanded={openMenu === 'alerts'}
            className="relative p-1.5 text-white hover:opacity-85 transition-opacity cursor-pointer focus-visible:outline-2 focus-visible:outline-white rounded-[2px]"
          >
            {/* White filled bell matching original */}
            <svg viewBox="0 0 24 24" className="w-[19px] h-[19px]" fill="currentColor">
              <path d="M12 22c1.1 0 2-.9 2-2h-4a2 2 0 0 0 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" />
            </svg>
            {unreadAlertCount > 0 && (
              <span className="absolute top-0.5 right-0.5 min-w-[14px] h-[14px] px-0.5 rounded-full bg-[#DF7E43] text-white text-[9px] font-bold flex items-center justify-center leading-none tabular-nums">
                {unreadAlertCount}
              </span>
            )}
          </button>

          {/* Notifications & Live Stream Popover */}
          {openMenu === 'alerts' && (
            <div className="absolute right-0 top-[44px] w-[340px] bg-white text-[#111111] border-[1.5px] border-black shadow-lg z-50">
              <div className="px-4 py-3 border-b border-[#E8E8E8] flex items-center justify-between">
                <span className="carbon-heading text-[12px]">NOTIFICATIONS</span>
                <div className="flex items-center gap-3 text-[11px]">
                  <button
                    type="button"
                    onClick={onForceRefresh}
                    className="text-[#2E7DB5] hover:underline cursor-pointer font-medium"
                  >
                    Sync now
                  </button>
                  {unreadAlertCount > 0 && (
                    <button
                      type="button"
                      onClick={onMarkAllRead}
                      className="text-[#555555] hover:text-black cursor-pointer"
                    >
                      Mark all read
                    </button>
                  )}
                </div>
              </div>

              {/* Alerts List */}
              <div className="max-h-[220px] overflow-y-auto divide-y divide-[#F0F0F0]">
                {alerts.length === 0 ? (
                  <div className="px-4 py-6 text-center text-[12px] text-[#666666]">
                    No active threshold alerts.
                  </div>
                ) : (
                  alerts.map((alert) => (
                    <button
                      key={alert.id}
                      type="button"
                      onClick={() => {
                        onSelectAlertOffice(alert.officeId, alert.id);
                        setOpenMenu(null);
                      }}
                      className={`w-full text-left px-4 py-3 hover:bg-[#F7F7F7] transition-colors cursor-pointer ${
                        alert.read ? 'opacity-65' : 'bg-[#FFFDFB]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-0.5">
                        <span className="text-[11px] font-bold uppercase tracking-wide text-[#DE7B3C]">
                          {alert.officeName}
                        </span>
                        <span className="text-[10.5px] text-[#777777] tabular-nums">
                          {alert.timestamp}
                        </span>
                      </div>
                      <div className="text-[12.5px] font-semibold text-[#111111] leading-snug">
                        {alert.title}
                      </div>
                      <p className="text-[11.5px] text-[#555555] mt-0.5 leading-snug">
                        {alert.detail}
                      </p>
                    </button>
                  ))
                )}
              </div>

              {/* Latest Live Telemetry Feed Snippet */}
              <div className="px-4 py-2.5 bg-[#FAFAFA] border-t border-[#E8E8E8]">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10.5px] font-bold uppercase tracking-wide text-[#444444]">
                    Live Stream ({liveEnabled ? `Every ${intervalMs / 1000}s` : 'Paused'})
                  </span>
                  <button
                    type="button"
                    onClick={onToggleLive}
                    className="text-[11px] font-bold text-[#111111] underline cursor-pointer"
                  >
                    {liveEnabled ? 'Pause' : 'Resume'}
                  </button>
                </div>
                {telemetryLog[0] && (
                  <div className="flex items-center justify-between text-[11px] text-[#555555] tabular-nums">
                    <span className="truncate pr-2">
                      {telemetryLog[0].officeName} · {telemetryLog[0].metric}
                    </span>
                    <span
                      className={`font-semibold shrink-0 ${
                        telemetryLog[0].positive ? 'text-[#2E7DB5]' : 'text-[#DE7B3C]'
                      }`}
                    >
                      {telemetryLog[0].value} ({telemetryLog[0].delta})
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* User Profile Button */}
        <div className="relative">
          <button
            type="button"
            onClick={() =>
              setOpenMenu((prev) => (prev === 'profile' ? null : 'profile'))
            }
            aria-expanded={openMenu === 'profile'}
            className="flex items-center gap-2.5 text-white hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white rounded-[2px] py-1"
          >
            {/* White Circle Avatar Icon matching original */}
            <svg viewBox="0 0 24 24" className="w-[21px] h-[21px] shrink-0" fill="none">
              <circle cx="12" cy="12" r="10" fill="#FFFFFF" />
              <circle cx="12" cy="9.2" r="3.1" fill="#000000" />
              <path
                d="M6.6 18.2c1.1-2.5 3.1-3.8 5.4-3.8s4.3 1.3 5.4 3.8"
                stroke="#000000"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
            </svg>
            <span className="text-[12.5px] font-normal text-white/95">
              Maria Johnson
            </span>
            <svg
              viewBox="0 0 12 12"
              className={`w-2.5 h-2.5 text-white/90 transition-transform duration-150 ${
                openMenu === 'profile' ? 'rotate-180' : ''
              }`}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M2.5 4.5 6 8l3.5-3.5" />
            </svg>
          </button>

          {/* Profile Dropdown: User Info & Log Out */}
          {openMenu === 'profile' && (
            <div className="absolute right-0 top-[44px] w-[240px] bg-white text-[#111111] border-[1.5px] border-black shadow-lg z-50">
              <div className="px-4 py-3.5 border-b border-[#E8E8E8]">
                <div className="text-[13px] font-bold text-[#111111]">Maria Johnson</div>
                <div className="text-[11.5px] text-[#666666] mt-0.5">
                  Sustainability Director · Global
                </div>
                <div className="text-[11px] text-[#888888] mt-1">
                  maria.johnson@carbonless.io
                </div>
              </div>

              <div className="p-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setOpenMenu(null);
                    onLogOut();
                  }}
                  className="w-full text-left px-3 py-2 text-[12px] font-semibold text-[#111111] hover:bg-[#F3F3F3] cursor-pointer transition-colors flex items-center justify-between"
                >
                  <span>Log out</span>
                  <svg
                    viewBox="0 0 16 16"
                    className="w-[14px] h-[14px] text-[#444444]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M6 14H3.3A1.3 1.3 0 0 1 2 12.7V3.3A1.3 1.3 0 0 1 3.3 2H6" />
                    <path d="M10.5 11.5 14 8l-3.5-3.5" />
                    <path d="M14 8H6" />
                  </svg>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
