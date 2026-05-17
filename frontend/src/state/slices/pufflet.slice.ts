import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import { getPuffletHome, type PuffletHomeDto } from '../../api/endpoints';
import type { RootState } from '../store';

interface PuffletSliceState {
  data: PuffletHomeDto | null;
  loading: boolean;
  error: string | null;
  chatBubbleQueue: string[];
  activeAnimations: string[];
}

const initialState: PuffletSliceState = {
  data: null,
  loading: false,
  error: null,
  chatBubbleQueue: [],
  activeAnimations: [],
};

export const fetchPuffletHome = createAsyncThunk('pufflet/fetchHome', async () => getPuffletHome());

const puffletSlice = createSlice({
  name: 'pufflet',
  initialState,
  reducers: {
    enqueuePuffletChatBubble(state, action: { payload: string }) {
      state.chatBubbleQueue.push(action.payload);
    },
    clearPuffletChatBubbleQueue(state) {
      state.chatBubbleQueue = [];
    },
    setPuffletAnimations(state, action: { payload: string[] }) {
      state.activeAnimations = action.payload;
    },
    clearPuffletAnimations(state) {
      state.activeAnimations = [];
    },
    applyWeatherPuffletReaction(state, action: { payload: { mood: string; lastReaction: string } }) {
      if (state.data === null) {
        return;
      }

      state.data.pufflet.mood = action.payload.mood;
      state.data.pufflet.lastReaction = action.payload.lastReaction;
    },
    announceCosmeticEquip(state, action: { payload: { name: string; slot: string } }) {
      const { name, slot } = action.payload;
      state.chatBubbleQueue.push(`🎉 ${name} equipped in the ${slot} slot! Looking great!`);
      state.activeAnimations = ['proud chest puff', 'tail wiggle', 'glow pulse'];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPuffletHome.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPuffletHome.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchPuffletHome.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? 'Failed to load pufflet';
      });
  },
});

export const selectPuffletHome = (state: RootState): PuffletHomeDto | null => state.pufflet.data;
export const selectPuffletChatBubbleQueue = (state: RootState): string[] => state.pufflet.chatBubbleQueue;
export const selectPuffletAnimations = (state: RootState): string[] => state.pufflet.activeAnimations;

export const {
  enqueuePuffletChatBubble,
  clearPuffletChatBubbleQueue,
  setPuffletAnimations,
  clearPuffletAnimations,
  applyWeatherPuffletReaction,
  announceCosmeticEquip,
} = puffletSlice.actions;

export default puffletSlice.reducer;
