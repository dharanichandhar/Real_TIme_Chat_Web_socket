import React from "react";
import { createRoot } from "react-dom/client"; // ✅ new import for React 18
import App from "./App";
import reportWebVitals from "./reportWebVitals";

const container = document.getElementById("root");
const root = createRoot(container); // ✅ create root
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Optional: Measuring performance
reportWebVitals();
