import { z } from 'zod';

export const insightsStateSchema = z.object({
  computedInsights: z.array(z.record(z.unknown())),
  trendSummaries: z.array(z.record(z.unknown())),
  recommendations: z.array(z.record(z.unknown())),
});

export type InsightsState = z.infer<typeof insightsStateSchema>;

export function normalizeInsightsState(state: InsightsState): InsightsState {
  return insightsStateSchema.parse({
    computedInsights: state.computedInsights,
    trendSummaries: state.trendSummaries,
    recommendations: state.recommendations,
  });
}
