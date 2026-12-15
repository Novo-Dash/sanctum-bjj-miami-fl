import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/** Two documents, one project: the main site and the Back to School campaign
 *  route (/back-to-school). A separate HTML entry keeps the campaign's CSS and
 *  bundle out of the home page, and gives the campaign real <meta og:*> tags —
 *  Meta's scraper runs no JavaScript, so a route inside the SPA would share the
 *  home's share card. The booking module is imported by both. */
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      // no build de prerender a entrada é src/prerender.tsx e o React é externo
      input: isSsrBuild ? undefined : {
        main: 'index.html',
        'back-to-school': 'back-to-school.html',
      },
      output: {
        manualChunks: isSsrBuild ? undefined : {
          vendor: ['react', 'react-dom'],
          gsap: ['gsap'],
        },
      },
    },
    chunkSizeWarningLimit: 600,
  },
  resolve: {
    alias: { '@': '/src' },
  },
}))
