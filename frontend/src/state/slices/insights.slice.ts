import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import { getInsights, type InsightsDto } from '../../api/endpoints';
import type { RootState } from '../store';

interface InsightsSliceState {
  data: InsightsDto | null;
  loading: boolean;
  error: string | null;
}

const initialState: InsightsSliceState = {
  data: null,
  loading: false,
  error: null,
};

export const fetchInsights = createAsyncThunk('insights/fetchInsights', async () => getInsights());

const insightsSlice = createSlice({
  name: 'insights',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchInsights.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchInsights.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchInsights.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? 'Failed to load insights';
      });
  },
});

export const selectInsights = (state: RootState): InsightsDto | null => state.insights.data;
export const selectInsightsLoading = (state: RootState): boolean => state.insights.loading;

export default insightsSlice.reducer;
