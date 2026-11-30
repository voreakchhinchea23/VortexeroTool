import { AmbientEffectFactory, EffectRenderContext } from '../types';
import {
  clamp,
  getAreaDensityFactor,
  getCenterVeilAttenuation,
  hexToRgb,
  makeSeededRandom,
  rgbaStr,
} from './utils';

interface AutumnLeaf {
  x: number;
  y: number;
  size: number;
  layer: 0 | 1 | 2; // 0 far, 1 mid, 2 near
  vx: number;
  vy: number;
  rotation: number;
  rotSpeed: number;
  flutterPhase: number;
  flutterSpeed: number;
  swayPhase: number;
  swayAmp: number;
  shape: 'maple' | 'oak';
  paletteIdx: number;
  alpha: number;
}

export const createAutumnBreezeEffect: AmbientEffectFactory = (initW, initH, colors) => {
  let w = Math.max(1, initW);
  let h = Math.max(1, initH);
  const rng = makeSeededRandom(55109);

  const palette = [
    hexToRgb(colors.amber || '#f59e0b'),
    hexToRgb(colors.rust || '#ea580c'),
    hexToRgb(colors.crimson || '#dc2626'),
    hexToRgb(colors.gold || '#fbbf24'),
    hexToRgb(colors.plum || '#be185d'),
  ];

  const maxLeaves = 68;
  const leaves: AutumnLeaf[] = Array.from({ length: maxLeaves }, (_, idx) => {
    const layer = (idx % 3) as 0 | 1 | 2;
    const size = layer === 0 ? 5.5 + rng() * 3.5 : layer === 1 ? 8.5 + rng() * 5 : 12.5 + rng() * 6.5;
    return {
      x: rng() * w,
      y: rng() * h,
      size,
      layer,
      vx: layer === 0 ? 18 + rng() * 14 : layer === 1 ? 28 + rng() * 20 : 42 + rng() * 26,
      vy: layer === 0 ? 16 + rng() * 12 : layer === 1 ? 26 + rng() * 18 : 38 + rng() * 24,
      rotation: rng() * Math.PI * 2,
      rotSpeed: (rng() - 0.5) * (layer === 2 ? 1.5 : 1.1),
      flutterPhase: rng() * Math.PI * 2,
      flutterSpeed: 1.4 + rng() * 1.6,
      swayPhase: rng() * Math.PI * 2,
      swayAmp: 10 + rng() * 20,
      shape: idx % 2 === 0 ? 'maple' : 'oak',
      paletteIdx: idx % palette.length,
      alpha: layer === 0 ? 0.38 + rng() * 0.16 : layer === 1 ? 0.62 + rng() * 0.18 : 0.78 + rng() * 0.16,
    };
  });

  const drawLeafShape = (
    ctx: CanvasRenderingContext2D,
    size: number,
    shape: 'maple' | 'oak'
  ) => {
    ctx.beginPath();
    if (shape === 'maple') {
      // Stylized 3-lobed autumn maple silhouette
      ctx.moveTo(0, -size);
      ctx.bezierCurveTo(size * 0.25, -size * 0.55, size * 0.55, -size * 0.55, size * 0.92, -size * 0.2);
      ctx.bezierCurveTo(size * 0.58, 0.05 * size, size * 0.62, size * 0.35, size * 0.45, size * 0.62);
      ctx.lineTo(size * 0.08, size * 0.42);
      ctx.lineTo(0, size * 0.98);
      ctx.lineTo(-size * 0.08, size * 0.42);
      ctx.lineTo(-size * 0.45, size * 0.62);
      ctx.bezierCurveTo(-size * 0.62, size * 0.35, -size * 0.58, 0.05 * size, -size * 0.92, -size * 0.2);
      ctx.bezierCurveTo(-size * 0.55, -size * 0.55, -size * 0.25, -size * 0.55, 0, -size);
    } else {
      // Sleek pointed autumn leaf
      ctx.moveTo(0, -size);
      ctx.bezierCurveTo(size * 0.62, -size * 0.45, size * 0.58, size * 0.42, 0, size * 0.9);
      ctx.bezierCurveTo(-size * 0.58, size * 0.42, -size * 0.62, -size * 0.45, 0, -size);
    }
    ctx.closePath();
  };

  const drawScene = (context: EffectRenderContext, animate: boolean) => {
    const { ctx, width, height, dt, time, intensityScale } = context;
    ctx.clearRect(0, 0, width, height);

    const density = getAreaDensityFactor(width, height);
    const speedMult = 0.65 + 0.35 * intensityScale;
    const count = Math.min(maxLeaves, Math.max(14, Math.round(36 * density * intensityScale)));

    // Gentle oscillating autumn breeze gust
    const windGust = 12 + Math.sin(time * 0.42) * 14 + Math.cos(time * 0.19) * 6;

    for (let i = 0; i < count; i++) {
      const leaf = leaves[i];
      if (animate) {
        const layerSpeed = leaf.layer === 0 ? 0.68 : leaf.layer === 1 ? 1.0 : 1.25;
        const swayY = Math.sin(time * 1.1 + leaf.swayPhase) * leaf.swayAmp;
        leaf.x += (leaf.vx + windGust * layerSpeed) * dt * speedMult;
        leaf.y += (leaf.vy + swayY * 0.35) * dt * speedMult;
        leaf.rotation += leaf.rotSpeed * dt * speedMult;
        leaf.flutterPhase += leaf.flutterSpeed * dt * speedMult;

        if (leaf.x > width + leaf.size * 2.5) {
          leaf.x = -leaf.size * 2.5;
          leaf.y = rng() * height * 0.9;
        }
        if (leaf.y > height + leaf.size * 2.5) {
          leaf.y = -leaf.size * 2.5;
          leaf.x = rng() * width * 0.85 - width * 0.1;
        }
      }

      const veil = getCenterVeilAttenuation(leaf.x, leaf.y, width, height, 0.36);
      const a = leaf.alpha * clamp(intensityScale, 0.45, 1.35) * veil;
      if (a <= 0.01) continue;

      const rgb = palette[leaf.paletteIdx];
      const flutterScale = 0.34 + 0.66 * Math.abs(Math.cos(leaf.flutterPhase));

      ctx.save();
      ctx.translate(leaf.x, leaf.y);
      ctx.rotate(leaf.rotation);
      ctx.scale(flutterScale, 1);

      drawLeafShape(ctx, leaf.size, leaf.shape);
      ctx.fillStyle = rgbaStr(rgb, a);
      ctx.fill();

      // Subtle midrib vein for mid/near leaves
      if (leaf.layer >= 1) {
        ctx.beginPath();
        ctx.moveTo(0, -leaf.size * 0.65);
        ctx.lineTo(0, leaf.size * 0.98);
        ctx.strokeStyle = rgbaStr({ r: 255, g: 243, b: 224 }, a * 0.35);
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }
      ctx.restore();
    }
  };

  return {
    resize(nextW, nextH) {
      if (nextW <= 0 || nextH <= 0) return;
      const sx = nextW / w;
      const sy = nextH / h;
      w = nextW;
      h = nextH;
      for (const leaf of leaves) {
        leaf.x *= sx;
        leaf.y *= sy;
      }
    },
    updateAndRender(context) {
      drawScene(context, true);
    },
    renderStatic(context) {
      drawScene(context, false);
    },
  };
};
