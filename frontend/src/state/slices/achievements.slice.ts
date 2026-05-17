import { createSlice } from '@reduxjs/toolkit';
import type { RootState } from '../store';

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  requirement: number;
  reward: number;
}

export interface AchievementsSliceState {
  unlocked: string[];
  progressById: Record<string, { current: number; target: number }>;
  badges: string[];
}

const initialState: AchievementsSliceState = {
  unlocked: [],
  progressById: {},
  badges: [],
};

const achievementsSlice = createSlice({
  name: 'achievements',
  initialState,
  reducers: {
    addProgress(state, action: { payload: { achievementId: string; amount: number } }) {
      const { achievementId, amount } = action.payload;
      if (!state.progressById[achievementId]) {
        state.progressById[achievementId] = { current: 0, target: 10 };
      }
      state.progressById[achievementId].current += amount;
    },
    unlockAchievement(state, action: { payload: string }) {
      if (!state.unlocked.includes(action.payload)) {
        state.unlocked.push(action.payload);
        state.badges.push(action.payload);
      }
    },
    setProgress(
      state,
      action: { payload: { achievementId: string; current: number; target: number } },
    ) {
      state.progressById[action.payload.achievementId] = {
        current: action.payload.current,
        target: action.payload.target,
      };
    },
  },
});

export const { addProgress, unlockAchievement, setProgress } = achievementsSlice.actions;

export const selectUnlockedAchievements = (state: RootState): string[] => state.achievements.unlocked;
export const selectAchievementProgress = (state: RootState): Record<string, { current: number; target: number }> =>
  state.achievements.progressById;
export const selectBadges = (state: RootState): string[] => state.achievements.badges;

export default achievementsSlice.reducer;
