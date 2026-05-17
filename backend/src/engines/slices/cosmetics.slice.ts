import { z } from 'zod';

import { SliceEngine } from '../slice-engine';

export interface CosmeticsSliceState {
  activeItems: string[];
  unlockedItems: string[];
}

const cosmeticsSliceSchema = z.object({
  activeItems: z.array(z.string()),
  unlockedItems: z.array(z.string()),
});

export class CosmeticsSlice extends SliceEngine<CosmeticsSliceState, Partial<CosmeticsSliceState>> {
  public readonly sliceName = 'cosmetics';

  protected initialState: CosmeticsSliceState = {
    activeItems: [],
    unlockedItems: [],
  };

  public override validate(state: CosmeticsSliceState): void {
    cosmeticsSliceSchema.parse(state);
  }
}

export function createCosmeticsSlice(): CosmeticsSlice {
  return new CosmeticsSlice();
}
