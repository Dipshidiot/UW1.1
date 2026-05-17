import { runAnalytics } from '../analytics';
import { getEngineState } from '../engines';
import { insightsStateSchema, normalizeInsightsState, type InsightsState } from '../models/insights.model';

export function getInsightsService(triggerAnalytics = true): InsightsState {
  if (triggerAnalytics) {
    runAnalytics({
      source: 'insights.service.getInsights',
      input: { requested: true },
      timestamp: new Date().toISOString(),
    });
  }

  const state = getEngineState();

  return normalizeInsightsState(
    insightsStateSchema.parse({
      computedInsights: state.insights.computedInsights,
      trendSummaries: state.insights.trendSummaries,
      recommendations: state.insights.recommendations,
    }),
  );
}
