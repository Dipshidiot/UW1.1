import { z } from 'zod';

import { SliceEngine } from '../slice-engine';

export interface AnomalySliceState {
  flags: string[];
  thresholds: Record<string, number>;
  detectionMetadata: Record<string, unknown>;
}

const anomalySliceSchema = z.object({
  flags: z.array(z.string()),
  thresholds: z.record(z.number()),
  detectionMetadata: z.record(z.unknown()),
});

export class AnomalySlice extends SliceEngine<AnomalySliceState, Partial<AnomalySliceState>> {
  public readonly sliceName = 'anomaly';

  protected initialState: AnomalySliceState = {
    flags: [],
    thresholds: {},
    detectionMetadata: {},
  };

  public override validate(state: AnomalySliceState): void {
    anomalySliceSchema.parse(state);
  }
}

export function createAnomalySlice(): AnomalySlice {
  return new AnomalySlice();
}