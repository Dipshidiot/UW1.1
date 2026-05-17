import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import { getEngagement, logEngagement, type EngagementDto } from '../../api/endpoints';
import type { RootState } from '../store';

interface EngagementSliceState {
  data: EngagementDto | null;
  loading: boolean;
  error: string | null;
}

const initialState: EngagementSliceState = {
  data: null,
  loading: false,
  error: null,
};

export const fetchEngagement = createAsyncThunk('engagement/fetchEngagement', async () => getEngagement());
export const postEngagementLog = createAsyncThunk(
  'engagement/postEngagementLog',
  async (payload: Record<string, unknown>) => logEngagement(payload),
);

const engagementSlice = createSlice({
  name: 'engagement',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchEngagement.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchEngagement.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchEngagement.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? 'Failed to load engagement';
      })
      .addCase(postEngagementLog.fulfilled, (state, action) => {
        state.data = action.payload;
      });
  },
});

export const selectEngagement = (state: RootState): EngagementDto | null => state.engagement.data;
export const selectEngagementLoading = (state: RootState): boolean => state.engagement.loading;

export default engagementSlice.reducer;
