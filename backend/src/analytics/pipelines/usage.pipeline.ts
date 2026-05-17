import {
  AnalyticsCategory,
  AnalyticsSeverity,
  analyticsResultSchema,
  type AnalyticsContext,
  type AnalyticsResult,
} from '../analytics-types';
import { calculateUsageMetrics } from '../calculators/usage.calculator';

export function runUsagePipeline(context: AnalyticsContext): AnalyticsResult {
  const usageMetrics = calculateUsageMetrics(context);

  return analyticsResultSchema.parse({
    moduleId: 'usage-pipeline',
    category: AnalyticsCategory.Usage,
    severity: AnalyticsSeverity.Info,
    valid: true,
    messages: ['Usage pipeline completed'],
    updates: [
      {
        slice: 'usage',
        update: {
          normalizedValues: usageMetrics.normalizedUsage,
          timestamps: [...context.engineState.usage.timestamps, context.timestamp],
        },
      },
    ],
    usageMetrics,
  });
}
