import { createSlice } from "@reduxjs/toolkit";

const countsSlice = createSlice({
  name: "counts",
  initialState: { requests: 0, connections: 0 },
  reducers: {
    setCounts: (state, action) => ({ ...state, ...action.payload }),
    resetCounts: () => ({ requests: 0, connections: 0 }),
  },
});

export const { setCounts, resetCounts } = countsSlice.actions;
export default countsSlice.reducer;
