import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import "./styles.css";

const root = document.getElementById("root")!;

createRoot(root).render(
  <StrictMode>
    <App
      locale={document.documentElement.lang === "zh-CN" ? "zh" : "en"}
      projectPage={root.dataset.page === "real-to-sim"}
    />
  </StrictMode>,
);

