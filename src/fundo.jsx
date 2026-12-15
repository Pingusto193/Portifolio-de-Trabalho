import { createElement } from 'react';
import { createRoot } from 'react-dom/client';
import LineWaves from './LineWaves';
import RotatingText from './RotatingText';
import { useReducedMotion } from 'motion/react';
import TechText from './TechText';
import StrokeText from './StrokeText';
import Magnet from './Magnet';
import PortfolioNav from './PortfolioNav';
import Tecnologias from './Tecnologias';
import AccordionGallery from './AccordionGallery';

const gallery = document.getElementById('galeria-projetos');
if (gallery) {
  const items = Array.from(gallery.querySelectorAll('a'), link => ({
    id: link.dataset.projeto,
    label: link.textContent.trim(),
    image: link.querySelector('img').getAttribute('src'),
    link: link.getAttribute('href')
  }));
  const selected = items.findIndex(item => item.id === location.hash.slice(1));
  createRoot(gallery).render(createElement(AccordionGallery, {
    items,
    defaultIndex: Math.max(0, selected)
  }));
}

const tecnologias = document.getElementById('tecnologias');
if (tecnologias) createRoot(tecnologias).render(createElement(Tecnologias));

const header = document.querySelector('.top-bar');
if (header) {
  // Os links do HTML também funcionam sem JavaScript.
  const items = Array.from(header.querySelectorAll('a:not([aria-current])'), link => ({
    href: link.getAttribute('href'),
    label: link.textContent
  }));
  createRoot(header).render(createElement(PortfolioNav, { items }));
}

const container = document.getElementById('fundo-ondas');
if (container) {
  createRoot(container).render(createElement(LineWaves, {
    color1: '#ffffff',
    color2: '#ffffff',
    color3: '#ffffff',
    speed: 0.3,
    lineCount: 68,
    lineWidth: 0.8,
    highlight: 0.89,
    warpIntensity: 1,
    rotation: -33,
    enableMouseInteraction: true,
    glow: 0.25,
    mouseInfluence: 3
  }));
}

function FocoRotativo() {
  const reduzirMovimento = useReducedMotion();
  return createElement(RotatingText, {
    texts: ['Desenvolvimento de Sistemas', 'Programação Web', 'Internet das Coisas'].map(window.tr),
    effect: 'blur',
    direction: 'down',
    highlight: false,
    animatePresenceMode: 'sync',
    staggerFrom: 'last',
    staggerDuration: 0.025,
    rotationInterval: 2800,
    pauseOnHover: true,
    auto: !reduzirMovimento,
    mainClassName: 'foco-rotativo',
    splitLevelClassName: 'foco-rotativo__palavra'
  });
}

const foco = document.getElementById('foco-rotativo');
if (foco) createRoot(foco).render(createElement(FocoRotativo));

const titulos = document.querySelectorAll('.pagina-evolucao .capitulos .relato h2');
if (titulos.length && 'IntersectionObserver' in window && 'ResizeObserver' in window) {
  document.fonts.ready.then(() => {
    titulos.forEach(titulo => {
      createRoot(titulo).render(createElement(StrokeText, {
        text: titulo.textContent.trim(),
        strokeColor: '#6a6674',
        strokeWidth: 1.1,
        drawDuration: 0.92,
        fillDelay: 0.08,
        stagger: 0.026
      }));
    });
  });
}

document.querySelectorAll('[data-tech-text]').forEach(container => {
  const text = container.dataset.techText || container.textContent.trim();
  container.textContent = '';
  const isProjectTitle = container.closest('.portfolio__heading');
  createRoot(container).render(createElement(TechText, {
    text,
    fontWeight: 700,
    fontSize: isProjectTitle ? 88 : 72,
    align: 'left',
    color: 'currentColor',
    accentColor: '#ffffff',
    reveal: 'area',
    dashLength: 4,
    dashGap: 2,
    specks: 0,
    intro: 'type',
    introDuration: 1.2,
    clickKick: true,
    bounce: isProjectTitle ? 0.72 : 0.4,
    guides: false,
    reach: 180,
    softness: 0.85,
    lineStyle: 'solid',
    strokeWidth: 1,
    labels: false,
    className: 'titulo-tech'
  }));
});

document.querySelectorAll('[data-magnet-link]').forEach(slot => {
  const link = slot.querySelector('a');
  if (!link) return;
  const props = {
    href: link.getAttribute('href'),
    className: link.className,
    target: link.getAttribute('target') || undefined,
    rel: link.getAttribute('rel') || undefined
  };
  const content = link.innerHTML;
  slot.textContent = '';
  createRoot(slot).render(createElement(Magnet, {
    padding: 90,
    magnetStrength: 2,
    maxOffset: 7,
    tilt: 2,
    scale: 1.03,
    wrapperClassName: 'magnet-link-wrapper'
  }, createElement('a', { ...props, dangerouslySetInnerHTML: { __html: content } })));
});
