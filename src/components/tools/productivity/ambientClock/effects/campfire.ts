import { AmbientEffectFactory, EffectRenderContext } from '../types';
import {
  clamp,
  getAreaDensityFactor,
  getCenterVeilAttenuation,
  hexToRgb,
  lerp,
  makeSeededRandom,
  rgbaStr,
} from './utils';

interface EmberParticle {
  x: number;
  y: number;
  prevX: number;
  prevY: number;
  size: number;
  vy: number;
  vxBase: number;
  curlFreq: number;
  curlAmp: number;
  curlPhase: number;
  age: number;
  maxAge: number;
  flickerFreq: number;
  flickerPhase: number;
  brightness: number;
}

export const createCampfireEffect: AmbientEffectFactory = (initW, initH, colors) => {
  let w = Math.max(1, initW);
  let h = Math.max(1, initH);
  const rng = makeSeededRandom(61907);

  const coreRgb = hexToRgb(colors.core || '#fef08a');
  const midRgb = hexToRgb(colors.ember || '#fb923c');
  const deepRgb = hexToRgb(colors.deep || '#dc2626');

  const spawnX = () => {
    // Concentrate embers loosely along bottom center campfire hearth
    const spread = (rng() + rng()) * 0.5; // triangular distribution around 0.5
    return w * (0.1 + spread * 0.8);
  };

  const resetEmber = (e: EmberParticle, initialRandomY = false) => {
    e.x = spawnX();
    e.y = initialRandomY ? h * (0.15 + rng() * 0.88) : h + 6 + rng() * 18;
    e.prevX = e.x;
    e.prevY = e.y;
    e.size = 1.2 + rng() * 2.6;
    e.vy = 28 + rng() * 56;
    e.vxBase = (rng() - 0.5) * 14;
    e.curlFreq = 1.1 + rng() * 1.9;
    e.curlAmp = 14 + rng() * 32;
    e.curlPhase = rng() * Math.PI * 2;
    e.maxAge = 4.2 + rng() * 5.2;
    e.age = initialRandomY ? rng() * e.maxAge * 0.85 : 0;
    e.flickerFreq = 4 + rng() * 7;
    e.flickerPhase = rng() * Math.PI * 2;
    e.brightness = 0.65 + rng() * 0.35;
  };

  const maxEmbers = 84;
  const embers: EmberParticle[] = Array.from({ length: maxEmbers }, () => {
    const p: EmberParticle = {
      x: 0,
      y: 0,
      prevX: 0,
      prevY: 0,
      size: 2,
      vy: 40,
      vxBase: 0,
      curlFreq: 1.5,
      curlAmp: 20,
      curlPhase: 0,
      age: 0,
      maxAge: 6,
      flickerFreq: 5,
      flickerPhase: 0,
      brightness: 1,
    };
    resetEmber(p, true);
    return p;
  });

  const interpolateEmberColor = (lifeRatio: number) => {
    if (lifeRatio < 0.35) {
      const t = lifeRatio / 0.35;
      return {
        r: Math.round(lerp(coreRgb.r, midRgb.r, t)),
        g: Math.round(lerp(coreRgb.g, midRgb.g, t)),
        b: Math.round(lerp(coreRgb.b, midRgb.b, t)),
      };
    }
    const t = clamp((lifeRatio - 0.35) / 0.65, 0, 1);
    return {
      r: Math.round(lerp(midRgb.r, deepRgb.r, t)),
      g: Math.round(lerp(midRgb.g, deepRgb.g, t)),
      b: Math.round(lerp(midRgb.b, deepRgb.b, t)),
    };
  };

  const drawScene = (context: EffectRenderContext, animate: boolean) => {
    const { ctx, width, height, dt, time, intensityScale } = context;
    ctx.clearRect(0, 0, width, height);

    const density = getAreaDensityFactor(width, height);
    const speedMult = 0.68 + 0.32 * intensityScale;

    // 1. Organically flickering bottom radial firelight glow
    const flickerA =
      0.84 +
      0.07 * Math.sin(time * 2.1) +
      0.05 * Math.sin(time * 4.9 + 1.3) +
      0.04 * Math.cos(time * 8.3 + 2.7);
    const flickerB =
      0.86 +
      0.08 * Math.cos(time * 2.8 + 0.7) +
      0.06 * Math.sin(time * 6.4 + 2.1);

    const fireX = width * (0.5 + 0.015 * Math.sin(time * 1.7));
    const fireY = height * 1.04;

    ctx.save();
    ctx.globalCompositeOperation = 'screen';

    // Outer warm hearth bloom
    const outerRadius = Math.max(width * 0.62, height * 0.56) * (0.94 + 0.06 * flickerA);
    const outerGrad = ctx.createRadialGradient(fireX, fireY, 0, fireX, fireY, outerRadius);
    const outerPeak = clamp(0.28 * intensityScale * flickerA, 0, 0.45);
    outerGrad.addColorStop(0, rgbaStr(midRgb, outerPeak));
    outerGrad.addColorStop(0.38, rgbaStr(deepRgb, outerPeak * 0.68));
    outerGrad.addColorStop(0.75, rgbaStr(deepRgb, outerPeak * 0.2));
    outerGrad.addColorStop(1, rgbaStr(deepRgb, 0));
    ctx.fillStyle = outerGrad;
    ctx.fillRect(0, 0, width, height);

    // Inner incandescent core pulse
    const innerRadius = Math.max(width * 0.34, height * 0.3) * (0.92 + 0.08 * flickerB);
    const innerGrad = ctx.createRadialGradient(fireX, height * 1.02, 0, fireX, height * 1.02, innerRadius);
    const innerPeak = clamp(0.32 * intensityScale * flickerB, 0, 0.52);
    innerGrad.addColorStop(0, rgbaStr(coreRgb, innerPeak));
    innerGrad.addColorStop(0.45, rgbaStr(midRgb, innerPeak * 0.58));
    innerGrad.addColorStop(1, rgbaStr(midRgb, 0));
    ctx.fillStyle = innerGrad;
    ctx.fillRect(0, 0, width, height);

    // 2. Rising curling embers & sparks
    const emberCount = Math.min(maxEmbers, Math.max(18, Math.round(46 * density * intensityScale)));
    for (let i = 0; i < emberCount; i++) {
      const e = embers[i];
      if (animate) {
        e.prevX = e.x;
        e.prevY = e.y;
        e.age += dt * speedMult;

        const curl =
          Math.sin(time * e.curlFreq + e.curlPhase) * e.curlAmp +
          Math.cos(time * e.curlFreq * 0.55 + e.curlPhase * 1.7) * (e.curlAmp * 0.45);
        e.x += (e.vxBase + curl) * dt * speedMult;
        e.y -= e.vy * dt * speedMult;

        if (e.age >= e.maxAge || e.y < -16) {
          resetEmber(e, false);
        }
      }

      const lifeRatio = clamp(e.age / e.maxAge, 0, 1);
      const fadeIn = clamp(lifeRatio / 0.12, 0, 1);
      const fadeOut = 1 - Math.pow(lifeRatio, 1.45);
      const flicker = 0.58 + 0.42 * Math.sin(time * e.flickerFreq + e.flickerPhase);
      const veil = getCenterVeilAttenuation(e.x, e.y, width, height, 0.4);
      const alpha = e.brightness * fadeIn * fadeOut * flicker * clamp(intensityScale, 0.45, 1.45) * veil;
      if (alpha <= 0.01) continue;

      const rgb = interpolateEmberColor(lifeRatio);

      // Soft warm glow halo
      const glowR = e.size * 3.4;
      const g = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, glowR);
      g.addColorStop(0, rgbaStr(coreRgb, alpha * 0.95));
      g.addColorStop(0.35, rgbaStr(rgb, alpha * 0.55));
      g.addColorStop(1, rgbaStr(rgb, 0));
      ctx.beginPath();
      ctx.arc(e.x, e.y, glowR, 0, Math.PI * 2);
      ctx.fillStyle = g;
      ctx.fill();

      // Delicate spark streak trail
      if (animate) {
        ctx.beginPath();
        ctx.moveTo(e.prevX, e.prevY);
        ctx.lineTo(e.x, e.y);
        ctx.strokeStyle = rgbaStr(rgb, alpha * 0.72);
        ctx.lineWidth = e.size * 0.85;
        ctx.lineCap = 'round';
        ctx.stroke();
      }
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
      for (const e of embers) {
        e.x *= sx;
        e.y *= sy;
        e.prevX *= sx;
        e.prevY *= sy;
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
