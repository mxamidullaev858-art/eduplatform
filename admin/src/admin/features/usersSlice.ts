import { createSlice } from "@reduxjs/toolkit";

const usersSlice = createSlice({
  name: "users",
  initialState: { items: [] as unknown[] },
  reducers: {},
});

export default usersSlice.reducer;
