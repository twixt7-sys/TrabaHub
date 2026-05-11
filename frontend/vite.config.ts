import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // TrabaHub API (8010 avoids conflicts with other local apps on 8000)
    proxy: {
      "/register": "http://127.0.0.1:8010",
      "/login": "http://127.0.0.1:8010",
      "/forgot-password": "http://127.0.0.1:8010",
      "/reset-password": "http://127.0.0.1:8010",
      "/jobs": "http://127.0.0.1:8010",
      "/announcements": "http://127.0.0.1:8010",
      "/meta": "http://127.0.0.1:8010",
      "/profile": "http://127.0.0.1:8010",
      "/health": "http://127.0.0.1:8010",
    },
  },
});
