import { AmbientEffectFactory, EffectRenderContext } from '../types';
import {
  clamp,
  getAreaDensityFactor,
  getCenterVeilAttenuation,
  hexToRgb,
  makeSeededRandom,
  rgbaStr,
} from './utils';

interface SakuraPetal {
  x: number;
  y: number;
  size: number;
  layer: 0 | 1 | 2;
  vx: number;
  vy: number;
  rotation: number;
  rotSpeed: number;
  flutterPhase: number;
  flutterSpeed: number;
  swayPhase: number;
  toneIdx: number;
  alpha: number;
}

export const createSpringBlossomEffect: AmbientEffectFactory = (initW, initH, colors) => {
  let w = Math.max(1, initW);
  let h = Math.max(1, initH);
  const rng = makeSeededRandom(88421);

  const tones = [
    hexToRgb(colors.petalLight || '#fce7f3'),
    hexToRgb(colors.petalMid || '#fbcfe8'),
    hexToRgb(colors.petalDeep || '#f9a8d4'),
    hexToRgb(colors.petalWarm || '#fde2e4'),
  ];

  const maxPetals = 72;
  const petals: SakuraPetal[] = Array.from({ length: maxPetals }, (_, idx) => {
    const layer = (idx % 3) as 0 | 1 | 2;
    return {
      x: rng() * w,
      y: rng() * h,
      layer,
      size: layer === 0 ? 4.5 + rng() * 3 : layer === 1 ? 7.2 + rng() * 4.2 : 10.5 + rng() * 5.2,
      vx: layer === 0 ? 14 + rng() * 14 : layer === 1 ? 24 + rng() * 18 : 34 + rng() * 22,
      vy: layer === 0 ? 15 + rng() * 14 : layer === 1 ? 24 + rng() * 18 : 34 + rng() * 22,
      rotation: rng() * Math.PI * 2,
      rotSpeed: (rng() - 0.5) * (layer === 2 ? 1.45 : 1.0),
      flutterPhase: rng() * Math.PI * 2,
      flutterSpeed: 1.2 + rng() * 1.4,
      swayPhase: rng() * Math.PI * 2,
      toneIdx: idx % tones.length,
      alpha: layer === 0 ? 0.35 + rng() * 0.2 : layer === 1 ? 0.55 + rng() * 0.24 : 0.72 + rng() * 0.22,
    };
  });

  const drawSakuraPetal = (ctx: CanvasRenderingContext2D, r: number) => {
    // Classic notched cherry-blossom petal silhouette
    ctx.beginPath();
    ctx.moveTo(0, r * 0.85);
    ctx.bezierCurveTo(r * 0.72, r * 0.35, r * 0.75, -r * 0.48, r * 0.22, -r * 0.85);
    ctx.lineTo(0, -r * 0.58);
    ctx.lineTo(-r * 0.22, -r * 0.85);
    ctx.bezierCurveTo(-r * 0.75, -r * 0.48, -r * 0.72, r * 0.35, 0, r * 0.85);
    ctx.closePath();
  };

  const drawScene = (context: EffectRenderContext, animate: boolean) => {
    const { ctx, width, height, dt, time, intensityScale } = context;
    ctx.clearRect(0, 0, width, height);

    const density = getAreaDensityFactor(width, height);
    const speedMult = 0.65 + 0.35 * intensityScale;
    const count = Math.min(maxPetals, Math.max(16, Math.round(42 * density * intensityScale)));

    // Soft dawn lavender-rose atmospheric drift glow
    const dawnGlow = ctx.createRadialGradient(
      width * 0.16,
      height * 0.84,
      0,
      width * 0.16,
      height * 0.84,
      Math.max(width, height) * 0.62
    );
    dawnGlow.addColorStop(0, rgbaStr(tones[1], clamp(0.11 * intensityScale, 0, 0.2)));
    dawnGlow.addColorStop(1, rgbaStr(tones[1], 0));
    ctx.fillStyle = dawnGlow;
    ctx.fillRect(0, 0, width, height);

    const breezeShift = Math.sin(time * 0.38) * 9;

    for (let i = 0; i < count; i++) {
      const p = petals[i];
      if (animate) {
        const swayX = Math.sin(time * 0.95 + p.swayPhase) * 10;
        const swayY = Math.cos(time * 0.75 + p.swayPhase) * 6;
        p.x += (p.vx + breezeShift + swayX) * dt * speedMult;
        p.y += (p.vy + swayY) * dt * speedMult;
        p.rotation += p.rotSpeed * dt * speedMult;
        p.flutterPhase += p.flutterSpeed * dt * speedMult;

        if (p.x > width + p.size * 2) {
          p.x = -p.size * 2;
          p.y = rng() * height * 0.85;
        }
        if (p.y > height + p.size * 2) {
          p.y = -p.size * 2;
          p.x = rng() * width * 0.9 - width * 0.1;
        }
      }

      const veil = getCenterVeilAttenuation(p.x, p.y, width, height, 0.38);
      const a = p.alpha * clamp(intensityScale, 0.45, 1.35) * veil;
      if (a <= 0.01) continue;

      const rgb = tones[p.toneIdx];
      const flutterY = 0.42 + 0.58 * Math.abs(Math.cos(p.flutterPhase));

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.scale(1, flutterY);

      drawSakuraPetal(ctx, p.size);
      const grad = ctx.createLinearGradient(0, p.size, 0, -p.size);
      grad.addColorStop(0, rgbaStr(tones[2], a * 0.92));
      grad.addColorStop(0.55, rgbaStr(rgb, a));
      grad.addColorStop(1, rgbaStr(tones[0], a * 0.85));
      ctx.fillStyle = grad;
      ctx.fill();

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
      for (const p of petals) {
        p.x *= sx;
        p.y *= sy;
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
