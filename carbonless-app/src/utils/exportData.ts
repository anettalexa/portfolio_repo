import { DashboardDataset, OfficeMetadata } from '../types/emissions';

function triggerDownload(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function exportDatasetAsCSV(
  dataset: DashboardDataset,
  office: OfficeMetadata,
  timeframeLabel: string
) {
  const lines: string[] = [];
  lines.push(`Carbonless CO2 Emissions Report`);
  lines.push(`Office,${office.shortLabel}`);
  lines.push(`Timeframe,${timeframeLabel}`);
  lines.push(`Generated At,${dataset.lastUpdated.toISOString()}`);
  lines.push('');

  lines.push('TOTAL CO2 EMISSION');
  lines.push('Source,Tonnes CO2');
  dataset.emissions.forEach((e) => {
    lines.push(`${e.label},${e.value}`);
  });
  lines.push('');

  lines.push('MONTHLY PREDICTION');
  lines.push('Month,Period,Current (kg CO2),Prediction (kg CO2)');
  dataset.prediction.forEach((p) => {
    lines.push(`${p.month},${p.fullLabel},${p.currentKg},${p.predictionKg}`);
  });
  lines.push('');

  lines.push('TOTAL CONSUMPTION');
  lines.push('Utility,Value,Unit,Change %,Target');
  dataset.consumption.forEach((c) => {
    lines.push(`${c.label},${c.value},${c.unit},${c.changePct}%,${c.targetValue}`);
  });
  lines.push('');

  lines.push('SCOPES');
  lines.push('Period,Scope 1 %,Scope 2 %,Scope 3 %,Offset %,Total Tonnes');
  dataset.scopes.forEach((s) => {
    lines.push(
      `${s.period},${s.scope1}%,${s.scope2}%,${s.scope3}%,${s.offset}%,${s.totalTonnes}`
    );
  });
  lines.push('');

  lines.push('PRODUCTION');
  lines.push('Material,Weight (kg),Share %,Recycled %');
  dataset.production.forEach((m) => {
    lines.push(`${m.label},${m.kg},${m.pct}%,${m.recycledPct}%`);
  });

  const safeSlug = `${office.id}_${timeframeLabel.toLowerCase().replace(/[^a-z0-9]+/g, '_')}`;
  triggerDownload(lines.join('\n'), `carbonless_report_${safeSlug}.csv`, 'text/csv;charset=utf-8;');
}

export function exportDatasetAsJSON(
  dataset: DashboardDataset,
  office: OfficeMetadata,
  timeframeLabel: string
) {
  const payload = {
    report: 'Carbonless CO2 Emissions Telemetry',
    office: office.shortLabel,
    timeframe: timeframeLabel,
    exportedAt: dataset.lastUpdated.toISOString(),
    data: {
      emissions: dataset.emissions,
      prediction: dataset.prediction,
      consumption: dataset.consumption,
      scopes: dataset.scopes,
      production: dataset.production,
    },
  };
  const safeSlug = `${office.id}_${timeframeLabel.toLowerCase().replace(/[^a-z0-9]+/g, '_')}`;
  triggerDownload(
    JSON.stringify(payload, null, 2),
    `carbonless_snapshot_${safeSlug}.json`,
    'application/json;charset=utf-8;'
  );
}
