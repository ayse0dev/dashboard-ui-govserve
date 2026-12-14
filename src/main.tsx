import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/tokens.css";
import "./styles/globals.css";
import "./styles/components.css";
import "./styles/theme-dark.css";
import "./styles/chrome.css";
import "./styles/portal-mobile.css";
import "./styles/app.css";
import App from "./App";

const saved = localStorage.getItem("gs.theme");
document.documentElement.dataset.theme =
  saved === "dark" || saved === "light" ? saved : window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
