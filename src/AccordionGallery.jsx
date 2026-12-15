// React Bits · AccordionGallery adaptado para transições CSS e links diretos.
import { useRef, useState } from 'react';
import './AccordionGallery.css';

export default function AccordionGallery({
  items, defaultIndex = 0, expandRatio = 0.52, duration = 0.6,
  tilt = 8, parallax = 0.5, gap = 12, radius = 18
}) {
  const [active, setActive] = useState(defaultIndex);
  const panels = useRef([]);
  const ratio = Math.min(0.9, Math.max(0.2, expandRatio));
  const grow = items.length > 1 ? ratio * (items.length - 1) / (1 - ratio) : 1;

  function moveFocus(event, index) {
    const steps = { ArrowLeft: -1, ArrowUp: -1, ArrowDown: 1, ArrowRight: 1 };
    const step = steps[event.key];
    if (!step) return;
    event.preventDefault();
    panels.current[(index + step + items.length) % items.length].focus();
  }

  return (
    <nav className="accordion-gallery" aria-label={window.tr("Detalhes dos projetos")}
      style={{
        '--ag-duration': duration + 's',
        '--ag-gap': gap + 'px',
        '--ag-radius': radius + 'px',
        '--ag-media-size': `calc((100cqw - ${gap * (items.length - 1)}px) * ${ratio})`
      }}>
      {items.map((item, i) => {
        const side = Math.sign(active - i);
        return (
          <a key={item.id} href={item.link} data-projeto={item.id}
            ref={el => { panels.current[i] = el; }}
            className={i === active ? 'ag-panel ag-panel--active' : 'ag-panel'}
            style={{
              flexGrow: i === active ? grow : 1,
              '--ag-angle': side * tilt + 'deg',
              '--ag-drift': side * parallax * 6 + '%'
            }}
            onPointerEnter={event => {
              if (event.pointerType === 'mouse') setActive(i);
            }}
            onFocus={() => setActive(i)}
            onKeyDown={event => moveFocus(event, i)}>
            <span className="ag-panel__frame">
              <span className="ag-panel__media">
                <img src={item.image} alt="" draggable="false" />
              </span>
              <span className="ag-panel__overlay" />
            </span>
            <span className="ag-panel__label">
              <span className="ag-panel__bar" />
              <span className="ag-panel__text">{item.label}</span>
              <span className="ag-panel__arrow" aria-hidden="true">→</span>
            </span>
          </a>
        );
      })}
    </nav>
  );
}
