import type { FaceGeometry } from '../types';

function darken(hex: string): string {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.max(0, (n >> 16) - 40);
  const g = Math.max(0, ((n >> 8) & 0xff) - 35);
  const b = Math.max(0, (n & 0xff) - 30);
  return `rgb(${r},${g},${b})`;
}

export function nose(style: number, geo: FaceGeometry, skinTone: string): string {
  const { cx, cy } = geo;
  const ny = cy + 8;
  const shadow = darken(skinTone);
  const s = style % 5;

  const noses = [
    // Single dot
    `<circle cx="${cx}" cy="${ny}" r="4" fill="${shadow}" />`,
    // Two nostrils
    `<g>
      <circle cx="${cx - 6}" cy="${ny + 2}" r="3.5" fill="${shadow}" />
      <circle cx="${cx + 6}" cy="${ny + 2}" r="3.5" fill="${shadow}" />
    </g>`,
    // Triangle tip
    `<path d="M ${cx},${ny - 5} L ${cx - 7},${ny + 5} L ${cx + 7},${ny + 5} Z" fill="${shadow}" />`,
    // Rounded bump / button
    `<ellipse cx="${cx}" cy="${ny + 2}" rx="7" ry="5" fill="${shadow}" />`,
    // Line + dot
    `<g>
      <line x1="${cx}" y1="${ny - 6}" x2="${cx}" y2="${ny + 2}" stroke="${shadow}" stroke-width="2.5" stroke-linecap="round" />
      <circle cx="${cx}" cy="${ny + 4}" r="3" fill="${shadow}" />
    </g>`,
  ];

  return noses[s] ?? noses[0];
}
