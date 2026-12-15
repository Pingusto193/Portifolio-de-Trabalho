import { carregarConteudo } from './api.js';
const menuBtn = document.getElementById('menu-btn');
const nav = document.getElementById('nav');
menuBtn.addEventListener('click', () => {
  const aberto = nav.classList.toggle('aberto');
  menuBtn.setAttribute('aria-expanded', String(aberto));
});
nav.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') {
    nav.classList.remove('aberto');
    menuBtn.setAttribute('aria-expanded', 'false');
  }
});


function midia(url, alt, ratio, rotulo, classe = '', lazy = true) {
  const cls = [classe, ratio].filter(Boolean).join(' ');
  if (url) {
    return `<img class="foto ${cls}" src="${esc(url)}" alt="${esc(alt)}"${
      lazy ? ' loading="lazy"' : ''
    }>`;
  }
  return `<div class="foto-exemplo ${cls}">
      <img class="foto" src="${IMAGEM_PADRAO}" alt="${esc(rotulo)} (imagem de exemplo, ainda não é a foto real)"${
    lazy ? ' loading="lazy"' : ''
  }>
      <span class="foto-exemplo__selo">Imagem de exemplo</span>
    </div>`;
}


function cartaoProduto(p) {
  const botao = p.link
    ? `<a class="btn btn--primario" href="${esc(p.link)}" target="_blank" rel="noopener">Pedir</a>`
    : '';
  return `
    <article class="prod${p.disponivel ? '' : ' prod--esgotado'}">
      ${midia(p.imagemUrl, p.altText, 'ratio-4-3', 'Foto do produto', 'prod__foto')}
      <div class="prod__corpo">
        <h4>${esc(p.nome)}</h4>
        ${p.descricao ? `<p>${esc(p.descricao)}</p>` : ''}
        <div class="prod__rodape">
          <span class="prod__preco">${esc(formatarPreco(p.precoCentavos))}</span>
          ${p.disponivel ? botao : '<span class="prod__esgotado">Esgotado hoje</span>'}
        </div>
      </div>
    </article>`;
}

function montarCardapio(categorias) {
  const alvo = document.getElementById('cardapio-lista');
  const filtros = document.getElementById('cardapio-filtros');
  const status = document.getElementById('cardapio-status');
  const lista = categorias || [];

  if (!lista.length) {
    filtros.hidden = true;
    status.textContent = '';
    alvo.innerHTML = '<p class="cardapio-vazio">Cardápio em breve.</p>';
    return;
  }

  filtros.hidden = false;
  filtros.innerHTML = `
    <button class="cardapio-filtro" type="button" data-categoria="todos" aria-pressed="true" aria-controls="cardapio-lista">
      Todos
    </button>
    ${lista.map((categoria) => `
      <button class="cardapio-filtro" type="button" data-categoria="${esc(categoria.id)}" aria-pressed="false" aria-controls="cardapio-lista">
        ${esc(categoria.nome)}
      </button>`).join('')}`;

  function mostrarCategoria(id) {
    const categoria = id === 'todos'
      ? null
      : lista.find((item) => String(item.id) === id);
    if (id !== 'todos' && !categoria) return;

    const produtos = categoria
      ? categoria.produtos || []
      : lista.flatMap((item) => item.produtos || []);

    filtros.querySelectorAll('[data-categoria]').forEach((botao) => {
      const selecionado = botao.dataset.categoria === id;
      botao.classList.toggle('ativo', selecionado);
      botao.setAttribute('aria-pressed', String(selecionado));
    });

    const apresentacao = categoria
      ? `<div class="cardapio-categoria">
          <h3>${esc(categoria.nome)}</h3>
          ${categoria.descricao ? `<p>${esc(categoria.descricao)}</p>` : ''}
        </div>`
      : '';

    if (!produtos.length) {
      alvo.innerHTML = `${apresentacao}<p class="cardapio-vazio">Nenhum produto disponível nesta categoria.</p>`;
    } else {
      alvo.innerHTML = `${apresentacao}
        <div class="cardapio-grid">
          ${produtos.map(cartaoProduto).join('')}
        </div>`;
    }

    const quantidade = produtos.length === 1 ? '1 produto exibido' : `${produtos.length} produtos exibidos`;
    status.textContent = categoria ? `${quantidade} em ${categoria.nome}.` : `${quantidade} no cardápio.`;
  }

  filtros.onclick = (evento) => {
    const botao = evento.target.closest('[data-categoria]');
    if (!botao) return;

    mostrarCategoria(botao.dataset.categoria);

    const esquerda = botao.offsetLeft - (filtros.clientWidth - botao.offsetWidth) / 2;
    const movimentoReduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    filtros.scrollTo({
      left: Math.max(0, esquerda),
      behavior: movimentoReduzido ? 'auto' : 'smooth',
    });
  };

  mostrarCategoria('todos');
}


