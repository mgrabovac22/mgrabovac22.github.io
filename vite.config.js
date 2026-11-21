import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import { renderSite } from './src/site.js';
import { portfolioFiles } from './src/portfolio.js';

const readPortfolio = file => readFileSync(new URL(file, import.meta.url), 'utf8');
const readSource = language => JSON.parse(readPortfolio(portfolioFiles[language]));

export default defineConfig({
  root: 'src',
  publicDir: '../public',
  base: './',
  plugins: [{
    name: 'portfolio-html',
    transformIndexHtml: { order: 'pre', handler: (html, context) => renderSite(html, context, readSource) },
    configureServer(server) {
      for (const file of Object.values(portfolioFiles)) {
        server.middlewares.use('/' + file, (_request, response) => {
          response.setHeader('Content-Type', 'application/json; charset=utf-8');
          response.setHeader('Cache-Control', 'no-cache');
          response.end(readPortfolio(file));
        });
      }
    },
    generateBundle() {
      for (const file of Object.values(portfolioFiles)) {
        this.emitFile({ type: 'asset', fileName: file, source: readPortfolio(file) });
      }
    },
  }],
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    assetsDir: 'site-assets',
    chunkSizeWarningLimit: 650,
    rollupOptions: {
      input: {
        index: fileURLToPath(new URL('./src/index.html', import.meta.url)),
        hr: fileURLToPath(new URL('./src/hr.html', import.meta.url)),
        drive: fileURLToPath(new URL('./src/drive.html', import.meta.url)),
      },
      output: {
        manualChunks(id) {
          if (id.includes('/node_modules/three/')) return 'three';
        },
      },
    },
  },
});
