import { createSlice } from "@reduxjs/toolkit";

const supportSlice = createSlice({
  name: "support",
  initialState: { items: [] as unknown[] },
  reducers: {},
});

export default supportSlice.reducer;
