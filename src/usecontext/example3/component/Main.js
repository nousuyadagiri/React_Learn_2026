import React from "react";
import Login from "./Login";
import Profile from "./Profile";
import UserContextProvider from "../context/UserContextProvider";

const Main = () => {
  return (
    <>
      <UserContextProvider>
        <h1>This is CONTEXT API</h1>

        <Login />
        <br />
        <br />
        <Profile />
      </UserContextProvider>
    </>
  );
};

export default Main;
