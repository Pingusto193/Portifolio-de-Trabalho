// Dados públicos de exemplo de Pingusto193/Dalami_Cafeteria, prisma/seed.ts (89753f5).
const doces = [
  { id: 'torta-brigadeiro', nome: 'Torta de brigadeiro', descricao: 'Brigadeiro cremoso sobre base crocante.', preco: 16, promocao: 13.5 },
  { id: 'bolo-morango', nome: 'Fatia de bolo de morango', descricao: 'Creme, morango fresco e merengue maçaricado.', preco: 15 },
  { id: 'docinhos', nome: 'Brigadeiro gourmet', descricao: 'Unidade. Nove sabores no balcão todo dia.', preco: 6 },
  { id: 'bolo-chocolate', nome: 'Fatia de bolo de chocolate', descricao: 'Massa úmida de chocolate com recheio cremoso e cereja.', preco: 14 }
];

const real = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const controles = document.querySelector('#controles');
const foto = document.querySelector('#foto');
const vitrine = document.querySelector('#vitrine');

function preco(doce) {
  const anterior = doce.promocao ? `<s>${real.format(doce.preco)}</s> ` : '';
  return `<strong>${anterior}${real.format(doce.promocao ?? doce.preco)}</strong>`;
}

function destacar(doce) {
  foto.src = doce.id + '.jpeg';
  foto.alt = doce.nome;
  document.querySelector('#detalhes').innerHTML = `
    <h1>${doce.nome}</h1>
    <p>${doce.descricao}</p>
    <div class="acao">${preco(doce)}<a href="#${doce.id}">Ver no cardápio</a></div>`;
  for (const botao of controles.children) {
    botao.setAttribute('aria-pressed', String(botao.value === doce.id));
  }
}

for (const doce of doces) {
  const botao = document.createElement('button');
  botao.value = doce.id;
  botao.setAttribute('aria-label', doce.nome);
  botao.addEventListener('click', () => destacar(doce));
  controles.append(botao);
  vitrine.insertAdjacentHTML('beforeend', `
    <article id="${doce.id}" tabindex="-1">
      <img src="${doce.id}.jpeg" alt="" loading="lazy">
      <h3>${doce.nome}</h3>
      <p>${doce.descricao}</p>
      ${preco(doce)}
    </article>`);
}
destacar(doces[0]);
