/* ============================================================================
   efeitos.js — entrada, revelações, transições e microinterações.
   Carregado de forma síncrona no <head> para cobrir a tela antes do 1º pintar.
   ============================================================================ */

(function () {
  "use strict";

  var raiz = document.documentElement;
  // Também cobre o botão Voltar em navegadores sem Navigation API.
  window.addEventListener("pageshow", function () {
    try {
      for (const chave of Object.keys(sessionStorage)) {
        if (/^demo-v1:(caffe54|berola|dalami):/.test(chave)) sessionStorage.removeItem(chave);
      }
    } catch { /* Armazenamento bloqueado pelo navegador. */ }
  });
  var menosMovimento = window.matchMedia("(prefers-reduced-motion: reduce)");
  var CHAVE_INTRO = "portfolio:intro-vista";
  var DURACAO_INTRO = 2700;
  var DURACAO_SAIDA = 400;

  raiz.classList.add("exp-js");

  /* ---------------------------------------------------------------- estado */

  function jaViuIntro() {
    try {
      return window.sessionStorage.getItem(CHAVE_INTRO) === "1";
    } catch (erro) {
      return false;
    }
  }

  function registrarIntro() {
    try {
      window.sessionStorage.setItem(CHAVE_INTRO, "1");
    } catch (erro) {
      /* modo privado: a intro simplesmente se repete */
    }
  }

  var animar = !menosMovimento.matches;
  var mostrarIntro = animar && !jaViuIntro();

  /* Cobre a tela imediatamente, antes de qualquer pintura do <body>. */
  if (animar) {
    raiz.classList.add("exp-entrando");
    raiz.classList.add("exp-travado");
  }

  /* ------------------------------------------------------------ utilitários */

  function criar(tag, classe, html) {
    var el = document.createElement(tag);
    if (classe) el.className = classe;
    if (html != null) el.innerHTML = html;
    return el;
  }

  function proximoQuadro(fn) {
    requestAnimationFrame(function () {
      requestAnimationFrame(fn);
    });
  }

  function limitarPorQuadro(fn) {
    var agendado = false;
    return function () {
      if (agendado) return;
      agendado = true;
      requestAnimationFrame(function () {
        agendado = false;
        fn();
      });
    };
  }

  /* ----------------------------------------------------------- tela de entrada */

  function montarIntro() {
    var nome = "CLEYTON RODRIGUES PEDROZA";
    var indiceLetra = 0;
    var letras = nome.split(" ").map(function (palavra) {
      var caracteres = palavra.split("").map(function (letra) {
        return '<span class="intro__letra" style="--i:' + indiceLetra++ + '">' + letra + "</span>";
      }).join("");
      indiceLetra++;
      return '<span class="intro__palavra">' + caracteres + "</span>";
    }).join(" ");

    var intro = criar("div", "intro");
    intro.id = "intro";
    intro.setAttribute("role", "presentation");
    intro.innerHTML =
      '<span class="intro__cortina intro__cortina--topo"></span>' +
      '<span class="intro__cortina intro__cortina--base"></span>' +
      '<div class="intro__conteudo">' +
      '<span class="intro__risco" aria-hidden="true"></span>' +
      '<p class="intro__nome" aria-hidden="true">' + letras + "</p>" +
      '<p class="intro__cargo">' + window.tr('Portfólio · Desenvolvimento de Sistemas') + '</p>' +
      '<div class="intro__barra"><span class="intro__barra-preenchimento"></span></div>' +
      "</div>";

    document.body.appendChild(intro);
    return intro;
  }

  function encerrarIntro(intro, aoTerminar) {
    if (intro.dataset.encerrando === "1") return;
    intro.dataset.encerrando = "1";
    intro.classList.add("intro--saindo");
    raiz.classList.remove("exp-travado");
    registrarIntro();

    window.setTimeout(function () {
      if (intro.parentNode) intro.parentNode.removeChild(intro);
      aoTerminar();
    }, 950);
  }

  /* --------------------------------------------------- revelação ao rolar */

  function iniciarRevelacoes() {
    var cartoes = document.querySelectorAll(".portfolio__item");
    cartoes.forEach(function (cartao, indice) {
      cartao.dataset.reveal = "sobe";
      cartao.style.setProperty("--atraso", indice * 120 + "ms");
    });

    var alvos = document.querySelectorAll(".section, [data-reveal]");
    function revelar(el) {
      el.classList.add("revelado");
      if (el.classList.contains("section")) el.classList.add("visible");
    }

    if (!animar || !("IntersectionObserver" in window)) {
      alvos.forEach(revelar);
      return;
    }

    var observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (!entrada.isIntersecting) return;
        revelar(entrada.target);
        observador.unobserve(entrada.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

    alvos.forEach(function (el) { observador.observe(el); });
  }

  function iniciarVideos() {
    var fundo = document.querySelector(".bg-video");
    var clipe = document.querySelector(".video .Will");
    var pertoDoClipe = false;

    function atualizar() {
      if (fundo) {
        if (document.hidden) fundo.pause();
        else fundo.play().catch(function () {
          // Se a reprodução automática estiver bloqueada, a capa mostra o primeiro quadro.
        });
      }
      if (!clipe || clipe.controls) return;
      if (document.hidden || !pertoDoClipe) {
        clipe.pause();
        return;
      }
      clipe.play().catch(function (erro) {
        if (erro.name !== "AbortError") clipe.controls = true;
      });
    }

    document.addEventListener("visibilitychange", atualizar);
    atualizar();

    // Sem reprodução automática, o visitante ainda pode iniciar o clipe pelos controles.
    if (!clipe || !animar || !("IntersectionObserver" in window)) return;
    clipe.controls = false;
    var observador = new IntersectionObserver(function (entradas) {
      pertoDoClipe = entradas[entradas.length - 1].isIntersecting;
      atualizar();
    }, { rootMargin: "280px 0px" });
    observador.observe(clipe);
  }

  function dispararEntrada() {

    var itens = document.querySelectorAll("[data-entrada]");
    for (var i = 0; i < itens.length; i++) {
      var item = itens[i];
      var passo = parseInt(item.dataset.entrada, 10);
      item.style.setProperty("--atraso", (isNaN(passo) ? i : passo) * 90 + "ms");
      item.classList.add("entrou");
    }

  }

  /* --------------------------------------------------------- barra de progresso */

  function montarProgresso() {
    var barra = criar("div", "progresso-rolagem", "<span></span>");
    document.body.appendChild(barra);
    var preenchimento = barra.firstElementChild;

    var atualizar = limitarPorQuadro(function () {
      var altura = document.documentElement.scrollHeight - window.innerHeight;
      var razao = altura > 0 ? window.scrollY / altura : 0;
      preenchimento.style.transform = "scaleX(" + Math.min(1, Math.max(0, razao)) + ")";
    });

    window.addEventListener("scroll", atualizar, { passive: true });
    window.addEventListener("resize", atualizar);
    atualizar();
  }

  /* ------------------------------------------------------------ voltar ao topo */

  function montarAoTopo() {
    var botao = criar("button", "ao-topo", "&#8593;");
    botao.type = "button";
    botao.setAttribute("aria-label", window.tr("Voltar ao topo"));
    document.body.appendChild(botao);

    botao.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: animar ? "smooth" : "auto" });
    });

    var atualizar = limitarPorQuadro(function () {
      botao.classList.toggle("visivel", window.scrollY > 520);
    });

    window.addEventListener("scroll", atualizar, { passive: true });
    atualizar();
  }

  /* -------------------------------------------------------- brilho do ponteiro */

  var SELETORES_BRILHO = ".portfolio__item, .section__content, .split__column";

  function aplicarBrilho(escopo) {
    if (!animar || !window.matchMedia("(hover: hover)").matches) return;

    var cartoes = escopo.querySelectorAll(SELETORES_BRILHO);
    for (var i = 0; i < cartoes.length; i++) {
      var cartao = cartoes[i];
      if (cartao.dataset.brilho === "1") continue;
      cartao.dataset.brilho = "1";
      cartao.classList.add("tem-brilho");
      cartao.appendChild(criar("span", "brilho-cartao"));
      cartao.addEventListener("pointermove", moverBrilho);
    }
  }

  function moverBrilho(evento) {
    var caixa = this.getBoundingClientRect();
    this.style.setProperty("--mx", ((evento.clientX - caixa.left) / caixa.width) * 100 + "%");
    this.style.setProperty("--my", ((evento.clientY - caixa.top) / caixa.height) * 100 + "%");
  }

