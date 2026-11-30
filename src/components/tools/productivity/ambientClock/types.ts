export type AmbientStyleCategory = 'classic' | 'seasons' | 'cozy';

export type EffectIntensity = 'subtle' | 'normal' | 'vivid';

export type AmbientEffectRendererId =
  | 'classic_subtle'
  | 'summer_glow'
  | 'rainy_day'
  | 'autumn_breeze'
  | 'winter_snowfall'
  | 'spring_blossom'
  | 'campfire'
  | 'aurora_borealis'
  | 'starry_night';

export type AmbientStyleId =
  | 'classic_studio'
  | 'classic_obsidian'
  | 'classic_midnight'
  | 'classic_daylight'
  | 'summer_glow'
  | 'rainy_day'
  | 'autumn_breeze'
  | 'winter_snowfall'
  | 'spring_blossom'
  | 'campfire'
  | 'ambient_aurora'
  | 'starry_night';

export interface AmbientThemeStyles {
  bg: string;
  clockText: string;
  glow: string;
  accent: string;
  border: string;
  badgeBg: string;
  handSec: string;
  handMin: string;
  handHr: string;
  dialBg: string;
  dialBorder: string;
  flipCard: string;
  progressBar: string;
  subText?: string;
  dialTickMajor?: string;
  dialTickMinor?: string;
  dialNumColor?: string;
  isLight?: boolean;
}

export interface AmbientStyleConfig {
  id: AmbientStyleId;
  name: string;
  shortName: string;
  category: AmbientStyleCategory;
  tagline: string;
  effectId: AmbientEffectRendererId;
  backdropGradient: string;
  ambientOverlay?: string;
  vignetteOverlay?: string;
  contrastVeil: string;
  swatchGradient: string;
  swatchTextColor: string;
  swatchAccentColor: string;
  themeStyles: AmbientThemeStyles;
  effectColors: Record<string, string>;
}

export interface EffectRenderContext {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  dpr: number;
  time: number;
  dt: number;
  intensity: EffectIntensity;
  intensityScale: number;
  reducedMotion: boolean;
  colors: Record<string, string>;
}

export interface AmbientEffectInstance {
  resize: (width: number, height: number) => void;
  updateAndRender: (context: EffectRenderContext) => void;
  renderStatic: (context: EffectRenderContext) => void;
  destroy?: () => void;
}

export type AmbientEffectFactory = (
  width: number,
  height: number,
  colors: Record<string, string>
) => AmbientEffectInstance;