const estado = carregarConteudo();
const categorias = estado.categorias.filter(c => c.ativo).map(c => ({
  ...c, produtos: estado.produtos.filter(p => p.ativo && p.categoriaId === c.id)
}));
const inicio = document.getElementById('inicio');
const destaques = categorias.flatMap(c => c.produtos).filter(p => p.destaque && p.disponivel);
montarCarrosselHero([...estado['hero-imagens'].filter(d => d.ativo), ...destaques], inicio);
montarCardapio(categorias);
inicio.classList.remove('hero--carregando');

const { hero, config, visite, restaurante } = estado;
const textos = {
  'hero-headline': hero.headline, 'hero-subtitulo': hero.subtitulo,
  'cardapio-titulo': config.tituloCardapio, 'cardapio-subtitulo': config.subtituloCardapio,
  'destaques-titulo': config.tituloDestaques, 'destaques-subtitulo': config.subtituloDestaques,
  'visite-titulo': visite.titulo, 'visite-texto': visite.texto
};
for (const [id,texto] of Object.entries(textos)) document.getElementById(id).textContent = texto;

function bloco(alvo, texto, link, classe = '') {
  const el = document.createElement(link ? 'a' : 'p');
  if (link && /^(https?:\/\/|mailto:|tel:)/i.test(link)) {
    el.href = link;
    el.rel = 'noopener noreferrer';
    el.target = '_blank';
  }
  el.className = classe;
  el.textContent = texto;
  alvo.append(el);
}
const infos = document.querySelector('.visite__texto');
if (restaurante.sobre) bloco(infos, restaurante.sobre);
if (restaurante.endereco) bloco(infos, restaurante.endereco, restaurante.mapaUrl);
if (visite.imagens.some(i => i.imagemUrl)) {
  document.querySelector('.visite .foto-exemplo').remove();
  for (const img of visite.imagens) if (img.imagemUrl) document.querySelector('.visite').insertAdjacentHTML('beforeend',midia(img.imagemUrl, '', 'ratio-16-9'));
}
for (const d of estado.destaques) {
  const alvo = document.querySelector('#diferenciais .container');
  if (d.imagemUrl) alvo.insertAdjacentHTML('beforeend',midia(d.imagemUrl,'','ratio-16-9'));
  bloco(alvo, [d.titulo,d.texto].filter(Boolean).join(' · '));
}
const contatos = document.querySelector('.rodape__grid');
contatos.replaceChildren();
if (restaurante.nome !== 'Berola Ingleses') bloco(contatos,restaurante.nome);
for (const c of estado.contatos.filter(c => c.ativo)) {
  bloco(contatos,c.valor,c.link,'contato-item');
  if (c.tipo === 'instagram') contatos.lastChild.insertAdjacentHTML('afterbegin','<svg width="24" height="24" aria-hidden="true"><use href="#i-instagram"></use></svg>');
}
for (const h of estado.horarios) {
  const dia = ['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'][h.diaSemana];
  bloco(contatos, dia + ' · ' + (h.aberto ? h.abreEm + ' – ' + h.fechaEm : 'Fechado'));
}
