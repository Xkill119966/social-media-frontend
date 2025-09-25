import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  //lets you find common bugs in your components early during development.
  <StrictMode>
    <App />
  </StrictMode>
);
