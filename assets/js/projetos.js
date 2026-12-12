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

    evento.preventDefault();
    if (capa) return;
    const destino = evento.currentTarget.href;
    const { top, left, width, height } = previa.getBoundingClientRect();
    const foto = imagem.cloneNode();
    capa = document.createElement("div");
    capa.className = "capa-cardapio";
    capa.setAttribute("aria-hidden", "true");
    capa.append(document.getElementById("caffe54").textContent, foto);
    document.body.append(capa);

    // A foto parte da sua posição real, inclusive depois de rolar a página.
    const opcoes = { duration: 720, fill: "forwards" };
    try {
      const expansao = capa.animate([
        { top: top + "px", left: left + "px", width: width + "px", height: height + "px",
          borderRadius: getComputedStyle(previa).borderRadius },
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
    link.addEventListener("focus", antecipar, { once: true });
    link.addEventListener("click", abrir);
  }
  window.addEventListener("pageshow", limpar);
})();
