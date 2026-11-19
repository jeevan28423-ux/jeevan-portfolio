import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Vercel serves the site from "/", GitHub Pages needs "/jeevan-portfolio/"
  base: process.env.VERCEL ? '/' : '/jeevan-portfolio/',
});