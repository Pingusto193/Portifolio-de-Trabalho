// React Bits · StrokeText, adaptado para títulos com quebra de linha responsiva.
import React, { useId, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import './StrokeText.css';

// O texto HTML determina as quebras, inclusive as feitas por text-wrap: balance.
function measureLines(source) {
  const node = source.firstChild;
  const origin = source.getBoundingClientRect();
  const range = document.createRange();
  const lines = [];

  for (const word of node.textContent.matchAll(/\S+/gu)) {
    range.setStart(node, word.index);
    range.setEnd(node, word.index + word[0].length);
    const rect = range.getBoundingClientRect();
    const y = rect.top - origin.top;
    const line = lines.at(-1);
    if (line && Math.abs(line.y - y) < 1) {
      line.text += ' ' + word[0];
      line.width = rect.right - origin.left - line.x;
    } else {
      lines.push({ text: word[0], x: rect.left - origin.left, y, width: rect.width });
    }
  }
  return lines;
}

export default function StrokeText({
  text,
  strokeColor = '#6a6674',
  fillColor = 'currentColor',
  strokeWidth = 1.4,
  drawDuration = 1.6,
  fillDelay = 0.2,
  stagger = 0.05,
  ease = 'power2.out'
}) {
  const source = useRef(null);
  const svg = useRef(null);
  // null aguarda a rolagem. Uma lista vazia indica que o título já foi exibido.
  const [lines, setLines] = useState(null);
  const wipeId = 'stroke-text-wipe-' + useId().replace(/[^a-zA-Z0-9_-]/g, '');

  useLayoutEffect(() => {
    const element = source.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    function reset() {
      setLines([]);
    }

    if (motion.matches) {
      reset();
      return;
    }

    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.intersectionRatio >= 0.6)) return;
      observer.disconnect();
      setLines(measureLines(element));
    }, { threshold: 0.6, rootMargin: '0px 0px -64px' });
    observer.observe(element);
    const finish = () => {
      observer.disconnect();
      reset();
    };
    motion.addEventListener('change', finish);
    let width = element.offsetWidth;
    const resize = new ResizeObserver(() => {
      if (svg.current && width !== element.offsetWidth) reset();
      width = element.offsetWidth;
    });
    resize.observe(element);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', finish);
      resize.disconnect();
    };
  }, [text]);

  useLayoutEffect(() => {
    if (!lines?.length) return;
    const root = svg.current;
    const dash = Math.max(parseFloat(getComputedStyle(root).fontSize) * 7, 200);
    const timeline = gsap.timeline({ paused: true, onComplete: () => setLines([]) });
    const fillDuration = Math.max(0.4, drawDuration * 0.5);

    root.querySelectorAll('g').forEach((group, index) => {
      const line = lines[index];
      const outline = group.querySelector('.stroke-text__stroke');
      const strokes = outline.querySelectorAll('tspan');
      const box = outline.getBBox();
      const wipe = group.querySelector('rect');
      const start = index * 0.14;
      group.setAttribute('transform', `translate(${line.x} ${line.y - box.y})`);
      gsap.set(strokes, { strokeDasharray: dash, strokeDashoffset: dash });
      gsap.set(wipe, { attr: { x: box.x - strokeWidth, y: box.y, width: 0, height: box.height } });
      timeline
        .to(strokes, { strokeDashoffset: 0, duration: drawDuration, ease, stagger }, start)
        .to(wipe, {
          attr: { width: box.width + strokeWidth * 2 },
          duration: fillDuration,
          ease: 'power2.inOut'
        }, start + drawDuration + fillDelay)
        .to(outline, { opacity: 0, duration: 0.2 }, start + drawDuration + fillDelay + fillDuration - 0.2);
    });
    timeline.play();
    return () => timeline.kill();
  }, [lines, strokeWidth, drawDuration, fillDelay, stagger, ease]);

  return (
    <span className={lines?.length === 0 ? 'stroke-text' : 'stroke-text stroke-text--drawing'}>
      <span className="stroke-text__source" ref={source}>{text}</span>
      {lines?.length > 0 && (
        <svg className="stroke-text__svg" ref={svg} aria-hidden="true" style={{ filter: `drop-shadow(0 3px 5px ${strokeColor})` }}>
          {lines.map(({ text: line, width }, index) => {
            const id = wipeId + '-' + index;
            const letters = Array.from(line, (char, i) => <tspan key={i}>{char}</tspan>);
            return (
              <g key={index}>
                <clipPath id={id}><rect /></clipPath>
                <text className="stroke-text__stroke" fill="none" stroke={strokeColor}
                      strokeWidth={strokeWidth} strokeLinejoin="round" strokeLinecap="round"
                      textLength={width} lengthAdjust="spacingAndGlyphs">{letters}</text>
                <text fill={fillColor} clipPath={`url(#${id})`}
                      textLength={width} lengthAdjust="spacingAndGlyphs">{letters}</text>
              </g>
            );
          })}
        </svg>
      )}
    </span>
  );
}
