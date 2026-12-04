import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    chunkSizeWarningLimit: 900,
    rolldownOptions: {
      output: {
        // Three.js tách thành chunk riêng: ít thay đổi giữa các lần deploy nên trình duyệt giữ cache lâu (assets/ = immutable).
        codeSplitting: { groups: [{ name: 'three', test: /node_modules[\\/]three[\\/]/ }] },
      },
    },
  },
});
