import {
  ConsumptionMetric,
  DashboardDataset,
  EmissionSourceItem,
  OfficeId,
  OfficeMetadata,
  PredictionPoint,
  ProductionMaterialItem,
  RealtimeAlert,
  ScopePeriodItem,
  TimeframeId,
} from '../types/emissions';

export const OFFICES: OfficeMetadata[] = [
  {
    id: 'all',
    label: 'ALL OFFICES',
    shortLabel: 'All Offices',
    city: 'Global Portfolio (5 sites)',
    employees: 1420,
    status: 'Monitoring',
  },
  {
    id: 'ny',
    label: 'NEW YORK HQ',
    shortLabel: 'New York HQ',
    city: 'New York, US',
    employees: 480,
    status: 'Elevated',
  },
  {
    id: 'london',
    label: 'LONDON OFFICE',
    shortLabel: 'London Office',
    city: 'London, UK',
    employees: 340,
    status: 'Optimal',
  },
  {
    id: 'berlin',
    label: 'BERLIN STUDIO',
    shortLabel: 'Berlin Studio',
    city: 'Berlin, DE',
    employees: 210,
    status: 'Optimal',
  },
  {
    id: 'tokyo',
    label: 'TOKYO HUB',
    shortLabel: 'Tokyo Hub',
    city: 'Tokyo, JP',
    employees: 230,
    status: 'Monitoring',
  },
  {
    id: 'sf',
    label: 'SAN FRANCISCO',
    shortLabel: 'San Francisco',
    city: 'San Francisco, US',
    employees: 160,
    status: 'Optimal',
  },
];

export const TIMEFRAMES: { id: TimeframeId; label: string; subtitle: string }[] = [
  { id: 'this-year', label: 'THIS YEAR', subtitle: 'Jan – Dec 2024 (Live)' },
  { id: 'last-year', label: 'LAST YEAR', subtitle: 'Jan – Dec 2023 (Final)' },
  { id: 'last-quarter', label: 'LAST QUARTER', subtitle: 'Q2 Apr – Jun 2024' },
  { id: 'this-month', label: 'THIS MONTH', subtitle: 'June 2024 (Daily pace)' },
  { id: 'live-24h', label: 'LIVE (24H)', subtitle: 'Real-time rolling sensor feed' },
];

// Exact baseline dataset matching the original Carbonless dashboard design
export const BASELINE_EMISSIONS: EmissionSourceItem[] = [
  {
    id: 'electricity',
    label: 'Electricity',
    value: 120,
    color: '#F5C478',
    linkedConsumption: 'electricity',
    deltaPct: -8.4,
  },
  {
    id: 'heating',
    label: 'Central heating',
    value: 110,
    color: '#EA9449',
    linkedConsumption: 'heating',
    deltaPct: -5.2,
  },
  {
    id: 'natural-gas',
    label: 'Natural gas',
    value: 90,
    color: '#52B5D6',
    linkedConsumption: 'gas',
    deltaPct: +6.1,
  },
  {
    id: 'diesel',
    label: 'Diesel',
    value: 80,
    color: '#3478B0',
    deltaPct: -11.3,
  },
  {
    id: 'water',
    label: 'Water',
    value: 65,
    color: '#275792',
    linkedConsumption: 'water',
    deltaPct: +3.8,
  },
  {
    id: 'other',
    label: 'Other',
    value: 15,
    color: '#123A6E',
    deltaPct: -2.0,
  },
];

