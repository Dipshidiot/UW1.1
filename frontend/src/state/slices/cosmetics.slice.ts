import { createAsyncThunk, createSelector, createSlice } from '@reduxjs/toolkit';
import type { RootState } from '../store';
import { isCosmeticAllowedForShape, type PuffletShapeId } from '../../utils/pufflet-shapes';
import {
  type CosmeticSlot,
  COSMETICS_BY_ID,
  STARTER_COSMETIC_IDS,
  UNLOCK_SOURCE_COSMETICS,
} from '../../utils/pufflet-cosmetics';

export type { CosmeticSlot };

export interface Cosmetic {
  id: string;
  name: string;
  category: CosmeticSlot;
  description: string;
}

export interface CosmeticsSliceState {
  ownedCosmetics: string[];
  equippedCosmetics: Record<string, string>; // { hat: 'cosmetic-id', accessory: 'cosmetic-id', ... }
  equippedCosmeticsByShape: Record<string, Record<string, string>>;
  recentlyUnlocked: string[];
  showNotification: boolean;
}

const initialState: CosmeticsSliceState = {
  ownedCosmetics: [...STARTER_COSMETIC_IDS],
  equippedCosmetics: {},
  equippedCosmeticsByShape: { core: {} },
  recentlyUnlocked: [],
  showNotification: false,
};

const cosmeticsSlice = createSlice({
  name: 'cosmetics',
  initialState,
  reducers: {
    equipCosmetic(state, action: { payload: { category: string; cosmeticId: string } }) {
      state.equippedCosmetics[action.payload.category] = action.payload.cosmeticId;
    },
    equipCosmeticForShape(
      state,
      action: { payload: { shapeId: PuffletShapeId; category: string; cosmeticId: string } },
    ) {
      const { shapeId, category, cosmeticId } = action.payload;
      if (!state.equippedCosmeticsByShape[shapeId]) {
        state.equippedCosmeticsByShape[shapeId] = {};
      }

      state.equippedCosmeticsByShape[shapeId][category] = cosmeticId;
    },
    unlockCosmetic(state, action: { payload: string }) {
      if (!state.ownedCosmetics.includes(action.payload)) {
        state.ownedCosmetics.push(action.payload);
        state.recentlyUnlocked.push(action.payload);
        state.showNotification = true;
      }
    },
    clearNotification(state) {
      state.showNotification = false;
      state.recentlyUnlocked = [];
    },
  },
});

export const { equipCosmetic, equipCosmeticForShape, unlockCosmetic, clearNotification } = cosmeticsSlice.actions;

export const selectOwnedCosmetics = (state: RootState): string[] => state.cosmetics.ownedCosmetics;
export const selectEquippedCosmetics = createSelector(
  [
    (state: RootState) => state.cosmetics.equippedCosmeticsByShape,
    (state: RootState) => state.cosmetics.equippedCosmetics,
    (state: RootState) => state.shapes.activeShapeId,
  ],
  (equippedByShape, fallbackEquipped, activeShape) => {
    const shapeEquips = equippedByShape[activeShape] ?? fallbackEquipped;
    const filtered: Record<string, string> = {};

    Object.entries(shapeEquips).forEach(([category, cosmeticId]) => {
      if (isCosmeticAllowedForShape(activeShape, cosmeticId)) {
        filtered[category] = cosmeticId;
      }
    });

    return filtered;
  },
);
export const selectShapeEquippedCosmetics = (state: RootState): Record<string, Record<string, string>> =>
  state.cosmetics.equippedCosmeticsByShape;
export const selectRecentlyUnlocked = (state: RootState): string[] => state.cosmetics.recentlyUnlocked;
export const selectShowNotification = (state: RootState): boolean => state.cosmetics.showNotification;

// ─── UNLOCK THUNK ─────────────────────────────────────────────────────────────

/**
 * Evaluate which cosmetics should be unlocked based on current progress.
 * Dispatches unlockCosmetic for each newly earned cosmetic.
 * Also enqueues Pufflet chat bubble announcements for new unlocks.
 */
export const evaluateCosmeticUnlocks = createAsyncThunk(
  'cosmetics/evaluateUnlocks',
  async (_, { getState, dispatch }) => {
    const state = getState() as RootState;
    const owned = state.cosmetics.ownedCosmetics;
    const streak = state.weather?.streak ?? 0;
    const weatherCount = state.weather?.history?.length ?? 0;
    const usageCount = (state as any).usage?.data?.logs?.length ?? 0;
    const engagementCount = (state as any).engagement?.data?.userActions?.length ?? 0;

    // Determine which unlock sources are available based on progress
    const earnedSources: string[] = [];

    // Streak milestones
    if (streak >= 3) earnedSources.push('streak-3');
    if (streak >= 7) earnedSources.push('streak-7');
    if (streak >= 14) earnedSources.push('streak-14');
    if (streak >= 30) earnedSources.push('streak-30');
    if (streak >= 60) earnedSources.push('streak-60');
    if (streak >= 100) earnedSources.push('streak-100');

    // Daily task unlocks
    if (weatherCount >= 1) earnedSources.push('daily-weather');
    if (usageCount >= 1) earnedSources.push('daily-usage');
    if (engagementCount >= 1) earnedSources.push('daily-engagement');

    // Seasonal (based on current month)
    const month = new Date().getMonth(); // 0-indexed
    if (month === 11 || month <= 1) earnedSources.push('seasonal-winter');
    if (month >= 2 && month <= 4) earnedSources.push('seasonal-spring');
    if (month >= 5 && month <= 7) earnedSources.push('seasonal-summer');
    if (month >= 8 && month <= 10) earnedSources.push('seasonal-autumn');

    // Level unlocks — approximate level from total progress
    const totalProgress = weatherCount + usageCount + engagementCount;
    if (totalProgress >= 10) earnedSources.push('level-2');
    if (totalProgress >= 30) earnedSources.push('level-3');

    const newlyUnlocked: string[] = [];

    for (const source of earnedSources) {
      const cosmeticsForSource = UNLOCK_SOURCE_COSMETICS[source as keyof typeof UNLOCK_SOURCE_COSMETICS] ?? [];
      for (const cosmeticId of cosmeticsForSource) {
        if (!owned.includes(cosmeticId) && !newlyUnlocked.includes(cosmeticId)) {
          dispatch(unlockCosmetic(cosmeticId));
          newlyUnlocked.push(cosmeticId);
        }
      }
    }

    // Enqueue chat bubble announcements for new unlocks
    if (newlyUnlocked.length > 0) {
      const { enqueuePuffletChatBubble, setPuffletAnimations } = await import('./pufflet.slice');
      for (const id of newlyUnlocked) {
        const def = COSMETICS_BY_ID[id];
        if (def) {
          dispatch(
            enqueuePuffletChatBubble(
              `✨ New cosmetic unlocked: ${def.name}! Head to the Cosmetics Shop to equip it.`,
            ),
          );
        }
      }
      if (newlyUnlocked.length >= 1) {
        dispatch(setPuffletAnimations(['happy hop', 'sparkle burst', 'glow pulse', 'proud chest puff']));
      }
    }

    return newlyUnlocked;
  },
);

export default cosmeticsSlice.reducer;
