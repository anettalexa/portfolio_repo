export type OfficeId = 'all' | 'ny' | 'london' | 'berlin' | 'tokyo' | 'sf';

export type TimeframeId = 'this-year' | 'last-year' | 'last-quarter' | 'this-month' | 'live-24h';

export type NavSectionId = 'overview' | 'energy' | 'emissions' | 'production' | 'analytics';

export type EmissionSourceId =
  | 'electricity'
  | 'heating'
  | 'natural-gas'
  | 'diesel'
  | 'water'
  | 'other';

export type ConsumptionId = 'electricity' | 'water' | 'gas' | 'heating';

export type MaterialId = 'paper' | 'plastic' | 'metal' | 'glass';

export type ScopeKey = 'scope1' | 'scope2' | 'scope3' | 'offset';

export interface EmissionSourceItem {
  id: EmissionSourceId;
  label: string;
  value: number; // in tonnes (t)
  color: string;
  linkedConsumption?: ConsumptionId;
  deltaPct: number;
}

export interface PredictionPoint {
  month: string;
  fullLabel: string;
  currentPlot: number; // 0..600 scale for line chart
  predictionPlot: number; // 0..600 scale for line chart
  currentKg: number; // displayed in tooltip (kg CO2)
  predictionKg: number; // displayed in tooltip (kg CO2)
  isFuture: boolean;
  periodGroup: 0 | 1 | 2; // 0: Jan-Apr, 1: May-Aug, 2: Sep-Dec
}

export interface ConsumptionMetric {
  id: ConsumptionId;
  label: string;
  value: number;
  unit: 'kWh' | 'm3';
  changePct: number; // negative = blue reduction, positive = orange increase
  arcProgress: number; // 0.08..0.96
  targetValue: number;
  linkedEmission: EmissionSourceId;
}

export interface ScopePeriodItem {
  period: string;
  groupIndex: 0 | 1 | 2;
  scope1: number; // percentage
  scope2: number; // percentage
  scope3: number; // percentage
  offset: number; // percentage
  totalTonnes: number;
}

export interface ProductionMaterialItem {
  id: MaterialId;
  label: string;
  kg: number;
  pct: number;
  color: string;
  co2FactorKg: number; // kg CO2e per kg material
  recycledPct: number;
}

export interface OfficeMetadata {
  id: OfficeId;
  label: string;
  shortLabel: string;
  city: string;
  employees: number;
  status: 'Optimal' | 'Elevated' | 'Monitoring';
}

export interface DashboardDataset {
  emissions: EmissionSourceItem[];
  prediction: PredictionPoint[];
  consumption: ConsumptionMetric[];
  scopes: ScopePeriodItem[];
  production: ProductionMaterialItem[];
  lastUpdated: Date;
}

export interface RealtimeAlert {
  id: string;
  officeId: OfficeId;
  officeName: string;
  title: string;
  detail: string;
  timestamp: string;
  severity: 'warning' | 'info' | 'positive';
  read: boolean;
}

export interface TelemetryEvent {
  id: string;
  timestamp: string;
  officeName: string;
  metric: string;
  value: string;
  delta: string;
  positive: boolean;
}
