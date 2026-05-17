import { z } from 'zod';

export const weatherConditionSchema = z.enum(['sunny', 'cloudy', 'rainy', 'stormy', 'snowy', 'windy']);

export const weatherLogInputSchema = z.object({
  condition: weatherConditionSchema,
  temperature: z.number().optional(),
  feelsLike: z.number().optional(),
  windy: z.boolean().default(false),
  timestamp: z.string().optional(),
});

export const weatherLogSchema = z.object({
  condition: weatherConditionSchema,
  temperature: z.number().nullable(),
  feelsLike: z.number().nullable(),
  windy: z.boolean(),
  timestamp: z.string(),
});

export const weatherStateSchema = z.object({
  logs: z.array(weatherLogSchema),
  hasLoggedToday: z.boolean(),
  lastLoggedAt: z.string().nullable(),
});

export type WeatherLogInput = z.infer<typeof weatherLogInputSchema>;
export type WeatherLog = z.infer<typeof weatherLogSchema>;
export type WeatherState = z.infer<typeof weatherStateSchema>;
