import { defineConfig } from 'vite';
import { cpSync, copyFileSync } from 'node:fs';
import { resolve } from 'node:path';

const copyPortfolioFiles = () => ({
  name: 'copy-portfolio-files',
  closeBundle() {
    const output = resolve('dist');

    for (const file of [
      'index.html', 'projetos.html', 'curriculo.html', 'evolucao.html',
      'projeto-caffe54.html', 'projeto-berola.html', 'projeto-dalami.html'
    ]) {
      copyFileSync(resolve(file), resolve(output, file));
    }

    for (const directory of [
      'assets/css',
      'assets/fontes',
      'assets/imagens',
      'assets/js',
      'assets/videos',
      'assets/sons',
      'caffe54',
      'berola',
      'dalami'
    ]) {
      cpSync(resolve(directory), resolve(output, directory), { recursive: true });
    }
  }
});

export default defineConfig({
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  plugins: [copyPortfolioFiles()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    lib: {
      entry: 'src/fundo.jsx',
      name: 'FundoPortfolio',
      formats: ['iife'],
      fileName: () => 'assets/fundo/fundo.js',
      cssFileName: 'assets/fundo/fundo'
    }
  }
});
