import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Cuando el dominio esté definido, agregalo acá: site: 'https://...'
  // Con eso se activan la URL canónica y la imagen al compartir.
  vite: { plugins: [tailwindcss()] },
});
