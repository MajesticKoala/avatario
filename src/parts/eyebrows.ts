import type { FaceGeometry } from '../types';

export function eyebrows(style: number, geo: FaceGeometry, hairColour: string): string {
  const { cx, cy } = geo;
  const browY = cy - 22;
  const lx = cx - 24;
  const rx = cx + 24;
  const stroke = hairColour;
  const sw = 4;
  const s = style % 5;

  const brows = [
    // Straight thick
    `<g>
      <line x1="${lx - 12}" y1="${browY}" x2="${lx + 12}" y2="${browY}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" />
      <line x1="${rx - 12}" y1="${browY}" x2="${rx + 12}" y2="${browY}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" />
    </g>`,
    // Arched
    `<g>
      <path d="M ${lx - 12},${browY + 3} Q ${lx},${browY - 5} ${lx + 12},${browY + 3}" stroke="${stroke}" stroke-width="${sw}" fill="none" stroke-linecap="round" />
      <path d="M ${rx - 12},${browY + 3} Q ${rx},${browY - 5} ${rx + 12},${browY + 3}" stroke="${stroke}" stroke-width="${sw}" fill="none" stroke-linecap="round" />
    </g>`,
    // Angled down / angry
    `<g>
      <line x1="${lx - 12}" y1="${browY - 4}" x2="${lx + 12}" y2="${browY + 4}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" />
      <line x1="${rx - 12}" y1="${browY + 4}" x2="${rx + 12}" y2="${browY - 4}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" />
    </g>`,
    // Raised / surprised
    `<g>
      <path d="M ${lx - 12},${browY + 2} Q ${lx},${browY - 9} ${lx + 12},${browY + 2}" stroke="${stroke}" stroke-width="${sw}" fill="none" stroke-linecap="round" />
      <path d="M ${rx - 12},${browY + 2} Q ${rx},${browY - 9} ${rx + 12},${browY + 2}" stroke="${stroke}" stroke-width="${sw}" fill="none" stroke-linecap="round" />
    </g>`,
    // Thin straight
    `<g>
      <line x1="${lx - 10}" y1="${browY}" x2="${lx + 10}" y2="${browY}" stroke="${stroke}" stroke-width="2" stroke-linecap="round" />
      <line x1="${rx - 10}" y1="${browY}" x2="${rx + 10}" y2="${browY}" stroke="${stroke}" stroke-width="2" stroke-linecap="round" />
    </g>`,
  ];

  return brows[s] ?? brows[0];
}
