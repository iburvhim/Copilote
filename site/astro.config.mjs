// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Remplacer par le vrai domaine une fois acheté (sert aux balises canoniques et Open Graph).
export default defineConfig({
  site: 'https://copilote.example',
  vite: { plugins: [tailwindcss()] },
});
