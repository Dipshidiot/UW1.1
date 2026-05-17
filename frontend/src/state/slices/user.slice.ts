import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import { completeOnboarding, getBuyer, updatePreferences, type BuyerDto } from '../../api/endpoints';
import type { RootState } from '../store';

interface UserSliceState {
  data: BuyerDto | null;
  loading: boolean;
  error: string | null;
}

const initialState: UserSliceState = {
  data: null,
  loading: false,
  error: null,
};

export const fetchBuyer = createAsyncThunk('user/fetchBuyer', async () => getBuyer());
export const submitOnboarding = createAsyncThunk('user/submitOnboarding', async () => completeOnboarding());
export const savePreferences = createAsyncThunk(
  'user/savePreferences',
  async (preferences: Record<string, unknown>) => updatePreferences(preferences),
);

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBuyer.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBuyer.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchBuyer.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? 'Failed to load buyer';
      })
      .addCase(submitOnboarding.fulfilled, (state, action) => {
        state.data = action.payload;
      })
      .addCase(savePreferences.fulfilled, (state, action) => {
        state.data = action.payload;
      });
  },
});

export const selectUser = (state: RootState): BuyerDto | null => state.user.data;
export const selectUserLoading = (state: RootState): boolean => state.user.loading;
export const selectUserError = (state: RootState): string | null => state.user.error;

export default userSlice.reducer;
