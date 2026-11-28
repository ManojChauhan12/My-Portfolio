import React from "react";
import ReactDOM from "react-dom/client";
// Global styles first so component stylesheets can override them.
import "./index.css";
import App from "./App";
import ErrorBoundary from "./components/ui/ErrorBoundary";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
);
