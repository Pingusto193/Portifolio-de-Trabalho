// Versão estática do site público de Pingusto193/Berola-Ingleses (6ad51df).
// Os produtos vêm dos dados de exemplo do projeto, sem acesso ao banco ou ao painel.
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


const categorias = [
  {
    "nome": "Cafés",
    "descricao": "Do espresso ao coado, sempre na hora.",
    "id": "1",
    "produtos": [
      {
        "nome": "Cappuccino",
        "descricao": "Espresso, leite vaporizado e canela.",
        "precoCentavos": 1890,
        "disponivel": true,
        "destaque": true
      },
      {
        "nome": "Espresso",
        "descricao": "Curto, intenso, do jeito certo.",
        "precoCentavos": 900,
        "disponivel": true,
        "destaque": false
      },
      {
        "nome": "Latte",
        "descricao": "Mais leite, menos amargor.",
        "precoCentavos": 1690,
        "disponivel": true,
        "destaque": false
      },
      {
        "nome": "Mocha",
        "descricao": "Café com chocolate meio amargo.",
        "precoCentavos": 2090,
        "disponivel": true,
        "destaque": false
      }
    ]
  },
  {
    "nome": "Doces",
    "descricao": "Feitos aqui, todo dia.",
    "id": "2",
    "produtos": [
      {
        "nome": "Cheesecake",
        "descricao": "Com calda de frutas vermelhas.",
        "precoCentavos": 2400,
        "disponivel": true,
        "destaque": true
      },
      {
        "nome": "Brownie",
        "descricao": "Denso, com nozes.",
        "precoCentavos": 1600,
        "disponivel": true,
        "destaque": false
      },
      {
        "nome": "Cookie",
        "descricao": "Gotas de chocolate, macio no meio.",
        "precoCentavos": 1200,
        "disponivel": false,
        "destaque": false
      }
    ]
  },
  {
    "nome": "Sucos",
    "descricao": "Fruta de verdade, sem xarope.",
    "id": "3",
    "produtos": [
      {
        "nome": "Suco de Laranja",
        "descricao": "Espremido na hora.",
        "precoCentavos": 1400,
        "disponivel": true,
        "destaque": false
      },
      {
        "nome": "Limonada Suíça",
        "descricao": "Gelada, com leite condensado.",
        "precoCentavos": 1600,
        "disponivel": true,
        "destaque": false
      }
    ]
  },
  {
    "nome": "Breakfast",
    "descricao": "Pra começar o dia com calma.",
    "id": "4",
    "produtos": [
      {
        "nome": "Tostex Misto",
        "descricao": "Pão na chapa, queijo e presunto.",
        "precoCentavos": 1900,
        "disponivel": true,
        "destaque": false
      },
      {
        "nome": "Ovos Mexidos",
        "descricao": "Com torrada e manteiga.",
        "precoCentavos": 2200,
        "disponivel": true,
        "destaque": true
      }
    ]
  }
];
const inicio = document.getElementById('inicio');
const destaques = categorias.flatMap(c => c.produtos).filter(p => p.destaque);
montarCarrosselHero(destaques, inicio);
montarCardapio(categorias);
inicio.classList.remove('hero--carregando');
