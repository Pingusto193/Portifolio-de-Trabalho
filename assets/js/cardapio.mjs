// Contrato das três demonstrações, usado pela função Node e pelo modo estático.
const colecoes = ['categorias', 'produtos', 'destaques', 'hero-imagens', 'visite-imagens', 'contatos'];
const secoes = ['hero', 'config', 'visite', 'restaurante'];
const campos = {
  categorias: 'nome descricao ativo ordem',
  produtos: 'nome descricao ativo ordem disponivel destaque categoriaId preco promocao imagem imagemUrl link',
  destaques: 'titulo texto imagemUrl ordem produtoId ativo',
  'hero-imagens':
    'nome tipo descricao imagemUrl ordem precoCentavos precoAntigoCentavos textoPromocional altText ativo',
  'visite-imagens': 'imagemUrl ordem',
  contatos: 'tipo rotulo valor ativo ordem link',
  hero: 'headline subtitulo',
  config:
    'sobre introCardapio telefone email endereco links horarios tituloDestaques subtituloDestaques tituloCardapio subtituloCardapio',
  visite: 'titulo texto',
  restaurante: 'nome sobre endereco mapaUrl',
};

function exigir(condicao, mensagem = 'Dados inválidos.') {
  if (!condicao) throw new Error(mensagem);
}

function valor(key, v) {
  if (['ativo', 'destaque', 'disponivel', 'fechado', 'aberto'].includes(key)) {
    exigir(typeof v === 'boolean');
  } else if (['categoriaId', 'produtoId', 'ordem', 'diaSemana'].includes(key)) {
    exigir(Number.isSafeInteger(v) && v >= 0 && v <= 100000);
  } else if (['preco', 'promocao', 'precoCentavos', 'precoAntigoCentavos'].includes(key)) {
    if (key !== 'preco' && (v === '' || v === null)) return null;
    exigir(typeof v === 'string' || typeof v === 'number');
    const texto = String(v).trim().replace(',', '.');
    exigir(/^\d{1,6}(\.\d{1,2})?$/.test(texto), 'Informe um preço válido, com até duas casas decimais.');
    return Number(texto);
  } else {
    exigir(
      typeof v === 'string' && v.length <= (key === 'nome' ? 100 : 1200),
      'Confira o tamanho dos campos.'
    );
    v = v.trim();
    if (key === 'tipo' && v) exigir(/^[a-z0-9_-]{1,35}$/i.test(v) && !Object.hasOwn(Object.prototype, v));
    if (key === 'link' || key === 'mapaUrl')
      exigir(!v || /^(https?:\/\/|mailto:|tel:)/i.test(v), 'Confira o endereço do link.');
    if (key === 'imagem' || key === 'imagemUrl') {
      exigir(
        !v || /^(foto-[a-f0-9-]{36}|(?:imagens\/)?[\w-]+\.(?:webp|jpeg|jpg|png))$/i.test(v),
        'Escolha uma imagem da demonstração.'
      );
    }
  }
  return v;
}

function filtrar(obj, permitidos) {
  exigir(obj && typeof obj === 'object' && !Array.isArray(obj));
  const dados = {};
  for (const key of permitidos.split(' ')) {
    if (!Object.hasOwn(obj, key)) continue;
    if (key === 'links' || key === 'horarios') {
      exigir(Array.isArray(obj[key]) && obj[key].length <= 10);
      dados[key] = obj[key].map((item) =>
        filtrar(
          item,
          key === 'links' ? 'tipo rotulo valor' : 'dia fechado abre fecha diaSemana aberto abreEm fechaEm'
        )
      );
    } else dados[key] = valor(key, obj[key]);
  }
  return dados;
}

