import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

const core = (path: string) =>
  fileURLToPath(new URL(`../../packages/videos-core/${path}`, import.meta.url));

/**
 * The Vite configuration of the Storybook, instead of the app's
 * `vite.config.ts`: the app's plugins build a React Router app, which a
 * Storybook isn't.
 */
export default defineConfig({
  plugins: [tailwindcss()],
  resolve: {
    alias: [
      // The core's stories import its source, so the Aurora add-on's stories
      // do too, instead of its build: one copy of the core in the Storybook,
      // which reloads when the core changes, without building it.
      {
        find: /^@simplesconsultoria\/videos-core$/,
        replacement: core('src/index.ts'),
      },
      {
        find: /^@simplesconsultoria\/videos-core\/styles\.css$/,
        replacement: core('src/styles.css'),
      },
    ],
    // Resolve these from this app, wherever the importing file is. The
    // packages in `../packages` don't install Storybook: this app does, and
    // its Storybook builds their stories and guides. And `../packages/videos-core`
    // is shared with the Volto app, so its `node_modules` holds the React of
    // the last app installed: always use the React of this app, as the app's
    // `vite.config.ts` does.
    dedupe: ['react', 'react-dom', 'storybook', '@storybook/addon-docs'],
  },
});
