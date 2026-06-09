import { createSlice } from "@reduxjs/toolkit";

const paymentsSlice = createSlice({
  name: "payments",
  initialState: { items: [] as unknown[] },
  reducers: {},
});

export default paymentsSlice.reducer;
