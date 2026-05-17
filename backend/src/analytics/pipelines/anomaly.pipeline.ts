import {
  AnalyticsCategory,
  AnalyticsSeverity,
  analyticsResultSchema,
  type AnalyticsContext,
  type AnalyticsResult,
} from '../analytics-types';
import { calculateAnomalyMetrics } from '../calculators/anomaly.calculator';
import { calculateUsageMetrics } from '../calculators/usage.calculator';

export function runAnomalyPipeline(context: AnalyticsContext): AnalyticsResult {
  const usageMetrics = calculateUsageMetrics(context);
  const anomalyMetrics = calculateAnomalyMetrics(context, usageMetrics);
  const mergedFlags = Array.from(new Set([...context.engineState.anomaly.flags, ...anomalyMetrics.thresholdBreaches]));

  return analyticsResultSchema.parse({
    moduleId: 'anomaly-pipeline',
    category: AnalyticsCategory.Anomaly,
    severity: anomalyMetrics.anomalyClass === 'high' ? AnalyticsSeverity.Warning : AnalyticsSeverity.Info,
    valid: true,
    messages: ['Anomaly pipeline completed'],
    updates: [
      {
        slice: 'anomaly',
        update: {
          flags: mergedFlags,
          detectionMetadata: {
            ...context.engineState.anomaly.detectionMetadata,
            anomalyScore: anomalyMetrics.anomalyScore,
            anomalyClass: anomalyMetrics.anomalyClass,
          },
        },
      },
    ],
    anomalyMetrics,
  });
}
