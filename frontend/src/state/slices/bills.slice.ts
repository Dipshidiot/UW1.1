import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import { getBills, logBill, type BillsDto } from '../../api/endpoints';
import { unlockAchievement, addProgress } from './achievements.slice';
import { unlockCosmetic } from './cosmetics.slice';
import type { RootState } from '../store';

interface BillsSliceState {
  data: BillsDto | null;
  loading: boolean;
  error: string | null;
  pointsEarned: number;
}

const initialState: BillsSliceState = {
  data: null,
  loading: false,
  error: null,
  pointsEarned: 0,
};

export const fetchBills = createAsyncThunk('bills/fetch', async () => getBills());
export const postBillLog = createAsyncThunk('bills/log', async (payload: { billType: string; amount?: number }) =>
  logBill(payload),
);

/**
 * Enhanced bill log with rewards (higher than weather)
 */
export const postBillLogWithRewards = createAsyncThunk(
  'bills/logWithRewards',
  async (payload: { billType: string; amount?: number }, { dispatch, getState }) => {
    const state = getState() as RootState;

    // Log the bill
    const result = await dispatch(postBillLog(payload));

    if (result.payload) {
      // Award points (15 for bills, more valuable than weather)
      const pointsEarned = 15;

      // Unlock first-bill achievement
      dispatch(unlockAchievement('first-bill'));

      // Progress bill tracker
      dispatch(addProgress({ achievementId: 'bill_logger', amount: 1 }));

      // Higher chance cosmetic unlock for bills (50%)
      if (Math.random() < 0.5) {
        const cosmetics = ['hat-crown', 'hat-flower', 'accessory-scarf', 'effect-glow'];
        const random = cosmetics[Math.floor(Math.random() * cosmetics.length)];
        dispatch(unlockCosmetic(random));
      }

      return { ...result.payload, pointsEarned };
    }

    return result.payload;
  },
);

const billsSlice = createSlice({
  name: 'bills',
  initialState,
  reducers: {
    resetPointsEarned(state) {
      state.pointsEarned = 0;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBills.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBills.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchBills.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? 'Failed to load bills';
      })
      .addCase(postBillLog.fulfilled, (state, action) => {
        state.data = action.payload as BillsDto;
        state.pointsEarned = 15;
      })
      .addCase(postBillLogWithRewards.fulfilled, (state, action) => {
        state.data = (action.payload as any)?.data ?? (action.payload as BillsDto);
        state.pointsEarned = (action.payload as any)?.pointsEarned ?? 15;
      });
  },
});

export const { resetPointsEarned } = billsSlice.actions;

export const selectBills = (state: RootState): BillsDto | null => state.bills.data;
export const selectPointsEarned = (state: RootState): number => state.bills.pointsEarned;

export default billsSlice.reducer;
