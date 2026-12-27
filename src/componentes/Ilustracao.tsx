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

// Riscos entre uma prega e outra.
function dobras(cx: number, cy: number, raio: number, quantidade = 22) {
  return Array.from({ length: quantidade }, (_, i) => {
    const angulo = (Math.PI * (2 * i + 1)) / quantidade;
    const [c, s] = [Math.cos(angulo), Math.sin(angulo)];
    return `M${n(cx + raio * 0.72 * c)} ${n(cy + raio * 0.72 * s)}L${n(cx + raio * 0.89 * c)} ${n(cy + raio * 0.89 * s)}`;
  }).join("");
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
  const graos = Array.from({ length: 40 }, (_, i) => {
    const angulo = i * 2.4;
    const distancia = raio * 0.58 * Math.sqrt((i + 0.5) / 40);
    return {
      x: n(cx + distancia * Math.cos(angulo)),
      y: n(cy + distancia * Math.sin(angulo)),
      giro: (i * 97) % 180,
    };
  });
  return (
    <g>
      <polygon points={pregas(cx, cy, raio)} fill={forminha} />
      {/* Dobras do papel */}
      <path d={dobras(cx, cy, raio)} stroke="#2a1733" strokeOpacity="0.2" strokeWidth={n(raio * 0.022)} />
      <circle cx={cx} cy={n(cy + raio * 0.04)} r={n(raio * 0.75)} fill="#2a1733" opacity="0.22" />
      <circle cx={cx} cy={cy} r={n(raio * 0.7)} fill={massa} />
      {/* Volume: sombra embaixo, luz em cima */}
      <path
        d={`M${n(cx - raio * 0.7)} ${cy}a${n(raio * 0.7)} ${n(raio * 0.7)} 0 0 0 ${n(raio * 1.4)} 0a${n(raio * 0.7)} ${n(raio * 0.5)} 0 0 1 ${n(raio * -1.4)} 0`}
        fill="#2a1733"
        opacity="0.14"
      />
      <ellipse
        cx={n(cx - raio * 0.2)}
        cy={n(cy - raio * 0.34)}
        rx={n(raio * 0.3)}
        ry={n(raio * 0.17)}
        fill="#ffffff"
        opacity="0.2"
        transform={`rotate(-24 ${n(cx - raio * 0.2)} ${n(cy - raio * 0.34)})`}
      />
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
        <g key={x}>
          <circle cx={x} cy={i % 2 === 0 ? 42 : 46} r="7" fill={topo} />
          <circle cx={x - 2} cy={i % 2 === 0 ? 39.5 : 43.5} r="2" fill="#ffffff" opacity="0.4" />
        </g>
      ))}
      {/* Volume: a lateral escurece aos poucos para a direita */}
      {[78, 86, 93].map((x) => (
        <path key={x} d={`M${x} 53Q${(x + 100) / 2} 52 100 49v41c0 3-${(100 - x) / 2} 6-${100 - x} 7z`} fill="#2a1733" opacity="0.06" />
      ))}
    </g>
  );
}

export function Ilustracao({ arte }: { arte: Arte }) {
  return (
    <svg viewBox={{ docinho: "12 12 96 96", bolo: "6 26 108 84", kit: "0 14 120 102" }[arte.tipo]} aria-hidden="true" focusable="false">
      {arte.tipo === "docinho" && <Docinho cx={60} cy={60} raio={46} {...arte} />}
      {arte.tipo === "bolo" && <Bolo {...arte} />}
      {arte.tipo === "kit" && (
        <g>
          <g transform="translate(0 -2) scale(.66)">
            <Bolo massa={arte.cores[0]} cobertura={arte.cores[2]} topo={arte.cores[1]} />
          </g>
          <rect x="37" y="57" width="80" height="56" rx="3" fill="#2a1733" opacity="0.14" />
          <rect x="35" y="54" width="80" height="56" rx="3" fill="#ffffff" />
          <rect x="39" y="58" width="72" height="48" rx="1.5" fill="#f2c9a8" />
          {arte.cores.map((cor, i) => (
            <Docinho
              key={i}
              cx={51 + (i % 3) * 24}
              cy={70 + Math.floor(i / 3) * 24}
              raio={11.5}
              massa={cor}
              granulado="#ffffff"
              forminha={i % 2 === 0 ? "#ffc93c" : "#7ec8c0"}
            />
          ))}
        </g>
      )}
    </svg>
  );
}
