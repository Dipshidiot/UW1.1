import {
  AnalyticsCategory,
  AnalyticsSeverity,
  analyticsResultSchema,
  type AnalyticsContext,
  type AnalyticsResult,
} from '../analytics-types';
import { calculateAnomalyMetrics } from '../calculators/anomaly.calculator';
import { calculateEngagementMetrics } from '../calculators/engagement.calculator';
import { calculateInsightMetrics } from '../calculators/insights.calculator';
import { calculateUsageMetrics } from '../calculators/usage.calculator';

export function runInsightsPipeline(context: AnalyticsContext): AnalyticsResult {
  const usageMetrics = calculateUsageMetrics(context);
  const anomalyMetrics = calculateAnomalyMetrics(context, usageMetrics);
  const engagementMetrics = calculateEngagementMetrics(context);
  const insightMetrics = calculateInsightMetrics(usageMetrics, anomalyMetrics, engagementMetrics);
  const trendSummaries = [
    ...context.engineState.insights.trendSummaries,
    ...insightMetrics.trends.map((value) => ({ value })),
  ];
  const computedInsights = [
    ...context.engineState.insights.computedInsights,
    ...insightMetrics.generatedInsights.map((value) => ({ value })),
  ];
  const recommendations = [
    ...context.engineState.insights.recommendations,
    { score: insightMetrics.recommendationScore },
  ];

  return analyticsResultSchema.parse({
    moduleId: 'insights-pipeline',
    category: AnalyticsCategory.Insights,
    severity: AnalyticsSeverity.Info,
    valid: true,
    messages: ['Insights pipeline completed'],
    updates: [
      {
        slice: 'insights',
        update: {
          trendSummaries,
          computedInsights,
          recommendations,
        },
      },
    ],
    usageMetrics,
    anomalyMetrics,
    engagementMetrics,
    insightMetrics,
  });
}