export const BASELINE_PREDICTION: PredictionPoint[] = [
  {
    month: 'Jan',
    fullLabel: 'January 2024',
    currentPlot: 132,
    predictionPlot: 244,
    currentKg: 98,
    predictionKg: 134,
    isFuture: false,
    periodGroup: 0,
  },
  {
    month: 'Feb',
    fullLabel: 'February 2024',
    currentPlot: 218,
    predictionPlot: 238,
    currentKg: 114,
    predictionKg: 138,
    isFuture: false,
    periodGroup: 0,
  },
  {
    month: 'Mar',
    fullLabel: 'March 2024',
    currentPlot: 198,
    predictionPlot: 274,
    currentKg: 109,
    predictionKg: 145,
    isFuture: false,
    periodGroup: 0,
  },
  {
    month: 'Apr',
    fullLabel: 'April 2024',
    currentPlot: 182,
    predictionPlot: 304,
    currentKg: 105,
    predictionKg: 150,
    isFuture: false,
    periodGroup: 0,
  },
  {
    month: 'May',
    fullLabel: 'May 2024',
    currentPlot: 222,
    predictionPlot: 336,
    currentKg: 116,
    predictionKg: 156,
    isFuture: false,
    periodGroup: 1,
  },
  {
    month: 'Jun',
    fullLabel: 'May–Jun 2024',
    currentPlot: 254,
    predictionPlot: 366,
    currentKg: 121,
    predictionKg: 160,
    isFuture: false,
    periodGroup: 1,
  },
  {
    month: 'Jul',
    fullLabel: 'June 2024',
    currentPlot: 288,
    predictionPlot: 396,
    currentKg: 127,
    predictionKg: 164,
    isFuture: false,
    periodGroup: 1,
  },
  {
    month: 'Aug',
    fullLabel: 'August 2024',
    currentPlot: 262,
    predictionPlot: 216,
    currentKg: 122,
    predictionKg: 141,
    isFuture: true,
    periodGroup: 1,
  },
  {
    month: 'Sep',
    fullLabel: 'September 2024',
    currentPlot: 240,
    predictionPlot: 204,
    currentKg: 117,
    predictionKg: 135,
    isFuture: true,
    periodGroup: 2,
  },
  {
    month: 'Oct',
    fullLabel: 'October 2024',
    currentPlot: 218,
    predictionPlot: 192,
    currentKg: 112,
    predictionKg: 128,
    isFuture: true,
    periodGroup: 2,
  },
  {
    month: 'Nov',
    fullLabel: 'November 2024',
    currentPlot: 250,
    predictionPlot: 176,
    currentKg: 119,
    predictionKg: 120,
    isFuture: true,
    periodGroup: 2,
  },
  {
    month: 'Dec',
    fullLabel: 'December 2024',
    currentPlot: 242,
    predictionPlot: 160,
    currentKg: 116,
    predictionKg: 112,
    isFuture: true,
    periodGroup: 2,
  },
];

export const BASELINE_CONSUMPTION: ConsumptionMetric[] = [
  {
    id: 'electricity',
    label: 'Electricity',
    value: 167,
    unit: 'kWh',
    changePct: -99,
    arcProgress: 0.96,
    targetValue: 185,
    linkedEmission: 'electricity',
  },
  {
    id: 'water',
    label: 'Water',
    value: 142,
    unit: 'm3',
    changePct: 51,
    arcProgress: 0.44,
    targetValue: 94,
    linkedEmission: 'water',
  },
  {
    id: 'gas',
    label: 'Gas',
    value: 114,
    unit: 'm3',
    changePct: 97,
    arcProgress: 0.95,
    targetValue: 58,
    linkedEmission: 'natural-gas',
  },
  {
    id: 'heating',
    label: 'Heating',
    value: 167,
    unit: 'kWh',
    changePct: -98,
    arcProgress: 0.96,
    targetValue: 192,
    linkedEmission: 'heating',
  },
];

export const BASELINE_SCOPES: ScopePeriodItem[] = [
  {
    period: 'Jan - Apr',
    groupIndex: 0,
    scope1: 23,
    scope2: 27,
    scope3: 50,
    offset: 18,
    totalTonnes: 168,
  },
  {
    period: 'May - Aug',
    groupIndex: 1,
    scope1: 23,
    scope2: 27,
    scope3: 50,
    offset: 18,
    totalTonnes: 159,
  },
  {
    period: 'Sep - Dec',
    groupIndex: 2,
    scope1: 23,
    scope2: 27,
    scope3: 50,
    offset: 18,
    totalTonnes: 153,
  },
];

export const BASELINE_PRODUCTION: ProductionMaterialItem[] = [
  {
    id: 'paper',
    label: 'Paper',
    kg: 75,
    pct: 50,
    color: '#19447A',
    co2FactorKg: 1.32,
    recycledPct: 84,
  },
  {
    id: 'plastic',
    label: 'Plastic',
    kg: 32,
    pct: 25,
    color: '#2E6CA4',
    co2FactorKg: 3.15,
    recycledPct: 62,
  },
  {
    id: 'metal',
    label: 'Metal',
    kg: 12,
    pct: 15,
    color: '#4FB5D5',
    co2FactorKg: 4.8,
    recycledPct: 91,
  },
  {
    id: 'glass',
    label: 'Glass',
    kg: 6,
    pct: 10,
    color: '#C5EAE7',
    co2FactorKg: 0.85,
    recycledPct: 95,
  },
];