export function alterar(base, projeto, { lista, id, dados, acao }) {
  const estado = structuredClone(base);
  exigir(Object.hasOwn(estado, lista));
  if (lista === 'horarios') {
    estado.horarios = filtrar(dados, 'horarios').horarios;
    exigir(estado.horarios?.length === 7);
  } else if (secoes.includes(lista)) {
    Object.assign(estado[lista], filtrar(dados, campos[lista]));
  } else {
    exigir(colecoes.includes(lista));
    const itens = estado[lista];
    const item = itens.find((x) => x.id === id);
    if (acao === 'ordenar') {
      const ids = dados.ids;
      exigir(
        Array.isArray(ids) && ids.length && ids.length <= itens.length && new Set(ids).size === ids.length
      );
      const posicoes = itens.map((x, i) => (ids.includes(x.id) ? i : -1)).filter((i) => i >= 0);
      exigir(posicoes.length === ids.length);
      const novos = ids.map((i) => itens.find((x) => x.id === i));
      posicoes.forEach((p, i) => {
        itens[p] = novos[i];
      });
      itens.forEach((x, i) => {
        x.ordem = i + 1;
      });
    } else if (acao === 'excluir') {
      exigir(item, 'Registro não encontrado.');
      if (lista === 'categorias')
        exigir(
          !estado.produtos.some((p) => p.categoriaId === id),
          'Mova ou exclua os produtos da categoria primeiro.'
        );
      if (lista === 'produtos' && projeto === 'dalami')
        estado.destaques = estado.destaques.filter((d) => d.produtoId !== id);
      itens.splice(itens.indexOf(item), 1);
      itens.forEach((x, i) => {
        x.ordem = i + 1;
      });
    } else {
      const patch = filtrar(dados, campos[lista]);
      if (acao === 'criar') {
        exigir(itens.length < 100, 'Limite de 100 registros por lista.');
        itens.push({
          id: Math.max(0, ...itens.map((x) => x.id)) + 1,
          ativo: true,
          ordem: itens.length + 1,
          ...patch,
        });
      } else {
        exigir(acao === 'editar' && item, 'Registro não encontrado.');
        Object.assign(item, patch);
      }
      const registro = acao === 'criar' ? itens.at(-1) : item;
      if (lista === 'hero-imagens') {
        exigir(registro.imagemUrl, 'Escolha uma foto de destaque.');
        for (const k of ['precoCentavos', 'precoAntigoCentavos']) {
          if (patch[k] != null) registro[k] = Math.round(patch[k] * 100);
        }
      }

      if (lista === 'categorias') {
        if (projeto === 'caffe54')
          exigir(registro.nome?.toLowerCase() !== 'todos', 'Este nome já é usado pelo filtro geral.');
        exigir(
          registro.nome &&
            !itens.some((x) => x !== registro && x.nome.toLowerCase() === registro.nome.toLowerCase()),
          'Escolha um nome de categoria único.'
        );
      }
      if (lista === 'produtos') {
        if (projeto === 'caffe54') exigir(registro.descricao, 'Informe a descrição do item.');
        exigir(
          registro.nome && estado.categorias.some((c) => c.id === registro.categoriaId),
          'Preencha nome e categoria.'
        );
        if (projeto === 'berola') {
          if (patch.preco != null) registro.precoCentavos = Math.round(patch.preco * 100);
          delete registro.preco;
          exigir(Number.isInteger(registro.precoCentavos), 'Informe o preço.');
        } else {
          exigir(registro.preco >= 0, 'Informe o preço.');
          exigir(
            registro.promocao == null || (registro.promocao > 0 && registro.promocao < registro.preco),
            'A promoção precisa ser menor que o preço normal.'
          );
        }
      }
      if (lista === 'destaques' && projeto === 'dalami') {
        exigir(estado.produtos.some((p) => p.id === registro.produtoId));
        exigir(
          !itens.some((x) => x !== registro && x.produtoId === registro.produtoId),
          'Este produto já está na vitrine.'
        );
      }
      itens.sort((a, b) => a.ordem - b.ordem);
    }
  }
  exigir(
    JSON.stringify(estado).length < 65000,
    'Limite da demonstração atingido. Restaure os dados para continuar.'
  );
  return estado;
}
