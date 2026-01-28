import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Vehicle, SearchParams } from '@/types';
import { searchVehicles } from '@/services/vehicleService';

interface VehiclesState {
  vehicles: Vehicle[];
  selectedVehicle: Vehicle | null;
  searchParams: SearchParams | null;
  loading: boolean;
  error: string | null;
}

const initialState: VehiclesState = {
  vehicles: [],
  selectedVehicle: null,
  searchParams: null,
  loading: false,
  error: null,
};

// Thunk para manejar la búsqueda de vehículos
// NOTA: Actualmente usamos SSR en /results, pero este thunk demuestra
// cómo manejaríamos búsquedas asíncronas desde el cliente si fuera necesario
export const fetchVehicles = createAsyncThunk(
  'vehicles/fetchVehicles',
  async (params: SearchParams, { rejectWithValue }) => {
    try {
      const vehicles = await searchVehicles(params);
      return { vehicles, params };
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Error al buscar vehículos'
      );
    }
  }
);

const vehiclesSlice = createSlice({
  name: 'vehicles',
  initialState,
  reducers: {
    selectVehicle: (state, action: PayloadAction<Vehicle>) => {
      state.selectedVehicle = action.payload;
    },
    setSearchParams: (state, action: PayloadAction<SearchParams>) => {
      state.searchParams = action.payload;
    },
    clearSelection: (state) => {
      state.selectedVehicle = null;
    },
    resetSearch: (state) => {
      state.vehicles = [];
      state.selectedVehicle = null;
      state.searchParams = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchVehicles.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchVehicles.fulfilled, (state, action) => {
        state.loading = false;
        state.vehicles = action.payload.vehicles;
        state.searchParams = action.payload.params;
      })
      .addCase(fetchVehicles.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { selectVehicle, setSearchParams, clearSelection, resetSearch } =
  vehiclesSlice.actions;

// Selectores para derivar datos
export const selectBookingDetails = (state: { vehicles: VehiclesState }) => {
  const { selectedVehicle, searchParams } = state.vehicles;
  if (!selectedVehicle || !searchParams) return null;

  // Importar calculateDays aquí causaría dependencia circular
  // así que los componentes siguen calculando directamente
  return { selectedVehicle, searchParams };
};

export default vehiclesSlice.reducer;
