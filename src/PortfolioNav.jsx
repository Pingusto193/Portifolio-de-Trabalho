import { useEffect, useRef, useState } from 'react';
import PillNav from './PillNav';
import './PortfolioNav.css';

const navStyle = {
  '--pn-h': 'var(--nav-height)',
  '--pn-pad': 'var(--nav-pad)',
  '--pn-inner': 'calc(var(--nav-height) - 2 * var(--nav-pad))',
  '--pn-font': 'clamp(15px, 1.14vw, 20px)',
  '--pn-x': 'clamp(16px, 1.6vw, 32px)',
  '--pn-surface': 'var(--card-bg)',
  '--pn-blur': 'var(--glass-blur)',
  '--pn-edge': 'var(--border)',
  '--pn-strong': 'var(--acento)',
  '--pn-tile': 'linear-gradient(160deg, #303030, #181818)',
  '--pn-pill': 'linear-gradient(120deg, var(--acento), var(--acento-2))',
  '--pn-pill-ink': '#080808'
};

export default function PortfolioNav({ items }) {
  const [open, setOpen] = useState(false);
  const root = useRef(null);
  const button = useRef(null);
  const openingSound = useRef(null);
  const closingSound = useRef(null);
  const linkSound = useRef(null);

  function play(sound) {
    sound.currentTime = 0;
    sound.play().catch(() => {}); // O menu funciona mesmo com áudio bloqueado.
  }

  function toggleMenu() {
    setOpen(!open);
    play(open ? closingSound.current : openingSound.current);
  }

  function selectLink() {
    setOpen(false);
    play(linkSound.current);
  }

  useEffect(() => {
    if (!open) return;
    const outside = event => {
      if (!root.current.contains(event.target)) setOpen(false);
    };
    const escape = event => {
      if (event.key !== 'Escape') return;
      button.current.focus();
      setOpen(false);
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);

  return (
    <div className="portfolio-nav" ref={root}>
      <button type="button" ref={button} aria-expanded={open} aria-controls="nav-links"
        aria-label={window.tr(open ? 'Fechar menu' : 'Abrir menu')} onClick={toggleMenu}>
        <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor"
          strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <path d="M4 9h16" />
          <path d="M4 15h16" />
        </svg>
      </button>
<div className="idiomas" role="group" aria-label={window.tr('Idioma')}>
        <button type="button" lang="pt-BR" aria-pressed={document.documentElement.lang === 'pt-BR'} onClick={() => window.escolherIdioma('pt-BR')}>PT-BR</button>
        <span aria-hidden="true">/</span>
        <button type="button" lang="en" aria-pressed={document.documentElement.lang === 'en'} onClick={() => window.escolherIdioma('en')}>EN</button>
      </div>

      <audio ref={openingSound} src="assets/sons/bead.wav" preload="auto" />
      <audio ref={closingSound} src="assets/sons/marble.wav" preload="auto" />
      <audio ref={linkSound} data-nav-sound src="assets/sons/daylight.wav" preload="auto" />
      <div id="nav-links" inert={!open}>
        <PillNav items={items} style={navStyle} ariaLabel={window.tr("Navegação principal")} collapse="never"
          intro={false} defaultActiveIndex={-1} indicator="none" hoverEffect="fill"
          onItemClick={selectLink} />
      </div>
    </div>
  );
}
