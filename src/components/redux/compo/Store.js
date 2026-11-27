import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../compo/CounterSlice";
import usersReducer from "../compo/userSlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    users: usersReducer,
  },
});
