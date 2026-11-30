import { AmbientEffectFactory, EffectRenderContext } from '../types';
import {
  getAreaDensityFactor,
  getCenterVeilAttenuation,
  hexToRgb,
  makeSeededRandom,
  rgbaStr,
} from './utils';

interface ClassicMote {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  baseAlpha: number;
  phase: number;
  freq: number;
}

export const createClassicSubtleEffect: AmbientEffectFactory = (initW, initH, colors) => {
  let w = Math.max(1, initW);
  let h = Math.max(1, initH);
  const rng = makeSeededRandom(10247);
  const accentRgb = hexToRgb(colors.primary || '#94a3b8');

  const maxMotes = 42;
  const motes: ClassicMote[] = Array.from({ length: maxMotes }, () => ({
    x: rng() * w,
    y: rng() * h,
    r: 1.2 + rng() * 2.8,
    vx: (rng() - 0.5) * 6,
    vy: -3 - rng() * 7,
    baseAlpha: 0.08 + rng() * 0.16,
    phase: rng() * Math.PI * 2,
    freq: 0.35 + rng() * 0.55,
  }));

  const drawScene = (context: EffectRenderContext, animate: boolean) => {
    const { ctx, width, height, dt, time, intensityScale } = context;
    ctx.clearRect(0, 0, width, height);

    const activeCount = Math.max(
      8,
      Math.round(22 * getAreaDensityFactor(width, height) * intensityScale)
    );
    const count = Math.min(maxMotes, activeCount);
    const speedMult = 0.7 + 0.3 * intensityScale;

    // Gentle radial ambient shimmer off-center
    const bloomAlpha = (0.045 + 0.015 * Math.sin(time * 0.45)) * Math.min(intensityScale, 1.3);
    const grad = ctx.createRadialGradient(
      width * 0.22,
      height * 0.18,
      0,
      width * 0.22,
      height * 0.18,
      Math.max(width, height) * 0.65
    );
    grad.addColorStop(0, rgbaStr(accentRgb, bloomAlpha));
    grad.addColorStop(1, rgbaStr(accentRgb, 0));
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    for (let i = 0; i < count; i++) {
      const m = motes[i];
      if (animate) {
        m.x += (m.vx + Math.sin(time * 0.4 + m.phase) * 3) * dt * speedMult;
        m.y += m.vy * dt * speedMult;

        if (m.y < -12) {
          m.y = height + 12;
          m.x = rng() * width;
        }
        if (m.x < -12) m.x = width + 12;
        if (m.x > width + 12) m.x = -12;
      }

      const pulse = 0.55 + 0.45 * Math.sin(time * m.freq + m.phase);
      const veil = getCenterVeilAttenuation(m.x, m.y, width, height, 0.48);
      const alpha = m.baseAlpha * pulse * Math.min(intensityScale, 1.35) * veil;
      if (alpha <= 0.005) continue;

      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      ctx.fillStyle = rgbaStr(accentRgb, alpha);
      ctx.fill();
    }
  };

  return {
    resize(nextW, nextH) {
      if (nextW <= 0 || nextH <= 0) return;
      const sx = nextW / w;
      const sy = nextH / h;
      w = nextW;
      h = nextH;
      for (const m of motes) {
        m.x *= sx;
        m.y *= sy;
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
