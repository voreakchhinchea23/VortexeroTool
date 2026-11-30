import { AmbientEffectFactory, EffectRenderContext } from '../types';
import {
  clamp,
  getAreaDensityFactor,
  getCenterVeilAttenuation,
  hexToRgb,
  makeSeededRandom,
  rgbaStr,
} from './utils';

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  layer: 0 | 1 | 2; // 0 far crisp, 1 mid crisp, 2 near blurred bokeh
  vy: number;
  vxDrift: number;
  swayPhase: number;
  swayFreq: number;
  swayAmp: number;
  alpha: number;
}

export const createWinterSnowfallEffect: AmbientEffectFactory = (initW, initH, colors) => {
  let w = Math.max(1, initW);
  let h = Math.max(1, initH);
  const rng = makeSeededRandom(72019);

  const snowRgb = hexToRgb(colors.snow || '#f0f8ff');
  const iceRgb = hexToRgb(colors.ice || '#bae6fd');

  const maxFlakes = 170;
  const flakes: Snowflake[] = Array.from({ length: maxFlakes }, (_, idx) => {
    const mod = idx % 10;
    // ~50% far crisp, ~35% mid crisp, ~15% foreground blurred bokeh flakes
    const layer: 0 | 1 | 2 = mod < 5 ? 0 : mod < 8.5 ? 1 : 2;
    return {
      x: rng() * w,
      y: rng() * h,
      layer,
      radius:
        layer === 0
          ? 0.9 + rng() * 1.1
          : layer === 1
            ? 2.0 + rng() * 2.2
            : 5.5 + rng() * 7.5,
      vy:
        layer === 0
          ? 16 + rng() * 16
          : layer === 1
            ? 34 + rng() * 24
            : 58 + rng() * 34,
      vxDrift: -4 + rng() * 10,
      swayPhase: rng() * Math.PI * 2,
      swayFreq: 0.45 + rng() * 0.75,
      swayAmp: layer === 0 ? 5 + rng() * 8 : layer === 1 ? 12 + rng() * 16 : 18 + rng() * 22,
      alpha:
        layer === 0
          ? 0.3 + rng() * 0.35
          : layer === 1
            ? 0.52 + rng() * 0.35
            : 0.22 + rng() * 0.26,
    };
  });

  const drawScene = (context: EffectRenderContext, animate: boolean) => {
    const { ctx, width, height, dt, time, intensityScale } = context;
    ctx.clearRect(0, 0, width, height);

    const density = getAreaDensityFactor(width, height);
    const speedMult = 0.65 + 0.35 * intensityScale;
    const count = Math.min(maxFlakes, Math.max(36, Math.round(98 * density * intensityScale)));

    for (let i = 0; i < count; i++) {
      const f = flakes[i];
      if (animate) {
        const swayX = Math.sin(time * f.swayFreq + f.swayPhase) * f.swayAmp;
        f.x += (f.vxDrift + swayX * 0.45) * dt * speedMult;
        f.y += f.vy * dt * speedMult;

        if (f.y - f.radius * 2 > height) {
          f.y = -f.radius * 2 - rng() * 24;
          f.x = rng() * width;
        }
        if (f.x < -f.radius * 2) f.x = width + f.radius * 2;
        if (f.x > width + f.radius * 2) f.x = -f.radius * 2;
      }

      const veil = getCenterVeilAttenuation(
        f.x,
        f.y,
        width,
        height,
        f.layer === 2 ? 0.32 : 0.45
      );
      const a = f.alpha * clamp(intensityScale, 0.45, 1.35) * veil;
      if (a <= 0.01) continue;

      if (f.layer === 2) {
        // Foreground softly blurred bokeh flake
        const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius);
        g.addColorStop(0, rgbaStr(snowRgb, a * 0.95));
        g.addColorStop(0.45, rgbaStr(iceRgb, a * 0.55));
        g.addColorStop(1, rgbaStr(iceRgb, 0));
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        ctx.fillStyle = g;
        ctx.fill();
      } else if (f.layer === 1) {
        // Mid-depth soft-crisp flake
        const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius * 1.3);
        g.addColorStop(0, rgbaStr(snowRgb, a));
        g.addColorStop(0.65, rgbaStr(snowRgb, a * 0.5));
        g.addColorStop(1, rgbaStr(iceRgb, 0));
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius * 1.3, 0, Math.PI * 2);
        ctx.fillStyle = g;
        ctx.fill();
      } else {
        // Far crisp flake
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        ctx.fillStyle = rgbaStr(snowRgb, a);
        ctx.fill();
      }
    }
  };

  return {
    resize(nextW, nextH) {
      if (nextW <= 0 || nextH <= 0) return;
      const sx = nextW / w;
      const sy = nextH / h;
      w = nextW;
      h = nextH;
      for (const f of flakes) {
        f.x *= sx;
        f.y *= sy;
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
