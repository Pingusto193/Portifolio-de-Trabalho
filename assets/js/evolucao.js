(() => {
  'use strict';

  // O HTML é também a fonte dos dados. Sem este script, a leitura segue em ordem.
  const datas = document.querySelector('.datas');
  const palco = document.querySelector('.palco');
  const modelo = document.querySelector('#janela').content.firstElementChild;
  const galeria = [];
  const meses = new Intl.DateTimeFormat(document.documentElement.lang, { month: 'short', timeZone: 'UTC' });
  const dataCompleta = new Intl.DateTimeFormat(document.documentElement.lang, { dateStyle: 'long', timeZone: 'UTC' });

  function formatarData(data) {
    return data.length === 4 ? data : dataCompleta.format(new Date(data));
  }

  function rotuloDaEtapa(periodo) {
    const data = periodo.dateTime;
    if (data.length === 4) return [periodo.dataset.rotulo, data].filter(Boolean).join(' ');
    const mes = meses.format(new Date(data)).replace('.', '');
    return mes[0].toUpperCase() + mes.slice(1) + ' ' + data.slice(0, 4);
  }

  const etapas = Array.from(document.querySelectorAll('.capitulos article'), (artigo, indice) => {
    const periodo = artigo.querySelector('time');
    const data = periodo.dateTime;
    const video = artigo.querySelector('video');
    const rotulo = rotuloDaEtapa(periodo);
    const tela = {
      data, titulo: artigo.querySelector('h2').textContent,
      src: video.poster, alt: video.dataset.alt
    };
    galeria.push(tela);
    artigo.querySelectorAll('.extra').forEach(link => {
      const extra = {
        data: link.dataset.data || data, titulo: link.dataset.titulo,
        src: link.href, alt: link.dataset.alt
      };
      galeria.push(extra);
      link.setAttribute('aria-haspopup', 'dialog');
      link.addEventListener('click', evento => {
        if (evento.ctrlKey || evento.metaKey || evento.shiftKey) return;
        evento.preventDefault();
        abrirImagem(extra, link);
      });
    });

    const atalho = document.createElement('a');
    atalho.textContent = rotulo.replace(' ', '\n');
    atalho.href = '#' + artigo.id;
    atalho.setAttribute('aria-label', rotulo + ' · ' + tela.titulo);
    datas.append(atalho);

    const janela = criarJanela(tela, video);
    return { artigo, atalho, janela, video, indice };
  });

  function criarJanela(tela, video) {
    const janela = modelo.cloneNode(true);
    const botao = janela.querySelector('.barra');
    botao.querySelector('span').textContent = formatarData(tela.data);
    botao.setAttribute('aria-label', window.tr('Ampliar captura de') + ' ' + tela.titulo);
    botao.addEventListener('click', () => abrirImagem(tela, botao));
    video.replaceWith(janela);
    janela.append(video);
    return janela;
  }

  const ultima = etapas.at(-1);
  galeria.sort((a, b) => a.data.localeCompare(b.data));

  // Cada captura tem uma só janela. Em telas menores, ela acompanha seu artigo.
  const amplo = matchMedia('(min-width: 980px) and (min-height: 640px)');
  const movimentoReduzido = matchMedia('(prefers-reduced-motion: reduce)');
  const dialogo = document.querySelector('#visualizador');
  const visiveis = new Set();
  let videoAtivo;

  function atualizarVideos() {
    // No palco, inclusive as janelas transparentes ocupam a área visível.
    const proximo = etapas.find(({ video, janela }) =>
      !janela.inert && visiveis.has(video)
    )?.video;
    const ativo = document.hidden || dialogo.open ? null : proximo;
    if (ativo === videoAtivo) return;
    videoAtivo?.pause();
    videoAtivo = ativo;
    if (ativo && !movimentoReduzido.matches) {
      ativo.play().catch(() => {
        // Os controles continuam disponíveis se o navegador bloquear a reprodução.
      });
    }
  }

  document.addEventListener('visibilitychange', atualizarVideos);
  movimentoReduzido.addEventListener('change', () => {
    if (movimentoReduzido.matches) videoAtivo?.pause();
    else {
      videoAtivo = null;
      atualizarVideos();
    }
  });
  let atual = -1;
  let quadro;
  let centros = [];

  function acompanhar() {
    quadro = null;
    document.body.classList.toggle("em-etapas", datas.getBoundingClientRect().top < 74);
    const leitura = window.scrollY + (window.innerHeight + datas.offsetHeight) / 2;
    let posicao = 0;
    for (let i = 1; i < centros.length; i++) {
      if (leitura <= centros[i - 1]) break;
      posicao = i - 1 + Math.min(1, (leitura - centros[i - 1]) / (centros[i] - centros[i - 1]));
    }
    datas.style.setProperty('--progresso', posicao / ultima.indice);
    const novo = Math.round(posicao);
    if (novo === atual) return;
    atual = novo;
    for (const { atalho, janela, indice } of etapas) {
      if (atual === indice) atalho.setAttribute('aria-current', 'step');
      else atalho.removeAttribute('aria-current');
      janela.inert = amplo.matches && atual !== indice;
    }
    atualizarVideos();
  }

  function medir() {
    centros = etapas.map(({ artigo }) => {
      const caixa = artigo.getBoundingClientRect();
      return window.scrollY + caixa.top + caixa.height / 2;
    });
    acompanhar();
  }

  function distribuir() {
    for (const { artigo, janela } of etapas) (amplo.matches ? palco : artigo).append(janela);
    atual = -1;
    medir();
  }

  datas.style.setProperty('--etapas', etapas.length);
  datas.hidden = false;
  distribuir();
  amplo.addEventListener('change', distribuir);
  window.addEventListener('scroll', () => {
    if (!quadro) quadro = requestAnimationFrame(acompanhar);
  }, { passive: true });
  window.addEventListener('resize', medir);
  if ('ResizeObserver' in window) {
    const observador = new ResizeObserver(medir);
    observador.observe(document.querySelector('.abertura'));
    observador.observe(document.querySelector('.capitulos'));
  }
  document.fonts.ready.then(medir);

  const slides = dialogo.querySelector('.slides');
  const foto = slides.querySelector('img');
  const titulo = dialogo.querySelector('#nome-tela');
  const data = dialogo.querySelector('#data-tela');
  const zoom = dialogo.querySelector('.zoom');
  const visor = slides.querySelector('.visor');
  const [anterior, proxima] = slides.querySelectorAll('button');
  let indiceFoto;
  let origem;

  function aproximar(ativo) {
    zoom.setAttribute('aria-pressed', ativo);
    dialogo.classList.toggle('aproximado', ativo);
    visor.tabIndex = ativo ? 0 : -1;
    visor.scrollLeft = (visor.scrollWidth - visor.clientWidth) / 2;
    visor.scrollTop = (visor.scrollHeight - visor.clientHeight) / 2;
  }
  zoom.addEventListener('click', () => aproximar(!dialogo.classList.contains('aproximado')));

  function mostrar(indice) {
    aproximar(false);
    indiceFoto = (indice + galeria.length) % galeria.length;
    const tela = galeria[indiceFoto];
    titulo.textContent = tela.titulo;
    data.textContent = formatarData(tela.data);
    foto.src = tela.src;
    foto.alt = tela.alt;
    slides.querySelector('footer span').textContent = (indiceFoto + 1) + ' / ' + galeria.length;
  }

  function abrirImagem(tela, disparador) {
    origem = disparador;
    mostrar(galeria.indexOf(tela));
    dialogo.showModal();
    atualizarVideos();
  }

  dialogo.querySelector('.fechar').addEventListener('click', () => dialogo.close());
  dialogo.addEventListener('click', evento => {
    if (evento.target !== dialogo) return;
    const { left, top, right, bottom } = dialogo.getBoundingClientRect();
    if (evento.clientX < left || evento.clientX > right ||
        evento.clientY < top || evento.clientY > bottom) dialogo.close();
  });
  dialogo.addEventListener('close', () => {
    origem.focus({ preventScroll: true });
    atualizarVideos();
  });
  anterior.addEventListener('click', () => mostrar(indiceFoto - 1));
  proxima.addEventListener('click', () => mostrar(indiceFoto + 1));
  dialogo.addEventListener('keydown', evento => {
    if (evento.target === visor) return;
    if (evento.key === 'ArrowLeft') mostrar(indiceFoto - 1);
    if (evento.key === 'ArrowRight') mostrar(indiceFoto + 1);
  });

  let inicio;
  foto.addEventListener('touchstart', evento => {
    inicio = evento.touches.length === 1 && !dialogo.classList.contains('aproximado')
      ? evento.touches[0] : null;
  }, { passive: true });
  foto.addEventListener('touchend', evento => {
    if (!inicio) return;
    const dx = evento.changedTouches[0].clientX - inicio.clientX;
    const dy = evento.changedTouches[0].clientY - inicio.clientY;
    inicio = null;
    if (Math.abs(dx) > Math.max(44, Math.abs(dy) * 1.5)) mostrar(indiceFoto - Math.sign(dx));
  });

  if ('IntersectionObserver' in window) {
    const observarVideos = new IntersectionObserver(entradas => {
      for (const entrada of entradas) {
        if (entrada.intersectionRatio >= 0.45) visiveis.add(entrada.target);
        else visiveis.delete(entrada.target);
      }
      atualizarVideos();
    }, { threshold: 0.45 });
    for (const { video } of etapas) observarVideos.observe(video);
  }
})();
