import { createSlice } from '@reduxjs/toolkit';
import type { RootState } from '../store';

export interface HomeSliceState {
  environmentEffects: Record<string, string>;
  seasonalState: string;
  activeDecor: string[];
}

const initialState: HomeSliceState = {
  environmentEffects: {
    weather: 'sunny',
    time: 'day',
  },
  seasonalState: 'spring',
  activeDecor: [],
};

const homeSlice = createSlice({
  name: 'home',
  initialState,
  reducers: {
    updateEnvironmentEffect(state, action: { payload: { key: string; value: string } }) {
      state.environmentEffects[action.payload.key] = action.payload.value;
    },
    updateSeasonalState(state, action: { payload: string }) {
      state.seasonalState = action.payload;
    },
    addDecor(state, action: { payload: string }) {
      if (!state.activeDecor.includes(action.payload)) {
        state.activeDecor.push(action.payload);
      }
    },
  },
});

export const { updateEnvironmentEffect, updateSeasonalState, addDecor } = homeSlice.actions;

export const selectEnvironmentEffects = (state: RootState): Record<string, string> =>
  state.home.environmentEffects;
export const selectSeasonalState = (state: RootState): string => state.home.seasonalState;
export const selectActiveDecor = (state: RootState): string[] => state.home.activeDecor;

export default homeSlice.reducer;
