import { SandclockFinishSpec } from './types';

export const SANDCLOCK_VIEW_W = 240;
export const SANDCLOCK_VIEW_H = 340;
export const SANDCLOCK_CX = 120;
export const SANDCLOCK_TOP_CAP_Y = 22;
export const SANDCLOCK_TOP_SEAT_Y = 44;
export const SANDCLOCK_NECK_Y = 170;
export const SANDCLOCK_BOTTOM_SEAT_Y = 296;
export const SANDCLOCK_BOTTOM_CAP_Y = 318;
export const SANDCLOCK_CHAMBER_H = SANDCLOCK_NECK_Y - SANDCLOCK_TOP_SEAT_Y; // 126
export const SANDCLOCK_MAX_FILL = 0.78;

const clamp = (val: number, min: number, max: number): number =>
  Math.max(min, Math.min(max, val));

/**
 * Exact smooth inner contour half-width for either upper or lower blown-glass chamber.
 * distNorm = 0 at narrow capillary neck waist; distNorm = 1 at brass/wood collar seat.
 */
export const getInnerBulbHalfWidth = (distNorm: number): number => {
  const t = clamp(distNorm, 0, 1);
  const bell = Math.pow(Math.sin(Math.PI * 0.62 * t), 1.38);
  const collarTaper = t > 0.87 ? ((t - 0.87) / 0.13) * 5.2 : 0;
  return Math.max(3.8, 3.8 + 56.5 * bell - collarTaper);
};

// Precomputed area LUT mapping cumulative neck->collar normalized area [0..1] to distNorm [0..1].
const LUT_STEPS = 240;
const AREA_LUT: number[] = (() => {
  const cumulative: number[] = new Array(LUT_STEPS + 1).fill(0);
  let acc = 0;
  let prevW = getInnerBulbHalfWidth(0);
  for (let i = 1; i <= LUT_STEPS; i++) {
    const t = i / LUT_STEPS;
    const w = getInnerBulbHalfWidth(t);
    acc += (prevW + w) * 0.5;
    cumulative[i] = acc;
    prevW = w;
  }
  const total = acc || 1;
  return cumulative.map((v) => v / total);
})();

export const areaFractionToDistNorm = (fraction: number): number => {
  const target = clamp(fraction, 0, 1);
  if (target <= 0) return 0;
  if (target >= 1) return 1;

  let lo = 0;
  let hi = LUT_STEPS;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (AREA_LUT[mid] < target) lo = mid + 1;
    else hi = mid;
  }
  const idx = Math.max(1, lo);
  const a0 = AREA_LUT[idx - 1];
  const a1 = AREA_LUT[idx];
  const frac = a1 > a0 ? (target - a0) / (a1 - a0) : 0;
  return ((idx - 1 + frac) / LUT_STEPS);
};

export interface GlassContourPoint {
  x: number;
  y: number;
}

export const getFullVesselContourPoints = (
  stepsPerChamber = 44,
  wallOffset = 0
): GlassContourPoint[] => {
  const rightPoints: GlassContourPoint[] = [];
  // Upper chamber from top collar (dist = 1) down to neck (dist = 0)
  for (let i = 0; i <= stepsPerChamber; i++) {
    const dist = 1 - i / stepsPerChamber;
    const y = SANDCLOCK_NECK_Y - dist * SANDCLOCK_CHAMBER_H;
    const w = getInnerBulbHalfWidth(dist) + wallOffset;
    rightPoints.push({ x: SANDCLOCK_CX + w, y });
  }
  // Lower chamber from neck (dist = 0) down to bottom collar (dist = 1)
  for (let i = 1; i <= stepsPerChamber; i++) {
    const dist = i / stepsPerChamber;
    const y = SANDCLOCK_NECK_Y + dist * SANDCLOCK_CHAMBER_H;
    const w = getInnerBulbHalfWidth(dist) + wallOffset;
    rightPoints.push({ x: SANDCLOCK_CX + w, y });
  }
  const leftPoints: GlassContourPoint[] = rightPoints
    .slice()
    .reverse()
    .map((pt) => ({ x: SANDCLOCK_CX - (pt.x - SANDCLOCK_CX), y: pt.y }));

  return [...rightPoints, ...leftPoints];
};

