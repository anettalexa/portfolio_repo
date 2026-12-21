import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  buildDatasetForFilter,
  INITIAL_ALERTS,
  OFFICES,
} from '../data/emissionsData';
import {
  DashboardDataset,
  OfficeId,
  RealtimeAlert,
  TelemetryEvent,
  TimeframeId,
} from '../types/emissions';

interface LiveOffsets {
  emissionDelta: Record<string, number>;
  consumptionDelta: Record<string, number>;
  predictionDelta: number;
  productionDelta: Record<string, number>;
  scopeOffsetDelta: number;
}

const ZERO_OFFSETS: LiveOffsets = {
  emissionDelta: {
    electricity: 0,
    heating: 0,
    'natural-gas': 0,
    diesel: 0,
    water: 0,
    other: 0,
  },
  consumptionDelta: {
    electricity: 0,
    water: 0,
    gas: 0,
    heating: 0,
  },
  predictionDelta: 0,
  productionDelta: {
    paper: 0,
    plastic: 0,
    metal: 0,
    glass: 0,
  },
  scopeOffsetDelta: 0,
};

function formatClock(date: Date): string {
  return date.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

function clamp(n: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, n));
}

export function useRealtimeEmissions(office: OfficeId, timeframe: TimeframeId) {
  const [liveEnabled, setLiveEnabled] = useState<boolean>(true);
  const [intervalMs, setIntervalMs] = useState<number>(4000);
  const [liveOffsets, setLiveOffsets] = useState<LiveOffsets>(ZERO_OFFSETS);
  const [alerts, setAlerts] = useState<RealtimeAlert[]>(INITIAL_ALERTS);
  const [telemetryLog, setTelemetryLog] = useState<TelemetryEvent[]>([
    {
      id: 'init-1',
      timestamp: formatClock(new Date()),
      officeName: 'All Offices',
      metric: 'Electricity Grid Feed',
      value: '167 kWh',
      delta: '-99%',
      positive: true,
    },
    {
      id: 'init-2',
      timestamp: formatClock(new Date(Date.now() - 4000)),
      officeName: 'New York HQ',
      metric: 'Natural Gas Flow',
      value: '114 m3',
      delta: '+97%',
      positive: false,
    },
    {
      id: 'init-3',
      timestamp: formatClock(new Date(Date.now() - 8000)),
      officeName: 'London Office',
      metric: 'CO2 Prediction Sync',
      value: '127 kg CO2',
      delta: '-3.1%',
      positive: true,
    },
  ]);
  const [tickCount, setTickCount] = useState<number>(0);
  const tickRef = useRef<number>(0);

  const applyLiveTick = useCallback((spikeMode = false) => {
    tickRef.current += 1;
    const step = tickRef.current;

    setLiveOffsets((prev) => {
      const randStep = (spread: number) =>
        Math.round((Math.random() * 2 - 1) * spread);

      const spikeBoost = spikeMode ? 6 : 0;

      const nextEmissionDelta = {
        electricity: clamp(
          prev.emissionDelta.electricity + randStep(2) + spikeBoost,
          -6,
          12
        ),
        heating: clamp(prev.emissionDelta.heating + randStep(2), -5, 8),
        'natural-gas': clamp(
          prev.emissionDelta['natural-gas'] + randStep(2) + (spikeMode ? 4 : 0),
          -5,
          10
        ),
        diesel: clamp(prev.emissionDelta.diesel + randStep(1), -4, 6),
        water: clamp(prev.emissionDelta.water + randStep(1), -4, 6),
        other: clamp(prev.emissionDelta.other + randStep(1), -2, 3),
      };

      const nextConsumptionDelta = {
        electricity: clamp(
          prev.consumptionDelta.electricity + randStep(3) + spikeBoost,
          -10,
          14
        ),
        water: clamp(prev.consumptionDelta.water + randStep(2), -8, 10),
        gas: clamp(
          prev.consumptionDelta.gas + randStep(2) + (spikeMode ? 5 : 0),
          -8,
          12
        ),
        heating: clamp(prev.consumptionDelta.heating + randStep(3), -10, 12),
      };

      const nextPred = clamp(
        prev.predictionDelta + randStep(2) + (spikeMode ? 6 : 0),
        -8,
        14
      );

      const nextProd = {
        paper: clamp(prev.productionDelta.paper + randStep(1), -3, 4),
        plastic: clamp(prev.productionDelta.plastic + randStep(1), -2, 3),
        metal: clamp(prev.productionDelta.metal + randStep(1), -1, 2),
        glass: prev.productionDelta.glass,
      };

      const nextScopeOff = clamp(
        prev.scopeOffsetDelta + (step % 2 === 0 ? randStep(1) : 0),
        -3,
        5
      );

      return {
        emissionDelta: nextEmissionDelta,
        consumptionDelta: nextConsumptionDelta,
        predictionDelta: nextPred,
        productionDelta: nextProd,
        scopeOffsetDelta: nextScopeOff,
      };
    });

    setTickCount((c) => c + 1);

    // Log a realistic telemetry event
    const activeOffices = OFFICES.filter((o) => o.id !== 'all');
    const chosenOffice = activeOffices[step % activeOffices.length];
    const metrics = [
      { name: 'Electricity Grid Feed', unit: 'kWh', base: 167 },
      { name: 'Water Meter Flow', unit: 'm3', base: 142 },
      { name: 'Natural Gas Sensor', unit: 'm3', base: 114 },
      { name: 'Central Heating Loop', unit: 'kWh', base: 167 },
      { name: 'CO2 Live Telemetry', unit: 'kg CO2', base: 127 },
    ];
    const chosenMetric = metrics[step % metrics.length];
    const deltaVal = spikeMode
      ? +(Math.random() * 5 + 3).toFixed(1)
      : +(Math.random() * 3.4 - 1.7).toFixed(1);

    const newEvent: TelemetryEvent = {
      id: `tick-${Date.now()}-${step}`,
      timestamp: formatClock(new Date()),
      officeName: chosenOffice.shortLabel,
      metric: chosenMetric.name,
      value: `${Math.round(chosenMetric.base + deltaVal * 2)} ${chosenMetric.unit}`,
      delta: `${deltaVal >= 0 ? '+' : ''}${deltaVal}%`,
      positive: deltaVal <= 0,
    };

    setTelemetryLog((prev) => [newEvent, ...prev].slice(0, 16));

    // Trigger alert on manual spike or occasionally during stream
    if (spikeMode) {
      const spikeAlert: RealtimeAlert = {
        id: `spike-${Date.now()}`,
        officeId: chosenOffice.id,
        officeName: chosenOffice.shortLabel,
        title: `Live peak detected at ${chosenOffice.shortLabel}`,
        detail: `${chosenMetric.name} surged ${newEvent.delta} (${newEvent.value}). Review load balancing.`,
        timestamp: 'Just now',
        severity: 'warning',
        read: false,
      };
      setAlerts((prev) => [spikeAlert, ...prev].slice(0, 8));
    }
  }, []);

  useEffect(() => {
    if (!liveEnabled) return;
    // Wait one full interval before the first subtle live tick so initial paint is exact baseline
    const id = window.setInterval(() => {
      applyLiveTick(false);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [liveEnabled, intervalMs, applyLiveTick]);

  const dataset: DashboardDataset = useMemo(
    () => buildDatasetForFilter(office, timeframe, liveOffsets),
    [office, timeframe, liveOffsets]
  );

  const unreadAlertCount = useMemo(
    () => alerts.filter((a) => !a.read).length,
    [alerts]
  );

  const markAllAlertsRead = useCallback(() => {
    setAlerts((prev) => prev.map((a) => ({ ...a, read: true })));
  }, []);

  const markAlertRead = useCallback((id: string) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, read: true } : a))
    );
  }, []);

  const resetBaseline = useCallback(() => {
    setLiveOffsets(ZERO_OFFSETS);
    setAlerts(INITIAL_ALERTS);
  }, []);

  const triggerSpike = useCallback(() => {
    applyLiveTick(true);
  }, [applyLiveTick]);

  return {
    dataset,
    liveEnabled,
    setLiveEnabled,
    intervalMs,
    setIntervalMs,
    alerts,
    unreadAlertCount,
    markAllAlertsRead,
    markAlertRead,
    telemetryLog,
    tickCount,
    resetBaseline,
    triggerSpike,
    forceRefresh: () => applyLiveTick(false),
  };
}
