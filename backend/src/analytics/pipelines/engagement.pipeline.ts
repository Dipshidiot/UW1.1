import {
  AnalyticsCategory,
  AnalyticsSeverity,
  analyticsResultSchema,
  type AnalyticsContext,
  type AnalyticsResult,
} from '../analytics-types';
import { calculateEngagementMetrics } from '../calculators/engagement.calculator';

export function runEngagementPipeline(context: AnalyticsContext): AnalyticsResult {
  const engagementMetrics = calculateEngagementMetrics(context);
  const sessionMetrics = {
    ...context.engineState.engagement.sessionMetrics,
    sessionScore: engagementMetrics.sessionScore,
    interactionWeight: engagementMetrics.interactionWeight,
    decayFactor: engagementMetrics.decayFactor,
  };

  return analyticsResultSchema.parse({
    moduleId: 'engagement-pipeline',
    category: AnalyticsCategory.Engagement,
    severity: AnalyticsSeverity.Info,
    valid: true,
    messages: ['Engagement pipeline completed'],
    updates: [
      {
        slice: 'engagement',
        update: {
          sessionMetrics,
        },
      },
    ],
    engagementMetrics,
  });
}