export const buildGlassVesselSvgPath = (wallOffset = 0): string => {
  const pts = getFullVesselContourPoints(42, wallOffset);
  if (pts.length === 0) return '';
  return (
    `M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)} ` +
    pts
      .slice(1)
      .map((p) => `L ${p.x.toFixed(2)} ${p.y.toFixed(2)}`)
      .join(' ') +
    ' Z'
  );
};

export const buildLeftGlassSpecularSvgPath = (): string => {
  const pts: GlassContourPoint[] = [];
  for (let i = 0; i <= 26; i++) {
    const dist = 0.94 - (i / 26) * 0.86;
    const y = SANDCLOCK_NECK_Y - dist * SANDCLOCK_CHAMBER_H;
    const w = getInnerBulbHalfWidth(dist) - 5.5;
    pts.push({ x: SANDCLOCK_CX - Math.max(1.5, w), y });
  }
  for (let i = 0; i <= 26; i++) {
    const dist = 0.08 + (i / 26) * 0.86;
    const y = SANDCLOCK_NECK_Y + dist * SANDCLOCK_CHAMBER_H;
    const w = getInnerBulbHalfWidth(dist) - 5.5;
    pts.push({ x: SANDCLOCK_CX - Math.max(1.5, w), y });
  }
  return `M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)} ` + pts.slice(1).map((p) => `L ${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(' ');
};

export const buildRightGlassRimSvgPath = (): string => {
  const pts: GlassContourPoint[] = [];
  for (let i = 0; i <= 26; i++) {
    const dist = 0.94 - (i / 26) * 0.86;
    const y = SANDCLOCK_NECK_Y - dist * SANDCLOCK_CHAMBER_H;
    const w = getInnerBulbHalfWidth(dist) - 3.2;
    pts.push({ x: SANDCLOCK_CX + Math.max(2, w), y });
  }
  for (let i = 0; i <= 26; i++) {
    const dist = 0.08 + (i / 26) * 0.86;
    const y = SANDCLOCK_NECK_Y + dist * SANDCLOCK_CHAMBER_H;
    const w = getInnerBulbHalfWidth(dist) - 3.2;
    pts.push({ x: SANDCLOCK_CX + Math.max(2, w), y });
  }
  return `M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)} ` + pts.slice(1).map((p) => `L ${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(' ');
};

interface FallingGrain {
  xOffset: number;
  y: number;
  vy: number;
  vx: number;
  size: number;
  alpha: number;
  bright: boolean;
}

interface BounceGrain {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  bright: boolean;
}

interface StaticTextureGrain {
  u: number; // -1..1 horizontal fraction across max width
  v: number; // 0..1 vertical fraction in chamber
  size: number;
  bright: boolean;
  alpha: number;
}

export interface SandSimulationState {
  falling: FallingGrain[];
  avalanche: BounceGrain[];
  speckles: StaticTextureGrain[];
  lastFlowRate: number;
}

const deterministicRng = (seed: number) => {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
};

export const createSandSimulationState = (): SandSimulationState => {
  const rand = deterministicRng(42079);
  const falling: FallingGrain[] = Array.from({ length: 56 }, (_, idx) => ({
    xOffset: (rand() - 0.5) * 3.0,
    y: SANDCLOCK_NECK_Y + (idx / 56) * SANDCLOCK_CHAMBER_H,
    vy: 145 + rand() * 55,
    vx: (rand() - 0.5) * 6,
    size: 0.75 + rand() * 0.95,
    alpha: 0.45 + rand() * 0.5,
    bright: rand() > 0.55,
  }));

  const avalanche: BounceGrain[] = [];

  const speckles: StaticTextureGrain[] = Array.from({ length: 340 }, () => ({
    u: (rand() - 0.5) * 1.92,
    v: rand(),
    size: 0.65 + rand() * 0.95,
    bright: rand() > 0.46,
    alpha: 0.14 + rand() * 0.24,
  }));

  return {
    falling,
    avalanche,
    speckles,
    lastFlowRate: 0,
  };
};

