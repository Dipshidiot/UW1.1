import { z } from 'zod';

export const puffletMoodSchema = z.enum(['calm', 'playful', 'sleepy', 'cheerful']);

export const puffletStateSchema = z.object({
  id: z.string(),
  name: z.string(),
  mood: puffletMoodSchema,
  memory: z.record(z.unknown()),
  lastReaction: z.string(),
});

export const pointsStateSchema = z.object({
  currentPoints: z.number(),
  lifetimePoints: z.number(),
});

export const homeStateSchema = z.object({
  environmentEffects: z.record(z.unknown()),
  seasonalState: z.string(),
});

export const puffletHomeResponseSchema = z.object({
  pufflet: puffletStateSchema,
  points: pointsStateSchema,
  home: homeStateSchema,
});

export type PuffletState = z.infer<typeof puffletStateSchema>;
export type PointsState = z.infer<typeof pointsStateSchema>;
export type HomeState = z.infer<typeof homeStateSchema>;
export type PuffletHomeResponse = z.infer<typeof puffletHomeResponseSchema>;
