import { useReducedMotion } from 'motion/react';
import LogoLoop from './LogoLoop';
import './Tecnologias.css';

// Ícones locais do Simple Icons v15.
const logos = [
  ['html5', 'HTML5', 'https://html.spec.whatwg.org/'],
  ['css', 'CSS', 'https://www.w3.org/Style/CSS/'],
  ['javascript', 'JavaScript', 'https://tc39.es/ecma262/'],
  ['react', 'React', 'https://pt-br.react.dev/'],
  ['vite', 'Vite', 'https://vite.dev/'],
  ['nodedotjs', 'Node.js', 'https://nodejs.org/pt-br'],
  ['express', 'Express', 'https://expressjs.com/pt-br/'],
  ['postgresql', 'PostgreSQL', 'https://www.postgresql.org/'],
  ['git', 'Git', 'https://git-scm.com/'],
  ['github', 'GitHub', 'https://github.com/'],
  ['npm', 'npm', 'https://www.npmjs.com/']
].map(([id, title, href]) => ({
  href, src: `assets/imagens/tecnologias/${id}.svg`, title, alt: title, loading: 'eager', width: 40, height: 40
}));

export default function Tecnologias() {
  const reduced = useReducedMotion();
  return (
    <>
      <h3 className="eyebrow tecnologias__topo">{window.tr("Tecnologias que uso")}</h3>
      {reduced ? (
        <ul className="tecnologias__lista">
          {logos.map(({ src, title, href }) => (
            <li key={title}>
              <a href={href} target="_blank" rel="noopener noreferrer">
                <img src={src} width="40" height="40" alt="" />{title}
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <LogoLoop logos={logos} speed={48} hoverSpeed={0} gap={58}
          logoHeight={40} labels="below" scaleOnHover fadeOutWidth={0.06}
          ariaLabel={window.tr("Tecnologias que uso")} />
      )}
    </>
  );
}
