/// <reference types="vitest/config" />
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig(({ command }) => ({
  base: command === "build" ? "/sp-21-day/" : "/",
  server: {
    port: 5281,
    strictPort: true,
  },
  preview: {
    port: 5281,
    strictPort: true,
  },
  plugins: [
    react(),
    ...(command === "build"
      ? [
    VitePWA({
      registerType: "autoUpdate",
      injectRegister: "auto",
      includeAssets: ["favicon.png", "apple-touch-icon.png"],
      manifest: {
        id: "/sp-21-day/",
        name: "SP 21-Day Purification",
        short_name: "SP 21-Day",
        description: "Standard Process 21-day purification tracker for one phone.",
        theme_color: "#1f3d2b",
        background_color: "#122018",
        display: "standalone",
        start_url: "./",
        scope: "./",
        icons: [
          {
            src: "icons/icon-192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "icons/icon-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any maskable",
          },
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,png,svg,webmanifest}"],
      },
    }),
        ]
      : []),
  ],
  test: {
    environment: "node",
  },
}));
