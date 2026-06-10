import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { restApi } from '../apis/index';

export const me = createAsyncThunk('auth/principal', async (thunkAPI) => {
  // const response = await restApi.get(`/auth/login`);
  // return response.data;

  return JSON.parse(window.sessionStorage.getItem('principal') || 'undefined');
});

export const authSlice = createSlice({
  name: 'auth',
  initialState: {
    principal: undefined,
  },
  reducers: {
    setPrincipal: (state, action) => {
      state.principal = action.payload;
      window.sessionStorage.setItem(
        'principal',
        JSON.stringify(action.payload),
      );
    },
    clearPrincipal: (state) => {
      window.sessionStorage.clear();
      state.principal = undefined;
      console.log('...??');
    },
  },
  extraReducers: {
    [me.fulfilled]: (state, action) => {
      state.principal = action.payload;
    },
  },
});

export const { setPrincipal, clearPrincipal } = authSlice.actions;

export default authSlice.reducer;