export interface RenderSandclockFrameParams {
  ctx: CanvasRenderingContext2D;
  state: SandSimulationState;
  progress: number; // 0 = full top / empty bottom, 1 = empty top / full bottom
  isFlowing: boolean;
  isFlipping: boolean;
  dt: number;
  timeSec: number;
  finish: SandclockFinishSpec;
  reducedMotion: boolean;
}

export const computeSandGeometry = (progress: number, isFlowing: boolean) => {
  const p = clamp(progress, 0, 1);
  const upperFraction = (1 - p) * SANDCLOCK_MAX_FILL;
  const lowerFraction = p * SANDCLOCK_MAX_FILL;

  const upperDist = areaFractionToDistNorm(upperFraction);
  const upperRimY = SANDCLOCK_NECK_Y - upperDist * SANDCLOCK_CHAMBER_H;
  const upperRimHalfW = getInnerBulbHalfWidth(upperDist);
  const flowFunnelScale = isFlowing && p > 0.002 && p < 0.996 ? 1 : 0.35;
  const funnelMaxDrop = Math.max(0, (SANDCLOCK_NECK_Y - upperRimY - 4) * 0.44);
  const funnelApexY = Math.min(
    SANDCLOCK_NECK_Y - 1,
    upperRimY + Math.min(funnelMaxDrop, (6 + p * 18) * flowFunnelScale)
  );

  // Lower chamber accumulates from collar (dist = 1) upward toward neck (dist = 0)
  const lowerDist = lowerFraction > 0.0005 ? areaFractionToDistNorm(1 - lowerFraction) : 1;
  const lowerFlatY = SANDCLOCK_NECK_Y + lowerDist * SANDCLOCK_CHAMBER_H;
  const lowerHalfW = getInnerBulbHalfWidth(lowerDist);
  const coneFactor = lowerFraction > 0.002 ? Math.min(1, p * 4.5) : 0;
  const coneRise = Math.min(27, lowerHalfW * 0.42) * coneFactor;
  const lowerApexY = clamp(lowerFlatY - coneRise, SANDCLOCK_NECK_Y + 14, SANDCLOCK_BOTTOM_SEAT_Y - 0.5);
  const lowerEdgeY = clamp(
    lowerFlatY + coneRise * 0.62,
    lowerApexY + 1,
    SANDCLOCK_BOTTOM_SEAT_Y
  );

  return {
    progress: p,
    upperFraction,
    lowerFraction,
    upperDist,
    upperRimY,
    upperRimHalfW,
    funnelApexY,
    lowerDist,
    lowerFlatY,
    lowerHalfW,
    lowerApexY,
    lowerEdgeY,
  };
};

let cachedVesselPath: Path2D | null = null;
const getVesselPath2D = (): Path2D | null => {
  if (typeof Path2D === 'undefined') return null;
  if (!cachedVesselPath) {
    cachedVesselPath = new Path2D(buildGlassVesselSvgPath(0));
  }
  return cachedVesselPath;
};

