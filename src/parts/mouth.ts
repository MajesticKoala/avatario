import type { FaceGeometry } from '../types';

export function mouth(style: number, geo: FaceGeometry): string {
  const { cx, cy } = geo;
  const my = cy + 26;
  const s = style % 5;

  const mouths = [
    // Simple smile arc
    `<path d="M ${cx - 16},${my - 2} Q ${cx},${my + 14} ${cx + 16},${my - 2}" stroke="#111" stroke-width="3" fill="none" stroke-linecap="round" />`,
    // Wide open smile with teeth
    `<g>
      <path d="M ${cx - 20},${my - 4} Q ${cx},${my + 18} ${cx + 20},${my - 4}" fill="#111" />
      <ellipse cx="${cx}" cy="${my + 2}" rx="16" ry="7" fill="white" />
    </g>`,
    // Neutral flat line
    `<line x1="${cx - 14}" y1="${my}" x2="${cx + 14}" y2="${my}" stroke="#111" stroke-width="3" stroke-linecap="round" />`,
    // Small O / surprised
    `<circle cx="${cx}" cy="${my + 4}" r="7" fill="#111" />`,
    // Smirk
    `<path d="M ${cx - 14},${my + 2} Q ${cx + 4},${my + 12} ${cx + 16},${my - 4}" stroke="#111" stroke-width="3" fill="none" stroke-linecap="round" />`,
  ];

  return mouths[s] ?? mouths[0];
}
