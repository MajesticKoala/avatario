import type { FaceGeometry } from '../types';

type EyeRenderer = (x: number, y: number, eyeColour: string, skinTone: string) => string;

function roundEye(x: number, y: number, eyeColour: string): string {
  return `<g>
    <circle cx="${x}" cy="${y}" r="10" fill="white" />
    <circle cx="${x}" cy="${y}" r="7" fill="${eyeColour}" />
    <circle cx="${x}" cy="${y}" r="4" fill="#111" />
    <circle cx="${x - 2.5}" cy="${y - 2.5}" r="2" fill="white" />
  </g>`;
}

function wideEye(x: number, y: number, eyeColour: string): string {
  return `<g>
    <circle cx="${x}" cy="${y}" r="13" fill="white" />
    <circle cx="${x}" cy="${y}" r="9" fill="${eyeColour}" />
    <circle cx="${x}" cy="${y}" r="5" fill="#111" />
    <circle cx="${x - 3}" cy="${y - 3}" r="2.5" fill="white" />
  </g>`;
}

function almondEye(x: number, y: number, eyeColour: string): string {
  return `<g>
    <ellipse cx="${x}" cy="${y}" rx="13" ry="8" fill="white" />
    <circle cx="${x}" cy="${y}" r="6" fill="${eyeColour}" />
    <circle cx="${x}" cy="${y}" r="3.5" fill="#111" />
    <circle cx="${x - 2}" cy="${y - 2}" r="1.5" fill="white" />
  </g>`;
}

function dotEye(x: number, y: number): string {
  return `<g>
    <circle cx="${x}" cy="${y}" r="6" fill="#111" />
    <circle cx="${x - 1.5}" cy="${y - 1.5}" r="2" fill="white" />
  </g>`;
}

function halfEye(x: number, y: number, eyeColour: string, skinTone: string): string {
  return `<g>
    <circle cx="${x}" cy="${y}" r="10" fill="white" />
    <circle cx="${x}" cy="${y}" r="7" fill="${eyeColour}" />
    <circle cx="${x}" cy="${y}" r="4" fill="#111" />
    <rect x="${x - 13}" y="${y - 13}" width="26" height="13" fill="${skinTone}" />
    <path d="M ${x - 11},${y} Q ${x},${y - 6} ${x + 11},${y}" stroke="#111" stroke-width="2.5" fill="none" stroke-linecap="round" />
  </g>`;
}

const EYE_RENDERERS: EyeRenderer[] = [roundEye, wideEye, almondEye, dotEye, halfEye];

export function eyes(style: number, geo: FaceGeometry, eyeColour: string, skinTone: string): string {
  const { cx, cy } = geo;
  const eyeY = cy - 8;
  const spread = 24;
  const lx = cx - spread;
  const rx = cx + spread;

  const renderer = EYE_RENDERERS[style % EYE_RENDERERS.length];

  return `<g>${renderer(lx, eyeY, eyeColour, skinTone)}${renderer(rx, eyeY, eyeColour, skinTone)}</g>`;
}
