import { AmbientEffectFactory, EffectRenderContext } from '../types';
import {
  clamp,
  getAreaDensityFactor,
  getCenterVeilAttenuation,
  hexToRgb,
  makeSeededRandom,
  rgbaStr,
} from './utils';

interface RainStreak {
  x: number;
  y: number;
  length: number;
  speed: number;
  width: number;
  alpha: number;
  layer: 0 | 1;
}

interface GlassDroplet {
  x: number;
  y: number;
  r: number;
  vy: number;
  alpha: number;
  phase: number;
}

interface RainRipple {
  x: number;
  y: number;
  age: number;
  maxAge: number;
  maxRx: number;
  alpha: number;
}

export const createRainyDayEffect: AmbientEffectFactory = (initW, initH, colors) => {
  let w = Math.max(1, initW);
  let h = Math.max(1, initH);
  const rng = makeSeededRandom(44201);

  const farRgb = hexToRgb(colors.farRain || '#93c5fd');
  const nearRgb = hexToRgb(colors.nearRain || '#e2e8f0');
  const mistRgb = hexToRgb(colors.mist || '#38bdf8');

  // Rain falls diagonally at ~13 deg
  const slopeX = -0.23;
  const slopeY = 1.0;

  const maxStreaks = 180;
  const streaks: RainStreak[] = Array.from({ length: maxStreaks }, (_, idx) => {
    const layer: 0 | 1 = idx % 3 === 0 ? 1 : 0;
    return {
      x: rng() * (w + 180) - 40,
      y: rng() * h,
      layer,
      length: layer === 1 ? 46 + rng() * 44 : 20 + rng() * 26,
      speed: layer === 1 ? 760 + rng() * 340 : 410 + rng() * 220,
      width: layer === 1 ? 1.25 + rng() * 0.45 : 0.75 + rng() * 0.3,
      alpha: layer === 1 ? 0.24 + rng() * 0.2 : 0.1 + rng() * 0.12,
    };
  });

  const maxDroplets = 26;
  const droplets: GlassDroplet[] = Array.from({ length: maxDroplets }, () => ({
    x: rng() * w,
    y: rng() * h,
    r: 1.8 + rng() * 3.4,
    vy: 2 + rng() * 7,
    alpha: 0.12 + rng() * 0.18,
    phase: rng() * Math.PI * 2,
  }));

  const maxRipples = 12;
  const ripples: RainRipple[] = Array.from({ length: maxRipples }, (_, i) => ({
    x: rng() * w,
    y: h * (0.82 + rng() * 0.16),
    age: (i / maxRipples) * 1.8,
    maxAge: 1.2 + rng() * 0.9,
    maxRx: 14 + rng() * 22,
    alpha: 0.16 + rng() * 0.14,
  }));

  const drawScene = (context: EffectRenderContext, animate: boolean) => {
    const { ctx, width, height, dt, time, intensityScale } = context;
    ctx.clearRect(0, 0, width, height);

    const density = getAreaDensityFactor(width, height);
    const speedMult = 0.72 + 0.28 * intensityScale;

    // Subtle cool bottom rain-mist glow
    const mistGrad = ctx.createLinearGradient(0, height * 0.72, 0, height);
    mistGrad.addColorStop(0, rgbaStr(mistRgb, 0));
    mistGrad.addColorStop(1, rgbaStr(mistRgb, clamp(0.08 * intensityScale, 0, 0.15)));
    ctx.fillStyle = mistGrad;
    ctx.fillRect(0, height * 0.72, width, height * 0.28);

    // 1. Layered Diagonal Rain Streaks
    const streakCount = Math.min(maxStreaks, Math.max(38, Math.round(108 * density * intensityScale)));
    ctx.lineCap = 'round';

    for (let i = 0; i < streakCount; i++) {
      const s = streaks[i];
      if (animate) {
        s.x += slopeX * s.speed * dt * speedMult;
        s.y += slopeY * s.speed * dt * speedMult;

        if (s.y - s.length > height + 20 || s.x < -80) {
          s.y = -s.length - rng() * 80;
          s.x = rng() * (width + height * 0.26);
        }
      }

      const endX = s.x + slopeX * s.length;
      const endY = s.y + slopeY * s.length;
      const midX = (s.x + endX) * 0.5;
      const midY = (s.y + endY) * 0.5;
      const veil = getCenterVeilAttenuation(midX, midY, width, height, 0.45);
      const a = s.alpha * clamp(intensityScale, 0.45, 1.35) * veil;
      if (a <= 0.01) continue;

      const rgb = s.layer === 1 ? nearRgb : farRgb;
      const grad = ctx.createLinearGradient(s.x, s.y, endX, endY);
      grad.addColorStop(0, rgbaStr(rgb, 0));
      grad.addColorStop(0.55, rgbaStr(rgb, a * 0.65));
      grad.addColorStop(1, rgbaStr(rgb, a));

      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(endX, endY);
      ctx.strokeStyle = grad;
      ctx.lineWidth = s.width;
      ctx.stroke();
    }

    // 2. Subtle Glass-Droplet Condensation Accents
    const dropCount = Math.min(maxDroplets, Math.max(6, Math.round(14 * density * intensityScale)));
    for (let i = 0; i < dropCount; i++) {
      const d = droplets[i];
      if (animate) {
        const creep = Math.max(0, Math.sin(time * 0.65 + d.phase));
        d.y += d.vy * creep * dt * speedMult;
        if (d.y > height + 10) {
          d.y = -10;
          d.x = rng() * width;
        }
      }

      const veil = getCenterVeilAttenuation(d.x, d.y, width, height, 0.25);
      const a = d.alpha * clamp(intensityScale, 0.45, 1.35) * veil;
      if (a <= 0.01) continue;

      // Soft droplet rim + specular highlight
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = rgbaStr(farRgb, a * 0.32);
      ctx.fill();
      ctx.strokeStyle = rgbaStr(nearRgb, a * 0.72);
      ctx.lineWidth = 0.7;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(d.x - d.r * 0.32, d.y - d.r * 0.32, d.r * 0.26, 0, Math.PI * 2);
      ctx.fillStyle = rgbaStr(nearRgb, a * 1.15);
      ctx.fill();
    }

    // 3. Gentle Horizon Raindrop Ripples
    const rippleCount = Math.min(maxRipples, Math.max(4, Math.round(7 * density * intensityScale)));
    for (let i = 0; i < rippleCount; i++) {
      const rp = ripples[i];
      if (animate) {
        rp.age += dt * speedMult;
        if (rp.age >= rp.maxAge) {
          rp.age = 0;
          rp.x = rng() * width;
          rp.y = height * (0.82 + rng() * 0.16);
        }
      }

      const progress = clamp(rp.age / rp.maxAge, 0, 1);
      const rx = 3 + progress * rp.maxRx;
      const ry = rx * 0.26;
      const fade = Math.sin(progress * Math.PI) * (1 - progress * 0.35);
      const a = rp.alpha * fade * clamp(intensityScale, 0.4, 1.3);
      if (a <= 0.008) continue;

      ctx.beginPath();
      ctx.ellipse(rp.x, rp.y, rx, ry, 0, 0, Math.PI * 2);
      ctx.strokeStyle = rgbaStr(nearRgb, a);
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  };

  return {
    resize(nextW, nextH) {
      if (nextW <= 0 || nextH <= 0) return;
      const sx = nextW / w;
      const sy = nextH / h;
      w = nextW;
      h = nextH;
      for (const s of streaks) {
        s.x *= sx;
        s.y *= sy;
      }
      for (const d of droplets) {
        d.x *= sx;
        d.y *= sy;
      }
      for (const rp of ripples) {
        rp.x *= sx;
        rp.y *= sy;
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
