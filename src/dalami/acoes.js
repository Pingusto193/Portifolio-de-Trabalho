import { abrirDemo } from '../../assets/js/demo.mjs';
import originais from '../../dalami/dados.mjs';

export const demo = await abrirDemo('dalami', originais);
export const formatarPreco = (preco) => preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export async function adicionarFoto(arquivo) {
  const id = await demo.foto(arquivo);
  return { id, url: demo.imagem(id), alt: 'Foto da demonstração' };
}

export function atualizar() {
  window.dispatchEvent(new Event('cardapio'));
}

function acao(lista, campos) {
  return async (_, form) => {
    const id = Number(form.get('id'));
    try {
      await demo.mudar({
        lista,
        id,
        acao: !campos ? 'excluir' : id ? 'editar' : 'criar',
        dados: campos?.(form),
      });
      if (lista === 'produtos') location.hash = 'cardapio';
      atualizar();
      return { ok: true, mensagem: 'Alterações salvas.' };
    } catch (erro) {
      return { ok: false, mensagem: erro.message };
    }
  };
}

export const salvarCategoria = acao('categorias', (f) => ({
  nome: f.get('nome'),
  descricao: f.get('descricao'),
  ativo: f.has('ativa'),
}));
export const apagarCategoria = acao('categorias');
export const salvarProduto = acao('produtos', (f) => ({
  nome: f.get('nome'),
  descricao: f.get('descricao'),
  categoriaId: Number(f.get('categoria')),
  preco: f.get('preco'),
  promocao: f.get('precoPromo'),
  imagem: f.get('imagem'),
  disponivel: f.has('disponivel'),
  destaque: f.has('destaque'),
}));
export const apagarProduto = acao('produtos');
export const salvarDestaque = acao('destaques', (f) => ({
  produtoId: Number(f.get('produto')),
  ativo: f.has('ativo'),
}));
export const apagarDestaque = acao('destaques');

export async function alternarDisponivel(_, form) {
  const id = Number(form.get('id'));
  const disponivel = !demo.dados.produtos.find((p) => p.id === id).disponivel;
  try {
    await demo.mudar({ lista: 'produtos', acao: 'editar', id, dados: { disponivel } });
    atualizar();
  } catch (erro) {
    alert(erro.message);
  }
}
export async function reordenar(tipo, ids) {
  const lista = { category: 'categorias', product: 'produtos', highlight: 'destaques' }[tipo];
  await demo.mudar({ lista, acao: 'ordenar', dados: { ids } });
  atualizar();
}
