"use strict";

// Versão pública de demonstração. O cardápio é uma cópia local dos dados do projeto.
const CONFIG = { pastaImagens: "imagens/" };
const dados = [
  {
    "nome": "Colazione del Mattino",
    "categoria": "Breakfast",
    "preco": 46,
    "descricao": "Café da manhã completo com ovos fritos, bacon, creme de abacate, toast e manteiga da casa, servido em uma composição clássica de brunch.",
    "imagem": "breakfast_colazione-del-mattino.webp",
    "destaque": true
  },
  {
    "nome": "Uova in Purgatorio Spinaci",
    "categoria": "Breakfast",
    "preco": 54,
    "descricao": "Ovos pochés servidos sobre creme de espinafre e finalizados com ervas frescas, em uma proposta leve e elegante.",
    "imagem": "breakfast_uova-in-purgatorio-spinaci.webp",
    "destaque": false
  },
  {
    "nome": "Uova in Purgatorio",
    "categoria": "Breakfast",
    "preco": 50,
    "descricao": "Ovos pochés em molho de tomate da casa, com mozzarella e pesto, combinando sabores italianos em um prato acolhedor.",
    "imagem": "breakfast_uova-in-purgatorio.webp",
    "destaque": false
  },
  {
    "nome": "Classico",
    "categoria": "Breakfast",
    "preco": 36,
    "descricao": "Ovos mexidos acompanhados de toast, apresentados de forma simples e tradicional para um café da manhã direto e saboroso.",
    "imagem": "breakfast_classico.webp",
    "destaque": false
  },
  {
    "nome": "Waffle Salmone",
    "categoria": "Breakfast",
    "preco": 59,
    "descricao": "Waffle servido com salmão defumado, abacate e sour cream, equilibrando crocância, cremosidade e frescor.",
    "imagem": "breakfast_waffle-salmone.webp",
    "destaque": true
  },
  {
    "nome": "Panini Misto",
    "categoria": "Sanduíches",
    "preco": 32,
    "descricao": "Sanduíche quente em pão de fermentação natural, com presunto artesanal, queijo e manteiga da casa.",
    "imagem": "sandwiches_panini-misto.webp",
    "destaque": false
  },
  {
    "nome": "Croissant Sanduíche Parma",
    "categoria": "Sanduíches",
    "preco": 48,
    "descricao": "Croissant recheado com tomate assado, maionese da casa, mussarela de búfala, agrião e presunto Parma.",
    "imagem": "sandwiches_croissant-sanduiche-parma.webp",
    "destaque": true
  },
  {
    "nome": "Croissant Sanduíche Caprese",
    "categoria": "Sanduíches",
    "preco": 44,
    "descricao": "Croissant recheado com queijo Brie, tomates assados e pesto, inspirado na combinação clássica de sabores italianos.",
    "imagem": "sandwiches_croissant-sanduiche-caprese.webp",
    "destaque": false
  },
  {
    "nome": "Waffle del Mattino",
    "categoria": "Breakfast",
    "preco": 36,
    "descricao": "Waffle acompanhado de ovos fritos, bacon e molho especial da casa, pensado como uma opção completa de brunch.",
    "imagem": "breakfast_waffle-del-mattino.webp",
    "destaque": false
  },
  {
    "nome": "Toast Pomodoro",
    "categoria": "Breakfast",
    "preco": 24,
    "descricao": "Pão de fermentação natural coberto com tomates assados e parmesão, valorizando ingredientes simples e sabores marcantes.",
    "imagem": "breakfast_toast-pomodoro.webp",
    "destaque": false
  },
  {
    "nome": "Toast Pesto",
    "categoria": "Breakfast",
    "preco": 34,
    "descricao": "Pão de fermentação natural com creme de ricota, pesto e ovo, unindo cremosidade, ervas e textura crocante.",
    "imagem": "breakfast_toast-pesto.webp",
    "destaque": false
  },
  {
    "nome": "Waffle Ciocolatto",
    "categoria": "Doces",
    "preco": 46,
    "descricao": "Waffle doce com creme de castanha e chocolate, morangos e castanhas, combinando intensidade, fruta e crocância.",
    "imagem": "doces_waffle-ciocolatto.webp",
    "destaque": false
  },
  {
    "nome": "Tost Pistacchio",
    "categoria": "Doces",
    "preco": 28,
    "descricao": "Toast de fermentação natural com creme de ricota e creme praliné de pistache, em uma combinação cremosa e delicada.",
    "imagem": "doces_tost-pistacchio.webp",
    "destaque": false
  },
  {
    "nome": "Croissant com Marmellata e Burro",
    "categoria": "Doces",
    "preco": 24,
    "descricao": "Croissant servido com geleia de frutas vermelhas e manteiga, uma combinação clássica para acompanhar o café.",
    "imagem": "doces_croissant-com-marmellata-e-burro.webp",
    "destaque": false
  },
  {
    "nome": "Tiramisu",
    "categoria": "Doces",
    "preco": 38,
    "descricao": "Sobremesa italiana preparada com biscoito savoiardi, espresso da casa, creme de mascarpone e cacau.",
    "imagem": "doces_tiramisu.webp",
    "destaque": true
  },
  {
    "nome": "Cinnamon Roll",
    "categoria": "Doces",
    "preco": 28,
    "descricao": "Brioche coberta com creme aerado de manteiga e canela, enrolada como rocambole.",
    "imagem": "doces_cinnamon-roll.webp",
    "destaque": false
  },
  {
    "nome": "Cookies",
    "categoria": "Doces",
    "preco": 18,
    "descricao": "Seleção de cookies artesanais; os sabores disponíveis devem ser consultados na vitrine.",
    "imagem": "vitrine_cookies.webp",
    "destaque": false
  },
  {
    "nome": "Brownie com sorvete",
    "categoria": "Doces",
    "preco": 38,
    "descricao": "Brownie do cardápio com uma bola de sorvete Monte Pelmo. O valor indicado soma o brownie (R$ 24) ao adicional de sorvete (R$ 14).",
    "imagem": "doces_brownie-com-sorvete.webp",
    "destaque": false
  },
  {
    "nome": "Caffè preparato",
    "categoria": "Caffès Quentes",
    "preco": 10,
    "descricao": "Café coado na Moccamaster, com café do dia consultado no balcão.",
    "imagem": "caffes-quentes_caffe-preparato.webp",
    "destaque": false
  },
  {
    "nome": "Capuccino Italiano",
    "categoria": "Caffès Quentes",
    "preco": 26,
    "descricao": "Espresso com leite vaporizado e espuma cremosa, em uma apresentação clássica.",
    "imagem": "caffes-quentes_capuccino-italiano.webp",
    "destaque": true
  },
  {
    "nome": "Espresso",
    "categoria": "Caffès Quentes",
    "preco": 14,
    "descricao": "Dose de espresso de 40 ml, servida em xícara pequena.",
    "imagem": "caffes-quentes_espresso.webp",
    "destaque": false
  },
  {
    "nome": "Lungo",
    "categoria": "Caffès Quentes",
    "preco": 14,
    "descricao": "Espresso prolongado em água, com 90 ml.",
    "imagem": "caffes-quentes_lungo.webp",
    "destaque": false
  },
  {
    "nome": "Mocha Freddo",
    "categoria": "Caffès Gelados",
    "preco": 33,
    "descricao": "Bebida gelada com espresso, leite vaporizado e chocolate nobre.",
    "imagem": "caffes-gelados_mocha-freddo.webp",
    "destaque": true
  },
  {
    "nome": "Latte Freddo",
    "categoria": "Caffès Gelados",
    "preco": 28,
    "descricao": "Cold brew combinado com leite vaporizado, servido gelado.",
    "imagem": "caffes-gelados_latte-freddo.webp",
    "destaque": false
  },
  {
    "nome": "Orange Espresso",
    "categoria": "Caffès Gelados",
    "preco": 26,
    "descricao": "Bebida refrescante com suco de laranja, espresso e gelo.",
    "imagem": "caffes-gelados_orange-espresso.webp",
    "destaque": false
  },
  {
    "nome": "Matcha Freddo",
    "categoria": "Caffès Gelados",
    "preco": 30,
    "descricao": "Matcha gelado com calda de baunilha e gelo.",
    "imagem": "caffes-gelados_matcha-freddo.webp",
    "destaque": false
  },
  {
    "nome": "Espresso Martini",
    "categoria": "Bebidas Especiais",
    "preco": 42,
    "descricao": "Drink preparado com vodka, espresso e licor de café.",
    "imagem": "bebidas-especiais_espresso-martini.webp",
    "destaque": true
  },
  {
    "nome": "Bebidas geladas da casa",
    "categoria": "Bebidas Especiais",
    "preco": 22,
    "descricao": "Duas bebidas refrescantes da casa. No cardápio, a Soda Italiana da Casa custa R$ 22 e pode ser de limão siciliano ou frutas vermelhas.",
    "imagem": "bebidas-especiais_bebidas-geladas-da-casa.webp",
    "destaque": false
  }
];

