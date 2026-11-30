import { AmbientEffectFactory, EffectRenderContext } from '../types';
import {
  clamp,
  getAreaDensityFactor,
  getCenterVeilAttenuation,
  hexToRgb,
  makeSeededRandom,
  rgbaStr,
} from './utils';

interface StarPoint {
  nx: number;
  ny: number;
  r: number;
  baseAlpha: number;
  twinkleFreq: number;
  twinklePhase: number;
  tintIdx: number;
  hasFlare: boolean;
}

interface ShootingStar {
  active: boolean;
  startX: number;
  startY: number;
  dx: number;
  dy: number;
  age: number;
  duration: number;
  tailLen: number;
  cooldown: number;
}

export const createStarryNightEffect: AmbientEffectFactory = (initW, initH, colors) => {
  void initW;
  void initH;
  const rng = makeSeededRandom(20269);

  const tints = [
    hexToRgb(colors.white || '#f8fafc'),
    hexToRgb(colors.blue || '#bfdbfe'),
    hexToRgb(colors.indigo || '#c7d2fe'),
    hexToRgb(colors.gold || '#fef3c7'),
  ];

  const maxStars = 220;
  const stars: StarPoint[] = Array.from({ length: maxStars }, (_, idx) => {
    const isBright = idx % 22 === 0;
    return {
      nx: rng(),
      ny: rng(),
      r: isBright ? 1.6 + rng() * 0.9 : 0.45 + rng() * 1.15,
      baseAlpha: isBright ? 0.65 + rng() * 0.3 : 0.2 + rng() * 0.55,
      twinkleFreq: 0.45 + rng() * 1.5,
      twinklePhase: rng() * Math.PI * 2,
      tintIdx: idx % tints.length,
      hasFlare: isBright,
    };
  });

  const shootingStars: ShootingStar[] = [
    {
      active: false,
      startX: 0.18,
      startY: 0.14,
      dx: 0.26,
      dy: 0.14,
      age: 0,
      duration: 1.05,
      tailLen: 120,
      cooldown: 1.6,
    },
    {
      active: false,
      startX: 0.62,
      startY: 0.1,
      dx: 0.22,
      dy: 0.12,
      age: 0,
      duration: 0.95,
      tailLen: 95,
      cooldown: 5.4,
    },
  ];

  const spawnShootingStar = (s: ShootingStar) => {
    s.active = true;
    s.age = 0;
    s.duration = 0.85 + rng() * 0.45;
    s.startX = 0.08 + rng() * 0.68;
    s.startY = 0.06 + rng() * 0.34;
    const angle = (18 + rng() * 22) * (Math.PI / 180);
    const dist = 0.18 + rng() * 0.18;
    s.dx = Math.cos(angle) * dist;
    s.dy = Math.sin(angle) * dist;
    s.tailLen = 85 + rng() * 75;
  };

  const drawScene = (context: EffectRenderContext, animate: boolean) => {
    const { ctx, width, height, dt, time, intensityScale } = context;
    ctx.clearRect(0, 0, width, height);

    const t = animate ? time : 2.5;
    const density = getAreaDensityFactor(width, height);

    // 1. Subtle deep indigo Milky Way glow diagonal band
    const nebulaGrad = ctx.createRadialGradient(
      width * 0.55,
      height * 0.35,
      0,
      width * 0.55,
      height * 0.35,
      Math.max(width, height) * 0.62
    );
    nebulaGrad.addColorStop(0, rgbaStr(tints[2], clamp(0.08 * intensityScale, 0, 0.14)));
    nebulaGrad.addColorStop(0.55, rgbaStr(tints[1], clamp(0.03 * intensityScale, 0, 0.06)));
    nebulaGrad.addColorStop(1, rgbaStr(tints[2], 0));
    ctx.fillStyle = nebulaGrad;
    ctx.fillRect(0, 0, width, height);

    // 2. Twinkling stars
    const starCount = Math.min(maxStars, Math.max(70, Math.round(145 * density * intensityScale)));
    for (let i = 0; i < starCount; i++) {
      const s = stars[i];
      const x = s.nx * width;
      const y = s.ny * height;
      const twinkle = 0.45 + 0.55 * Math.sin(t * s.twinkleFreq + s.twinklePhase);
      const veil = getCenterVeilAttenuation(x, y, width, height, 0.35);
      const alpha = s.baseAlpha * twinkle * clamp(intensityScale, 0.5, 1.35) * veil;
      if (alpha <= 0.01) continue;

      const rgb = tints[s.tintIdx];
      ctx.beginPath();
      ctx.arc(x, y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = rgbaStr(rgb, alpha);
      ctx.fill();

      if (s.hasFlare) {
        const arm = s.r * 3.2 * (0.75 + 0.25 * twinkle);
        ctx.strokeStyle = rgbaStr(rgb, alpha * 0.55);
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        ctx.moveTo(x - arm, y);
        ctx.lineTo(x + arm, y);
        ctx.moveTo(x, y - arm);
        ctx.lineTo(x, y + arm);
        ctx.stroke();
      }
    }

    // 3. Occasional gentle shooting stars
    if (animate) {
      const rateScale = intensityScale > 1.2 ? 0.72 : intensityScale < 0.7 ? 1.55 : 1.0;
      for (const meteor of shootingStars) {
        if (!meteor.active) {
          meteor.cooldown -= dt;
          if (meteor.cooldown <= 0) {
            spawnShootingStar(meteor);
            meteor.cooldown = (3.8 + rng() * 5.2) * rateScale;
          }
          continue;
        }

        meteor.age += dt;
        const progress = meteor.age / meteor.duration;
        if (progress >= 1) {
          meteor.active = false;
          continue;
        }

        // Smooth cubic ease-out trajectory
        const eased = 1 - Math.pow(1 - progress, 2.2);
        const headX = (meteor.startX + meteor.dx * eased) * width;
        const headY = (meteor.startY + meteor.dy * eased) * height;
        const dirLen = Math.hypot(meteor.dx * width, meteor.dy * height) || 1;
        const ux = (meteor.dx * width) / dirLen;
        const uy = (meteor.dy * height) / dirLen;

        const tailScale = Math.sin(progress * Math.PI);
        const tailX = headX - ux * meteor.tailLen * tailScale;
        const tailY = headY - uy * meteor.tailLen * tailScale;
        const alpha = tailScale * clamp(intensityScale, 0.55, 1.35);

        const trailGrad = ctx.createLinearGradient(tailX, tailY, headX, headY);
        trailGrad.addColorStop(0, rgbaStr(tints[1], 0));
        trailGrad.addColorStop(0.65, rgbaStr(tints[1], alpha * 0.45));
        trailGrad.addColorStop(1, rgbaStr(tints[0], alpha * 0.95));

        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(headX, headY);
        ctx.strokeStyle = trailGrad;
        ctx.lineWidth = 1.8;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Crisp glowing meteor head
        const headGlow = ctx.createRadialGradient(headX, headY, 0, headX, headY, 6);
        headGlow.addColorStop(0, rgbaStr(tints[0], alpha));
        headGlow.addColorStop(1, rgbaStr(tints[1], 0));
        ctx.beginPath();
        ctx.arc(headX, headY, 6, 0, Math.PI * 2);
        ctx.fillStyle = headGlow;
        ctx.fill();
      }
    }
  };

  return {
    resize() {
      // Normalized star positions scale across viewports cleanly
    },
    updateAndRender(context) {
      drawScene(context, true);
    },
    renderStatic(context) {
      drawScene(context, false);
    },
  };
};
