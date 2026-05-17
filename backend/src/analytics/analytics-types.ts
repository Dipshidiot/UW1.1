import { z } from 'zod';

import { engineStateSchema } from '../engines';

export enum AnalyticsCategory {
  Usage = 'usage',
  Anomaly = 'anomaly',
  Engagement = 'engagement',
  Insights = 'insights',
}

export enum AnalyticsSeverity {
  Info = 'info',
  Warning = 'warning',
  Error = 'error',
  Fatal = 'fatal',
}

export const usageMetricsSchema = z.object({
  normalizedUsage: z.record(z.unknown()),
  consumptionPatterns: z.array(z.string()),
  peakPeriods: z.array(z.string()),
  offPeakPeriods: z.array(z.string()),
});

export const anomalyMetricsSchema = z.object({
  thresholdBreaches: z.array(z.string()),
  anomalyScore: z.number(),
  anomalyClass: z.enum(['none', 'low', 'medium', 'high']),
});

export const engagementMetricsSchema = z.object({
  sessionScore: z.number(),
  interactionWeight: z.number(),
  decayFactor: z.number(),
});

export const insightMetricsSchema = z.object({
  trends: z.array(z.string()),
  generatedInsights: z.array(z.string()),
  recommendationScore: z.number(),
});

export type UsageMetrics = z.infer<typeof usageMetricsSchema>;
export type AnomalyMetrics = z.infer<typeof anomalyMetricsSchema>;
export type EngagementMetrics = z.infer<typeof engagementMetricsSchema>;
export type InsightMetrics = z.infer<typeof insightMetricsSchema>;

export const analyticsContextSchema = z.object({
  engineState: engineStateSchema,
  timestamp: z.string(),
  source: z.string(),
  input: z.record(z.unknown()).default({}),
});

export type AnalyticsContext = z.infer<typeof analyticsContextSchema>;

export const analyticsSliceUpdateSchema = z.object({
  slice: z.enum(['usage', 'anomaly', 'engagement', 'insights']),
  update: z.record(z.unknown()),
});

export type AnalyticsSliceUpdate = z.infer<typeof analyticsSliceUpdateSchema>;

export const analyticsResultSchema = z.object({
  moduleId: z.string(),
  category: z.nativeEnum(AnalyticsCategory),
  severity: z.nativeEnum(AnalyticsSeverity),
  valid: z.boolean(),
  messages: z.array(z.string()),
  updates: z.array(analyticsSliceUpdateSchema),
  usageMetrics: usageMetricsSchema.optional(),
  anomalyMetrics: anomalyMetricsSchema.optional(),
  engagementMetrics: engagementMetricsSchema.optional(),
  insightMetrics: insightMetricsSchema.optional(),
});

export type AnalyticsResult = z.infer<typeof analyticsResultSchema>;

export interface AnalyticsModule {
  id: string;
  category: AnalyticsCategory;
  version: string;
  description: string;
  validate(context: AnalyticsContext): boolean;
  run(context: AnalyticsContext): AnalyticsResult;
}
