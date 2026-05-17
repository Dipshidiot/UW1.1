import { z } from 'zod';

import { apiClient } from './client';

const buyerSchema = z.object({
  userId: z.string(),
  preferences: z.record(z.unknown()),
  onboardingComplete: z.boolean(),
});

const usageSchema = z.object({
  logs: z.array(z.record(z.unknown())),
  timestamps: z.array(z.string()),
  normalizedValues: z.record(z.unknown()),
});

const anomalySchema = z.object({
  flags: z.array(z.string()),
  thresholds: z.record(z.number()),
  detectionMetadata: z.record(z.unknown()),
});

const engagementSchema = z.object({
  userActions: z.array(z.record(z.unknown())),
  sessionMetrics: z.record(z.unknown()),
  interactionPatterns: z.array(z.record(z.unknown())),
});

const insightsSchema = z.object({
  computedInsights: z.array(z.record(z.unknown())),
  trendSummaries: z.array(z.record(z.unknown())),
  recommendations: z.array(z.record(z.unknown())),
});

const puffletHomeSchema = z.object({
  pufflet: z.object({
    id: z.string(),
    name: z.string(),
    mood: z.string(),
    memory: z.record(z.unknown()),
    lastReaction: z.string(),
  }),
  points: z.object({
    currentPoints: z.number(),
    lifetimePoints: z.number(),
  }),
  home: z.object({
    environmentEffects: z.record(z.unknown()),
    seasonalState: z.string(),
  }),
});

const weatherSchema = z.object({
  logs: z.array(
    z.object({
      condition: z.string(),
      temperature: z.number().nullable(),
      feelsLike: z.number().nullable(),
      windy: z.boolean(),
      timestamp: z.string(),
    }),
  ),
  hasLoggedToday: z.boolean(),
  lastLoggedAt: z.string().nullable(),
});

const billsSchema = z.object({
  enabledBills: z.array(z.string()),
  billHistory: z.array(
    z.object({
      billType: z.string(),
      amount: z.number().nullable(),
      timestamp: z.string(),
      month: z.number(),
      year: z.number(),
    }),
  ),
  lastLoggedPerBill: z.record(z.string()),
  monthlyStatus: z.record(z.boolean()),
});

export type BuyerDto = z.infer<typeof buyerSchema>;
export type UsageDto = z.infer<typeof usageSchema>;
export type AnomalyDto = z.infer<typeof anomalySchema>;
export type EngagementDto = z.infer<typeof engagementSchema>;
export type InsightsDto = z.infer<typeof insightsSchema>;
export type PuffletHomeDto = z.infer<typeof puffletHomeSchema>;
export type WeatherDto = z.infer<typeof weatherSchema>;
export type BillsDto = z.infer<typeof billsSchema>;

export async function getBuyer(): Promise<BuyerDto> {
  const response = await apiClient.get('/buyer');
  return buyerSchema.parse(response.data);
}

export async function updatePreferences(preferences: Record<string, unknown>): Promise<BuyerDto> {
  const response = await apiClient.post('/buyer/preferences', { preferences });
  return buyerSchema.parse(response.data);
}

export async function completeOnboarding(): Promise<BuyerDto> {
  const response = await apiClient.post('/buyer/onboarding', { onboardingComplete: true });
  return buyerSchema.parse(response.data);
}

export async function logUsage(payload: Record<string, unknown>): Promise<UsageDto> {
  const response = await apiClient.post('/usage/log', payload);
  return usageSchema.parse(response.data);
}

export async function getUsage(): Promise<UsageDto> {
  const response = await apiClient.get('/usage');
  return usageSchema.parse(response.data);
}

export async function getAnomaly(): Promise<AnomalyDto> {
  const response = await apiClient.get('/anomaly');
  return anomalySchema.parse(response.data);
}

export async function logEngagement(payload: Record<string, unknown>): Promise<EngagementDto> {
  const response = await apiClient.post('/engagement/log', payload);
  return engagementSchema.parse(response.data);
}

export async function getEngagement(): Promise<EngagementDto> {
  const response = await apiClient.get('/engagement');
  return engagementSchema.parse(response.data);
}

export async function getInsights(): Promise<InsightsDto> {
  const response = await apiClient.get('/insights');
  return insightsSchema.parse(response.data);
}

export async function getPuffletHome(): Promise<PuffletHomeDto> {
  const response = await apiClient.get('/pufflet/home');
  return puffletHomeSchema.parse(response.data);
}

export async function getWeather(): Promise<WeatherDto> {
  const response = await apiClient.get('/weather');
  return weatherSchema.parse(response.data);
}

export async function logWeather(payload: {
  condition: string;
  temperature?: number;
  feelsLike?: number;
  windy?: boolean;
}): Promise<WeatherDto> {
  const response = await apiClient.post('/weather/log', payload);
  return weatherSchema.parse(response.data);
}

export async function getBills(): Promise<BillsDto> {
  const response = await apiClient.get('/bills');
  return billsSchema.parse(response.data);
}

export async function logBill(payload: { billType: string; amount?: number }): Promise<BillsDto> {
  const response = await apiClient.post('/bills/log', payload);
  return billsSchema.parse(response.data);
}
