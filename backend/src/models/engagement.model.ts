import { z } from 'zod';

export const engagementLogInputSchema = z.object({
  action: z.string().min(1),
  weight: z.number().min(0).default(1),
  timestamp: z.string().optional(),
  metadata: z.record(z.unknown()).default({}),
});

export const engagementStateSchema = z.object({
  userActions: z.array(z.record(z.unknown())),
  sessionMetrics: z.record(z.unknown()),
  interactionPatterns: z.array(z.record(z.unknown())),
});

export type EngagementLogInput = z.infer<typeof engagementLogInputSchema>;
export type EngagementState = z.infer<typeof engagementStateSchema>;

export function normalizeEngagementInput(input: EngagementLogInput): Record<string, unknown> {
  const parsed = engagementLogInputSchema.parse(input);
  return {
    action: parsed.action,
    weight: parsed.weight,
    timestamp: parsed.timestamp ?? new Date().toISOString(),
    metadata: parsed.metadata,
  };
}
