import { createHmac } from 'node:crypto';
import { alterar } from '../assets/js/cardapio.mjs';
import caffe54 from '../caffe54/dados.mjs';
import dalami from '../dalami/dados.mjs';
import berola from '../berola/dados.mjs';

const originais = { caffe54, berola, dalami };
const headers = {
  'Cache-Control': 'private, no-store',
  'X-Content-Type-Options': 'nosniff',
  'X-Robots-Tag': 'noindex, nofollow',
  'Referrer-Policy': 'no-referrer',
  'Content-Security-Policy':
    "default-src 'self'; base-uri 'none'; frame-ancestors 'none'; object-src 'none'; form-action 'self'",
};
const resposta = (obj, status = 200, extras = {}) =>
  Response.json(obj, { status, headers: { ...headers, ...extras } });
const falha = (status, erro = 'Solicitação inválida.') => resposta({ erro }, status);
const expira = (segundos) => new Date(Date.now() + segundos * 1000).toISOString();

export function criarHandler(env, db, local = false) {
  const segredo = env.PORTFOLIO_SECRET;
  const assinar = (valor) => createHmac('sha256', segredo).update(valor).digest('hex');

  return async function handler(request, context) {
    try {
      const url = new URL(request.url);
      const rota = url.pathname.replace(/\/$/, '');
      if (!local && url.protocol !== 'https:') return falha(403);
      if (rota !== '/api/demo') return falha(404);
      if (request.method !== 'POST') return falha(405);
      if (
        request.headers.get('origin') !== url.origin ||
        !/^application\/json(?:;|$)/i.test(request.headers.get('content-type') || '')
      )
        return falha(403);
      if (!db || !segredo || segredo.length < 32) return resposta({ local: true });
      const texto = await request.text();
      if (Buffer.byteLength(texto) > 16384) return falha(413);
      let body;
      try {
        body = JSON.parse(texto);
      } catch {
        return falha(400);
      }
      if (!body || typeof body !== 'object') return falha(400);
      const limitar = async (max, segundos) =>
        (await db.limitar(assinar('limite:' + rota + ':' + context.ip), segundos)) > max;
      const { projeto, token: aba, mudanca, versao } = body;
      if (typeof projeto !== 'string' || !Object.hasOwn(originais, projeto) || typeof aba !== 'string' || !/^[a-f0-9]{64}$/.test(aba))
        return falha(400);
      if (await limitar(100, 60)) return falha(429, 'Muitas ações. Tente de novo em um minuto.');
      const id = assinar('demo:' + projeto + ':' + aba);
      if (mudanca?.acao === 'restaurar') {
        await db.apagar('demos', id);
        return resposta({ versao: 0 });
      }
      const salvo = await db.ler('demos', id);
      const atual = salvo?.versao || 0;
      if (!mudanca) return resposta({ estado: salvo?.estado, versao: atual });
      if (atual !== versao) return falha(409, 'Sessão expirada ou alterada. Recarregue a página.');
      let estado;
      try {
        estado = alterar(salvo?.estado || originais[projeto], projeto, mudanca);
      } catch {
        return falha(400, 'Confira os dados enviados.');
      }
      const gravado = await db.salvar('demos', {
        chave: id,
        estado,
        versao: atual + 1,
        expira: expira(7200),
      });
      if (!gravado) return falha(409, 'A sessão mudou. Restaure os dados ou recarregue a página.');
      return resposta({ estado, versao: atual + 1 });
    } catch {
      return falha(503, 'Serviço indisponível. Tente novamente mais tarde.');
    }
  };
}
