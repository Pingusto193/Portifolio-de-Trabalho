import { defineConfig } from 'vite';

export default defineConfig({
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  build: {
    outDir: 'assets/fundo',
    emptyOutDir: false,
    lib: {
      entry: 'src/fundo.jsx',
      name: 'FundoPortfolio',
      formats: ['iife'],
      fileName: () => 'fundo.js',
      cssFileName: 'fundo'
    }
  }
});
