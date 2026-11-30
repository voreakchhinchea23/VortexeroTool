import { EffectIntensity } from '../types';

export const clamp = (val: number, min: number, max: number): number =>
  Math.max(min, Math.min(max, val));

export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

export const getIntensityScale = (intensity: EffectIntensity): number => {
  switch (intensity) {
    case 'subtle':
      return 0.45;
    case 'vivid':
      return 1.5;
    case 'normal':
    default:
      return 1.0;
  }
};

export const getAreaDensityFactor = (width: number, height: number): number => {
  const area = Math.max(1, width * height);
  return clamp(area / (1280 * 720), 0.45, 1.8);
};

export const makeSeededRandom = (seed: number): (() => number) => {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
};

export const hexToRgb = (hex: string): { r: number; g: number; b: number } => {
  const cleaned = hex.replace('#', '').trim();
  if (cleaned.length === 3) {
    const r = parseInt(cleaned[0] + cleaned[0], 16);
    const g = parseInt(cleaned[1] + cleaned[1], 16);
    const b = parseInt(cleaned[2] + cleaned[2], 16);
    return { r, g, b };
  }
  const num = parseInt(cleaned.slice(0, 6), 16);
  if (Number.isNaN(num)) return { r: 255, g: 255, b: 255 };
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
};

export const rgbaStr = (rgb: { r: number; g: number; b: number }, alpha: number): string =>
  `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${clamp(alpha, 0, 1).toFixed(3)})`;

/**
 * Softly attenuates particle opacity right across the central clock digit region
 * so atmospheric elements frame the clock cleanly without compromising legibility.
 */
export const getCenterVeilAttenuation = (
  x: number,
  y: number,
  width: number,
  height: number,
  minFactor = 0.42
): number => {
  if (width <= 0 || height <= 0) return 1;
  const nx = (x - width * 0.5) / (width * 0.28);
  const ny = (y - height * 0.5) / (height * 0.24);
  const d2 = nx * nx + ny * ny;
  if (d2 >= 1.6) return 1;
  const t = clamp(d2 / 1.6, 0, 1);
  return minFactor + (1 - minFactor) * t * t;
};
