import React, { useEffect, useRef, useState } from 'react';
import { createEffectInstance } from './effects/registry';
import { getIntensityScale } from './effects/utils';
import { AmbientEffectInstance, AmbientStyleConfig, EffectIntensity } from './types';

interface AmbientCanvasLayerProps {
  styleConfig: AmbientStyleConfig;
  intensity: EffectIntensity;
  effectsEnabled: boolean;
}

export const AmbientCanvasLayer: React.FC<AmbientCanvasLayerProps> = React.memo(({
  styleConfig,
  intensity,
  effectsEnabled,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const instanceRef = useRef<AmbientEffectInstance | null>(null);
  const rafIdRef = useRef<number>(0);
  const lastTsRef = useRef<number>(0);
  const elapsedRef = useRef<number>(0);
  const fadeAlphaRef = useRef<number>(0);
  const sizeRef = useRef<{ width: number; height: number; dpr: number }>({
    width: 0,
    height: 0,
    dpr: 1,
  });

  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [isTabVisible, setIsTabVisible] = useState<boolean>(() => {
    if (typeof document === 'undefined') return true;
    return document.visibilityState !== 'hidden';
  });

  // Track OS reduced-motion preference
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = () => setPrefersReducedMotion(mq.matches);
    handleChange();
    mq.addEventListener?.('change', handleChange);
    return () => mq.removeEventListener?.('change', handleChange);
  }, []);

  // Automatically pause canvas animation when browser tab is hidden
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const handleVisibility = () => {
      const visible = document.visibilityState !== 'hidden';
      setIsTabVisible(visible);
      if (visible) {
        lastTsRef.current = 0;
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  // Create/replace effect instance when style changes & handle DPR-scaled ResizeObserver
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const host = canvas.parentElement || canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const syncSize = () => {
      const rect = host.getBoundingClientRect();
      const width = Math.max(1, Math.round(rect.width));
      const height = Math.max(1, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      if (
        sizeRef.current.width !== width ||
        sizeRef.current.height !== height ||
        sizeRef.current.dpr !== dpr
      ) {
        sizeRef.current = { width, height, dpr };
        canvas.width = Math.max(1, Math.floor(width * dpr));
        canvas.height = Math.max(1, Math.floor(height * dpr));
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        instanceRef.current?.resize(width, height);
      }
      return { width, height, dpr };
    };

    const initialSize = syncSize();
    instanceRef.current?.destroy?.();
    instanceRef.current = createEffectInstance(
      styleConfig.effectId,
      initialSize.width,
      initialSize.height,
      styleConfig.effectColors
    );
    fadeAlphaRef.current = 0;
    lastTsRef.current = 0;

    // Immediately render static frame if reduced motion is enabled
    if (effectsEnabled && prefersReducedMotion) {
      instanceRef.current.renderStatic({
        ctx,
        width: initialSize.width,
        height: initialSize.height,
        dpr: initialSize.dpr,
        time: elapsedRef.current,
        dt: 0,
        intensity,
        intensityScale: getIntensityScale(intensity),
        reducedMotion: true,
        colors: styleConfig.effectColors,
      });
    }

    const observer =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            const nextSize = syncSize();
            if (effectsEnabled && prefersReducedMotion && instanceRef.current) {
              instanceRef.current.renderStatic({
                ctx,
                width: nextSize.width,
                height: nextSize.height,
                dpr: nextSize.dpr,
                time: elapsedRef.current,
                dt: 0,
                intensity,
                intensityScale: getIntensityScale(intensity),
                reducedMotion: true,
                colors: styleConfig.effectColors,
              });
            }
          })
        : null;

    observer?.observe(host);

    return () => {
      observer?.disconnect();
      instanceRef.current?.destroy?.();
      instanceRef.current = null;
    };
  }, [styleConfig.id, styleConfig.effectId, styleConfig.effectColors, effectsEnabled, prefersReducedMotion, intensity]);

  // 60fps requestAnimationFrame loop with clean cancellation & tab-visibility discipline
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (!effectsEnabled) {
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = 0;
      }
      ctx.clearRect(0, 0, sizeRef.current.width || canvas.width, sizeRef.current.height || canvas.height);
      return;
    }

    const intensityScale = getIntensityScale(intensity);

    if (prefersReducedMotion) {
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = 0;
      }
      if (instanceRef.current && sizeRef.current.width > 0) {
        ctx.save();
        ctx.globalAlpha = 1;
        instanceRef.current.renderStatic({
          ctx,
          width: sizeRef.current.width,
          height: sizeRef.current.height,
          dpr: sizeRef.current.dpr,
          time: elapsedRef.current,
          dt: 0,
          intensity,
          intensityScale,
          reducedMotion: true,
          colors: styleConfig.effectColors,
        });
        ctx.restore();
      }
      return;
    }

    if (!isTabVisible) {
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = 0;
      }
      return;
    }

    let cancelled = false;
    lastTsRef.current = 0;

    const tick = (timestamp: number) => {
      if (cancelled) return;
      const dt =
        lastTsRef.current > 0
          ? Math.min(0.05, Math.max(0.001, (timestamp - lastTsRef.current) / 1000))
          : 1 / 60;
      lastTsRef.current = timestamp;
      elapsedRef.current += dt;
      fadeAlphaRef.current = Math.min(1, fadeAlphaRef.current + dt / 0.48);

      const inst = instanceRef.current;
      const { width, height, dpr } = sizeRef.current;
      if (inst && width > 0 && height > 0) {
        ctx.save();
        ctx.globalAlpha = fadeAlphaRef.current;
        inst.updateAndRender({
          ctx,
          width,
          height,
          dpr,
          time: elapsedRef.current,
          dt,
          intensity,
          intensityScale,
          reducedMotion: false,
          colors: styleConfig.effectColors,
        });
        ctx.restore();
      }

      rafIdRef.current = requestAnimationFrame(tick);
    };

    rafIdRef.current = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = 0;
      }
    };
  }, [styleConfig.id, styleConfig.effectColors, intensity, effectsEnabled, prefersReducedMotion, isTabVisible]);

  return (
    <canvas
      ref={canvasRef}
      data-testid="ambient-effect-canvas"
      data-effect-id={styleConfig.effectId}
      data-intensity={intensity}
      data-reduced-motion={prefersReducedMotion ? 'true' : 'false'}
      aria-hidden="true"
      className={`absolute inset-0 w-full h-full pointer-events-none select-none z-[1] transition-opacity duration-500 ${
        effectsEnabled ? 'opacity-100' : 'opacity-0'
      }`}
    />
  );
});
