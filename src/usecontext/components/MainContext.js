import React from "react";

const initialState2 = {
  firstName1: "akil",
  lastName1: "Reddy",
  email1: "akil@gmail.com",
};

export const MainContext = React.createContext();

const MainContextProvider = ({ children }) => {
  return (
    <MainContext.Provider value={initialState2}>{children}</MainContext.Provider>
  );
};
export default MainContextProvider;
