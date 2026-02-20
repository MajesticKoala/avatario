import { createRng } from './seed';
import {
  BACKGROUNDS,
  SKIN_TONES,
  HAIR_COLOURS,
  EYE_COLOURS,
  SHIRT_COLOURS,
  ACCESSORY_COLOURS,
} from './palette';
import { getFaceGeometry, type FaceShape, type HairStyle, type Accessory } from './types';
import { background } from './parts/background';
import { shoulders } from './parts/shoulders';
import { face } from './parts/face';
import { ears } from './parts/ears';
import { hair } from './parts/hair';
import { eyes } from './parts/eyes';
import { eyebrows } from './parts/eyebrows';
import { nose } from './parts/nose';
import { mouth } from './parts/mouth';
import { accessory } from './parts/accessory';

const FACE_SHAPES: FaceShape[] = ['oval', 'round', 'square', 'wide', 'narrow'];
const HAIR_STYLES: HairStyle[] = ['bald', 'short', 'medium', 'long', 'spiky'];
const ACCESSORIES: Accessory[] = ['none', 'round-glasses', 'rect-glasses', 'earrings', 'hat'];

function buildConfig(seed: string) {
  const rng = createRng(seed);
  return {
    background:      rng.pick(BACKGROUNDS),
    skinTone:        rng.pick(SKIN_TONES),
    hairColour:      rng.pick(HAIR_COLOURS),
    eyeColour:       rng.pick(EYE_COLOURS),
    shirtColour:     rng.pick(SHIRT_COLOURS),
    faceShape:       rng.pick(FACE_SHAPES),
    eyeStyle:        rng.int(0, 4),
    eyebrowStyle:    rng.int(0, 4),
    noseStyle:       rng.int(0, 4),
    mouthStyle:      rng.int(0, 4),
    hairStyle:       rng.pick(HAIR_STYLES),
    accessory:       rng.pick(ACCESSORIES),
    accessoryColour: rng.pick(ACCESSORY_COLOURS),
  };
}

/**
 * Generate a deterministic SVG avatar string from a seed.
 * The same seed will always produce the same avatar.
 *
 * @param seed - Any string (username, email, UUID, etc.)
 * @param size - Width and height in pixels (default: 240)
 * @returns A complete SVG string
 */
export function generateAvatar(seed: string, size = 240): string {
  const cfg = buildConfig(seed);
  const geo = getFaceGeometry(cfg.faceShape);
  const clipId = `avatar-clip-${seed.replace(/\W/g, '_')}`;

  const layers = [
    background(cfg.background),
    shoulders(cfg.skinTone, cfg.shirtColour),
    ears(geo, cfg.skinTone),
    hair(cfg.hairStyle, geo, cfg.hairColour, 'back'),
    face(cfg.faceShape, geo, cfg.skinTone),
    eyebrows(cfg.eyebrowStyle, geo, cfg.hairColour),
    eyes(cfg.eyeStyle, geo, cfg.eyeColour, cfg.skinTone),
    nose(cfg.noseStyle, geo, cfg.skinTone),
    mouth(cfg.mouthStyle, geo),
    hair(cfg.hairStyle, geo, cfg.hairColour, 'front'),
    accessory(cfg.accessory, geo, cfg.accessoryColour),
  ].filter(Boolean).join('\n    ');

  return `<svg width="${size}" height="${size}" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" style="border-radius:50%;display:block">
  <defs>
    <clipPath id="${clipId}">
      <circle cx="100" cy="100" r="100" />
    </clipPath>
  </defs>
  <g clip-path="url(#${clipId})">
    ${layers}
  </g>
</svg>`;
}

export type { FaceShape, HairStyle, Accessory, AvatarConfig, FaceGeometry } from './types';
