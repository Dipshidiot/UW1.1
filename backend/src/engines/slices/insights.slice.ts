import { z } from 'zod';

import { SliceEngine } from '../slice-engine';

export interface InsightsSliceState {
  computedInsights: Array<Record<string, unknown>>;
  trendSummaries: Array<Record<string, unknown>>;
  recommendations: Array<Record<string, unknown>>;
}

const insightsSliceSchema = z.object({
  computedInsights: z.array(z.record(z.unknown())),
  trendSummaries: z.array(z.record(z.unknown())),
  recommendations: z.array(z.record(z.unknown())),
});

export class InsightsSlice extends SliceEngine<InsightsSliceState, Partial<InsightsSliceState>> {
  public readonly sliceName = 'insights';

  protected initialState: InsightsSliceState = {
    computedInsights: [],
    trendSummaries: [],
    recommendations: [],
  };

  public override validate(state: InsightsSliceState): void {
    insightsSliceSchema.parse(state);
  }
}

export function createInsightsSlice(): InsightsSlice {
  return new InsightsSlice();
}