import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { resolveSandclockFinishSpec } from './finishes';
import {
  buildGlassVesselSvgPath,
  buildLeftGlassSpecularSvgPath,
  buildRightGlassRimSvgPath,
  createSandSimulationState,
  renderSandclockFrame,
  SANDCLOCK_BOTTOM_SEAT_Y,
  SANDCLOCK_CX,
  SANDCLOCK_NECK_Y,
  SANDCLOCK_TOP_SEAT_Y,
  SANDCLOCK_VIEW_H,
  SANDCLOCK_VIEW_W,
  SandSimulationState,
} from './sandPhysics';
import { SandclockFinish } from './types';

export interface RealisticSandclockProps {
  /** Normalized progress in [0, 1] where 0 = top full / bottom empty and 1 = top empty / bottom full. */
  progress: number;
  /** Optional high-frequency 60fps progress getter invoked inside rAF to avoid parent React re-renders. */
  getLiveProgress?: () => number;
  /** Whether sand should actively pour through the neck. */
  isFlowing?: boolean;
  /** Incremented whenever the hourglass is physically inverted 180 degrees. */
  flipCount?: number;
  /** Material & sand finish preset. */
  finish?: SandclockFinish;
  /** Optional hex accents used when finish === 'theme'. */
  themeAccentHex?: string;
  themeSecondaryHex?: string;
  isLightStage?: boolean;
  /** Optional click handler (e.g. click hourglass body to flip 180 deg). */
  onFlipClick?: () => void;
  /** Visual sizing preset. */
  size?: 'hero' | 'companion';
  /** Fullscreen scaling flag. */
  isFullscreen?: boolean;
  /** Accessibility label & title. */
  title?: string;
  className?: string;
}

const VESSEL_OUTLINE_PATH = buildGlassVesselSvgPath(1.2);
const VESSEL_INNER_PATH = buildGlassVesselSvgPath(0);
const LEFT_SPECULAR_PATH = buildLeftGlassSpecularSvgPath();
const RIGHT_RIM_PATH = buildRightGlassRimSvgPath();

