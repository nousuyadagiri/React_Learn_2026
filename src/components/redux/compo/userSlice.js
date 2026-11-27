import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

// Adding users
export const addUser = createAsyncThunk("user/addUser", async (user) => {
  const response = await axios.post("https://reqres.in/api/users", user);
  return response.data;
});

// Fetching users
export const fetchUser = createAsyncThunk("users/fetchUser", async () => {
  const response = await axios.get("https://reqres.in/api/users");
  return response.data.data; // Ensure this points to the array of users
});

const userSlice = createSlice({
  name: "user",
  initialState: {
    users: [],
    error: null,
    status: "idel",
    addingUserStatus: "idel",
  },
  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchUser.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchUser.fulfilled, (state, action) => {
        state.status = "success";
        state.users = action.payload; // Set users correctly here
      })
      .addCase(fetchUser.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })

      .addCase(addUser.pending, (state) => {
        state.addingUserStatus = "loading";
      })
      .addCase(addUser.fulfilled, (state, action) => {
        state.addingUserStatus = "success";
        state.users.push(action.payload); // Push the new user to the state
      })
      .addCase(addUser.rejected, (state, action) => {
        state.addingUserStatus = "failed";
        // state.error = action.error.message;
      });
  },
});

export default userSlice.reducer;
