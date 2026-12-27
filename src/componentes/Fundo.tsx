// Cenário da tela inicial: varal de bandeirinhas e granulado caindo.
// Com loja.fotoDeFundo preenchida, a foto entra atrás de uma camada de cor, para o texto continuar legível.

import { getImageProps } from "next/image";
import { loja } from "@/dados/loja";

const bandeiras = Array.from({ length: 9 }, (_, i) => {
  const t = (i + 0.5) / 9;
  return { x: t * 360, y: 14 + 4 * 46 * t * (1 - t), giro: (0.5 - t) * -26, cor: (i % 4) + 1 };
});

const graos = Array.from({ length: 44 }, (_, i) => ({
  x: Number(((i * 61.8) % 100).toFixed(1)),
  y: Number(((i * 37.7 + (i % 7) * 5) % 100).toFixed(1)),
  giro: (i * 73) % 180,
  cor: (i % 4) + 1,
}));

export function Fundo() {
  if (loja.fotoDeFundo) {
    const comum = { alt: "", sizes: "100vw", width: 1600, height: 814, quality: 75 };
    const { props: largo } = getImageProps({ ...comum, src: loja.fotoDeFundo.computador });
    const { props: alto } = getImageProps({ ...comum, src: loja.fotoDeFundo.celular, width: 1024, height: 1536 });
    return (
      <div className="fundo com-foto" aria-hidden="true">
        <picture>
          <source media="(min-width: 760px)" srcSet={largo.srcSet} sizes="100vw" />
          <img {...alto} alt="" loading="eager" fetchPriority="high" />
        </picture>
      </div>
    );
  }
  return (
    <div className="fundo" aria-hidden="true">
      {graos.map((g, i) => (
        <i key={i} className={`grao cor-${g.cor}`} style={{ left: `${g.x}%`, top: `${g.y}%`, rotate: `${g.giro}deg` }} />
      ))}
      <svg className="varal" viewBox="0 0 360 100">
        <path d="M0 14Q180 106 360 14" fill="none" stroke="currentColor" strokeWidth="1.5" opacity=".6" />
        {bandeiras.map((b, i) => (
          <path
            key={i}
            className={`cor-${b.cor}`}
            d="M-14 0H14V34L0 24L-14 34Z"
            transform={`translate(${b.x.toFixed(1)} ${b.y.toFixed(1)}) rotate(${b.giro.toFixed(1)})`}
          />
        ))}
      </svg>
    </div>
  );
}