export const RealisticSandclock: React.FC<RealisticSandclockProps> = ({
  progress,
  getLiveProgress,
  isFlowing = true,
  flipCount = 0,
  finish = 'brass',
  themeAccentHex,
  themeSecondaryHex,
  isLightStage = false,
  onFlipClick,
  size = 'hero',
  isFullscreen = false,
  title,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const simRef = useRef<SandSimulationState>(createSandSimulationState());
  const progressRef = useRef<number>(progress);
  const getLiveProgressRef = useRef<(() => number) | undefined>(getLiveProgress);
  const isFlowingRef = useRef<boolean>(isFlowing);
  const finishSpecRef = useRef(
    resolveSandclockFinishSpec(finish, themeAccentHex, themeSecondaryHex, isLightStage)
  );

  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [isTabVisible, setIsTabVisible] = useState<boolean>(() => {
    if (typeof document === 'undefined') return true;
    return document.visibilityState !== 'hidden';
  });

  // Track cumulative 180-degree flips & hold previous sand distribution + orientation until mid-turn (90deg)
  const prevFlipCountRef = useRef<number>(flipCount);
  const flipHoldUntilRef = useRef<number>(0);
  const flipSnapshotProgressRef = useRef<number>(progress);
  const flipSnapshotInvertedRef = useRef<boolean>(flipCount % 2 === 1);
  const targetInvertedRef = useRef<boolean>(flipCount % 2 === 1);
  const [isFlippingUi, setIsFlippingUi] = useState<boolean>(false);

  const finishSpec = useMemo(
    () => resolveSandclockFinishSpec(finish, themeAccentHex, themeSecondaryHex, isLightStage),
    [finish, themeAccentHex, themeSecondaryHex, isLightStage]
  );

  finishSpecRef.current = finishSpec;
  getLiveProgressRef.current = getLiveProgress;
  isFlowingRef.current = isFlowing;

  // Snapshot old progress and orientation right before parent updates progress on flip
  if (flipCount !== prevFlipCountRef.current) {
    flipSnapshotInvertedRef.current = prevFlipCountRef.current % 2 === 1;
    prevFlipCountRef.current = flipCount;
    targetInvertedRef.current = flipCount % 2 === 1;
    if (!prefersReducedMotion) {
      flipSnapshotProgressRef.current = progressRef.current;
      flipHoldUntilRef.current =
        (typeof performance !== 'undefined' ? performance.now() : Date.now()) + 340;
    }
  } else {
    targetInvertedRef.current = flipCount % 2 === 1;
  }

  progressRef.current = progress;

  useEffect(() => {
    if (flipCount === 0 || prefersReducedMotion) {
      setIsFlippingUi(false);
      return;
    }
    setIsFlippingUi(true);
    const t = setTimeout(() => setIsFlippingUi(false), 740);
    return () => clearTimeout(t);
  }, [flipCount, prefersReducedMotion]);

  // OS reduced-motion subscription
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setPrefersReducedMotion(mq.matches);
    onChange();
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  // Page visibility pause discipline
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const onVis = () => setIsTabVisible(document.visibilityState !== 'hidden');
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  // High-DPI canvas sizing & ResizeObserver
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const applyCanvasSize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.max(1, Math.round(Math.max(rect.width, SANDCLOCK_VIEW_W) * dpr));
      const targetH = Math.max(1, Math.round(Math.max(rect.height, SANDCLOCK_VIEW_H) * dpr));
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      const scale = Math.min(canvas.width / SANDCLOCK_VIEW_W, canvas.height / SANDCLOCK_VIEW_H);
      const offsetX = (canvas.width - SANDCLOCK_VIEW_W * scale) / 2;
      const offsetY = (canvas.height - SANDCLOCK_VIEW_H * scale) / 2;
      if (targetInvertedRef.current) {
        ctx.setTransform(-scale, 0, 0, -scale, canvas.width - offsetX, canvas.height - offsetY);
      } else {
        ctx.setTransform(scale, 0, 0, scale, offsetX, offsetY);
      }
    };

    applyCanvasSize();
    const obs =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(applyCanvasSize) : null;
    obs?.observe(canvas);
    return () => obs?.disconnect();
  }, []);

  // 60fps canvas animation loop (stops cleanly when hidden or reduced-motion static)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const drawCurrentFrame = (nowMs: number, dtSec: number) => {
      const currentlyFlipping = nowMs < flipHoldUntilRef.current;
      const isInverted = currentlyFlipping
        ? flipSnapshotInvertedRef.current
        : targetInvertedRef.current;

      const scale = Math.min(canvas.width / SANDCLOCK_VIEW_W, canvas.height / SANDCLOCK_VIEW_H);
      const offsetX = (canvas.width - SANDCLOCK_VIEW_W * scale) / 2;
      const offsetY = (canvas.height - SANDCLOCK_VIEW_H * scale) / 2;
      if (isInverted) {
        ctx.setTransform(-scale, 0, 0, -scale, canvas.width - offsetX, canvas.height - offsetY);
      } else {
        ctx.setTransform(scale, 0, 0, scale, offsetX, offsetY);
      }

      const effectiveProgress = currentlyFlipping
        ? flipSnapshotProgressRef.current
        : getLiveProgressRef.current
          ? getLiveProgressRef.current()
          : progressRef.current;

      if (!currentlyFlipping) {
        progressRef.current = effectiveProgress;
      }

      renderSandclockFrame({
        ctx,
        state: simRef.current,
        progress: effectiveProgress,
        isFlowing: isFlowingRef.current,
        isFlipping: currentlyFlipping || isFlippingUi,
        dt: dtSec,
        timeSec: nowMs / 1000,
        finish: finishSpecRef.current,
        reducedMotion: prefersReducedMotion,
      });
    };

    if (prefersReducedMotion || !isTabVisible) {
      const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
      drawCurrentFrame(now, 0);
      return;
    }

    let rafId = 0;
    let lastTs = typeof performance !== 'undefined' ? performance.now() : Date.now();

    const loop = (ts: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
      lastTs = ts;
      drawCurrentFrame(ts, dt);
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [prefersReducedMotion, isTabVisible, finish, themeAccentHex, themeSecondaryHex, isLightStage, isFlippingUi, progress]);

  const sizeClass =
    size === 'companion'
      ? isFullscreen
        ? 'aspect-[240/340] h-[182px] sm:h-[248px] md:h-[294px] w-auto'
        : 'aspect-[240/340] h-[158px] sm:h-[204px] md:h-[226px] w-auto'
      : isFullscreen
        ? 'aspect-[240/340] h-[294px] sm:h-[362px] md:h-[428px] w-auto'
        : 'aspect-[240/340] h-[248px] sm:h-[316px] md:h-[360px] w-auto';

  const rotationDeg = flipCount * 180;

  return (
    <div
      data-testid={size === 'companion' ? 'realistic-sandclock-companion' : 'realistic-sandclock-hero'}
      data-sandclock-finish={finish}
      data-sandclock-flipping={isFlippingUi ? 'true' : 'false'}
      onClick={onFlipClick}
      role={onFlipClick ? 'button' : undefined}
      tabIndex={onFlipClick ? 0 : undefined}
      onKeyDown={
        onFlipClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onFlipClick();
              }
            }
          : undefined
      }
      title={title}
      className={`relative select-none shrink-0 flex items-center justify-center ${
        onFlipClick ? 'cursor-pointer group' : ''
      } ${sizeClass} ${className}`}
    >
      {/* Grounded surface pedestal contact shadow (stays upright beneath the rotating body) */}
      <div
        className={`pointer-events-none absolute -bottom-2.5 inset-x-[14%] h-4 rounded-full blur-md transition-transform duration-700 ${
          isLightStage ? 'bg-slate-900/25' : 'bg-black/65'
        } ${isFlippingUi ? 'scale-x-75 opacity-60' : 'scale-x-100 opacity-95'}`}
      />

      {/* Rotating 180deg Hourglass Body */}
      <div
        className="relative w-full h-full will-change-transform"
        style={{
          transform: `rotate(${rotationDeg}deg) scale(${isFlippingUi ? 0.94 : 1})`,
          transition: prefersReducedMotion
            ? 'none'
            : 'transform 760ms cubic-bezier(0.32, 1.18, 0.48, 1)',
        }}
      >
        {/* 1. Back architectural hardware SVG (frame caps, rear support rod, pillars & vessel cavity) */}
        <svg
          viewBox={`0 0 ${SANDCLOCK_VIEW_W} ${SANDCLOCK_VIEW_H}`}
          className="absolute inset-0 w-full h-full pointer-events-none drop-shadow-[0_14px_24px_rgba(0,0,0,0.45)]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`cap-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={finishSpec.capDark} />
              <stop offset="18%" stopColor={finishSpec.capMid} />
              <stop offset="38%" stopColor={finishSpec.capLight} />
              <stop offset="65%" stopColor={finishSpec.capMid} />
              <stop offset="100%" stopColor={finishSpec.capDark} />
            </linearGradient>

            <linearGradient id={`pillar-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={finishSpec.pillarDark} />
              <stop offset="30%" stopColor={finishSpec.pillarLight} />
              <stop offset="68%" stopColor={finishSpec.pillarMid} />
              <stop offset="100%" stopColor={finishSpec.pillarDark} />
            </linearGradient>

            <linearGradient id={`glass-cavity-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.14" />
              <stop offset="50%" stopColor="#94a3b8" stopOpacity="0.03" />
              <stop offset="100%" stopColor="#0f172a" stopOpacity="0.22" />
            </linearGradient>

            <linearGradient id={`collar-ring-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={finishSpec.pillarLight} />
              <stop offset="50%" stopColor={finishSpec.pillarMid} />
              <stop offset="100%" stopColor={finishSpec.pillarDark} />
            </linearGradient>
          </defs>

          {/* Subtle Rear Depth Rod behind glass vessel */}
          <rect
            x={SANDCLOCK_CX - 2.2}
            y={SANDCLOCK_TOP_SEAT_Y - 4}
            width="4.4"
            height={SANDCLOCK_BOTTOM_SEAT_Y - SANDCLOCK_TOP_SEAT_Y + 8}
            fill={`url(#pillar-${uid})`}
            opacity="0.28"
          />

          {/* Glass Cavity Ambient Backdrop */}
          <path d={VESSEL_OUTLINE_PATH} fill={`url(#glass-cavity-${uid})`} />

          {/* Left & Right Structural Metal Pillars */}
          {[28, SANDCLOCK_VIEW_W - 28].map((px) => (
            <g key={px}>
              <rect
                x={px - 4}
                y={SANDCLOCK_TOP_SEAT_Y - 8}
                width="8"
                height={SANDCLOCK_BOTTOM_SEAT_Y - SANDCLOCK_TOP_SEAT_Y + 16}
                rx="2"
                fill={`url(#pillar-${uid})`}
              />
              {/* Turned center decorative column rings */}
              <rect
                x={px - 6}
                y={SANDCLOCK_NECK_Y - 5}
                width="12"
                height="4.5"
                rx="2"
                fill={`url(#collar-ring-${uid})`}
              />
              <rect
                x={px - 6}
                y={SANDCLOCK_NECK_Y + 0.5}
                width="12"
                height="4.5"
                rx="2"
                fill={`url(#collar-ring-${uid})`}
              />
              {/* Upper & lower pillar ferrule collars */}
              <rect
                x={px - 5.5}
                y={SANDCLOCK_TOP_SEAT_Y - 5}
                width="11"
                height="6"
                rx="2"
                fill={`url(#collar-ring-${uid})`}
              />
              <rect
                x={px - 5.5}
                y={SANDCLOCK_BOTTOM_SEAT_Y - 1}
                width="11"
                height="6"
                rx="2"
                fill={`url(#collar-ring-${uid})`}
              />
              {/* Finial acorn cap studs on top & bottom plates */}
              <circle cx={px} cy="16.5" r="4.2" fill={`url(#pillar-${uid})`} />
              <circle cx={px} cy="323.5" r="4.2" fill={`url(#pillar-${uid})`} />
            </g>
          ))}

          {/* Top Bevelled Cap Plate + Stepped Glass Collar Socket */}
          <rect x="14" y="19" width="212" height="14" rx="6" fill={`url(#cap-${uid})`} />
          <rect
            x="16"
            y="19.5"
            width="208"
            height="2.2"
            rx="1.5"
            fill="#ffffff"
            opacity="0.32"
          />
          <rect x="20" y="33" width="200" height="7" rx="3" fill={`url(#cap-${uid})`} />
          <rect x="64" y="39" width="112" height="6" rx="3" fill={`url(#collar-ring-${uid})`} />

          {/* Bottom Bevelled Base Plate + Stepped Glass Collar Socket */}
          <rect x="64" y="295" width="112" height="6" rx="3" fill={`url(#collar-ring-${uid})`} />
          <rect x="20" y="300" width="200" height="7" rx="3" fill={`url(#cap-${uid})`} />
          <rect x="14" y="307" width="212" height="14" rx="6" fill={`url(#cap-${uid})`} />
          <rect
            x="16"
            y="307.5"
            width="208"
            height="2.2"
            rx="1.5"
            fill="#ffffff"
            opacity="0.28"
          />
        </svg>

        {/* 2. Live 60fps Canvas Sand Simulation strictly aligned to the 240x340 geometry */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none"
        />

        {/* 3. Front Specular Hand-Blown Glass Reflection & Caustic Overlay */}
        <svg
          viewBox={`0 0 ${SANDCLOCK_VIEW_W} ${SANDCLOCK_VIEW_H}`}
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`glass-rim-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.62" />
              <stop offset="45%" stopColor="#e2e8f0" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.44" />
            </linearGradient>

            <linearGradient id={`glass-shine-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.52" />
              <stop offset="42%" stopColor="#ffffff" stopOpacity="0.28" />
              <stop offset="50%" stopColor="#ffffff" stopOpacity="0.58" />
              <stop offset="58%" stopColor="#ffffff" stopOpacity="0.26" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.45" />
            </linearGradient>

            <linearGradient id={`front-collar-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={finishSpec.pillarDark} />
              <stop offset="28%" stopColor={finishSpec.pillarLight} />
              <stop offset="66%" stopColor={finishSpec.pillarMid} />
              <stop offset="100%" stopColor={finishSpec.pillarDark} />
            </linearGradient>

            <clipPath id={`inner-glass-${uid}`}>
              <path d={VESSEL_INNER_PATH} />
            </clipPath>
          </defs>

          <g clipPath={`url(#inner-glass-${uid})`}>
            {/* Top & bottom glass recess contact shadows beneath collars */}
            <rect
              x="55"
              y={SANDCLOCK_TOP_SEAT_Y - 1}
              width="130"
              height="10"
              fill="#000000"
              opacity="0.28"
            />
            <rect
              x="55"
              y={SANDCLOCK_BOTTOM_SEAT_Y - 9}
              width="130"
              height="10"
              fill="#000000"
              opacity="0.24"
            />

            {/* Primary curved left borosilicate reflection highlight */}
            <path
              d={LEFT_SPECULAR_PATH}
              fill="none"
              stroke={`url(#glass-shine-${uid})`}
              strokeWidth="4.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Secondary crisp right shoulder glass rim glint */}
            <path
              d={RIGHT_RIM_PATH}
              fill="none"
              stroke="#ffffff"
              strokeOpacity="0.24"
              strokeWidth="1.6"
              strokeLinecap="round"
            />

            {/* Optical shoulder lens glints */}
            <ellipse
              cx="80"
              cy="80"
              rx="6.5"
              ry="16"
              transform="rotate(-24 80 80)"
              fill="#ffffff"
              opacity="0.22"
            />
            <ellipse
              cx="79"
              cy="228"
              rx="5.5"
              ry="15"
              transform="rotate(22 79 228)"
              fill="#ffffff"
              opacity="0.18"
            />

            {/* Subtle neck waist glass thickness ring */}
            <ellipse
              cx={SANDCLOCK_CX}
              cy={SANDCLOCK_NECK_Y}
              rx="6.2"
              ry="1.6"
              fill="none"
              stroke="#ffffff"
              strokeOpacity="0.4"
              strokeWidth="0.9"
            />
          </g>

          {/* Precision blown-glass outer wall contour */}
          <path
            d={VESSEL_OUTLINE_PATH}
            fill="none"
            stroke={`url(#glass-rim-${uid})`}
            strokeWidth="2.1"
          />

          {/* Stepped machined front collar sockets seating glass into top & bottom caps */}
          <rect
            x="62"
            y={SANDCLOCK_TOP_SEAT_Y - 5.5}
            width="116"
            height="6.5"
            rx="3.2"
            fill={`url(#front-collar-${uid})`}
          />
          <rect
            x="66"
            y={SANDCLOCK_TOP_SEAT_Y - 4.8}
            width="108"
            height="1.4"
            rx="0.7"
            fill="#ffffff"
            opacity="0.34"
          />
          <rect
            x="62"
            y={SANDCLOCK_BOTTOM_SEAT_Y - 1}
            width="116"
            height="6.5"
            rx="3.2"
            fill={`url(#front-collar-${uid})`}
          />
          <rect
            x="66"
            y={SANDCLOCK_BOTTOM_SEAT_Y - 0.3}
            width="108"
            height="1.4"
            rx="0.7"
            fill="#ffffff"
            opacity="0.32"
          />

          {/* Subtle engraved millimeter ticks along the upper glass shoulder */}
          {[72, 92, 112, 132, 208, 228, 248, 268].map((ty, idx) => (
            <line
              key={ty}
              x1={SANDCLOCK_CX + (idx % 2 === 0 ? 18 : 22)}
              y1={ty}
              x2={SANDCLOCK_CX + 30}
              y2={ty}
              stroke="#ffffff"
              strokeOpacity="0.2"
              strokeWidth="0.9"
              strokeLinecap="round"
            />
          ))}
        </svg>
      </div>
    </div>
  );
};
