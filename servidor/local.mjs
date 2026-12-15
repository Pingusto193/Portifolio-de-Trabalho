import { build, preview } from 'vite';
import { randomBytes } from 'node:crypto';
import { criarHandler } from './rotas.mjs';
import { memoria } from './memoria.mjs';

process.env.PORTFOLIO_LOCAL = '1';
await build();
// Sempre efêmero e restrito a loopback. Não lê chaves ou dados de produção.
const api = criarHandler(
  {
    PORTFOLIO_SECRET: randomBytes(32).toString('hex'),
  },
  memoria(),
  true
);

const servidor = await preview({
  appType: 'mpa',
  preview: { host: '127.0.0.1', port: 4173, strictPort: true },
  plugins: [
    {
      name: 'portfolio-local',
      configurePreviewServer(server) {
        server.middlewares.use(async (req, res, next) => {
          if (req.url.split('?')[0] !== '/api/demo') return next();
          const origem = 'http://127.0.0.1:4173';
          if (req.headers.host !== '127.0.0.1:4173') {
            res.writeHead(403).end();
            return;
          }
          const request = new Request(origem + req.url, {
            method: req.method,
            headers: req.headers,
            duplex: 'half',
            body: ['GET', 'HEAD'].includes(req.method) ? undefined : req,
          });
          const r = await api(request, { ip: '127.0.0.1' });
          res.writeHead(r.status, Object.fromEntries(r.headers));
          res.end(Buffer.from(await r.arrayBuffer()));
        });
      },
    },
  ],
});
servidor.printUrls();
