import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  server: {
    host: "127.0.0.1",
    port: Number(process.env.AEO_FRONTEND_PORT ?? 5171),
    strictPort: true,
    proxy: {
      "/api": `http://127.0.0.1:${process.env.AEO_API_PORT ?? 8001}`,
    },
  },
});