// Office-specific multiplier profiles so filtering delivers rich, distinct office analytics
interface OfficeProfile {
  emissionFactors: Record<string, number>;
  consumptionFactors: Record<string, { val: number; delta: number; arc: number }>;
  predictionScale: number;
  predictionBias: number;
  scopeSplit: [
    { s1: number; s2: number; s3: number; off: number },
    { s1: number; s2: number; s3: number; off: number },
    { s1: number; s2: number; s3: number; off: number }
  ];
  productionWeights: [number, number, number, number]; // paper, plastic, metal, glass
}

const OFFICE_PROFILES: Record<Exclude<OfficeId, 'all'>, OfficeProfile> = {
  ny: {
    emissionFactors: {
      electricity: 0.42,
      heating: 0.36,
      'natural-gas': 0.38,
      diesel: 0.45,
      water: 0.34,
      other: 0.4,
    },
    consumptionFactors: {
      electricity: { val: 0.44, delta: -62, arc: 0.78 },
      water: { val: 0.39, delta: 34, arc: 0.56 },
      gas: { val: 0.46, delta: 68, arc: 0.82 },
      heating: { val: 0.38, delta: -71, arc: 0.74 },
    },
    predictionScale: 0.86,
    predictionBias: 24,
    scopeSplit: [
      { s1: 28, s2: 30, s3: 42, off: 14 },
      { s1: 25, s2: 31, s3: 44, off: 16 },
      { s1: 22, s2: 28, s3: 50, off: 19 },
    ],
    productionWeights: [34, 15, 6, 3],
  },
  london: {
    emissionFactors: {
      electricity: 0.24,
      heating: 0.28,
      'natural-gas': 0.26,
      diesel: 0.19,
      water: 0.26,
      other: 0.2,
    },
    consumptionFactors: {
      electricity: { val: 0.26, delta: -84, arc: 0.88 },
      water: { val: 0.28, delta: -14, arc: 0.38 },
      gas: { val: 0.22, delta: 24, arc: 0.62 },
      heating: { val: 0.29, delta: -88, arc: 0.84 },
    },
    predictionScale: 0.68,
    predictionBias: -14,
    scopeSplit: [
      { s1: 18, s2: 24, s3: 58, off: 26 },
      { s1: 17, s2: 22, s3: 61, off: 28 },
      { s1: 16, s2: 21, s3: 63, off: 31 },
    ],
    productionWeights: [19, 8, 3, 2],
  },
  berlin: {
    emissionFactors: {
      electricity: 0.14,
      heating: 0.17,
      'natural-gas': 0.15,
      diesel: 0.13,
      water: 0.16,
      other: 0.14,
    },
    consumptionFactors: {
      electricity: { val: 0.15, delta: -92, arc: 0.91 },
      water: { val: 0.14, delta: -21, arc: 0.34 },
      gas: { val: 0.14, delta: -12, arc: 0.45 },
      heating: { val: 0.18, delta: -94, arc: 0.92 },
    },
    predictionScale: 0.54,
    predictionBias: -26,
    scopeSplit: [
      { s1: 14, s2: 20, s3: 66, off: 34 },
      { s1: 13, s2: 19, s3: 68, off: 38 },
      { s1: 12, s2: 18, s3: 70, off: 42 },
    ],
    productionWeights: [10, 4, 1.5, 0.8],
  },
  tokyo: {
    emissionFactors: {
      electricity: 0.13,
      heating: 0.11,
      'natural-gas': 0.13,
      diesel: 0.14,
      water: 0.15,
      other: 0.16,
    },
    consumptionFactors: {
      electricity: { val: 0.1, delta: -76, arc: 0.81 },
      water: { val: 0.12, delta: 19, arc: 0.48 },
      gas: { val: 0.11, delta: 41, arc: 0.71 },
      heating: { val: 0.09, delta: -81, arc: 0.83 },
    },
    predictionScale: 0.62,
    predictionBias: 6,
    scopeSplit: [
      { s1: 21, s2: 32, s3: 47, off: 22 },
      { s1: 20, s2: 30, s3: 50, off: 24 },
      { s1: 19, s2: 29, s3: 52, off: 25 },
    ],
    productionWeights: [8, 3, 1.1, 0.5],
  },
  sf: {
    emissionFactors: {
      electricity: 0.07,
      heating: 0.08,
      'natural-gas': 0.08,
      diesel: 0.09,
      water: 0.09,
      other: 0.1,
    },
    consumptionFactors: {
      electricity: { val: 0.05, delta: -95, arc: 0.94 },
      water: { val: 0.07, delta: 12, arc: 0.41 },
      gas: { val: 0.07, delta: -18, arc: 0.49 },
      heating: { val: 0.06, delta: -91, arc: 0.89 },
    },
    predictionScale: 0.46,
    predictionBias: -30,
    scopeSplit: [
      { s1: 16, s2: 19, s3: 65, off: 30 },
      { s1: 15, s2: 18, s3: 67, off: 33 },
      { s1: 14, s2: 17, s3: 69, off: 36 },
    ],
    productionWeights: [4, 2, 0.8, 0.4],
  },
};

