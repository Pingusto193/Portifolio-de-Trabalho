import test from 'node:test';
import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { memoria } from './memoria.mjs';
import { criarHandler } from './rotas.mjs';

const origem = 'https://portfolio.test';
const gerar = () => randomBytes(32).toString('hex');
const env = { PORTFOLIO_SECRET: gerar() };

function ambiente() {
  const db = memoria();
  const handler = criarHandler(env, db);
  function enviar(path, body, origin = origem) {
    const req = new Request(origem + path, {
      method: body ? 'POST' : 'GET',
      headers: { origin, 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    return handler(req, { ip: '127.0.0.1' });
  }
  return { db, enviar };
}

test('a API rejeita outra origem e rotas desconhecidas', async () => {
  const { enviar } = ambiente();
  assert.equal((await enviar('/api/demo', {}, 'https://example.com')).status, 403);
  assert.equal((await enviar('/api/inexistente', {})).status, 404);
});

for (const projeto of ['caffe54', 'berola', 'dalami']) {
  test(
    projeto + ' · isolamento, validação, categorias, itens, ordem, restauração e concorrência',
    async () => {
      const { enviar } = ambiente();
      const token = gerar();
      let versao = 0;
      async function demo(mudanca, status = 200, chave = token) {
        const r = await enviar('/api/demo', { projeto, token: chave, mudanca, versao });
        assert.equal(r.status, status);
        const json = await r.json();
        if (r.ok && chave === token) versao = json.versao;
        return json.estado;
      }
      const cat = { lista: 'categorias', acao: 'criar', dados: { nome: 'Exemplo' } };
      const estado = await demo(cat);
      const categoriaId = estado.categorias.at(-1).id;
      assert.equal(await demo(undefined, 200, gerar()), undefined);
      await demo({ ...cat, acao: 'editar', id: categoriaId, dados: { nome: 'Categoria teste' } });
      const novo = {
        lista: 'produtos',
        acao: 'criar',
        dados: { categoriaId, nome: 'Teste', descricao: 'Exemplo', preco: '13,20', disponivel: true },
      };
      await demo({ ...novo, dados: { ...novo.dados, preco: '-5' } }, 400);
      await demo({ ...novo, dados: { ...novo.dados, link: 'javascript:alert(1)' } }, 400);
      const p = (await demo(novo)).produtos.at(-1);
      const edicao = {
        lista: 'produtos',
        id: p.id,
        acao: 'editar',
        dados: { nome: 'Atualizado', destaque: true, preco: 25 },
      };
      const editado = (await demo(edicao)).produtos.at(-1);
      assert.equal(editado.nome, 'Atualizado');
      assert.equal(editado.destaque, true);
      assert.equal(editado.preco ?? editado.precoCentavos / 100, 25);
      const ids = estado.categorias.map((c) => c.id).reverse();
      const ordem = await demo({ lista: 'categorias', acao: 'ordenar', dados: { ids } });
      assert.equal(ordem.categorias[0].id, categoriaId);
      await demo({ lista: 'categorias', acao: 'excluir', id: categoriaId }, 400);
      const semItem = await demo({ lista: 'produtos', id: p.id, acao: 'excluir' });
      assert.equal(semItem.produtos.length, estado.produtos.length);
      await demo({ lista: 'categorias', acao: 'excluir', id: categoriaId });
      versao--;
      await demo(cat, 409);
      await demo({ acao: 'restaurar' });
      assert.equal(await demo(), undefined);
    }
  );
}
