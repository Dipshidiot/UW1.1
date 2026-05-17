import { z } from 'zod';

import { SliceEngine } from '../slice-engine';

export interface UserSliceState {
  id: string;
  preferences: Record<string, unknown>;
  onboardingComplete: boolean;
}

const userSliceSchema = z.object({
  id: z.string(),
  preferences: z.record(z.unknown()),
  onboardingComplete: z.boolean(),
});

export class UserSlice extends SliceEngine<UserSliceState, Partial<UserSliceState>> {
  public readonly sliceName = 'user';

  protected initialState: UserSliceState = {
    id: '',
    preferences: {},
    onboardingComplete: false,
  };

  public override validate(state: UserSliceState): void {
    userSliceSchema.parse(state);
  }
}

export function createUserSlice(): UserSlice {
  return new UserSlice();
}