import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages serves this repo at /Histo/ — must match the repo name exactly.
export default defineConfig({
  base: '/Histo/',
  plugins: [react()],
});
