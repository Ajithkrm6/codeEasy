import { fileURLToPath } from 'node:url';
import { build, defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

/**
 * Bundles src/runtime/react-runtime.js into one text. The practice runner puts it in front of the
 * learner's code inside a Web Worker. The development build of React is used for its helpful messages.
 */
function reactRuntime() {
  const id = 'virtual:react-runtime';
  let text;
  return {
    name: 'react-runtime',
    resolveId: x => (x === id ? `\0${id}` : null),
    async load(x) {
      if (x !== `\0${id}`) return null;
      text ??= (await build({
        configFile: false, logLevel: 'silent', mode: 'development',
        define: { 'process.env.NODE_ENV': '"development"' },
        build: { write: false, minify: true, lib: { entry: fileURLToPath(new URL('./src/runtime/react-runtime.js', import.meta.url)), formats: ['iife'], name: 'CodeEasyReact' } },
      })).flatMap(r => r.output)[0].code;
      return `export default ${JSON.stringify(text)}`;
    },
  };
}

// One self-contained index.html, so it can be hosted anywhere.
export default defineConfig({
  base: './',
  plugins: [reactRuntime(), react(), tailwindcss(), viteSingleFile()],
  build: { minify: process.env.READABLE ? false : 'oxc', chunkSizeWarningLimit: 5000 },
});
