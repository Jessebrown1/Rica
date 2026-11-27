import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // host: true lets phones on the same Wi-Fi open the site via your computer's IP
  server: { host: true },
  preview: { host: true },
});
