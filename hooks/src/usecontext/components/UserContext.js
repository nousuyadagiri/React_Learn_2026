import React from "react";

const initialState = {
  firstName: "Nousu",
  lastName: "Yadagiri",
  email: ":nousuYadagiri20@gmail.com",
};

export const UserContext = React.createContext();

const UserContextProvider = ({ children }) => {
  return (
    <UserContext.Provider value={initialState}>{children}</UserContext.Provider>
  );
};
export default UserContextProvider;
