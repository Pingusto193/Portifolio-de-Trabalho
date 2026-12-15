import { useState } from 'react';

// Mantém a API da lista Dalami sem exigir dnd-kit no portfólio.
export function ListaOrdenavel({ itens, aoReordenar, className, children }) {
  const [ocupado, bloquear] = useState(false);
  async function mover(origem, destino) {
    if (ocupado || origem === destino || origem < 0 || destino < 0 || destino >= itens.length) return;
    const ids = itens.map((item) => item.id);
    ids.splice(destino, 0, ...ids.splice(origem, 1));
    bloquear(true);
    try {
      await aoReordenar(ids);
    } catch (erro) {
      alert(erro.message);
    } finally {
      bloquear(false);
    }
  }
  return (
    <div className={className}>
      {itens.map((item, i) => (
        <div
          key={item.id}
          className="linha"
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            mover(
              itens.findIndex((x) => x.id === Number(e.dataTransfer.getData('text/plain'))),
              i
            );
          }}
        >
          <div className="ordem" draggable onDragStart={(e) => e.dataTransfer.setData('text/plain', item.id)}>
            <button
              aria-label={'Mover para cima · ' + item.nome}
              disabled={!i || ocupado}
              onClick={() => mover(i, i - 1)}
            >
              ↑
            </button>
            <button
              aria-label={'Mover para baixo · ' + item.nome}
              disabled={i === itens.length - 1 || ocupado}
              onClick={() => mover(i, i + 1)}
            >
              ↓
            </button>
          </div>
          <div>{children(item)}</div>
        </div>
      ))}
    </div>
  );
}