const IMAGEM_RESERVA =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
       <rect width="400" height="300" fill="#E8EBE3"/>
       <text x="200" y="170" text-anchor="middle" fill="#8B9D83"
             font-family="Georgia, serif" font-size="88">C</text>
     </svg>`
  );
const $ = (seletor) => document.querySelector(seletor);
const $$ = (seletor) => document.querySelectorAll(seletor);
function escapar(texto) {
  return String(texto ?? "").replace(/[&<>"']/g, (caractere) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[caractere]);
}

function formatarPreco(preco) {
  const valor = Number(preco);
  if (!valor || valor <= 0) return "Consultar";
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function inicial(nome) {
  return escapar(String(nome).trim().charAt(0).toUpperCase() || "C");
}
function ordenarPratos(lista) {
  return [...lista].sort(
    (a, b) =>
      (a.categoriaOrdem ?? 999) - (b.categoriaOrdem ?? 999) ||
      Number(b.destaque) - Number(a.destaque) ||
      a.nome.localeCompare(b.nome, "pt-BR")
  );
}

let filtroAtivo = "Todos";
const categorias = [...new Set(dados.map(p => p.categoria))].map(nome => ({nome}));
const pratos = ordenarPratos(dados.map((p, i) => ({
  ...p, id: i + 1, categoriaOrdem: categorias.findIndex(c => c.nome === p.categoria)
})));

// itens que aparecem no site (o painel enxerga os inativos também)
const pratosVisiveis = () => pratos.filter((p) => p.ativo !== false);

let primeiraMontagem = true;

function montarFiltros() {
  const presentes = new Set(pratosVisiveis().map((p) => p.categoria));
  const lista = ["Todos", ...categorias.filter((c) => presentes.has(c.nome)).map((c) => c.nome)];

  if (!lista.includes(filtroAtivo)) filtroAtivo = "Todos";

  $("#filtros").innerHTML = lista
    .map(
      (categoria, indice) => `
      <button type="button" role="tab" class="filtro${primeiraMontagem ? "" : " entrou"}"
              ${primeiraMontagem ? `data-entrada style="--atraso: ${360 + indice * 55}ms"` : ""}
              aria-selected="${categoria === filtroAtivo}"
              data-categoria="${escapar(categoria)}">${escapar(categoria)}</button>`
    )
    .join("");

  if (primeiraMontagem) {
    primeiraMontagem = false;

  }
}

function montarGrade() {
  const base = pratosVisiveis();
  const visiveis =
    filtroAtivo === "Todos" ? base : base.filter((p) => p.categoria === filtroAtivo);

  if (!visiveis.length) {
    $("#grade").innerHTML = "";
    $("#aviso").hidden = false;
    $("#aviso").textContent = "Nenhum item nesta categoria por enquanto.";
    return;
  }
  $("#aviso").hidden = true;

  if (filtroAtivo !== "Todos") {
    $("#grade").innerHTML = `<div class="grade">${visiveis.map(cartaoHTML).join("")}</div>`;
    revelarNovos();
    return;
  }

  const grupos = categorias
    .map((c) => [c.nome, visiveis.filter((p) => p.categoria === c.nome)])
    .filter(([, itens]) => itens.length);

  $("#grade").innerHTML = grupos
    .map(
      ([categoria, itens]) => `
      <section class="grupo">
        <header class="grupo-cabecalho" data-revelar>
          <h2 class="grupo-titulo">${escapar(categoria)}</h2>
          <span class="grupo-contagem">${itens.length} ${itens.length === 1 ? "item" : "itens"}</span>
        </header>
        <div class="grade">${itens.map(cartaoHTML).join("")}</div>
      </section>`
    )
    .join("");

  revelarNovos();
}

function cartaoHTML(prato) {
  const semPreco = !prato.preco || Number(prato.preco) <= 0;

  const figura = prato.imagem
    ? `<img src="${CONFIG.pastaImagens}${escapar(prato.imagem)}"
            alt="${escapar(prato.nome)}" loading="lazy" decoding="async"
            onerror="this.onerror=null;this.src='${IMAGEM_RESERVA}'">`
    : `<div class="cartao-vazio">${inicial(prato.nome)}</div>`;

  return `
    <article class="cartao" data-revelar>
      <button type="button" class="cartao-foto" data-id="${prato.id}"
              aria-label="Ver a foto de ${escapar(prato.nome)}">
        ${figura}
        ${prato.destaque ? `<span class="selo">Destaque</span>` : ""}
        <span class="cartao-ampliar" aria-hidden="true">
          <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M15.8 15.8L20 20"/></svg>
        </span>
      </button>
      <div class="cartao-corpo">
        <span class="cartao-categoria">${escapar(prato.categoria || "")}</span>
        <h3 class="cartao-nome">${escapar(prato.nome)}</h3>
        <p class="cartao-descricao">${escapar(prato.descricao || "")}</p>
        <p class="cartao-preco ${semPreco ? "consulta" : ""}">${formatarPreco(prato.preco)}</p>
      </div>
    </article>`;
}

/* ---------- foto ampliada ---------- */

const VOO_MS = 520;   // duração do voo da foto

let origemDaLupa = null;   // elemento que abriu a lupa (para o voo de volta)
let vooAtual = null;

// De onde a foto sai. O bloco de texto do destaque (#hero-prato) não tem foto
// dentro: aí a origem é a foto que está visível na capa — a emoldurada no
// desktop, o fundo no celular (onde a .hero-vitrine é display:none).
function fotoDeOrigem(elemento) {
  if (!elemento) return null;

  let alvo = elemento.querySelector("img");

  if (!alvo && elemento.id === "hero-prato") {
    const emoldurada = $(".hero-foto.ativo .hero-foto-botao img");
    // offsetParent null = escondido (no celular a vitrine some)
    alvo = emoldurada && emoldurada.offsetParent !== null
      ? emoldurada
      // o <img> do fundo tem transform: scale(), que entraria no rect —
      // por isso medimos o contêiner do slide
      : $(".hero-slide.ativo");
  }

  if (!alvo) return null;

  const foto = alvo.tagName === "IMG" ? alvo : alvo.querySelector("img");
  const src = foto && (foto.currentSrc || foto.src);
  if (!src) return null;

  const rect = alvo.getBoundingClientRect();
  if (rect.width < 4 || rect.height < 4) return null;

  return { rect, src };
}

function porRect(elemento, rect) {
  elemento.style.left = `${rect.left}px`;
  elemento.style.top = `${rect.top}px`;
  elemento.style.width = `${rect.width}px`;
  elemento.style.height = `${rect.height}px`;
}

// FLIP: o clone sai do rect da foto clicada e chega no rect da foto grande.
function voar(deRect, paraRect, src, aoTerminar) {
  const clone = $("#lupa-voo");
  if (vooAtual) vooAtual.cancel();

  clone.src = src;
  clone.hidden = false;
  porRect(clone, deRect);

  const quadros = [
    { left: `${deRect.left}px`, top: `${deRect.top}px`,
      width: `${deRect.width}px`, height: `${deRect.height}px` },
    { left: `${paraRect.left}px`, top: `${paraRect.top}px`,
      width: `${paraRect.width}px`, height: `${paraRect.height}px` },
  ];

  vooAtual = clone.animate(quadros, {
    duration: VOO_MS,
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",   // = var(--mola)
    fill: "forwards",
  });

  vooAtual.addEventListener("finish", () => {
    clone.hidden = true;
    clone.removeAttribute("src");
    vooAtual = null;
    aoTerminar();
  }, { once: true });
}

// Fallback: a caixa cresce a partir do ponto clicado.
function zoomAncorado(lupa, evento, elemento) {
  const d = lupa.getBoundingClientRect();
  let x = evento && evento.clientX;
  let y = evento && evento.clientY;

  // ativação por teclado não traz coordenadas — usa o centro do elemento
  if (!x && !y && elemento) {
    const r = elemento.getBoundingClientRect();
    x = r.left + r.width / 2;
    y = r.top + r.height / 2;
  }

  if (!x && !y) {
    lupa.style.setProperty("--lx", "50%");
    lupa.style.setProperty("--ly", "50%");
    return;
  }

  // preso às bordas da lupa: a direção continua certa e a caixa não dispara
  lupa.style.setProperty("--lx", `${Math.min(Math.max(x - d.left, 0), d.width)}px`);
  lupa.style.setProperty("--ly", `${Math.min(Math.max(y - d.top, 0), d.height)}px`);
}

function abrirLupa(id, origem, evento) {
  const prato = pratos.find((item) => item.id === Number(id));
  if (!prato) return;

  const lupa = $("#lupa");
  if (lupa.open) return;

  const imagem = $("#lupa-imagem");
  if (prato.imagem) {
    imagem.src = CONFIG.pastaImagens + prato.imagem;
    imagem.alt = prato.nome;
    imagem.hidden = false;
  } else {
    imagem.removeAttribute("src");
    imagem.hidden = true;
  }

  $("#lupa-categoria").textContent = prato.categoria || "";
  $("#lupa-nome").textContent = prato.nome;
  $("#lupa-descricao").textContent = prato.descricao || "";
  $("#lupa-preco").textContent = formatarPreco(prato.preco);

  origemDaLupa = origem || null;
  lupa.classList.remove("zoom", "voando", "saindo");

  const partida = semMovimento || !prato.imagem ? null : fotoDeOrigem(origem);

  if (!partida) {
    if (!semMovimento) {
      lupa.showModal();
      zoomAncorado(lupa, evento, origem);
      lupa.classList.add("zoom");
    } else {
      lupa.showModal();
    }
    return;
  }

  lupa.classList.add("voando");
  lupa.showModal();

  // o destino só existe depois de o diálogo estar na tela
  const destino = imagem.getBoundingClientRect();
  zoomAncorado(lupa, evento, origem);   // guarda a origem para a saída

  voar(partida.rect, destino, partida.src, () => {
    lupa.classList.remove("voando");
  });

  // Solta o conteúdo real antes de o voo acabar: o texto entra por cima do
  // fim do voo (não fica sequencial) e a foto grande termina de aparecer
  // exatamente quando o clone some — a troca fica invisível.
  setTimeout(() => lupa.classList.remove("voando"), VOO_MS - 200);
}

function fecharLupa() {
  const lupa = $("#lupa");
  if (!lupa.open) return;

  if (semMovimento) {
    lupa.close();
    return;
  }

  const volta = fotoDeOrigem(origemDaLupa);
  const imagem = $("#lupa-imagem");

  // só voa de volta se a origem ainda estiver na tela (o dono pode ter
  // trocado de filtro ou o carrossel pode ter girado)
  if (volta && !imagem.hidden) {
    const daLupa = imagem.getBoundingClientRect();
    lupa.classList.add("voando", "saindo");
    voar(daLupa, volta.rect, imagem.currentSrc || imagem.src, () => {
      lupa.classList.remove("voando", "saindo", "zoom");
      lupa.close();
    });
    return;
  }

  lupa.classList.add("saindo");
  lupa.addEventListener("animationend", () => {
    lupa.classList.remove("saindo", "zoom", "voando");
    lupa.close();
  }, { once: true });
}

const SEGUNDOS_CAPA = 5.5;

let slides = [];
let slideAtual = 0;
let relogioCapa = null;

function pratosDaCapa() {
  return pratosVisiveis().filter((p) => p.destaque && p.imagem);
}

function montarCapa() {
  slides = pratosDaCapa();
  const caixa = $("#hero-fotos");

  if (slides.length < 1) {
    $("#hero-prato").hidden = true;
    $("#hero-controles").hidden = true;
    $("#hero-vitrine").hidden = true;
    desligarRelogio();
    return;
  }

  caixa.innerHTML = slides
    .map(
      (prato, i) => `
      <div class="hero-slide${i === 0 ? " ativo" : ""}" data-slide="${i}">
        <img alt="${escapar(prato.nome)}" data-foto="${CONFIG.pastaImagens}${escapar(prato.imagem)}"
             ${i === 0 ? "fetchpriority=\"high\"" : ""}>
      </div>`
    )
    .join("");

  $("#hero-vitrine").innerHTML = slides
    .map(
      (prato, i) => `
      <figure ${i === 0 ? "" : "inert"} class="hero-foto${i === 0 ? " ativo" : ""}" data-foto-slide="${i}">
        <button type="button" class="hero-foto-botao" data-prato="${prato.id}"
                aria-label="Ver detalhes de ${escapar(prato.nome)}">
          <img alt="${escapar(prato.nome)}" data-foto="${CONFIG.pastaImagens}${escapar(prato.imagem)}">
        </button>
      </figure>`
    )
    .join("");

  $("#hero-vitrine").hidden = false;

  $("#hero-pontos").style.setProperty("--cap-dur", SEGUNDOS_CAPA + "s");
  $("#hero-pontos").innerHTML = slides
    .map(
      (prato, i) => `
      <button type="button" role="tab" class="hero-ponto" data-ir="${i}"
              aria-selected="${i === 0}" aria-label="${escapar(prato.nome)}"></button>`
    )
    .join("");

  $("#hero-prato").hidden = false;
  $("#hero-controles").hidden = slides.length < 2;

  slideAtual = 0;
  carregarFoto(0);
  carregarFoto(1);
  escreverPrato(slides[0]);

  if (slides.length > 1) ligarRelogio();
}

function carregarFoto(indice) {
  const slide = slides[indice];
  if (!slide) return;
  document
    .querySelectorAll(`.hero-slide[data-slide="${indice}"] img, .hero-foto[data-foto-slide="${indice}"] img`)
    .forEach((img) => { if (!img.src) img.src = img.dataset.foto; });
}

function escreverPrato(prato) {
  const caixa = $("#hero-prato");
  caixa.classList.add("trocando");
  // o id vai junto: clicar no bloco abre a explicação desse prato
  caixa.dataset.prato = prato.id;
  caixa.setAttribute("aria-label", `Ver detalhes de ${prato.nome}`);
  setTimeout(() => {
    $("#hero-prato-categoria").textContent = prato.categoria || "";
    $("#hero-prato-nome").textContent = prato.nome;
    $("#hero-prato-preco").textContent = formatarPreco(prato.preco);
    caixa.classList.remove("trocando");
  }, semMovimento ? 0 : 220);
}

function irParaSlide(indice) {
  if (!slides.length) return;
  const destino = (indice + slides.length) % slides.length;
  if (destino === slideAtual) return;

  carregarFoto(destino);
  carregarFoto((destino + 1) % slides.length);

  document.querySelectorAll(".hero-slide").forEach((slide, i) =>
    slide.classList.toggle("ativo", i === destino));
  document.querySelectorAll(".hero-foto").forEach((foto, i) =>
    { foto.inert = i !== destino; foto.classList.toggle("ativo", i === destino); });
  document.querySelectorAll(".hero-ponto").forEach((ponto, i) =>
    ponto.setAttribute("aria-selected", String(i === destino)));

  slideAtual = destino;
  escreverPrato(slides[destino]);
}

// reinicia a animação da barrinha do zero, para ela ficar em sincronia
// com o timer que acabou de ser (re)ligado
function reiniciarProgresso() {
  const ativo = $('.hero-ponto[aria-selected="true"]');
  if (!ativo) return;
  ativo.setAttribute("aria-selected", "false");
  void ativo.offsetWidth;
  ativo.setAttribute("aria-selected", "true");
}

function ligarRelogio() {
  desligarRelogio();
  if (semMovimento) return;
  const pontos = $("#hero-pontos");
  if (pontos) pontos.classList.remove("pausado");
  reiniciarProgresso();
  relogioCapa = setInterval(() => irParaSlide(slideAtual + 1), SEGUNDOS_CAPA * 1000);
}

function desligarRelogio() {
  if (relogioCapa) clearInterval(relogioCapa);
  relogioCapa = null;
  const pontos = $("#hero-pontos");
  if (pontos) pontos.classList.add("pausado");   // congela a barrinha
}

/* ===================================================================
   Animação: abertura, entrada e revelação ao rolar
   =================================================================== */

const semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let observador = null;

// Abertura: as duas metades do nome se encontram no meio enquanto um anel
// dourado se desenha ao redor; depois o círculo "se abre" (máscara radial)
// e revela o site. Uma vez por sessão.
function iniciarAbertura() {
  const abertura = $("#abertura");
  const raiz = document.documentElement;

  if (semMovimento || raiz.classList.contains("sem-abertura") || !abertura) {
    if (abertura) abertura.remove();
    raiz.classList.remove("abertura-ativa");
    liberarEntrada();
    return;
  }

  if (raiz.classList.contains("via-portfolio")) {
    revelarCardapio(abertura);
    return;
  }
  const ENTRADA = 1500;   // duração da entrada antes de a íris abrir
  const SAIDA = 850;      // duração da íris/dissolvição

  // Espera a fonte do nome (Playfair) para o texto não "pular" no meio da
  // animação — mas com teto curto, senão trava em conexão ruim. A entrada
  // e a saída partem do MESMO instante (o .tocar), então o timing não
  // depende de quando o CSS/fonte terminou de carregar.
  const pronto = Promise.race([
    document.fonts ? document.fonts.ready : Promise.resolve(),
    new Promise((r) => setTimeout(r, 900)),
  ]);

  pronto.then(() => {
    if (!abertura.isConnected) { liberarEntrada(); return; }
    requestAnimationFrame(() => {
      abertura.classList.add("tocar");
      setTimeout(() => {
        abertura.classList.add("saindo");
        raiz.classList.remove("abertura-ativa");
        try { sessionStorage.setItem("caffe54:abertura", "1"); } catch {}
        liberarEntrada();
        setTimeout(() => abertura.remove(), SAIDA);
      }, ENTRADA);
    });
  });
}

function liberarEntrada() {
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      $$("[data-entrada]").forEach((elemento) => elemento.classList.add("entrou"));
    });
  });
}

function revelarNovos() {
  const alvos = document.querySelectorAll("[data-revelar]:not(.revelado)");

  if (semMovimento || !("IntersectionObserver" in window)) {
    alvos.forEach((alvo) => alvo.classList.add("revelado"));
    return;
  }

  if (!observador) {
    observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (!entrada.isIntersecting) return;
          entrada.target.classList.add("revelado");
          observador.unobserve(entrada.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" }
    );
  }

  alvos.forEach((alvo) => {
    const irmaos = alvo.parentElement ? [...alvo.parentElement.children] : [];
    const posicao = irmaos.indexOf(alvo);
    alvo.style.setProperty("--atraso", `${Math.min(Math.max(posicao, 0), 5) * 70}ms`);
    observador.observe(alvo);
  });
}

function trocarCategoria(categoria) {
  filtroAtivo = categoria;
  $$(".filtro").forEach(botao => botao.setAttribute("aria-selected", String(botao.dataset.categoria === categoria)));

  const grade = $("#grade");
  if (semMovimento) {
    montarGrade();
    return;
  }
  grade.classList.add("trocando");
  setTimeout(() => {
    montarGrade();
    grade.classList.remove("trocando");
  }, 200);
}

/* ---------- filtros ---------- */

$("#filtros").addEventListener("click", (evento) => {
  const botao = evento.target.closest(".filtro");
  if (!botao) return;
  trocarCategoria(botao.dataset.categoria);
  const barra = $(".barra-filtros");
  if (barra.getBoundingClientRect().top <= $(".cabecalho").offsetHeight + 1) {
    barra.scrollIntoView({ behavior: semMovimento ? "instant" : "smooth", block: "start" });
  }
});

/* ---------- carrossel ---------- */

$("#hero-anterior").addEventListener("click", () => { irParaSlide(slideAtual - 1); ligarRelogio(); });
$("#hero-proximo").addEventListener("click", () => { irParaSlide(slideAtual + 1); ligarRelogio(); });
$("#hero-pontos").addEventListener("click", (evento) => {
  const ponto = evento.target.closest(".hero-ponto");
  if (!ponto) return;
  irParaSlide(Number(ponto.dataset.ir));
  ligarRelogio();
});
$("#hero").addEventListener("mouseenter", desligarRelogio);
$("#hero").addEventListener("mouseleave", () => { if (slides.length > 1) ligarRelogio(); });
document.addEventListener("visibilitychange", () => {
  if (document.hidden) desligarRelogio();
  else if (slides.length > 1) ligarRelogio();
});

/* ---------- foto ampliada ---------- */

$("#grade").addEventListener("click", (evento) => {
  const foto = evento.target.closest(".cartao-foto");
  if (foto) abrirLupa(foto.dataset.id, foto, evento);
});

// Na capa: clicar no nome/preço do destaque ou na foto emoldurada abre a
// explicação do prato, igual ao card do cardápio.
$("#hero-prato").addEventListener("click", (evento) => {
  abrirLupa(evento.currentTarget.dataset.prato, evento.currentTarget, evento);
});
$("#hero-vitrine").addEventListener("click", (evento) => {
  const botao = evento.target.closest("[data-prato]");
  if (botao) abrirLupa(botao.dataset.prato, botao, evento);
});
$("#lupa-fechar").addEventListener("click", fecharLupa);
$("#lupa").addEventListener("click", (evento) => {
  if (evento.target === $("#lupa")) fecharLupa();
});
// ESC: o padrão fecha na hora — segura e deixa a animação de saída rodar
$("#lupa").addEventListener("cancel", (evento) => {
  evento.preventDefault();
  fecharLupa();
});


// A capa sai assim que a primeira foto e as fontes estão prontas para aparecer.
async function revelarCardapio(abertura) {
  const foto = $(".hero-slide.ativo img");
  await Promise.race([
    Promise.allSettled([foto.decode?.(), document.fonts?.ready]),
    new Promise(resolve => setTimeout(resolve, 2000))
  ]);
  requestAnimationFrame(() => {
    liberarEntrada();
    abertura.classList.add("subindo");
    document.documentElement.classList.remove("abertura-ativa");
    abertura.addEventListener("transitionend", () => abertura.remove(), {once:true});
    setTimeout(() => abertura.remove(), 750);
  });
}

montarCapa();
montarFiltros();
montarGrade();
iniciarAbertura();