const TIMEFRAME_SCALE: Record<
  TimeframeId,
  { factor: number; predShift: number; yearLabel: string; offsetBonus: number }
> = {
  'this-year': { factor: 1.0, predShift: 0, yearLabel: '2024', offsetBonus: 0 },
  'last-year': { factor: 1.14, predShift: 42, yearLabel: '2023', offsetBonus: -5 },
  'last-quarter': { factor: 0.31, predShift: -18, yearLabel: 'Q2 2024', offsetBonus: 3 },
  'this-month': { factor: 0.12, predShift: -34, yearLabel: 'Jun 2024', offsetBonus: 5 },
  'live-24h': { factor: 0.08, predShift: -24, yearLabel: 'Live 24h', offsetBonus: 6 },
};

export const INITIAL_ALERTS: RealtimeAlert[] = [
  {
    id: 'alert-1',
    officeId: 'ny',
    officeName: 'New York HQ',
    title: 'Natural gas consumption +97% vs baseline',
    detail: 'Boiler unit B-04 exceeded hourly target by 18 m3. Automated balancing queued.',
    timestamp: '2 min ago',
    severity: 'warning',
    read: false,
  },
];

export function buildDatasetForFilter(
  office: OfficeId,
  timeframe: TimeframeId,
  liveOffsets: {
    emissionDelta: Record<string, number>;
    consumptionDelta: Record<string, number>;
    predictionDelta: number;
    productionDelta: Record<string, number>;
    scopeOffsetDelta: number;
  }
): DashboardDataset {
  const tf = TIMEFRAME_SCALE[timeframe];
  const isBaselineExact = office === 'all' && timeframe === 'this-year';

  // 1. Emissions
  const emissions: EmissionSourceItem[] = BASELINE_EMISSIONS.map((item) => {
    const officeFactor = office === 'all' ? 1 : OFFICE_PROFILES[office].emissionFactors[item.id];
    const scaled = item.value * officeFactor * tf.factor;
    const delta = liveOffsets.emissionDelta[item.id] ?? 0;
    const rawValue = isBaselineExact ? item.value + delta : scaled + delta * officeFactor;
    return {
      ...item,
      value: Math.max(1, Math.round(rawValue)),
    };
  });

  // 2. Prediction
  const officePredScale = office === 'all' ? 1 : OFFICE_PROFILES[office].predictionScale;
  const officePredBias = office === 'all' ? 0 : OFFICE_PROFILES[office].predictionBias;

  const prediction: PredictionPoint[] = BASELINE_PREDICTION.map((pt, idx) => {
    const liveWave =
      idx === 6
        ? liveOffsets.predictionDelta
        : idx === 5 || idx === 7
          ? Math.round(liveOffsets.predictionDelta * 0.5)
          : 0;

    if (isBaselineExact) {
      return {
        ...pt,
        currentPlot: Math.max(30, Math.min(580, pt.currentPlot + liveWave * 2)),
        predictionPlot: Math.max(40, Math.min(590, pt.predictionPlot + Math.round(liveWave * 1.4))),
        currentKg: Math.max(20, pt.currentKg + liveWave),
        predictionKg: Math.max(30, pt.predictionKg + Math.round(liveWave * 0.8)),
      };
    }

    const monthName = pt.fullLabel.replace('2024', tf.yearLabel);
    const currentPlot = Math.max(
      28,
      Math.min(580, Math.round(pt.currentPlot * officePredScale + officePredBias + tf.predShift + liveWave * 2))
    );
    const predictionPlot = Math.max(
      36,
      Math.min(590, Math.round(pt.predictionPlot * officePredScale + officePredBias + tf.predShift + liveWave))
    );
    const currentKg = Math.max(
      12,
      Math.round(pt.currentKg * officePredScale * (0.75 + 0.25 * tf.factor) + liveWave)
    );
    const predictionKg = Math.max(
      18,
      Math.round(pt.predictionKg * officePredScale * (0.75 + 0.25 * tf.factor) + Math.round(liveWave * 0.7))
    );

    return {
      ...pt,
      fullLabel: monthName,
      currentPlot,
      predictionPlot,
      currentKg,
      predictionKg,
    };
  });

  // 3. Consumption
  const consumption: ConsumptionMetric[] = BASELINE_CONSUMPTION.map((item) => {
    const liveDelta = liveOffsets.consumptionDelta[item.id] ?? 0;
    if (isBaselineExact) {
      const nextVal = Math.max(10, Math.round(item.value + liveDelta));
      const nextChange =
        item.changePct + (liveDelta !== 0 ? Math.round(liveDelta * 0.5) : 0);
      return {
        ...item,
        value: nextVal,
        changePct: Math.max(-99, Math.min(99, nextChange)),
        arcProgress: Math.max(
          0.18,
          Math.min(0.97, item.arcProgress + liveDelta * 0.004)
        ),
      };
    }

    const profile =
      office === 'all'
        ? { val: 1, delta: item.changePct, arc: item.arcProgress }
        : OFFICE_PROFILES[office].consumptionFactors[item.id];
    const scaledVal = Math.max(
      6,
      Math.round(item.value * profile.val * Math.max(0.25, tf.factor) + liveDelta)
    );
    const scaledDelta = Math.max(
      -99,
      Math.min(99, profile.delta + Math.round(tf.predShift * 0.15) + Math.round(liveDelta * 0.5))
    );
    const scaledArc = Math.max(0.18, Math.min(0.97, profile.arc + liveDelta * 0.004));
    return {
      ...item,
      value: scaledVal,
      changePct: scaledDelta,
      arcProgress: scaledArc,
    };
  });

  // 4. Scopes
  const scopes: ScopePeriodItem[] = BASELINE_SCOPES.map((item, idx) => {
    if (isBaselineExact) {
      const liveOff = idx === 1 ? liveOffsets.scopeOffsetDelta : 0;
      return {
        ...item,
        offset: Math.max(8, Math.min(48, item.offset + liveOff)),
      };
    }

    const split =
      office === 'all'
        ? { s1: item.scope1, s2: item.scope2, s3: item.scope3, off: item.offset }
        : OFFICE_PROFILES[office].scopeSplit[idx];
    const liveOff = idx === 1 ? liveOffsets.scopeOffsetDelta : 0;
    const s1 = Math.max(8, split.s1 - Math.round(tf.offsetBonus * 0.3));
    const s2 = Math.max(12, split.s2);
    const s3 = Math.max(20, 100 - s1 - s2);
    const off = Math.max(6, Math.min(55, split.off + tf.offsetBonus + liveOff));
    const officeFactor =
      office === 'all' ? 1 : OFFICE_PROFILES[office].emissionFactors.electricity * 2.2;
    return {
      ...item,
      scope1: s1,
      scope2: s2,
      scope3: s3,
      offset: off,
      totalTonnes: Math.max(12, Math.round(item.totalTonnes * officeFactor * tf.factor)),
    };
  });

  // 5. Production
  const rawProduction = BASELINE_PRODUCTION.map((item, idx) => {
    const liveDelta = liveOffsets.productionDelta[item.id] ?? 0;
    if (isBaselineExact) {
      return {
        ...item,
        kg: Math.max(1, Math.round(item.kg + liveDelta)),
      };
    }
    const baseKg =
      office === 'all' ? item.kg : OFFICE_PROFILES[office].productionWeights[idx];
    return {
      ...item,
      kg: Math.max(1, Math.round(baseKg * Math.max(0.35, tf.factor) + liveDelta)),
    };
  });

  const production: ProductionMaterialItem[] = isBaselineExact
    ? rawProduction.map((item, idx) => {
        const delta = liveOffsets.productionDelta[item.id] ?? 0;
        if (
          Object.values(liveOffsets.productionDelta).every((v) => v === 0)
        ) {
          return item; // exact 50%, 25%, 15%, 10%
        }
        // Subtle proportional shift keeping sum = 100%
        const basePcts = [50, 25, 15, 10];
        const shifted = basePcts[idx] + (idx === 0 ? -delta : idx === 1 ? delta : 0);
        return {
          ...item,
          pct: Math.max(5, Math.min(70, shifted)),
        };
      })
    : (() => {
        const sumKg = rawProduction.reduce((acc, m) => acc + m.kg, 0) || 1;
        let running = 0;
        return rawProduction.map((m, i) => {
          if (i === rawProduction.length - 1) {
            return { ...m, pct: Math.max(1, 100 - running) };
          }
          const pct = Math.max(4, Math.round((m.kg / sumKg) * 100));
          running += pct;
          return { ...m, pct };
        });
      })();

  return {
    emissions,
    prediction,
    consumption,
    scopes,
    production,
    lastUpdated: new Date(),
  };
}
