import { z } from 'zod';

export const anomalyStateSchema = z.object({
  flags: z.array(z.string()),
  thresholds: z.record(z.number()),
  detectionMetadata: z.record(z.unknown()),
});

export type AnomalyState = z.infer<typeof anomalyStateSchema>;

export function normalizeAnomalyState(state: AnomalyState): AnomalyState {
  return anomalyStateSchema.parse({
    flags: state.flags,
    thresholds: state.thresholds,
    detectionMetadata: state.detectionMetadata,
  });
}
