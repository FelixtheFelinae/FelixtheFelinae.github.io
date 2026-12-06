import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import "./styles.css";

const root = document.getElementById("root")!;

createRoot(root).render(
  <StrictMode>
    <App
      locale={document.documentElement.lang === "zh-CN" ? "zh" : "en"}
      page={
        root.dataset.page === "real-to-sim" || root.dataset.page === "deeply-discouraged"
          ? root.dataset.page
          : "home"
      }
    />
  </StrictMode>,
);

