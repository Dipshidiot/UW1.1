import { engagementMetricsSchema, type AnalyticsContext, type EngagementMetrics } from '../analytics-types';

export function calculateEngagementMetrics(context: AnalyticsContext): EngagementMetrics {
  const actionCount = context.engineState.engagement.userActions.length;
  const sessionScore = actionCount + 1;
  const interactionWeight = Math.max(1, Object.keys(context.input).length);
  const decayFactor = actionCount === 0 ? 0.95 : 0.5;

  return engagementMetricsSchema.parse({
    sessionScore,
    interactionWeight,
    decayFactor,
  });
}
