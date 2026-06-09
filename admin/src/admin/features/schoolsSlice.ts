import { createSlice } from "@reduxjs/toolkit";

const schoolsSlice = createSlice({
  name: "schools",
  initialState: { items: [] as unknown[] },
  reducers: {},
});

export default schoolsSlice.reducer;
