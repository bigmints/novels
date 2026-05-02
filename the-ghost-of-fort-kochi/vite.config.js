import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "/novels/the-ghost-of-fort-kochi/",
  server: {
    port: 3000,
  },
});
