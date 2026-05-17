import { anomalyMetricsSchema, type AnalyticsContext, type AnomalyMetrics, type UsageMetrics } from '../analytics-types';

export function calculateAnomalyMetrics(context: AnalyticsContext, usageMetrics: UsageMetrics): AnomalyMetrics {
  const thresholdBreaches = usageMetrics.consumptionPatterns.filter((pattern) => pattern.includes('input-count:0'));
  const anomalyScore = thresholdBreaches.length > 0 ? 0.8 : 0.2;

  const anomalyClass = anomalyScore >= 0.75 ? 'high' : anomalyScore >= 0.5 ? 'medium' : anomalyScore > 0.25 ? 'low' : 'none';

  return anomalyMetricsSchema.parse({
    thresholdBreaches,
    anomalyScore,
    anomalyClass,
  });
}
