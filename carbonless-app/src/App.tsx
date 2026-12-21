/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import { PredictionCard } from './components/charts/PredictionCard';
import { ProductionCard } from './components/charts/ProductionCard';
import { ScopesCard } from './components/charts/ScopesCard';
import { TotalCo2EmissionCard } from './components/charts/TotalCo2EmissionCard';
import { TotalConsumptionCard } from './components/charts/TotalConsumptionCard';
import { FilterToolbar } from './components/layout/FilterToolbar';
import { Sidebar } from './components/layout/Sidebar';
import { TopHeader } from './components/layout/TopHeader';
import { SecondarySectionView } from './components/views/SecondarySectionView';
import { OFFICES, TIMEFRAMES } from './data/emissionsData';
import { useRealtimeEmissions } from './hooks/useRealtimeEmissions';
import {
  EmissionSourceId,
  NavSectionId,
  OfficeId,
  TimeframeId,
} from './types/emissions';
import { exportDatasetAsCSV, exportDatasetAsJSON } from './utils/exportData';

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('overview');
  const [selectedOffice, setSelectedOffice] = useState<OfficeId>('all');
  const [selectedTimeframe, setSelectedTimeframe] =
    useState<TimeframeId>('this-year');
  const [selectedSource, setSelectedSource] = useState<EmissionSourceId | null>(
    null
  );
  const [selectedPeriodGroup, setSelectedPeriodGroup] = useState<
    0 | 1 | 2 | null
  >(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isLoggedOut, setIsLoggedOut] = useState<boolean>(false);

  const {
    dataset,
    liveEnabled,
    setLiveEnabled,
    intervalMs,
    alerts,
    unreadAlertCount,
    markAllAlertsRead,
    markAlertRead,
    telemetryLog,
    forceRefresh,
  } = useRealtimeEmissions(selectedOffice, selectedTimeframe);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === message ? null : prev));
    }, 2600);
  }, []);

  const currentOfficeMeta =
    OFFICES.find((o) => o.id === selectedOffice) ?? OFFICES[0];
  const currentTimeframeMeta =
    TIMEFRAMES.find((t) => t.id === selectedTimeframe) ?? TIMEFRAMES[0];

  const handleExportCSV = useCallback(() => {
    exportDatasetAsCSV(dataset, currentOfficeMeta, currentTimeframeMeta.label);
    showToast(`Exported CSV for ${currentOfficeMeta.shortLabel}`);
  }, [dataset, currentOfficeMeta, currentTimeframeMeta, showToast]);

  const handleExportJSON = useCallback(() => {
    exportDatasetAsJSON(dataset, currentOfficeMeta, currentTimeframeMeta.label);
    showToast(`Exported JSON snapshot for ${currentOfficeMeta.shortLabel}`);
  }, [dataset, currentOfficeMeta, currentTimeframeMeta, showToast]);

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  const handleSelectAlertOffice = useCallback(
    (officeId: OfficeId, alertId: string) => {
      markAlertRead(alertId);
      setSelectedOffice(officeId);
      setActiveSection('overview');
      const target = OFFICES.find((o) => o.id === officeId);
      if (target) {
        showToast(`Filtered dashboard to ${target.shortLabel}`);
      }
    },
    [markAlertRead, showToast]
  );

  const handleLogOut = useCallback(() => {
    setIsLoggedOut(true);
  }, []);

  const handleLogIn = useCallback(() => {
    setIsLoggedOut(false);
    showToast('Signed in as Maria Johnson');
  }, [showToast]);

  if (isLoggedOut) {
    return (
      <div className="min-h-screen w-full flex flex-col bg-[#F8F8F8] text-[#111111]">
        <header className="h-[56px] w-full bg-[#000000] text-white px-6 flex items-center justify-between shrink-0">
          <div className="font-display text-[24px] tracking-[-0.02em] leading-none flex items-baseline select-none">
            <span className="font-normal text-white">carbon</span>
            <span className="font-extralight text-white/90">less</span>
          </div>
        </header>
        <main className="flex-1 flex items-center justify-center p-6">
          <div className="carbon-card w-full max-w-[380px] p-8 text-center">
            <h1 className="carbon-heading text-[18px] mb-2">SIGNED OUT</h1>
            <p className="text-[13px] text-[#555555] mb-6">
              You have been logged out of Maria Johnson&apos;s Carbonless account.
            </p>
            <button
              type="button"
              onClick={handleLogIn}
              className="carbon-btn h-[38px] px-6 text-[12px] cursor-pointer"
            >
              LOG IN AS MARIA JOHNSON
            </button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full flex flex-col bg-[#F8F8F8] text-[#111111]">
      {/* Top Solid Black Header Bar */}
      <TopHeader
        alerts={alerts}
        unreadAlertCount={unreadAlertCount}
        onMarkAllRead={markAllAlertsRead}
        onSelectAlertOffice={handleSelectAlertOffice}
        liveEnabled={liveEnabled}
        onToggleLive={() => setLiveEnabled((v) => !v)}
        intervalMs={intervalMs}
        onForceRefresh={forceRefresh}
        telemetryLog={telemetryLog}
        onGoHome={() => setActiveSection('overview')}
        onLogOut={handleLogOut}
      />

      {/* Workspace Body: Left Vertical Icon Sidebar + Main Content Canvas */}
      <div className="flex-1 flex min-w-0">
        <Sidebar
          activeSection={activeSection}
          onSelectSection={setActiveSection}
        />

        <main className="flex-1 min-w-0 px-5 py-6 sm:px-8 lg:px-10 lg:py-7 overflow-x-hidden">
          <div className="max-w-[1360px] mx-auto w-full">
            {/* Section Title + Filter/Export Controls */}
            <FilterToolbar
              activeSection={activeSection}
              selectedOffice={selectedOffice}
              onSelectOffice={setSelectedOffice}
              selectedTimeframe={selectedTimeframe}
              onSelectTimeframe={setSelectedTimeframe}
              liveEnabled={liveEnabled}
              onToggleLive={() => setLiveEnabled((v) => !v)}
              onExportCSV={handleExportCSV}
              onExportJSON={handleExportJSON}
              onPrint={handlePrint}
            />

            {activeSection === 'overview' ? (
              <div className="space-y-5">
                {/* Row 1: 2 Equal Cards — Total CO2 Emission & Prediction */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
                  <div className="min-h-[304px]">
                    <TotalCo2EmissionCard
                      items={dataset.emissions}
                      selectedSource={selectedSource}
                      onSelectSource={setSelectedSource}
                    />
                  </div>
                  <div className="min-h-[304px]">
                    <PredictionCard
                      points={dataset.prediction}
                      highlightedPeriodGroup={selectedPeriodGroup}
                    />
                  </div>
                </div>

                {/* Row 2: 3 Equal Cards — Total Consumption, Scopes, Production */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
                  <div className="min-h-[322px]">
                    <TotalConsumptionCard
                      metrics={dataset.consumption}
                      selectedSource={selectedSource}
                      onSelectSource={setSelectedSource}
                    />
                  </div>
                  <div className="min-h-[322px]">
                    <ScopesCard
                      items={dataset.scopes}
                      selectedPeriodGroup={selectedPeriodGroup}
                      onSelectPeriodGroup={setSelectedPeriodGroup}
                    />
                  </div>
                  <div className="min-h-[322px] md:col-span-2 lg:col-span-1">
                    <ProductionCard materials={dataset.production} />
                  </div>
                </div>
              </div>
            ) : (
              <SecondarySectionView
                section={activeSection}
                dataset={dataset}
                telemetryLog={telemetryLog}
                selectedSource={selectedSource}
                onSelectSource={setSelectedSource}
                selectedPeriodGroup={selectedPeriodGroup}
                onSelectPeriodGroup={setSelectedPeriodGroup}
                onSelectOffice={setSelectedOffice}
                selectedOffice={selectedOffice}
              />
            )}
          </div>
        </main>
      </div>

      {/* Transient Action Feedback Toast (only visible briefly after user actions) */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-6 z-50 bg-[#111111] text-white text-[12px] font-medium px-4 py-2.5 shadow-lg border border-black"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