/* Texto animado da apresentação */

  function iniciarRotadores() {
    var alvos = document.querySelectorAll("[data-rotador]");

    for (var i = 0; i < alvos.length; i++) {
      (function (el) {
        var frases;
        try {
          frases = JSON.parse(el.dataset.rotador);
        } catch (erro) {
          return;
        }
        if (!Array.isArray(frases) || !frases.length) return;

        if (!animar) {
          el.textContent = frases[0];
          return;
        }

        var indice = 0;
        var posicao = 0;
        var apagando = false;

        (function ciclo() {
          var frase = frases[indice];
          posicao += apagando ? -1 : 1;
          el.textContent = frase.slice(0, posicao);

          var espera = apagando ? 38 : 62;

          if (!apagando && posicao === frase.length) {
            apagando = true;
            espera = 1900;
          } else if (apagando && posicao === 0) {
            apagando = false;
            indice = (indice + 1) % frases.length;
            espera = 320;
          }

          window.setTimeout(ciclo, espera);
        })();
      })(alvos[i]);
    }
  }

  /* ------------------------------------------------------ transição entre páginas */

  function ehLinkInterno(elo) {
    if (!elo || !elo.href) return false;
    if (elo.target && elo.target !== "_self") return false;
    if (elo.hasAttribute("download")) return false;

    var href = elo.getAttribute("href") || "";
    if (!href || href.charAt(0) === "#") return false;
    if (/^(mailto:|tel:|javascript:)/i.test(href)) return false;
    if (elo.origin !== location.origin) return false;
    if (elo.pathname === location.pathname && elo.hash) return false;

    return true;
  }

  function montarTransicao() {
    var galeria = document.getElementById("galeria-projetos");
    var ripple = galeria && new Audio("assets/sons/ripple.wav");

    document.addEventListener("click", function (evento) {
      if (evento.defaultPrevented) return;
      if (evento.button !== 0 || evento.metaKey || evento.ctrlKey || evento.shiftKey || evento.altKey) return;

      var elo = evento.target.closest ? evento.target.closest("a") : null;
      if (!ehLinkInterno(elo)) return;

      var som = elo.closest(".portfolio-nav")?.querySelector("[data-nav-sound]");
      if (elo.matches(".chamada-evolucao") || (galeria?.contains(elo) && elo.hasAttribute("data-projeto"))) {
        som = elo.matches(".chamada-evolucao")
          ? document.querySelector("[data-nav-sound]") || new Audio("assets/sons/daylight.wav")
          : ripple;
        som.currentTime = 0;
        som.play().catch(function () { /* A navegação continua sem áudio. */ });
      }
      if (!animar && !som) return;

      evento.preventDefault();
      if (animar) raiz.classList.add("exp-saindo");
      // A saída e o áudio começam juntos. Limite a espera se o áudio travar.
      var inicio = performance.now();
      window.setTimeout(function () {
        function navegar() {
          window.clearTimeout(limite);
          som?.removeEventListener("ended", navegar);
          window.location.href = elo.href;
        }
        if (!som || som.paused || som.ended) return navegar();
        var limite = window.setTimeout(navegar, Math.max(0, 1300 - (performance.now() - inicio)));
        som.addEventListener("ended", navegar);
      }, animar ? DURACAO_SAIDA : 0);
    });
  }

  /* -------------------------------------------------------------------- início */

  function iniciar() {
    montarProgresso();
    montarAoTopo();

    aplicarBrilho(document);
    iniciarVideos();
    montarTransicao();
    iniciarRevelacoes();

    if (mostrarIntro) {
      var intro = montarIntro();
      proximoQuadro(function () {
        raiz.classList.remove("exp-entrando");
      });

      var finalizar = function () {
        document.removeEventListener("keydown", porTecla);
        encerrarIntro(intro, dispararEntrada);
      };

      var cronometro = window.setTimeout(finalizar, DURACAO_INTRO);
      var porTecla = function (evento) {
        if (evento.key === "Escape" || evento.key === "Enter" || evento.key === " ") antecipar();
      };
      var antecipar = function () {
        window.clearTimeout(cronometro);
        finalizar();
      };

      intro.addEventListener("click", antecipar);
      document.addEventListener("keydown", porTecla);
    } else {
      raiz.classList.remove("exp-travado");
      proximoQuadro(function () {
        raiz.classList.remove("exp-entrando");
        dispararEntrada();
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }

  /* Volta pelo histórico: nunca deixar a cortina presa cobrindo a página. */
  window.addEventListener("pageshow", function (evento) {
    raiz.classList.remove("exp-saindo");
    if (evento.persisted) {
      raiz.classList.remove("exp-entrando", "exp-travado");
    }
  });
})();
