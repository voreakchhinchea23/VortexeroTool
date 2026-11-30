import { AmbientEffectFactory, EffectRenderContext } from '../types';
import {
  clamp,
  getAreaDensityFactor,
  hexToRgb,
  makeSeededRandom,
  rgbaStr,
} from './utils';

interface ArcticStar {
  nx: number;
  ny: number;
  r: number;
  baseAlpha: number;
  freq: number;
  phase: number;
}

interface AuroraRibbon {
  baseY: number;
  ampY: number;
  curtainHeight: number;
  waveFreq: number;
  speed: number;
  phase: number;
  topColor: { r: number; g: number; b: number };
  bottomColor: { r: number; g: number; b: number };
  baseAlpha: number;
}

export const createAuroraBorealisEffect: AmbientEffectFactory = (initW, initH, colors) => {
  void initW;
  void initH;
  const rng = makeSeededRandom(90313);

  const emeraldRgb = hexToRgb(colors.emerald || '#34d399');
  const cyanRgb = hexToRgb(colors.cyan || '#22d3ee');
  const violetRgb = hexToRgb(colors.violet || '#a78bfa');

  const maxStars = 110;
  const stars: ArcticStar[] = Array.from({ length: maxStars }, () => ({
    nx: rng(),
    ny: rng() * 0.72,
    r: 0.55 + rng() * 1.15,
    baseAlpha: 0.18 + rng() * 0.55,
    freq: 0.6 + rng() * 1.4,
    phase: rng() * Math.PI * 2,
  }));

  const ribbons: AuroraRibbon[] = [
    {
      baseY: 0.24,
      ampY: 0.065,
      curtainHeight: 0.28,
      waveFreq: 2.3,
      speed: 0.16,
      phase: 0.4,
      topColor: violetRgb,
      bottomColor: emeraldRgb,
      baseAlpha: 0.26,
    },
    {
      baseY: 0.18,
      ampY: 0.055,
      curtainHeight: 0.24,
      waveFreq: 3.1,
      speed: -0.12,
      phase: 2.1,
      topColor: cyanRgb,
      bottomColor: emeraldRgb,
      baseAlpha: 0.24,
    },
    {
      baseY: 0.3,
      ampY: 0.048,
      curtainHeight: 0.21,
      waveFreq: 1.85,
      speed: 0.1,
      phase: 4.0,
      topColor: violetRgb,
      bottomColor: cyanRgb,
      baseAlpha: 0.18,
    },
  ];

  const drawScene = (context: EffectRenderContext, animate: boolean) => {
    const { ctx, width, height, time, intensityScale } = context;
    ctx.clearRect(0, 0, width, height);

    const t = animate ? time : 4.2;
    const density = getAreaDensityFactor(width, height);

    // 1. Faintly twinkling arctic night stars
    const starCount = Math.min(maxStars, Math.max(36, Math.round(72 * density * Math.min(intensityScale, 1.25))));
    for (let i = 0; i < starCount; i++) {
      const s = stars[i];
      const twinkle = 0.42 + 0.58 * Math.sin(t * s.freq + s.phase);
      const alpha = s.baseAlpha * twinkle * clamp(intensityScale, 0.55, 1.3);
      if (alpha <= 0.01) continue;

      ctx.beginPath();
      ctx.arc(s.nx * width, s.ny * height, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(232, 246, 255, ${alpha.toFixed(3)})`;
      ctx.fill();
    }

    // 2. Fluid undulating translucent aurora curtains across upper sky
    ctx.save();
    ctx.globalCompositeOperation = 'screen';

    const segments = 44;
    const dx = width / segments;

    for (const ribbon of ribbons) {
      const alphaFactor = ribbon.baseAlpha * clamp(intensityScale, 0.42, 1.45);
      for (let i = 0; i < segments; i++) {
        const u0 = i / segments;
        const u1 = (i + 1) / segments;
        const uMid = (u0 + u1) * 0.5;

        const wave0 =
          Math.sin(u0 * Math.PI * ribbon.waveFreq + t * ribbon.speed + ribbon.phase) *
            ribbon.ampY +
          Math.cos(u0 * Math.PI * (ribbon.waveFreq * 1.7) - t * ribbon.speed * 0.8) *
            (ribbon.ampY * 0.42);
        const wave1 =
          Math.sin(u1 * Math.PI * ribbon.waveFreq + t * ribbon.speed + ribbon.phase) *
            ribbon.ampY +
          Math.cos(u1 * Math.PI * (ribbon.waveFreq * 1.7) - t * ribbon.speed * 0.8) *
            (ribbon.ampY * 0.42);

        const yBot0 = (ribbon.baseY + wave0 + ribbon.curtainHeight * 0.38) * height;
        const yBot1 = (ribbon.baseY + wave1 + ribbon.curtainHeight * 0.38) * height;

        const curtainSpan =
          ribbon.curtainHeight *
          height *
          (0.76 + 0.24 * Math.sin(uMid * 9 + t * 0.35 + ribbon.phase));
        const yTop0 = yBot0 - curtainSpan;
        const yTop1 = yBot1 - curtainSpan;

        // Vertical shimmer striations inside curtain
        const striation = 0.62 + 0.38 * Math.sin(uMid * 26 + t * 0.65 + ribbon.phase * 2);
        const edgeFade = Math.sin(uMid * Math.PI); // softly taper near left/right edges
        const stripAlpha = alphaFactor * striation * (0.35 + 0.65 * edgeFade);
        if (stripAlpha <= 0.005) continue;

        const midTop = (yTop0 + yTop1) * 0.5;
        const midBot = (yBot0 + yBot1) * 0.5;
        const grad = ctx.createLinearGradient(0, midBot, 0, midTop);
        grad.addColorStop(0, rgbaStr(ribbon.bottomColor, 0));
        grad.addColorStop(0.18, rgbaStr(ribbon.bottomColor, stripAlpha * 0.95));
        grad.addColorStop(0.62, rgbaStr(ribbon.topColor, stripAlpha * 0.52));
        grad.addColorStop(1, rgbaStr(ribbon.topColor, 0));

        ctx.beginPath();
        ctx.moveTo(i * dx - 0.8, yBot0);
        ctx.lineTo((i + 1) * dx + 0.8, yBot1);
        ctx.lineTo((i + 1) * dx + 0.8, yTop1);
        ctx.lineTo(i * dx - 0.8, yTop0);
        ctx.closePath();
        ctx.fillStyle = grad;
        ctx.fill();
      }
    }

    ctx.restore();
  };

  return {
    resize() {
      // Normalized coordinates adapt naturally to any viewport ratio
    },
    updateAndRender(context) {
      drawScene(context, true);
    },
    renderStatic(context) {
      drawScene(context, false);
    },
  };
};
