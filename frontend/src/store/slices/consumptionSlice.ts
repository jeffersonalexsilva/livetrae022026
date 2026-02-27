import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { ConsumptionReading } from '../../types';
import { getConsumption } from '../../services/consumptionService';

interface ConsumptionState {
  readings: ConsumptionReading[];
  isLoading: boolean;
  error: string | null;
  selectedPeriod: number; // Days (7, 15, 30, etc.)
}

const initialState: ConsumptionState = {
  readings: [],
  isLoading: false,
  error: null,
  selectedPeriod: 30,
};

export const fetchConsumption = createAsyncThunk(
  'consumption/fetch',
  async ({ accountId, days }: { accountId: string; days: number }, { rejectWithValue }) => {
    try {
      const data = await getConsumption(accountId, days);
      return data;
    } catch (err: any) {
      return rejectWithValue(err.message || 'Falha ao buscar dados de consumo');
    }
  }
);

const consumptionSlice = createSlice({
  name: 'consumption',
  initialState,
  reducers: {
    setPeriod: (state, action) => {
      state.selectedPeriod = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchConsumption.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchConsumption.fulfilled, (state, action) => {
        state.isLoading = false;
        state.readings = action.payload;
      })
      .addCase(fetchConsumption.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { setPeriod } = consumptionSlice.actions;
export default consumptionSlice.reducer;
