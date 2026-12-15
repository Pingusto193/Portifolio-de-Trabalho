import { abrirDemo } from '../assets/js/demo.mjs';
import originais from './dados.mjs';

const demo = await abrirDemo('dalami', originais);
const { categorias, produtos, destaques } = demo.dados;
const real = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const controles = document.querySelector('#controles');
const foto = document.querySelector('#foto');
const vitrine = document.querySelector('#vitrine');

function elemento(tipo, texto) {
  const el = document.createElement(tipo);
  el.textContent = texto;
  return el;
}

function preco(doce) {
  const valor = elemento('strong', real.format(doce.promocao ?? doce.preco));
  if (doce.promocao) valor.prepend(elemento('s', real.format(doce.preco)), ' ');
  return valor;
}

function destacar(doce) {
  foto.hidden = !doce.imagem;
  if (doce.imagem) foto.src = demo.imagem(doce.imagem);
  foto.alt = doce.nome;
  const acao = elemento('div', '');
  acao.className = 'acao';
  const link = elemento('a', 'Ver no cardápio');
  link.href = '#item-' + doce.id;
  acao.append(preco(doce), link);
  document
    .querySelector('#detalhes')
    .replaceChildren(elemento('h1', doce.nome), elemento('p', doce.descricao), acao);
  for (const botao of controles.children)
    botao.setAttribute('aria-pressed', String(Number(botao.value) === doce.id));
}

const ativos = categorias.filter((c) => c.ativo);
const visiveis = produtos.filter((p) => ativos.some((c) => c.id === p.categoriaId));
const capa = destaques
  .filter((d) => d.ativo)
  .map((d) => visiveis.find((p) => p.id === d.produtoId && p.disponivel))
  .filter(Boolean);
for (const doce of capa) {
  const botao = document.createElement('button');
  botao.value = doce.id;
  botao.setAttribute('aria-label', doce.nome);
  botao.addEventListener('click', () => destacar(doce));
  controles.append(botao);
}
if (capa.length) destacar(capa[0]);
else document.querySelector('#inicio').hidden = true;

document.querySelector('#cardapio small').textContent =
  ativos.length === 1 ? 'Cardápio · ' + ativos[0].nome : 'Cardápio';
for (const c of ativos) {
  const itens = visiveis.filter((p) => p.categoriaId === c.id);
  if (!itens.length) continue;
  if (ativos.length > 1) vitrine.append(elemento('h2', c.nome));
  if (c.descricao) vitrine.append(elemento('p', c.descricao));
  for (const doce of itens) {
    const artigo = document.createElement('article');
    artigo.id = 'item-' + doce.id;
    artigo.tabIndex = -1;
    if (doce.imagem) {
      const img = new Image();
      img.loading = 'lazy';
      img.src = demo.imagem(doce.imagem);
      img.alt = '';
      artigo.append(img);
    }
    artigo.append(elemento('h3', doce.nome), elemento('p', doce.descricao));
    if (!doce.disponivel || doce.destaque)
      artigo.append(elemento('small', doce.disponivel ? 'Destaque' : 'Esgotado hoje'));
    artigo.append(preco(doce));
    vitrine.append(artigo);
  }
}
if (!visiveis.length) vitrine.append(elemento('p', 'Cardápio em breve.'));
