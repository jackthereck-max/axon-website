import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Search engine visibility is off unless it is explicitly turned on.
 *
 * The site is pre-launch, so `noindex, nofollow` is injected by default. Set
 * `VITE_NOINDEX=false` to allow indexing, which should happen only at launch.
 * See the pre-launch checklist in README.md.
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
        // The motion stack is dynamically imported and must stay out of the
        // first paint. React is claimed first and at a higher priority so it
        // cannot be swept into the motion chunk.
        codeSplitting: {
          groups: [
            {
              name: 'react',
              test: /[\\/]node_modules[\\/](react|react-dom|scheduler|use-sync-external-store)[\\/]/,
              priority: 30,
            },
            {
              name: 'motion',
              test: /[\\/]node_modules[\\/](gsap|lenis)[\\/]/,
              priority: 20,
            },
          ],
        },
      },
    },
  },
});
