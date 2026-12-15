// Mesma interface do painel Berola Ingleses (6ad51df), restrita à sessão de demonstração.
import { abrirDemo } from '../assets/js/demo.mjs';
import dados from './dados.mjs';

const demo = await abrirDemo('berola', dados);
export const reordenar = (lista, ids) => demo.mudar({ lista, acao: 'ordenar', dados: { ids } });
export const enviarArquivo = demo.foto;
export const imagem = demo.imagem;
const criarItem = (lista, dados = {}) => demo.mudar({ lista, acao: 'criar', dados });
const salvarItem = (lista, id, dados) => demo.mudar({ lista, acao: 'editar', id, dados });
const removerItem = (lista, id) => demo.mudar({ lista, acao: 'excluir', id });
export { criarItem, salvarItem, removerItem };

export function carregarConteudo() {
  const estado = demo.dados;
  for (const lista of ['produtos', 'hero-imagens', 'destaques', 'visite-imagens']) {
    for (const item of estado[lista]) item.imagemUrl = imagem(item.imagemUrl);
  }
  estado.visite.imagens = estado['visite-imagens'];
  return estado;
}

export function listarCategorias() {
  const { categorias, produtos } = demo.dados;
  return categorias.map((c) => ({
    ...c,
    _count: { produtos: produtos.filter((p) => p.categoriaId === c.id).length },
  }));
}
export function listarProdutos() {
  const { categorias, produtos } = carregarConteudo();
  return produtos.map((p) => ({ ...p, categoria: categorias.find((c) => c.id === p.categoriaId) }));
}

export const criarCategoria = (d) => criarItem('categorias', d);
export const salvarCategoria = (id, d) => salvarItem('categorias', id, d);
export const excluirCategoria = (id) => removerItem('categorias', id);
export const criarProduto = (d) => criarItem('produtos', d);
export const salvarProduto = (id, d) => salvarItem('produtos', id, d);
export const excluirProduto = (id) => removerItem('produtos', id);
export const listarHeroImagens = () => carregarConteudo()['hero-imagens'];
export const criarHeroImagem = (d) => criarItem('hero-imagens', d);
export const salvarHeroImagem = (id, d) => salvarItem('hero-imagens', id, d);
export const excluirHeroImagem = (id) => removerItem('hero-imagens', id);
export const carregarRestauranteAdmin = () => demo.dados.restaurante;
export const salvarRestaurante = (d) => salvarItem('restaurante', null, d);
export const listarContatos = () => demo.dados.contatos;
export const criarContato = (d) => criarItem('contatos', d);
export const salvarContato = (id, d) => salvarItem('contatos', id, d);
export const excluirContato = (id) => removerItem('contatos', id);
export const listarHorarios = () => demo.dados.horarios;
export const salvarHorarios = (horarios) => salvarItem('horarios', null, { horarios });
export const salvarConfig = (d) => salvarItem('config', null, d);
export const salvarHero = (d) => salvarItem('hero', null, d);
export const salvarVisite = (d) => salvarItem('visite', null, d);
export const salvarDestaque = (id, d) => salvarItem('destaques', id, d);
export const formatarPreco = (centavos) =>
  (centavos / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
