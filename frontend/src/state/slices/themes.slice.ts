import { createSlice } from '@reduxjs/toolkit';
import type { RootState } from '../store';

export interface Theme {
  id: string;
  name: string;
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  cost: number;
}

export interface ThemesSliceState {
  activeThemeId: string;
  ownedThemes: string[];
  favorited: string[];
}

const initialState: ThemesSliceState = {
  activeThemeId: 'default',
  ownedThemes: ['default'],
  favorited: [],
};

const themesSlice = createSlice({
  name: 'themes',
  initialState,
  reducers: {
    switchTheme(state, action: { payload: string }) {
      if (state.ownedThemes.includes(action.payload)) {
        state.activeThemeId = action.payload;
      }
    },
    unlockTheme(state, action: { payload: string }) {
      if (!state.ownedThemes.includes(action.payload)) {
        state.ownedThemes.push(action.payload);
      }
    },
    toggleFavorite(state, action: { payload: string }) {
      const idx = state.favorited.indexOf(action.payload);
      if (idx > -1) {
        state.favorited.splice(idx, 1);
      } else {
        state.favorited.push(action.payload);
      }
    },
  },
});

export const { switchTheme, unlockTheme, toggleFavorite } = themesSlice.actions;

export const selectActiveTheme = (state: RootState): string => state.themes.activeThemeId;
export const selectOwnedThemes = (state: RootState): string[] => state.themes.ownedThemes;
export const selectFavoritedThemes = (state: RootState): string[] => state.themes.favorited;

export default themesSlice.reducer;
