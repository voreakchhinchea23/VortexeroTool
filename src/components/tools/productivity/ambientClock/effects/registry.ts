import {
  AmbientEffectFactory,
  AmbientEffectInstance,
  AmbientEffectRendererId,
} from '../types';
import { createAuroraBorealisEffect } from './auroraBorealis';
import { createAutumnBreezeEffect } from './autumnBreeze';
import { createCampfireEffect } from './campfire';
import { createClassicSubtleEffect } from './classicSubtle';
import { createRainyDayEffect } from './rainyDay';
import { createSpringBlossomEffect } from './springBlossom';
import { createStarryNightEffect } from './starryNight';
import { createSummerGlowEffect } from './summerGlow';
import { createWinterSnowfallEffect } from './winterSnowfall';

export const AMBIENT_EFFECT_REGISTRY: Record<AmbientEffectRendererId, AmbientEffectFactory> = {
  classic_subtle: createClassicSubtleEffect,
  summer_glow: createSummerGlowEffect,
  rainy_day: createRainyDayEffect,
  autumn_breeze: createAutumnBreezeEffect,
  winter_snowfall: createWinterSnowfallEffect,
  spring_blossom: createSpringBlossomEffect,
  campfire: createCampfireEffect,
  aurora_borealis: createAuroraBorealisEffect,
  starry_night: createStarryNightEffect,
};

export const createEffectInstance = (
  effectId: AmbientEffectRendererId,
  width: number,
  height: number,
  colors: Record<string, string>
): AmbientEffectInstance => {
  const factory = AMBIENT_EFFECT_REGISTRY[effectId] || AMBIENT_EFFECT_REGISTRY.classic_subtle;
  return factory(width, height, colors);
};
