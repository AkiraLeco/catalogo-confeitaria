// Desenhos dos doces em SVG. Somem quando o produto tem foto.

import type { Arte } from "@/dados/produtos";

const n = (valor: number) => Number(valor.toFixed(2));

// Contorno pregueado da forminha, vista de cima.
function pregas(cx: number, cy: number, raio: number, quantidade = 22) {
  const pontos: string[] = [];
  for (let i = 0; i < quantidade * 2; i++) {
    const angulo = (Math.PI * i) / quantidade;
    const r = i % 2 === 0 ? raio : raio * 0.89;
    pontos.push(`${n(cx + r * Math.cos(angulo))},${n(cy + r * Math.sin(angulo))}`);
  }
  return pontos.join(" ");
}

function Docinho({
  cx,
  cy,
  raio,
  massa,
  granulado,
  forminha,
}: {
  cx: number;
  cy: number;
  raio: number;
  massa: string;
  granulado: string;
  forminha: string;
}) {
  const graos = Array.from({ length: 26 }, (_, i) => {
    const angulo = i * 2.4;
    const distancia = raio * 0.58 * Math.sqrt((i + 0.5) / 26);
    return {
      x: n(cx + distancia * Math.cos(angulo)),
      y: n(cy + distancia * Math.sin(angulo)),
      giro: (i * 67) % 180,
    };
  });
  return (
    <g>
      <polygon points={pregas(cx, cy, raio)} fill={forminha} />
      <circle cx={cx} cy={cy} r={n(raio * 0.76)} fill="#2a1733" opacity="0.16" />
      <circle cx={cx} cy={cy} r={n(raio * 0.68)} fill={massa} />
      {graos.map((grao, i) => (
        <rect
          key={i}
          x={n(grao.x - raio * 0.07)}
          y={n(grao.y - raio * 0.022)}
          width={n(raio * 0.14)}
          height={n(raio * 0.044)}
          rx={n(raio * 0.02)}
          fill={granulado}
          transform={`rotate(${grao.giro} ${grao.x} ${grao.y})`}
        />
      ))}
    </g>
  );
}

function Bolo({ massa, cobertura, topo }: { massa: string; cobertura: string; topo: string }) {
  return (
    <g>
      <ellipse cx="60" cy="98" rx="50" ry="8" fill="#ffffff" />
      <ellipse cx="60" cy="96" rx="50" ry="8" fill="#d8c9de" />
      <path d="M20 52h80v38c0 6-18 9-40 9s-40-3-40-9z" fill={massa} />
      <path d="M20 70c0 5 18 8 40 8s40-3 40-8v7c0 5-18 8-40 8s-40-3-40-8z" fill={cobertura} />
      <path
        d="M20 48c0-7 18-12 40-12s40 5 40 12v12c0 5-7 5-7 0s-8-4-8 2-8 7-8 1-8-3-8 3-9 6-9 0-8-4-8 1-8 5-8-1-8-4-8 0-8 4-8-1z"
        fill={cobertura}
      />
      <ellipse cx="60" cy="47" rx="40" ry="10" fill="#2a1733" opacity="0.07" />
      {[34, 47, 60, 73, 86].map((x, i) => (
        <circle key={x} cx={x} cy={i % 2 === 0 ? 42 : 46} r="7" fill={topo} />
      ))}
    </g>
  );
}

export function Ilustracao({ arte }: { arte: Arte }) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      {arte.tipo === "docinho" && <Docinho cx={60} cy={60} raio={46} {...arte} />}
      {arte.tipo === "bolo" && <Bolo {...arte} />}
      {arte.tipo === "kit" && (
        <g>
          <rect x="10" y="22" width="100" height="76" rx="5" fill="#ffffff" />
          <rect x="15" y="27" width="90" height="66" rx="3" fill="#e4d6ea" />
          {arte.cores.map((cor, i) => (
            <Docinho
              key={i}
              cx={31 + (i % 3) * 29}
              cy={44 + Math.floor(i / 3) * 31}
              raio={14}
              massa={cor}
              granulado="#ffffff"
              forminha={i % 2 === 0 ? "#ffc93c" : "#c7db4b"}
            />
          ))}
        </g>
      )}
    </svg>
  );
}
