import {
  insightMetricsSchema,
  type AnomalyMetrics,
  type EngagementMetrics,
  type InsightMetrics,
  type UsageMetrics,
} from '../analytics-types';

export function calculateInsightMetrics(
  usageMetrics: UsageMetrics,
  anomalyMetrics: AnomalyMetrics,
  engagementMetrics: EngagementMetrics,
): InsightMetrics {
  const trends = [`consumption-patterns:${usageMetrics.consumptionPatterns.length}`, `anomaly-class:${anomalyMetrics.anomalyClass}`];

  const generatedInsights = [
    `engagement-score:${engagementMetrics.sessionScore}`,
    `anomaly-score:${anomalyMetrics.anomalyScore}`,
  ];

  const recommendationScore = Number((engagementMetrics.sessionScore * (1 - anomalyMetrics.anomalyScore)).toFixed(3));

  return insightMetricsSchema.parse({
    trends,
    generatedInsights,
    recommendationScore,
  });
}
