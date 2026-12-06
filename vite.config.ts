import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  base: "/",
  plugins: [react()],
  build: {
    rolldownOptions: {
      input: [
        "index.html",
        "projects/real-to-sim/index.html",
        "zh/index.html",
        "zh/projects/real-to-sim/index.html",
        "zh/notes/deeply-discouraged/index.html",
      ],
    },
  },
});

