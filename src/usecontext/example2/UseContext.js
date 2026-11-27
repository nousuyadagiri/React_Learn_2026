import React, { createContext } from "react";
import Home from "./Home";

export const userContext = createContext();

const UseContext = () => {
  const obj = {
    fullName: "Nousu Yadagiri",
    age: 27,
    email: "nousuyadagiri20@gmail.com",
  };
  return (
    <>
      <userContext.Provider value={obj}>
        <Home />
      </userContext.Provider>
    </>
  );
};
export default UseContext;
