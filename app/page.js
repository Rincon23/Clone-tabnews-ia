"use client";

import { useRef, useState } from "react";

const MARGEM = 16;

export default function Home() {
  const [aceitou, setAceitou] = useState(false);
  const [desvio, setDesvio] = useState({ x: 0, y: 0 });
  const sim = useRef(null);
  const nao = useRef(null);

  function fugir() {
    const atual = nao.current.getBoundingClientRect();
    const areaSim = sim.current.getBoundingClientRect();
    // Posição original do botão, sem o deslocamento atual
    const origemX = atual.left - desvio.x;
    const origemY = atual.top - desvio.y;
    const maxX = window.innerWidth - atual.width - MARGEM;
    const maxY = window.innerHeight - atual.height - MARGEM;

    let x, y;
    for (let i = 0; i < 50; i++) {
      x = MARGEM + Math.random() * Math.max(0, maxX - MARGEM);
      y = MARGEM + Math.random() * Math.max(0, maxY - MARGEM);

      const longeDoSim =
        x > areaSim.right + MARGEM ||
        x + atual.width < areaSim.left - MARGEM ||
        y > areaSim.bottom + MARGEM ||
        y + atual.height < areaSim.top - MARGEM;
      const longeDoDedo = Math.hypot(x - atual.left, y - atual.top) > atual.width;

      if (longeDoSim && longeDoDedo) break;
    }

    setDesvio({ x: x - origemX, y: y - origemY });
  }

  if (aceitou) {
    return (
      <main>
        <h1 className="obrigado">Obrigado! ❤️</h1>
      </main>
    );
  }

  return (
    <main>
      <h1>Me dá 10 reais?</h1>
      <div className="botoes">
        <button ref={sim} className="sim" onClick={() => setAceitou(true)}>
          Sim
        </button>
        <button
          ref={nao}
          className="nao"
          style={{ transform: `translate(${desvio.x}px, ${desvio.y}px)` }}
          onPointerDown={fugir}
          onMouseEnter={fugir}
          onClick={fugir}
        >
          Não
        </button>
      </div>
    </main>
  );
}
