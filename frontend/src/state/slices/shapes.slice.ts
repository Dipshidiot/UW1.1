import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import type { RootState } from '../store';
import type { PuffletShapeId } from '../../utils/pufflet-shapes';
import { getSeasonalShape } from '../../utils/pufflet-shapes';

interface ShapesSliceState {
  unlockedShapeIds: PuffletShapeId[];
  activeShapeId: PuffletShapeId;
  previewShapeId: PuffletShapeId | null;
  lastShapeReaction: string;
}

const initialState: ShapesSliceState = {
  unlockedShapeIds: [
    'core',
    'weather-cloud',
    'weather-raindrop',
    'weather-snowflake',
    'weather-sun',
    'weather-storm',
    'util-water',
    'util-electric',
    'util-flame',
    'util-trash',
    'util-wifi',
  ],
  activeShapeId: 'weather-cloud',
  previewShapeId: null,
  lastShapeReaction: 'Choose the Pufflet shape you want.',
};

export const evaluateShapeUnlocks = createAsyncThunk('shapes/evaluateUnlocks', async (_, { getState, dispatch }) => {
  const state = getState() as RootState;

  const weatherLogs = state.weather.history.length;
  const usageLogs = state.usage.data?.logs.length ?? 0;
  const anomalyFlags = state.anomaly.data?.flags.length ?? 0;
  const engagementInteractions = state.engagement.data?.userActions.length ?? 0;
  const insightsCount = state.insights.data?.computedInsights.length ?? 0;
  const streak = state.weather.streak;

  if (weatherLogs >= 7) dispatch(unlockShape('weather'));
  if (usageLogs >= 7) dispatch(unlockShape('usage'));
  if (anomalyFlags > 0) dispatch(unlockShape('anomaly'));
  if (engagementInteractions >= 20) dispatch(unlockShape('engagement'));
  if (insightsCount > 0) dispatch(unlockShape('insights'));
  if (streak >= 14) dispatch(unlockShape('variant-random-14'));
  if (streak >= 30) dispatch(unlockShape('variant-rare-30'));

  const now = new Date();
  dispatch(unlockShape(getSeasonalShape(now.getMonth())));

  // New character families are always player-selectable.
  dispatch(unlockShape('weather-cloud'));
  dispatch(unlockShape('weather-raindrop'));
  dispatch(unlockShape('weather-snowflake'));
  dispatch(unlockShape('weather-sun'));
  dispatch(unlockShape('weather-storm'));
  dispatch(unlockShape('util-water'));
  dispatch(unlockShape('util-electric'));
  dispatch(unlockShape('util-flame'));
  dispatch(unlockShape('util-trash'));
  dispatch(unlockShape('util-wifi'));
});

const shapesSlice = createSlice({
  name: 'shapes',
  initialState,
  reducers: {
    unlockShape(state, action: { payload: PuffletShapeId }) {
      if (!state.unlockedShapeIds.includes(action.payload)) {
        state.unlockedShapeIds.push(action.payload);
      }
    },
    setActiveShape(state, action: { payload: PuffletShapeId }) {
      if (state.unlockedShapeIds.includes(action.payload)) {
        state.activeShapeId = action.payload;
        state.lastShapeReaction = `Pufflet shape-shifted to ${action.payload}.`;
      }
    },
    previewShape(state, action: { payload: PuffletShapeId }) {
      if (state.unlockedShapeIds.includes(action.payload)) {
        state.previewShapeId = action.payload;
      }
    },
    clearShapePreview(state) {
      state.previewShapeId = null;
    },
  },
});

export const { unlockShape, setActiveShape, previewShape, clearShapePreview } = shapesSlice.actions;

export const selectUnlockedShapes = (state: RootState): PuffletShapeId[] => state.shapes.unlockedShapeIds;
export const selectActiveShape = (state: RootState): PuffletShapeId => state.shapes.activeShapeId;
export const selectPreviewShape = (state: RootState): PuffletShapeId | null => state.shapes.previewShapeId;
export const selectShapeReaction = (state: RootState): string => state.shapes.lastShapeReaction;
export const selectRenderedShape = (state: RootState): PuffletShapeId =>
  state.shapes.previewShapeId ?? state.shapes.activeShapeId;

export default shapesSlice.reducer;
