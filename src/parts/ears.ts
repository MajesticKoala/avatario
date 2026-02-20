import type { FaceGeometry } from '../types';

export function ears(geo: FaceGeometry, skinTone: string): string {
  const { cx, cy, rx } = geo;
  const earY = cy + 4;

  return `<g>
    <ellipse cx="${cx - rx - 2}" cy="${earY}" rx="10" ry="14" fill="${skinTone}" />
    <ellipse cx="${cx + rx + 2}" cy="${earY}" rx="10" ry="14" fill="${skinTone}" />
  </g>`;
}
