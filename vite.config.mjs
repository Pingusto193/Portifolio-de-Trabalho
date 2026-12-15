import { build, defineConfig } from 'vite';
import { cpSync, copyFileSync, readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';

const copyPortfolioFiles = () => ({
  name: 'copy-portfolio-files',
  async closeBundle() {
    const output = resolve('dist');

    for (const file of [
      'index.html',
      'projetos.html',
      'curriculo.html',
      'evolucao.html',
      'projeto-caffe54.html',
      'projeto-berola.html',
      'projeto-dalami.html',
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
      'dalami',
    ]) {
      cpSync(resolve(directory), resolve(output, directory), { recursive: true });
    }

    // O painel React da Dalami é carregado somente quando o visitante o abre.
    await build({
      configFile: false,
      define: { 'process.env.NODE_ENV': JSON.stringify('production') },
      build: {
        emptyOutDir: false,
        outDir: 'dist/dalami',
        target: 'es2022',
        lib: { entry: 'src/dalami/painel.jsx', formats: ['es'], fileName: () => 'painel.js' },
      },
    });
    if (!process.env.NETLIFY) {
      // Preserva o Go Live e permite publicar só dist/caffe54/ na Vercel.
      for (const file of ['assets/fundo/fundo.js', 'assets/fundo/fundo.css', 'dalami/painel.js']) {
        copyFileSync(resolve(output, file), resolve(file));
      }
      if (!process.env.PORTFOLIO_LOCAL) {
        for (const file of ['demo.mjs', 'cardapio.mjs']) {
          copyFileSync(resolve(output, 'assets/js', file), resolve(output, 'caffe54', file));
        }
        const app = resolve(output, 'caffe54/app.js');
        writeFileSync(app, readFileSync(app, 'utf8').replace('../assets/js/demo.mjs', './demo.mjs'));
      }
    }
    if (process.env.NETLIFY || process.env.PORTFOLIO_LOCAL) {
      for (const dir of ['.', 'berola', 'dalami', 'caffe54']) {
        for (const file of readdirSync(resolve(output, dir)).filter((f) => f.endsWith('.html'))) {
          const path = resolve(output, dir, file);
          writeFileSync(
            path,
            readFileSync(path, 'utf8').replace('<head>', '<head>\n  <meta name="portfolio-api" content="1">')
          );
        }
      }
    }
  },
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
      cssFileName: 'assets/fundo/fundo',
    },
  },
});
