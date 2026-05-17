import { z } from 'zod';

export const usageLogInputSchema = z.object({
  value: z.number().optional(),
  unit: z.string().default('kwh'),
  source: z.string().default('manual'),
  timestamp: z.string().optional(),
  metadata: z.record(z.unknown()).default({}),
});

export const usageStateSchema = z.object({
  logs: z.array(z.record(z.unknown())),
  timestamps: z.array(z.string()),
  normalizedValues: z.record(z.unknown()),
});

export type UsageLogInput = z.infer<typeof usageLogInputSchema>;
export type UsageState = z.infer<typeof usageStateSchema>;

export function normalizeUsageLog(input: UsageLogInput): Record<string, unknown> {
  const parsed = usageLogInputSchema.parse(input);
  return {
    value: parsed.value ?? 0,
    unit: parsed.unit.toLowerCase(),
    source: parsed.source,
    timestamp: parsed.timestamp ?? new Date().toISOString(),
    metadata: parsed.metadata,
  };
}
