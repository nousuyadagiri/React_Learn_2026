import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
// import UserContextProvider from "./components/context/UserContextProvider.jsx";
import { AuthProvider } from "./components/context/AuthProvider.jsx";

createRoot(document.getElementById("root")).render(
  <>
    {/* <UserContextProvider> */}
      <AuthProvider>
        <App />
      </AuthProvider>
    {/* </UserContextProvider> */}
  </>,
);
