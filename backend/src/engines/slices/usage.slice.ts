import { z } from 'zod';

import { SliceEngine } from '../slice-engine';

export interface UsageSliceState {
  logs: Array<Record<string, unknown>>;
  timestamps: string[];
  normalizedValues: Record<string, unknown>;
}

const usageSliceSchema = z.object({
  logs: z.array(z.record(z.unknown())),
  timestamps: z.array(z.string()),
  normalizedValues: z.record(z.unknown()),
});

export class UsageSlice extends SliceEngine<UsageSliceState, Partial<UsageSliceState>> {
  public readonly sliceName = 'usage';

  protected initialState: UsageSliceState = {
    logs: [],
    timestamps: [],
    normalizedValues: {},
  };

  public override validate(state: UsageSliceState): void {
    usageSliceSchema.parse(state);
  }
}

export function createUsageSlice(): UsageSlice {
  return new UsageSlice();
}