export const renderSandclockFrame = ({
  ctx,
  state,
  progress,
  isFlowing,
  isFlipping,
  dt,
  timeSec,
  finish,
  reducedMotion,
}: RenderSandclockFrameParams): void => {
  ctx.clearRect(0, 0, SANDCLOCK_VIEW_W, SANDCLOCK_VIEW_H);

  const geom = computeSandGeometry(progress, isFlowing);
  const activeStream = isFlowing && !isFlipping && geom.progress < 0.996;
  const safeDt = reducedMotion ? 0 : clamp(dt, 0, 0.05);

  ctx.save();
  const vesselPath = getVesselPath2D();
  if (vesselPath) {
    ctx.clip(vesselPath);
  } else {
    const pts = getFullVesselContourPoints(36, 0);
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.closePath();
    ctx.clip();
  }

  // Subtle ambient glass inner depth tint
  ctx.fillStyle = finish.glassTint;
  ctx.fillRect(40, SANDCLOCK_TOP_SEAT_Y, 160, SANDCLOCK_BOTTOM_SEAT_Y - SANDCLOCK_TOP_SEAT_Y);

  // 1. UPPER CHAMBER SAND MASS (concave funnel surface draining toward neck)
  if (geom.upperFraction > 0.002) {
    const { upperRimY, upperRimHalfW, funnelApexY } = geom;

    const upperGrad = ctx.createLinearGradient(
      SANDCLOCK_CX - 55,
      upperRimY,
      SANDCLOCK_CX + 55,
      SANDCLOCK_NECK_Y
    );
    upperGrad.addColorStop(0, finish.sandLight);
    upperGrad.addColorStop(0.45, finish.sandMid);
    upperGrad.addColorStop(0.84, finish.sandDark);
    upperGrad.addColorStop(1, finish.sandShadow);

    ctx.beginPath();
    ctx.moveTo(SANDCLOCK_CX - 70, SANDCLOCK_NECK_Y + 4);
    ctx.lineTo(SANDCLOCK_CX - 70, upperRimY);
    ctx.lineTo(SANDCLOCK_CX - upperRimHalfW - 4, upperRimY);
    ctx.quadraticCurveTo(
      SANDCLOCK_CX - upperRimHalfW * 0.36,
      upperRimY + (funnelApexY - upperRimY) * 0.25,
      SANDCLOCK_CX,
      funnelApexY
    );
    ctx.quadraticCurveTo(
      SANDCLOCK_CX + upperRimHalfW * 0.36,
      upperRimY + (funnelApexY - upperRimY) * 0.25,
      SANDCLOCK_CX + upperRimHalfW + 4,
      upperRimY
    );
    ctx.lineTo(SANDCLOCK_CX + 70, upperRimY);
    ctx.lineTo(SANDCLOCK_CX + 70, SANDCLOCK_NECK_Y + 4);
    ctx.closePath();
    ctx.fillStyle = upperGrad;
    ctx.fill();

    // Concave funnel bowl interior shadow (creates strong 3D funnel crater illusion)
    const funnelShade = ctx.createRadialGradient(
      SANDCLOCK_CX,
      funnelApexY + 2,
      1,
      SANDCLOCK_CX,
      upperRimY + (funnelApexY - upperRimY) * 0.4,
      Math.max(10, upperRimHalfW * 0.92)
    );
    funnelShade.addColorStop(0, 'rgba(0,0,0,0.34)');
    funnelShade.addColorStop(0.5, 'rgba(0,0,0,0.14)');
    funnelShade.addColorStop(1, 'rgba(255,255,255,0.16)');

    ctx.beginPath();
    ctx.moveTo(SANDCLOCK_CX - upperRimHalfW, upperRimY);
    ctx.quadraticCurveTo(
      SANDCLOCK_CX - upperRimHalfW * 0.36,
      upperRimY + (funnelApexY - upperRimY) * 0.25,
      SANDCLOCK_CX,
      funnelApexY
    );
    ctx.quadraticCurveTo(
      SANDCLOCK_CX + upperRimHalfW * 0.36,
      upperRimY + (funnelApexY - upperRimY) * 0.25,
      SANDCLOCK_CX + upperRimHalfW,
      upperRimY
    );
    ctx.quadraticCurveTo(
      SANDCLOCK_CX,
      upperRimY - Math.min(7, (funnelApexY - upperRimY) * 0.35 + 2.5),
      SANDCLOCK_CX - upperRimHalfW,
      upperRimY
    );
    ctx.closePath();
    ctx.fillStyle = funnelShade;
    ctx.fill();

    // Specular sunlit lip along upper rim crest
    ctx.beginPath();
    ctx.moveTo(SANDCLOCK_CX - upperRimHalfW, upperRimY);
    ctx.quadraticCurveTo(
      SANDCLOCK_CX - upperRimHalfW * 0.36,
      upperRimY + (funnelApexY - upperRimY) * 0.25,
      SANDCLOCK_CX,
      funnelApexY
    );
    ctx.quadraticCurveTo(
      SANDCLOCK_CX + upperRimHalfW * 0.36,
      upperRimY + (funnelApexY - upperRimY) * 0.25,
      SANDCLOCK_CX + upperRimHalfW,
      upperRimY
    );
    ctx.strokeStyle = finish.sandGlint;
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = 1.25;
    ctx.stroke();
    ctx.globalAlpha = 1;

    // Clipped subtle downward-sinking micro-grains in upper sand mass
    ctx.save();
    ctx.beginPath();
    ctx.rect(40, upperRimY, 160, SANDCLOCK_NECK_Y - upperRimY);
    ctx.clip();
    const sinkDrift = activeStream && !reducedMotion ? (timeSec * 0.045) % 1 : 0;
    for (let i = 0; i < state.speckles.length; i += 2) {
      const sp = state.speckles[i];
      const vPos = (sp.v + sinkDrift) % 1;
      const py = upperRimY + vPos * Math.max(4, SANDCLOCK_NECK_Y - upperRimY);
      const dist = (SANDCLOCK_NECK_Y - py) / SANDCLOCK_CHAMBER_H;
      const hw = getInnerBulbHalfWidth(dist);
      const px = SANDCLOCK_CX + sp.u * hw * 0.92;
      if (Math.abs(px - SANDCLOCK_CX) < hw - 1 && py > upperRimY + 2) {
        ctx.globalAlpha = sp.alpha * 0.72;
        ctx.fillStyle = sp.bright ? finish.sandGlint : finish.sandShadow;
        ctx.fillRect(px, py, sp.size, sp.size);
      }
    }
    ctx.restore();
    ctx.globalAlpha = 1;
  }

  // 2. LOWER CHAMBER CONICAL PILE (natural 33 deg angle of repose)
  if (geom.lowerFraction > 0.001) {
    const { lowerApexY, lowerEdgeY, lowerHalfW } = geom;
    const coneW = Math.max(14, lowerHalfW + 12);

    const buildPileSubpath = () => {
      ctx.beginPath();
      ctx.moveTo(SANDCLOCK_CX - 72, SANDCLOCK_BOTTOM_SEAT_Y + 4);
      ctx.lineTo(SANDCLOCK_CX - 72, lowerEdgeY);
      ctx.quadraticCurveTo(
        SANDCLOCK_CX - coneW * 0.42,
        lowerApexY + (lowerEdgeY - lowerApexY) * 0.45,
        SANDCLOCK_CX,
        lowerApexY
      );
      ctx.quadraticCurveTo(
        SANDCLOCK_CX + coneW * 0.42,
        lowerApexY + (lowerEdgeY - lowerApexY) * 0.45,
        SANDCLOCK_CX + 72,
        lowerEdgeY
      );
      ctx.lineTo(SANDCLOCK_CX + 72, SANDCLOCK_BOTTOM_SEAT_Y + 4);
      ctx.closePath();
    };

    const pileGrad = ctx.createLinearGradient(
      SANDCLOCK_CX - 56,
      lowerApexY,
      SANDCLOCK_CX + 62,
      SANDCLOCK_BOTTOM_SEAT_Y
    );
    pileGrad.addColorStop(0, finish.sandLight);
    pileGrad.addColorStop(0.42, finish.sandMid);
    pileGrad.addColorStop(0.78, finish.sandDark);
    pileGrad.addColorStop(1, finish.sandShadow);

    buildPileSubpath();
    ctx.fillStyle = pileGrad;
    ctx.fill();

    // Right-flank directional light falloff for tactile conical pyramid relief
    ctx.save();
    buildPileSubpath();
    ctx.clip();
    const flankGrad = ctx.createLinearGradient(
      SANDCLOCK_CX - 8,
      lowerApexY,
      SANDCLOCK_CX + 58,
      SANDCLOCK_BOTTOM_SEAT_Y
    );
    flankGrad.addColorStop(0, 'rgba(255,255,255,0.22)');
    flankGrad.addColorStop(0.28, 'rgba(255,255,255,0.0)');
    flankGrad.addColorStop(0.45, 'rgba(0,0,0,0.08)');
    flankGrad.addColorStop(1, 'rgba(0,0,0,0.28)');
    ctx.fillStyle = flankGrad;
    ctx.fillRect(40, lowerApexY - 4, 160, SANDCLOCK_BOTTOM_SEAT_Y - lowerApexY + 8);

    // Subtle geological strata arcs and silica grain texture inside the lower mound
    const pileH = Math.max(4, SANDCLOCK_BOTTOM_SEAT_Y - lowerApexY);
    for (let i = 1; i < state.speckles.length; i += 2) {
      const sp = state.speckles[i];
      const py = lowerApexY + sp.v * pileH;
      const dist = (py - SANDCLOCK_NECK_Y) / SANDCLOCK_CHAMBER_H;
      const hw = getInnerBulbHalfWidth(dist);
      const px = SANDCLOCK_CX + sp.u * hw * 0.94;
      const slopeY =
        lowerApexY +
        Math.pow(Math.min(1, Math.abs(px - SANDCLOCK_CX) / coneW), 1.05) *
          (lowerEdgeY - lowerApexY);
      if (py >= slopeY + 1) {
        ctx.globalAlpha = sp.alpha;
        ctx.fillStyle = sp.bright ? finish.sandGlint : finish.sandShadow;
        ctx.fillRect(px, py, sp.size, sp.size);
      }
    }
    ctx.restore();
    ctx.globalAlpha = 1;

    // Bright ridge line along left sunlit slope + impact peak highlight
    ctx.beginPath();
    ctx.moveTo(SANDCLOCK_CX - coneW * 0.85, lowerEdgeY);
    ctx.quadraticCurveTo(
      SANDCLOCK_CX - coneW * 0.36,
      lowerApexY + (lowerEdgeY - lowerApexY) * 0.43,
      SANDCLOCK_CX,
      lowerApexY
    );
    ctx.quadraticCurveTo(
      SANDCLOCK_CX + coneW * 0.36,
      lowerApexY + (lowerEdgeY - lowerApexY) * 0.45,
      SANDCLOCK_CX + coneW * 0.85,
      lowerEdgeY
    );
    ctx.strokeStyle = finish.sandGlint;
    ctx.globalAlpha = 0.42;
    ctx.lineWidth = 1.15;
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  // 3. GRAVITY POURING STREAM + INDIVIDUAL FALLING & BOUNCING GRAINS
  const streamStartY = SANDCLOCK_NECK_Y - 1;
  const streamEndY = geom.lowerApexY + 1.5;

  if (activeStream || state.lastFlowRate > 0.02) {
    state.lastFlowRate = activeStream
      ? Math.min(1, state.lastFlowRate + (reducedMotion ? 1 : safeDt * 7))
      : Math.max(0, state.lastFlowRate - (reducedMotion ? 1 : safeDt * 6));

    const flowIntensity = state.lastFlowRate;
    if (flowIntensity > 0.02 && streamEndY > streamStartY + 2) {
      // Soft atmospheric stream glow
      const streamGrad = ctx.createLinearGradient(0, streamStartY, 0, streamEndY);
      streamGrad.addColorStop(0, finish.sandLight);
      streamGrad.addColorStop(0.55, finish.sandMid);
      streamGrad.addColorStop(1, finish.sandGlint);

      const topRadius = 1.65 * flowIntensity;
      const bottomRadius = 0.85 * flowIntensity;
      const wobble = reducedMotion ? 0 : Math.sin(timeSec * 19) * 0.25;

      // Outer subtle glow around sand thread
      ctx.beginPath();
      ctx.moveTo(SANDCLOCK_CX - topRadius * 2.2, streamStartY);
      ctx.lineTo(SANDCLOCK_CX + topRadius * 2.2, streamStartY);
      ctx.lineTo(SANDCLOCK_CX + bottomRadius * 2.4 + wobble, streamEndY);
      ctx.lineTo(SANDCLOCK_CX - bottomRadius * 2.4 + wobble, streamEndY);
      ctx.closePath();
      ctx.fillStyle = finish.streamGlow;
      ctx.globalAlpha = 0.65 * flowIntensity;
      ctx.fill();

      // Solid shimmering sand stream thread
      ctx.beginPath();
      ctx.moveTo(SANDCLOCK_CX - topRadius, streamStartY);
      ctx.lineTo(SANDCLOCK_CX + topRadius, streamStartY);
      ctx.lineTo(SANDCLOCK_CX + bottomRadius + wobble, streamEndY);
      ctx.lineTo(SANDCLOCK_CX - bottomRadius + wobble, streamEndY);
      ctx.closePath();
      ctx.fillStyle = streamGrad;
      ctx.globalAlpha = 0.94 * flowIntensity;
      ctx.fill();

      // Animated individual micro-grains descending through stream
      const fallSpan = Math.max(8, streamEndY - streamStartY);
      for (let i = 0; i < state.falling.length; i++) {
        const g = state.falling[i];
        if (!reducedMotion && safeDt > 0) {
          g.vy = Math.min(280, g.vy + 220 * safeDt);
          g.y += g.vy * safeDt;
          g.xOffset += g.vx * safeDt;
          if (Math.abs(g.xOffset) > 2.6) g.vx *= -0.6;

          if (g.y >= streamEndY) {
            if (activeStream) {
              // Respawn at capillary neck and occasionally spawn an impact bounce grain
              if (state.avalanche.length < 34 && i % 3 === 0) {
                const dir = ((i * 7 + Math.floor(timeSec * 60)) % 2 === 0 ? 1 : -1);
                state.avalanche.push({
                  x: SANDCLOCK_CX + dir * (0.5 + (i % 4) * 0.4),
                  y: geom.lowerApexY,
                  vx: dir * (14 + ((i * 11) % 24)),
                  vy: -(8 + ((i * 13) % 16)),
                  size: 0.8 + (i % 3) * 0.35,
                  life: 0,
                  maxLife: 0.36 + (i % 5) * 0.08,
                  bright: i % 2 === 0,
                });
              }
              g.y = streamStartY + ((g.y - streamEndY) % Math.min(10, fallSpan));
              g.vy = 115 + (i % 7) * 14;
              g.xOffset = (((i * 17) % 11) / 10 - 0.5) * 2.2;
            } else {
              g.y = streamEndY + 20;
            }
          }
        }

        if (g.y >= streamStartY && g.y <= streamEndY + 1) {
          const tFall = (g.y - streamStartY) / fallSpan;
          ctx.globalAlpha = g.alpha * flowIntensity * (1 - tFall * 0.15);
          ctx.fillStyle = g.bright ? finish.sandGlint : finish.sandLight;
          ctx.beginPath();
          ctx.arc(SANDCLOCK_CX + g.xOffset * (0.7 + tFall * 0.45), g.y, g.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Impact glow crown right at cone peak
      ctx.globalAlpha = 0.5 * flowIntensity;
      ctx.fillStyle = finish.sandGlint;
      ctx.beginPath();
      ctx.ellipse(SANDCLOCK_CX, geom.lowerApexY + 0.5, 4.2, 1.8, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 4. AVALANCHE / RICOCHET GRAINS ROLLING DOWN CONICAL PILE SLOPE
  for (let i = state.avalanche.length - 1; i >= 0; i--) {
    const b = state.avalanche[i];
    if (!reducedMotion && safeDt > 0) {
      b.life += safeDt;
      if (b.life >= b.maxLife) {
        state.avalanche.splice(i, 1);
        continue;
      }
      b.vy += 120 * safeDt;
      b.x += b.vx * safeDt;
      b.y += b.vy * safeDt;
      // Keep tumbling roughly along cone surface slope
      const minSurfaceY =
        geom.lowerApexY +
        Math.min(1, Math.abs(b.x - SANDCLOCK_CX) / Math.max(14, geom.lowerHalfW + 8)) *
          (geom.lowerEdgeY - geom.lowerApexY);
      if (b.y > minSurfaceY) {
        b.y = minSurfaceY;
        b.vy = -Math.abs(b.vy) * 0.25;
      }
    }
    const fade = 1 - b.life / b.maxLife;
    ctx.globalAlpha = fade * 0.85;
    ctx.fillStyle = b.bright ? finish.sandGlint : finish.sandLight;
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.size, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
};
