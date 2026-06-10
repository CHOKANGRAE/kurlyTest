import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { restApi } from '../apis/index';

export const getCodes = createAsyncThunk('code/getCodes', async (thunkAPI) => {
  const response = await restApi.get(`/codes/map`);
  return response.data;
});

export const codeSlice = createSlice({
  name: 'code',
  initialState: {
    map: {},
    tree: {},
  },
  reducers: {},
  extraReducers: {
    [getCodes.fulfilled]: (state, action) => {
      state.map = action.payload.map;
      state.tree = action.payload.tree;
    },
  },
});

export default codeSlice.reducer;
