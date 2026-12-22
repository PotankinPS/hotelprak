import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig(({ command }) => ({
  plugins: [vue()],
  base: command === 'build' ? './' : '/',
  build: { outDir: 'docs', assetsDir: 'bundles' },
  server: { host: '0.0.0.0' }
}));
