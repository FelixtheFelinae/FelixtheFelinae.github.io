import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import "./styles.css";

const root = document.getElementById("root")!;

createRoot(root).render(
  <StrictMode>
    <App projectPage={root.dataset.page === "real-to-sim"} />
  </StrictMode>,
);

