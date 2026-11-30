import React, { useEffect, useState } from 'react';
import { AmbientStyleConfig } from './types';

interface AmbientBackdropLayerProps {
  styleConfig: AmbientStyleConfig;
  effectsEnabled: boolean;
}

const BackdropSurface: React.FC<{
  config: AmbientStyleConfig;
  effectsEnabled: boolean;
}> = ({ config, effectsEnabled }) => (
  <div className="absolute inset-0 pointer-events-none select-none">
    <div
      className="absolute inset-0"
      style={{ background: config.backdropGradient }}
    />
    {config.ambientOverlay && (
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background: config.ambientOverlay,
          opacity: effectsEnabled ? 1 : 0.45,
        }}
      />
    )}
    {config.vignetteOverlay && (
      <div
        className="absolute inset-0"
        style={{ background: config.vignetteOverlay }}
      />
    )}
  </div>
);

export const AmbientBackdropLayer: React.FC<AmbientBackdropLayerProps> = React.memo(({
  styleConfig,
  effectsEnabled,
}) => {
  const [layerState, setLayerState] = useState<{
    outgoing: AmbientStyleConfig | null;
    incoming: AmbientStyleConfig;
    transitionKey: number;
  }>({
    outgoing: null,
    incoming: styleConfig,
    transitionKey: 0,
  });

  useEffect(() => {
    setLayerState((prev) => {
      if (prev.incoming.id === styleConfig.id) {
        return prev;
      }
      return {
        outgoing: prev.incoming,
        incoming: styleConfig,
        transitionKey: prev.transitionKey + 1,
      };
    });
  }, [styleConfig]);

  useEffect(() => {
    if (!layerState.outgoing) return;
    const timer = setTimeout(() => {
      setLayerState((prev) =>
        prev.outgoing ? { ...prev, outgoing: null } : prev
      );
    }, 680);
    return () => clearTimeout(timer);
  }, [layerState.transitionKey, layerState.outgoing]);

  return (
    <>
      <div
        data-testid="ambient-backdrop-layer"
        data-ambient-style={styleConfig.id}
        className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0"
        aria-hidden="true"
      >
        {layerState.outgoing && (
          <BackdropSurface
            config={layerState.outgoing}
            effectsEnabled={effectsEnabled}
          />
        )}
        <div
          key={layerState.transitionKey}
          className={`absolute inset-0 ${
            layerState.outgoing ? 'animate-ambient-crossfade' : ''
          }`}
        >
          <BackdropSurface
            config={layerState.incoming}
            effectsEnabled={effectsEnabled}
          />
        </div>
      </div>

      {/* Soft radial legibility veil placed above particles and behind clock digits */}
      <div
        data-testid="ambient-contrast-veil"
        className="absolute inset-0 pointer-events-none select-none z-[3] transition-opacity duration-[600ms] ease-out"
        style={{ background: styleConfig.contrastVeil }}
        aria-hidden="true"
      />
    </>
  );
});
