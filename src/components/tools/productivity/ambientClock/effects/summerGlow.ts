import { AmbientEffectFactory, EffectRenderContext } from '../types';
import {
  clamp,
  getAreaDensityFactor,
  getCenterVeilAttenuation,
  hexToRgb,
  makeSeededRandom,
  rgbaStr,
} from './utils';

interface BokehOrb {
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  phase: number;
  freq: number;
  baseAlpha: number;
  tone: 'gold' | 'amber' | 'cream';
}

interface DustMote {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  phase: number;
  freq: number;
  alpha: number;
}

interface SunBeam {
  angleDeg: number;
  spreadDeg: number;
  phase: number;
  speed: number;
  alpha: number;
}

export const createSummerGlowEffect: AmbientEffectFactory = (initW, initH, colors) => {
  let w = Math.max(1, initW);
  let h = Math.max(1, initH);
  const rng = makeSeededRandom(31891);

  const goldRgb = hexToRgb(colors.gold || '#fde68a');
  const amberRgb = hexToRgb(colors.amber || '#f59e0b');
  const creamRgb = hexToRgb(colors.cream || '#fff7d6');

  const beams: SunBeam[] = [
    { angleDeg: 132, spreadDeg: 11, phase: 0.2, speed: 0.22, alpha: 0.085 },
    { angleDeg: 146, spreadDeg: 14, phase: 1.7, speed: 0.18, alpha: 0.075 },
    { angleDeg: 161, spreadDeg: 10, phase: 3.1, speed: 0.25, alpha: 0.065 },
    { angleDeg: 120, spreadDeg: 8, phase: 4.4, speed: 0.2, alpha: 0.055 },
    { angleDeg: 173, spreadDeg: 12, phase: 5.3, speed: 0.16, alpha: 0.05 },
  ];

  const maxBokeh = 28;
  const bokehs: BokehOrb[] = Array.from({ length: maxBokeh }, (_, idx) => ({
    x: rng() * w,
    y: rng() * h,
    radius: 16 + rng() * 38,
    vx: -4 - rng() * 8,
    vy: -5 - rng() * 9,
    phase: rng() * Math.PI * 2,
    freq: 0.3 + rng() * 0.45,
    baseAlpha: 0.05 + rng() * 0.095,
    tone: idx % 3 === 0 ? 'cream' : idx % 3 === 1 ? 'gold' : 'amber',
  }));

  const maxMotes = 64;
  const motes: DustMote[] = Array.from({ length: maxMotes }, () => ({
    x: rng() * w,
    y: rng() * h,
    r: 1.0 + rng() * 2.4,
    vx: -6 + rng() * 3,
    vy: -8 - rng() * 12,
    phase: rng() * Math.PI * 2,
    freq: 0.8 + rng() * 1.1,
    alpha: 0.22 + rng() * 0.48,
  }));

  const drawScene = (context: EffectRenderContext, animate: boolean) => {
    const { ctx, width, height, dt, time, intensityScale } = context;
    ctx.clearRect(0, 0, width, height);

    const density = getAreaDensityFactor(width, height);
    const speedMult = 0.65 + 0.35 * intensityScale;

    // 1. Warm Golden-Hour Corner Sun Bloom (top-right)
    const sunX = width * 0.9;
    const sunY = height * 0.08;
    const diag = Math.hypot(width, height);
    const sunRadius = diag * 0.68;
    const pulseBloom = 0.92 + 0.08 * Math.sin(time * 0.35);

    const sunGrad = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, sunRadius);
    sunGrad.addColorStop(0, rgbaStr(creamRgb, clamp(0.28 * intensityScale * pulseBloom, 0, 0.42)));
    sunGrad.addColorStop(0.28, rgbaStr(goldRgb, clamp(0.16 * intensityScale * pulseBloom, 0, 0.26)));
    sunGrad.addColorStop(0.62, rgbaStr(amberRgb, clamp(0.06 * intensityScale, 0, 0.12)));
    sunGrad.addColorStop(1, rgbaStr(amberRgb, 0));
    ctx.fillStyle = sunGrad;
    ctx.fillRect(0, 0, width, height);

    // 2. Soft Diagonal Sunbeams radiating from top corner
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const originX = width * 0.94;
    const originY = -height * 0.06;
    const beamReach = diag * 1.08;

    for (const beam of beams) {
      const sway = Math.sin(time * beam.speed + beam.phase) * 2.2;
      const a1 = ((beam.angleDeg + sway - beam.spreadDeg * 0.5) * Math.PI) / 180;
      const a2 = ((beam.angleDeg + sway + beam.spreadDeg * 0.5) * Math.PI) / 180;
      const midAngle = (a1 + a2) * 0.5;

      const beamOpacity =
        beam.alpha * (0.78 + 0.22 * Math.sin(time * 0.45 + beam.phase)) * clamp(intensityScale, 0.35, 1.35);

      const bGrad = ctx.createLinearGradient(
        originX,
        originY,
        originX + Math.cos(midAngle) * beamReach,
        originY + Math.sin(midAngle) * beamReach
      );
      bGrad.addColorStop(0, rgbaStr(creamRgb, beamOpacity * 1.25));
      bGrad.addColorStop(0.35, rgbaStr(goldRgb, beamOpacity * 0.72));
      bGrad.addColorStop(0.8, rgbaStr(amberRgb, beamOpacity * 0.18));
      bGrad.addColorStop(1, rgbaStr(amberRgb, 0));

      ctx.beginPath();
      ctx.moveTo(originX, originY);
      ctx.lineTo(originX + Math.cos(a1) * beamReach, originY + Math.sin(a1) * beamReach);
      ctx.lineTo(originX + Math.cos(a2) * beamReach, originY + Math.sin(a2) * beamReach);
      ctx.closePath();
      ctx.fillStyle = bGrad;
      ctx.fill();
    }

    // 3. Drifting Sunlit Bokeh Orbs
    const bokehCount = Math.min(maxBokeh, Math.max(8, Math.round(16 * density * intensityScale)));
    for (let i = 0; i < bokehCount; i++) {
      const b = bokehs[i];
      if (animate) {
        b.x += (b.vx + Math.sin(time * 0.35 + b.phase) * 4) * dt * speedMult;
        b.y += (b.vy + Math.cos(time * 0.28 + b.phase) * 2.5) * dt * speedMult;

        if (b.x < -b.radius * 2) b.x = width + b.radius * 1.6;
        if (b.y < -b.radius * 2) {
          b.y = height + b.radius * 1.6;
          b.x = rng() * width;
        }
      }

      const shimmer = 0.65 + 0.35 * Math.sin(time * b.freq + b.phase);
      const veil = getCenterVeilAttenuation(b.x, b.y, width, height, 0.35);
      const alpha = b.baseAlpha * shimmer * clamp(intensityScale, 0.4, 1.35) * veil;
      if (alpha <= 0.004) continue;

      const col = b.tone === 'cream' ? creamRgb : b.tone === 'gold' ? goldRgb : amberRgb;
      const g = ctx.createRadialGradient(b.x, b.y, b.radius * 0.1, b.x, b.y, b.radius);
      g.addColorStop(0, rgbaStr(col, alpha * 0.85));
      g.addColorStop(0.68, rgbaStr(col, alpha * 0.45));
      g.addColorStop(0.88, rgbaStr(creamRgb, alpha * 0.65));
      g.addColorStop(1, rgbaStr(col, 0));

      ctx.beginPath();
      ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
      ctx.fillStyle = g;
      ctx.fill();
    }

    // 4. Fine Sunlit Dust Motes
    const moteCount = Math.min(maxMotes, Math.max(14, Math.round(36 * density * intensityScale)));
    for (let i = 0; i < moteCount; i++) {
      const m = motes[i];
      if (animate) {
        m.x += (m.vx + Math.sin(time * 0.7 + m.phase) * 5) * dt * speedMult;
        m.y += m.vy * dt * speedMult;

        if (m.y < -10) {
          m.y = height + 10;
          m.x = rng() * width;
        }
        if (m.x < -10) m.x = width + 10;
        if (m.x > width + 10) m.x = -10;
      }

      const twinkle = 0.35 + 0.65 * Math.abs(Math.sin(time * m.freq + m.phase));
      const veil = getCenterVeilAttenuation(m.x, m.y, width, height, 0.42);
      const a = m.alpha * twinkle * clamp(intensityScale, 0.4, 1.4) * veil;
      if (a <= 0.01) continue;

      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      ctx.fillStyle = rgbaStr(creamRgb, a);
      ctx.fill();
    }

    ctx.restore();
  };

  return {
    resize(nextW, nextH) {
      if (nextW <= 0 || nextH <= 0) return;
      const sx = nextW / w;
      const sy = nextH / h;
      w = nextW;
      h = nextH;
      for (const b of bokehs) {
        b.x *= sx;
        b.y *= sy;
      }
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
