(() => {
  const reduzirMovimento = matchMedia("(prefers-reduced-motion: reduce)");
  const crest = new Audio("assets/sons/crest.wav");
  let abrindo = false;
  let capa;
  const antecipados = new Set();

  function antecipar(evento) {
    const destino = evento.currentTarget.closest(".portfolio__hero").querySelector(".projeto__previa").href;
    if (antecipados.has(destino) || navigator.connection?.saveData) return;
    antecipados.add(destino);
    const pagina = document.createElement("link");
    pagina.rel = "prefetch";
    pagina.href = destino;
    document.head.append(pagina);
  }

  function limpar() {
    abrindo = false;
    capa?.remove();
    capa = null;
  }

  function tocarCrest() {
    crest.currentTime = 0;
    return new Promise(resolve => {
      const limite = setTimeout(finalizar, 1900);
      function finalizar() {
        clearTimeout(limite);
        crest.removeEventListener("ended", finalizar);
        resolve();
      }
      crest.addEventListener("ended", finalizar);
      crest.play().catch(finalizar);
    });
  }

  async function abrir(evento) {
    if (evento.defaultPrevented || evento.button !== 0 || evento.ctrlKey || evento.metaKey ||
        evento.shiftKey || evento.altKey) return;

    const origem = evento.target.closest("a");
    if (!origem) return;
    evento.preventDefault();
    if (abrindo) return;
    abrindo = true;
    const destino = origem.href;
    const som = tocarCrest();
    try {
      await Promise.all([som, ampliar(origem)]);
    } finally {
      location.assign(destino);
      window.setTimeout(limpar, 6000);
    }
  }

  async function ampliar(origem) {
    const projeto = origem.closest(".portfolio__hero");
    const imagem = projeto.querySelector(".projeto__previa img");
    if (reduzirMovimento.matches || !imagem.animate || !imagem.naturalWidth) return;
    const { top, left, width, height } = origem.getBoundingClientRect();
    const foto = imagem.cloneNode();
    foto.loading = "eager";
    capa = document.createElement("div");
    capa.className = "capa-cardapio";
    capa.setAttribute("aria-hidden", "true");
    capa.append(projeto.querySelector("[data-tech-text]").dataset.techText, foto);
    document.body.append(capa);

    // O retângulo já inclui o deslocamento magnético no instante do clique.
    const opcoes = { duration: 720, fill: "forwards" };
    const expansao = capa.animate([
      { top: top + "px", left: left + "px", width: width + "px", height: height + "px",
        borderRadius: getComputedStyle(origem).borderRadius },
      { top: "0px", left: "0px", width: "100%", height: "100%", borderRadius: "0px" }
    ], { ...opcoes, easing: "cubic-bezier(.65, 0, .18, 1)" });
    const transicao = foto.animate([
      { opacity: 1 }, { opacity: 1, offset: .55 }, { opacity: 0 }
    ], opcoes);
    await Promise.all([expansao.finished, transicao.finished]);
  }

  for (const link of document.querySelectorAll("[data-cardapio]")) {
    link.addEventListener("pointerenter", antecipar, { once: true });
    link.addEventListener("focusin", antecipar, { once: true });
    link.addEventListener("click", abrir);
  }
  document.addEventListener("click", evento => {
    if (evento.target.closest('.portfolio__hero a[target="_blank"]') && !evento.defaultPrevented) tocarCrest();
  });
  window.addEventListener("pageshow", limpar);
})();
