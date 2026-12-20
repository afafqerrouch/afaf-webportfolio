import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Vite zoekt bij het starten naar pakketten om klaar te zetten.
  // Alleen onze eigen index.html telt mee, niet de kant-en-klare demo's in public/.
  optimizeDeps: {
    entries: ['index.html'],
  },
});
