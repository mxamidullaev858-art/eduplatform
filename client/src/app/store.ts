import { configureStore } from "@reduxjs/toolkit";

export const store = configureStore({
  reducer: {
    // add feature reducers here, e.g. auth: authReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
