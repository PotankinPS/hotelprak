import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  plugins: [vue()],
  build: { outDir: 'release', assetsDir: 'bundles' },
  server: { host: '0.0.0.0' }
});
