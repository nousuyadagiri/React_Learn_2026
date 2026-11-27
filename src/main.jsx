import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { UserContextProvider } from "./components/context/GlobalContext.jsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { store } from "./components/redux/compo/Store.js";
import { Provider } from "react-redux";

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById("root")).render(
  <>
    <UserContextProvider>
      <QueryClientProvider client={queryClient}>
        <Provider store={store}>
          <App />
        </Provider>
      </QueryClientProvider>
    </UserContextProvider>
  </>,
);
