import { z } from 'zod';

import { SliceEngine } from '../slice-engine';

export interface PromptSliceState {
  dailyPrompt: string | null;
  promptHistory: string[];
}

const promptSliceSchema = z.object({
  dailyPrompt: z.string().nullable(),
  promptHistory: z.array(z.string()),
});

export class PromptSlice extends SliceEngine<PromptSliceState, Partial<PromptSliceState>> {
  public readonly sliceName = 'prompt';

  protected initialState: PromptSliceState = {
    dailyPrompt: null,
    promptHistory: [],
  };

  public override validate(state: PromptSliceState): void {
    promptSliceSchema.parse(state);
  }
}

export function createPromptSlice(): PromptSlice {
  return new PromptSlice();
}
