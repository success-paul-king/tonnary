import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
export default defineConfig({
  plugins: [react(), tailwind()],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: "charts", test: /recharts|d3-|victory-vendor/ },
            { name: "animation", test: /gsap|framer-motion|motion-dom/ },
          ],
        },
      },
    },
  },
});
