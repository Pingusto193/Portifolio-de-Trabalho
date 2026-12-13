(() => {
  const previa = document.querySelector(".projeto__previa");
  const imagem = previa.querySelector("img");
  const reduzirMovimento = matchMedia("(prefers-reduced-motion: reduce)");
  let capa;
  let antecipado = false;

  function antecipar() {
    if (antecipado || navigator.connection?.saveData) return;
    antecipado = true;
    const pagina = document.createElement("link");
    pagina.rel = "prefetch";
    pagina.href = previa.href;
    document.head.append(pagina);
  }

  function limpar() {
    capa?.remove();
    capa = null;
  }

  async function abrir(evento) {
    if (evento.defaultPrevented || evento.button !== 0 || evento.ctrlKey || evento.metaKey ||
        evento.shiftKey || evento.altKey || reduzirMovimento.matches || !imagem.animate ||
        !imagem.naturalWidth) return;

    const origem = evento.target.closest("a");
    if (!origem) return;
    evento.preventDefault();
    if (capa) return;
    const destino = origem.href;
    const { top, left, width, height } = origem.getBoundingClientRect();
    const foto = imagem.cloneNode();
    capa = document.createElement("div");
    capa.className = "capa-cardapio";
    capa.setAttribute("aria-hidden", "true");
    capa.append(document.getElementById("caffe54").textContent, foto);
    document.body.append(capa);

    // O retângulo já inclui o deslocamento magnético no instante do clique.
    const opcoes = { duration: 720, fill: "forwards" };
    try {
      const expansao = capa.animate([
        { top: top + "px", left: left + "px", width: width + "px", height: height + "px",
          borderRadius: getComputedStyle(origem).borderRadius },
        { top: "0px", left: "0px", width: "100%", height: "100%", borderRadius: "0px" }
      ], { ...opcoes, easing: "cubic-bezier(.65, 0, .18, 1)" });
      const transicao = foto.animate([
        { opacity: 1 }, { opacity: 1, offset: .55 }, { opacity: 0 }
      ], opcoes);
      await Promise.all([expansao.finished, transicao.finished]);
    } finally {
      // A outra página retira a capa após decodificar a foto de destaque.
      location.assign(destino);
      window.setTimeout(limpar, 6000);
    }
  }

  for (const link of document.querySelectorAll("[data-cardapio]")) {
    link.addEventListener("pointerenter", antecipar, { once: true });
    link.addEventListener("focusin", antecipar, { once: true });
    link.addEventListener("click", abrir);
  }
  window.addEventListener("pageshow", limpar);
})();
