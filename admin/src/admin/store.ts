import { configureStore } from "@reduxjs/toolkit";
import usersReducer from "./features/usersSlice";
import schoolsReducer from "./features/schoolsSlice";
import paymentsReducer from "./features/paymentsSlice";
import supportReducer from "./features/supportSlice";

export const store = configureStore({
  reducer: {
    users: usersReducer,
    schools: schoolsReducer,
    payments: paymentsReducer,
    support: supportReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
