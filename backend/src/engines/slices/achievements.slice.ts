import { z } from 'zod';

import { SliceEngine } from '../slice-engine';

export interface AchievementsSliceState {
  unlocked: string[];
  progress: Record<string, number>;
}

const achievementsSliceSchema = z.object({
  unlocked: z.array(z.string()),
  progress: z.record(z.number()),
});

export class AchievementsSlice extends SliceEngine<AchievementsSliceState, Partial<AchievementsSliceState>> {
  public readonly sliceName = 'achievements';

  protected initialState: AchievementsSliceState = {
    unlocked: [],
    progress: {},
  };

  public override validate(state: AchievementsSliceState): void {
    achievementsSliceSchema.parse(state);
  }
}

export function createAchievementsSlice(): AchievementsSlice {
  return new AchievementsSlice();
}
