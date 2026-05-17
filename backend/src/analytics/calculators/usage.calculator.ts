import { usageMetricsSchema, type AnalyticsContext, type UsageMetrics } from '../analytics-types';

export function calculateUsageMetrics(context: AnalyticsContext): UsageMetrics {
  const normalizedUsage = {
    source: context.source,
    timestamp: context.timestamp,
    inputKeys: Object.keys(context.input),
  };

  const peakPeriods = ['18:00-21:00'];
  const offPeakPeriods = ['00:00-06:00'];
  const consumptionPatterns = [
    `input-count:${Object.keys(context.input).length}`,
    `usage-log-count:${context.engineState.usage.logs.length}`,
  ];

  return usageMetricsSchema.parse({
    normalizedUsage,
    consumptionPatterns,
    peakPeriods,
    offPeakPeriods,
  });
}
