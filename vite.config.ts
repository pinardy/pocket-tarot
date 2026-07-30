import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  base: "/pocket-tarot/",
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["icons/favicon.svg", "icons/apple-touch-icon.png"],
      manifest: {
        name: "Pocket Tarot",
        short_name: "Pocket Tarot",
        description:
          "A cute watercolour tarot deck. Draw cards, flip them, and read cozy interpretations.",
        theme_color: "#241A38",
        background_color: "#241A38",
        display: "standalone",
        orientation: "portrait",
        start_url: "/pocket-tarot/",
        scope: "/pocket-tarot/",
        icons: [
          { src: "icons/icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "icons/icon-512.png", sizes: "512x512", type: "image/png" },
          {
            src: "icons/icon-512-maskable.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable"
          }
        ],
        shortcuts: [
          {
            name: "Draw a card",
            short_name: "Draw",
            url: "/pocket-tarot/?view=draw",
            icons: [{ src: "icons/icon-192.png", sizes: "192x192", type: "image/png" }]
          },
          {
            name: "Browse the deck",
            short_name: "Deck",
            url: "/pocket-tarot/?view=gallery",
            icons: [{ src: "icons/icon-192.png", sizes: "192x192", type: "image/png" }]
          },
          {
            name: "Reading journal",
            short_name: "Journal",
            url: "/pocket-tarot/?view=journal",
            icons: [{ src: "icons/icon-192.png", sizes: "192x192", type: "image/png" }]
          }
        ]
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,svg,png,woff2}"]
      }
    })
  ]
});
