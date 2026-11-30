"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// Carrega a biblioteca de confete em um chunk separado, fora do bundle inicial
const ReactConfetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function Confete() {
  const [tamanho, setTamanho] = useState(null);

  useEffect(() => {
    // Respeita quem prefere menos animação (e poupa CPU/bateria)
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    function atualizar() {
      setTamanho({ width: window.innerWidth, height: window.innerHeight });
    }

    atualizar();
    window.addEventListener("resize", atualizar, { passive: true });
    return () => window.removeEventListener("resize", atualizar);
  }, []);

  if (!tamanho) return null;

  return (
    <ReactConfetti
      width={tamanho.width}
      height={tamanho.height}
      numberOfPieces={400}
      recycle={false}
      style={{ position: "fixed", inset: 0, pointerEvents: "none" }}
    />
  );
}
