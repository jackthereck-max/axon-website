import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Search engine visibility is off unless it is explicitly turned on.
 *
 * The prototype is private client work, so `noindex, nofollow` is injected by
 * default. Set `VITE_NOINDEX=false` in the environment to allow indexing, which
 * should happen only once the client approves a public launch.
 */
function robotsPlugin(noindex: boolean): Plugin {
  return {
    name: 'axon-robots',
    transformIndexHtml() {
      if (!noindex) return [];
      return [
        {
          tag: 'meta',
          attrs: { name: 'robots', content: 'noindex, nofollow' },
          injectTo: 'head',
        },
      ];
    },
  };
}

export default defineConfig({
  plugins: [react(), robotsPlugin(process.env.VITE_NOINDEX !== 'false')],
  server: {
    port: 5173,
    host: true,
  },
  build: {
    target: 'es2022',
    rollupOptions: {
      output: {
        // The 3D stack must stay out of everything the first paint needs.
        // React is claimed first and at a higher priority so it cannot be
        // swept into the three.js chunk, which would make the browser preload
        // a megabyte of WebGL before the hero text is readable.
        advancedChunks: {
          groups: [
            {
              name: 'react',
              test: /[\\/]node_modules[\\/](react|react-dom|scheduler|use-sync-external-store)[\\/]/,
              priority: 30,
            },
            {
              name: 'three',
              test: /[\\/]node_modules[\\/](three|three-stdlib|@react-three|@monogrid|fflate|zustand|suspend-react|its-fine|react-use-measure)[\\/]/,
              priority: 20,
            },
            {
              name: 'gsap',
              test: /[\\/]node_modules[\\/]gsap[\\/]/,
              priority: 20,
            },
          ],
        },
      },
    },
  },
});
