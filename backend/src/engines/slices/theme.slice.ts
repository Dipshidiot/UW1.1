import { z } from 'zod';

import { SliceEngine } from '../slice-engine';

export interface ThemeSliceState {
  activeTheme: string;
  unlockedThemes: string[];
}

const themeSliceSchema = z.object({
  activeTheme: z.string(),
  unlockedThemes: z.array(z.string()),
});

export class ThemeSlice extends SliceEngine<ThemeSliceState, Partial<ThemeSliceState>> {
  public readonly sliceName = 'theme';

  protected initialState: ThemeSliceState = {
    activeTheme: 'default',
    unlockedThemes: ['default'],
  };

  public override validate(state: ThemeSliceState): void {
    themeSliceSchema.parse(state);
  }
}

export function createThemeSlice(): ThemeSlice {
  return new ThemeSlice();
}
