import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import { getUsage, logUsage, type UsageDto } from '../../api/endpoints';
import type { RootState } from '../store';

interface UsageSliceState {
  data: UsageDto | null;
  loading: boolean;
  error: string | null;
}

const initialState: UsageSliceState = {
  data: null,
  loading: false,
  error: null,
};

export const fetchUsage = createAsyncThunk('usage/fetchUsage', async () => getUsage());
export const postUsageLog = createAsyncThunk('usage/postUsageLog', async (payload: Record<string, unknown>) => logUsage(payload));

const usageSlice = createSlice({
  name: 'usage',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsage.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsage.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchUsage.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? 'Failed to load usage';
      })
      .addCase(postUsageLog.fulfilled, (state, action) => {
        state.data = action.payload;
      });
  },
});

export const selectUsage = (state: RootState): UsageDto | null => state.usage.data;
export const selectUsageLoading = (state: RootState): boolean => state.usage.loading;
export const selectUsageError = (state: RootState): string | null => state.usage.error;

export default usageSlice.reducer;
