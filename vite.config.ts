import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const siteUrl = (env.VITE_SITE_URL || '').replace(/\/+$/, '');

  return {
    plugins: [
      react(),
      {
        name: 'vatiloz-canonical-inject',
        transformIndexHtml(html) {
          if (!siteUrl) return html;
          return html.replace(
            '</head>',
            `    <link rel="canonical" href="${siteUrl}/" />\n  </head>`
          );
        },
      },
    ],
    build: {
      chunkSizeWarningLimit: 750,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/three')) return 'three-vendor';
            if (id.includes('node_modules/@react-three')) return 'r3f-vendor';
            if (id.includes('node_modules/gsap')) return 'motion-vendor';
          },
        },
      },
    },
  };
});
