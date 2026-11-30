
// import { createContext, useContext, useState } from "react";

// const UserContext = createContext(null);

// // Provider Component
// const UserContextProvider = ({ children }) => {

//   const [isAuthenticated, setIsAuthenticated] = useState(false);

//   const user_data = {
//     name: "Nousu",
//     email: "nousu20@gmail.com"
//   };

//   const context_data = {
//     isAuthenticated,
//     setIsAuthenticated,
//     user_data
//   };

//   return (
//     <UserContext.Provider value={context_data}>
//       {children}
//     </UserContext.Provider>
//   );
// };

// // Custom Hook
// export const useUserContext = () => {
//   const context = useContext(UserContext);

//   if (!context) {
//     throw new Error(
//       "useUserContext must be used inside UserContextProvider"
//     );
//   }

//   return context;
// };

// export default UserContextProvider;
