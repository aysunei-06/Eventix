import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import { AuthProvider } from "./context/AuthContext";

import "./index.css";

import { Toaster } from "react-hot-toast";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <AuthProvider>
      <App />
    </AuthProvider>
  </BrowserRouter>
);

<React.StrictMode>
  <App />

  <Toaster
    position="top-right"
    reverseOrder={false}
    gutter={10}
    toastOptions={{
      duration: 3000,

      style: {
        background: "#1E293B",
        color: "#fff",
        border: "1px solid rgba(255,255,255,.08)",
        borderRadius: "14px",
      },

      success: {
        iconTheme: {
          primary: "#22C55E",
          secondary: "#fff",
        },
      },

      error: {
        iconTheme: {
          primary: "#EF4444",
          secondary: "#fff",
        },
      },
    }}
  />
</React.StrictMode>