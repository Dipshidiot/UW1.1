import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import { getAnomaly, type AnomalyDto } from '../../api/endpoints';
import type { RootState } from '../store';

interface AnomalySliceState {
  data: AnomalyDto | null;
  loading: boolean;
  error: string | null;
}

const initialState: AnomalySliceState = {
  data: null,
  loading: false,
  error: null,
};

export const fetchAnomaly = createAsyncThunk('anomaly/fetchAnomaly', async () => getAnomaly());

const anomalySlice = createSlice({
  name: 'anomaly',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAnomaly.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAnomaly.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchAnomaly.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? 'Failed to load anomaly';
      });
  },
});

export const selectAnomaly = (state: RootState): AnomalyDto | null => state.anomaly.data;
export const selectAnomalyLoading = (state: RootState): boolean => state.anomaly.loading;

export default anomalySlice.reducer;
