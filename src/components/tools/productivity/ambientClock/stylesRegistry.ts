import {
  AmbientStyleCategory,
  AmbientStyleConfig,
  AmbientStyleId,
  EffectIntensity,
} from './types';

export interface AmbientCategoryMeta {
  id: AmbientStyleCategory;
  label: string;
  description: string;
}

export const AMBIENT_STYLE_CATEGORIES: AmbientCategoryMeta[] = [
  {
    id: 'classic',
    label: 'Classic',
    description: 'Clean minimal studio presets and your active custom theme',
  },
  {
    id: 'seasons',
    label: 'Seasons',
    description: 'Warm golden sunbeams, moody rain, autumn leaves, winter frost, and sakura',
  },
  {
    id: 'cozy',
    label: 'Cozy & Ambient',
    description: 'Organic flickering campfire, arctic aurora ribbons, and deep starry cosmos',
  },
];

export const EFFECT_INTENSITY_OPTIONS: {
  id: EffectIntensity;
  label: string;
  description: string;
}[] = [
  { id: 'subtle', label: 'Subtle', description: 'Calm minimal motion for focus or bedside use' },
  { id: 'normal', label: 'Normal', description: 'Balanced atmospheric depth and smooth motion' },
  { id: 'vivid', label: 'Vivid', description: 'Richer particles, warmer blooms, and lively drift' },
];

export const AMBIENT_STYLES: AmbientStyleConfig[] = [
  // =========================================================
  // CLASSIC
  // =========================================================
  {
    id: 'classic_studio',
    name: 'Classic Studio',
    shortName: 'Studio',
    category: 'classic',
    tagline: 'Uses your active color theme, background preset, or Cinema Edition',
    effectId: 'classic_subtle',
    backdropGradient: 'linear-gradient(155deg, #090d16 0%, #0f172a 55%, #070b14 100%)',
    contrastVeil:
      'radial-gradient(ellipse 60% 54% at 50% 50%, rgba(9, 13, 22, 0.28) 0%, transparent 100%)',
    swatchGradient: 'linear-gradient(135deg, #0f172a 0%, #1e293b 55%, #3b65f5 100%)',
    swatchTextColor: '#f8fafc',
    swatchAccentColor: '#60a5fa',
    effectColors: { primary: '#60a5fa' },
    themeStyles: {
      bg: 'bg-[#090d16]',
      clockText:
        'text-slate-50 [text-shadow:0_0_28px_rgba(96,165,250,0.45),0_2px_12px_rgba(0,0,0,0.8)] transition-[color,text-shadow] duration-[600ms] ease-out',
      glow: 'bg-[radial-gradient(ellipse_at_center,rgba(59,101,245,0.16),transparent_70%)]',
      accent: 'text-sky-400',
      border: 'border-slate-700/60',
      badgeBg: 'bg-slate-800/70 text-slate-200 border-slate-600/50',
      handSec: '#38bdf8',
      handMin: '#e2e8f0',
      handHr: '#60a5fa',
      dialBg: '#0f172a',
      dialBorder: '#38bdf8',
      flipCard: 'bg-[#11192b] text-slate-50 border-slate-700/70 shadow-black/50',
      progressBar: 'bg-gradient-to-r from-sky-400 to-indigo-500',
      subText: 'text-slate-300/85',
    },
  },
  {
    id: 'classic_obsidian',
    name: 'Obsidian Minimal',
    shortName: 'Obsidian',
    category: 'classic',
    tagline: 'Deep charcoal surface with crisp pure-white legibility and gentle shimmer',
    effectId: 'classic_subtle',
    backdropGradient:
      'linear-gradient(148deg, #06070a 0%, #0e1118 50%, #141824 85%, #08090d 100%)',
    ambientOverlay:
      'radial-gradient(circle at 20% 18%, rgba(148, 163, 184, 0.1) 0%, transparent 55%)',
    contrastVeil:
      'radial-gradient(ellipse 62% 54% at 50% 50%, rgba(6, 7, 10, 0.42) 0%, transparent 100%)',
    swatchGradient: 'linear-gradient(145deg, #06070a 0%, #151924 70%, #334155 100%)',
    swatchTextColor: '#f8fafc',
    swatchAccentColor: '#94a3b8',
    effectColors: { primary: '#94a3b8' },
    themeStyles: {
      bg: 'bg-[#080a0f]',
      clockText:
        'text-[#f8fafc] [text-shadow:0_0_24px_rgba(226,232,240,0.28),0_4px_16px_rgba(0,0,0,0.85)] transition-[color,text-shadow] duration-[600ms] ease-out',
      glow: 'bg-[radial-gradient(ellipse_at_center,rgba(148,163,184,0.1),transparent_70%)]',
      accent: 'text-slate-300',
      border: 'border-white/10',
      badgeBg: 'bg-white/10 text-slate-200 border-white/15',
      handSec: '#f8fafc',
      handMin: '#cbd5e1',
      handHr: '#94a3b8',
      dialBg: '#0c0f16',
      dialBorder: '#64748b',
      flipCard: 'bg-[#121620] text-slate-50 border-white/15 shadow-black/60',
      progressBar: 'bg-gradient-to-r from-slate-300 via-slate-100 to-slate-400',
      subText: 'text-slate-300/80',
      dialTickMajor: '#f8fafc',
      dialTickMinor: 'rgba(226,232,240,0.28)',
      dialNumColor: '#f8fafc',
    },
  },
  {
    id: 'classic_midnight',
    name: 'Midnight Glass',
    shortName: 'Midnight',
    category: 'classic',
    tagline: 'Sapphire studio gradient with ice-white digits and serene cool depth',
    effectId: 'classic_subtle',
    backdropGradient:
      'linear-gradient(160deg, #040916 0%, #0b1830 48%, #102447 82%, #060d1c 100%)',
    ambientOverlay:
      'radial-gradient(circle at 78% 20%, rgba(56, 189, 248, 0.14) 0%, transparent 56%)',
    contrastVeil:
      'radial-gradient(ellipse 62% 54% at 50% 50%, rgba(4, 9, 22, 0.44) 0%, transparent 100%)',
    swatchGradient: 'linear-gradient(155deg, #040916 0%, #0d2142 60%, #0284c7 100%)',
    swatchTextColor: '#eff6ff',
    swatchAccentColor: '#38bdf8',
    effectColors: { primary: '#38bdf8' },
    themeStyles: {
      bg: 'bg-[#060d1c]',
      clockText:
        'text-[#f0f7ff] [text-shadow:0_0_28px_rgba(56,189,248,0.42),0_3px_14px_rgba(2,6,23,0.88)] transition-[color,text-shadow] duration-[600ms] ease-out',
      glow: 'bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.16),transparent_72%)]',
      accent: 'text-sky-300',
      border: 'border-sky-400/25',
      badgeBg: 'bg-sky-500/15 text-sky-200 border-sky-400/35',
      handSec: '#38bdf8',
      handMin: '#bae6fd',
      handHr: '#60a5fa',
      dialBg: '#091529',
      dialBorder: '#38bdf8',
      flipCard: 'bg-[#0b1b33] text-sky-50 border-sky-400/30 shadow-sky-950/60',
      progressBar: 'bg-gradient-to-r from-sky-400 via-cyan-300 to-blue-500',
      subText: 'text-sky-100/80',
      dialTickMajor: '#e0f2fe',
      dialTickMinor: 'rgba(186,230,253,0.28)',
      dialNumColor: '#f0f9ff',
    },
  },
  {
    id: 'classic_daylight',
    name: 'Daylight Paper',
    shortName: 'Daylight',
    category: 'classic',
    tagline: 'Bright architectural alabaster canvas with crisp charcoal ink digits',
    effectId: 'classic_subtle',
    backdropGradient:
      'linear-gradient(155deg, #f8fafc 0%, #edf2f7 52%, #e2e8f0 100%)',
    ambientOverlay:
      'radial-gradient(circle at 80% 15%, rgba(59, 130, 246, 0.09) 0%, transparent 58%)',
    contrastVeil:
      'radial-gradient(ellipse 60% 54% at 50% 50%, rgba(255, 255, 255, 0.36) 0%, transparent 100%)',
    swatchGradient: 'linear-gradient(145deg, #ffffff 0%, #e2e8f0 70%, #cbd5e1 100%)',
    swatchTextColor: '#0f172a',
    swatchAccentColor: '#2563eb',
    effectColors: { primary: '#3b82f6' },
    themeStyles: {
      bg: 'bg-[#f1f5f9]',
      clockText:
        'text-[#0f172a] [text-shadow:0_2px_12px_rgba(15,23,42,0.08)] transition-[color,text-shadow] duration-[600ms] ease-out',
      glow: 'bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.08),transparent_70%)]',
      accent: 'text-blue-600',
      border: 'border-slate-300/90',
      badgeBg: 'bg-slate-900/10 text-slate-800 border-slate-400/40',
      handSec: '#2563eb',
      handMin: '#1e293b',
      handHr: '#0f172a',
      dialBg: '#ffffff',
      dialBorder: '#94a3b8',
      flipCard: 'bg-white text-slate-900 border-slate-300 shadow-xl shadow-slate-300/60',
      progressBar: 'bg-gradient-to-r from-blue-500 to-indigo-600',
      subText: 'text-slate-600',
      dialTickMajor: '#0f172a',
      dialTickMinor: 'rgba(15,23,42,0.28)',
      dialNumColor: '#0f172a',
      isLight: true,
    },
  },

  // =========================================================
  // SEASONS
  // =========================================================
  {
    id: 'summer_glow',
    name: 'Summer Glow',
    shortName: 'Summer',
    category: 'seasons',
    tagline: 'Golden-hour warmth, soft corner sunbeams, and drifting sunlit bokeh',
    effectId: 'summer_glow',
    backdropGradient:
      'linear-gradient(135deg, #241007 0%, #4b210d 34%, #7c3b15 68%, #b9691f 100%)',
    ambientOverlay:
      'radial-gradient(circle at 88% 10%, rgba(254, 240, 138, 0.38) 0%, rgba(245, 158, 11, 0.16) 36%, transparent 68%)',
    contrastVeil:
      'radial-gradient(ellipse 66% 58% at 50% 50%, rgba(24, 10, 4, 0.46) 0%, rgba(24, 10, 4, 0.18) 60%, transparent 100%)',
    swatchGradient: 'linear-gradient(135deg, #3b1808 0%, #92400e 52%, #f59e0b 100%)',
    swatchTextColor: '#fff8e7',
    swatchAccentColor: '#fde68a',
    effectColors: {
      gold: '#fde68a',
      amber: '#f59e0b',
      cream: '#fff7d6',
    },
    themeStyles: {
      bg: 'bg-[#36180a]',
      clockText:
        'text-[#fff8e7] [text-shadow:0_0_32px_rgba(251,191,36,0.48),0_4px_18px_rgba(24,10,4,0.78)] transition-[color,text-shadow] duration-[600ms] ease-out',
      glow: 'bg-[radial-gradient(ellipse_at_75%_20%,rgba(251,191,36,0.22),transparent_70%)]',
      accent: 'text-[#fde68a]',
      border: 'border-amber-300/30',
      badgeBg: 'bg-amber-950/50 text-amber-100 border-amber-300/35',
      handSec: '#fde68a',
      handMin: '#fbbf24',
      handHr: '#fb923c',
      dialBg: '#271208',
      dialBorder: '#f59e0b',
      flipCard: 'bg-[#2c1509] text-[#fff8e7] border-amber-400/35 shadow-amber-950/60',
      progressBar: 'bg-gradient-to-r from-amber-300 via-yellow-200 to-orange-400',
      subText: 'text-amber-100/90',
      dialTickMajor: '#fef3c7',
      dialTickMinor: 'rgba(253,230,138,0.34)',
      dialNumColor: '#fffbeb',
    },
  },
  {
    id: 'rainy_day',
    name: 'Rainy Day',
    shortName: 'Rainy',
    category: 'seasons',
    tagline: 'Moody slate-blue dusk with diagonal rain streaks and crisp silver digits',
    effectId: 'rainy_day',
    backdropGradient:
      'linear-gradient(170deg, #0b1320 0%, #162235 45%, #1e3048 80%, #101927 100%)',
    ambientOverlay:
      'radial-gradient(ellipse at 32% 16%, rgba(125, 211, 252, 0.14) 0%, transparent 62%)',
    vignetteOverlay:
      'radial-gradient(ellipse at 50% 50%, transparent 54%, rgba(6, 11, 19, 0.48) 100%)',
    contrastVeil:
      'radial-gradient(ellipse 64% 56% at 50% 50%, rgba(8, 14, 25, 0.48) 0%, rgba(8, 14, 25, 0.18) 62%, transparent 100%)',
    swatchGradient: 'linear-gradient(165deg, #0b1320 0%, #1b2c45 60%, #334e6f 100%)',
    swatchTextColor: '#e8f1ff',
    swatchAccentColor: '#7dd3fc',
    effectColors: {
      farRain: '#93c5fd',
      nearRain: '#e2e8f0',
      mist: '#38bdf8',
    },
    themeStyles: {
      bg: 'bg-[#101928]',
      clockText:
        'text-[#e8f1ff] [text-shadow:0_0_28px_rgba(125,211,252,0.38),0_4px_18px_rgba(5,10,18,0.88)] transition-[color,text-shadow] duration-[600ms] ease-out',
      glow: 'bg-[radial-gradient(ellipse_at_center,rgba(125,211,252,0.14),transparent_72%)]',
      accent: 'text-[#93c5fd]',
      border: 'border-sky-300/25',
      badgeBg: 'bg-slate-900/55 text-sky-100 border-sky-300/30',
      handSec: '#7dd3fc',
      handMin: '#e2e8f0',
      handHr: '#93c5fd',
      dialBg: '#101c2d',
      dialBorder: '#7dd3fc',
      flipCard: 'bg-[#142236] text-[#e8f1ff] border-sky-300/25 shadow-slate-950/70',
      progressBar: 'bg-gradient-to-r from-slate-300 via-sky-300 to-blue-400',
      subText: 'text-slate-300/90',
      dialTickMajor: '#e2e8f0',
      dialTickMinor: 'rgba(186,230,253,0.28)',
      dialNumColor: '#f1f5f9',
    },
  },
  {
    id: 'autumn_breeze',
    name: 'Autumn Breeze',
    shortName: 'Autumn',
    category: 'seasons',
    tagline: 'Amber, rust, and twilight plum with gently tumbling wind-drifted leaves',
    effectId: 'autumn_breeze',
    backdropGradient:
      'linear-gradient(148deg, #1b0f1e 0%, #3a1922 36%, #5f2718 72%, #291213 100%)',
    ambientOverlay:
      'radial-gradient(ellipse at 78% 76%, rgba(245, 158, 11, 0.22) 0%, transparent 62%)',
    contrastVeil:
      'radial-gradient(ellipse 64% 56% at 50% 50%, rgba(22, 9, 12, 0.48) 0%, rgba(22, 9, 12, 0.16) 62%, transparent 100%)',
    swatchGradient: 'linear-gradient(145deg, #241124 0%, #6b2419 54%, #d97706 100%)',
    swatchTextColor: '#fff3e0',
    swatchAccentColor: '#fdba74',
    effectColors: {
      amber: '#f59e0b',
      rust: '#ea580c',
      crimson: '#dc2626',
      gold: '#fbbf24',
      plum: '#be185d',
    },
    themeStyles: {
      bg: 'bg-[#2a1419]',
      clockText:
        'text-[#fff3e0] [text-shadow:0_0_28px_rgba(251,146,60,0.42),0_4px_18px_rgba(20,7,9,0.88)] transition-[color,text-shadow] duration-[600ms] ease-out',
      glow: 'bg-[radial-gradient(ellipse_at_center,rgba(245,158,11,0.16),transparent_70%)]',
      accent: 'text-[#fdba74]',
      border: 'border-orange-300/30',
      badgeBg: 'bg-orange-950/55 text-orange-100 border-orange-300/35',
      handSec: '#fb923c',
      handMin: '#fde68a',
      handHr: '#f59e0b',
      dialBg: '#221015',
      dialBorder: '#fb923c',
      flipCard: 'bg-[#2b1419] text-[#fff3e0] border-orange-400/30 shadow-orange-950/60',
      progressBar: 'bg-gradient-to-r from-amber-300 via-orange-400 to-rose-500',
      subText: 'text-orange-100/85',
      dialTickMajor: '#ffedd5',
      dialTickMinor: 'rgba(253,186,116,0.3)',
      dialNumColor: '#fff7ed',
    },
  },
  {
    id: 'winter_snowfall',
    name: 'Winter Snowfall',
    shortName: 'Winter',
    category: 'seasons',
    tagline: 'Midnight-blue sky, frosty edge vignette, and multi-layered parallax snow',
    effectId: 'winter_snowfall',
    backdropGradient:
      'linear-gradient(180deg, #040b1a 0%, #091832 50%, #0e2444 85%, #071225 100%)',
    ambientOverlay:
      'radial-gradient(ellipse at 50% 15%, rgba(125, 211, 252, 0.14) 0%, transparent 60%)',
    vignetteOverlay:
      'radial-gradient(ellipse at 50% 50%, transparent 56%, rgba(186, 230, 253, 0.14) 86%, rgba(224, 242, 254, 0.24) 100%)',
    contrastVeil:
      'radial-gradient(ellipse 64% 56% at 50% 50%, rgba(4, 11, 26, 0.48) 0%, rgba(4, 11, 26, 0.16) 62%, transparent 100%)',
    swatchGradient: 'linear-gradient(175deg, #040b1a 0%, #0c2345 65%, #38bdf8 100%)',
    swatchTextColor: '#f4faff',
    swatchAccentColor: '#bae6fd',
    effectColors: {
      snow: '#f4faff',
      ice: '#bae6fd',
    },
    themeStyles: {
      bg: 'bg-[#07152c]',
      clockText:
        'text-[#f4faff] [text-shadow:0_0_30px_rgba(147,197,253,0.48),0_4px_18px_rgba(3,8,20,0.88)] transition-[color,text-shadow] duration-[600ms] ease-out',
      glow: 'bg-[radial-gradient(ellipse_at_center,rgba(147,197,253,0.16),transparent_72%)]',
      accent: 'text-[#bae6fd]',
      border: 'border-sky-200/30',
      badgeBg: 'bg-sky-950/55 text-sky-100 border-sky-200/35',
      handSec: '#bae6fd',
      handMin: '#f0f9ff',
      handHr: '#60a5fa',
      dialBg: '#081833',
      dialBorder: '#7dd3fc',
      flipCard: 'bg-[#0b1f40] text-[#f4faff] border-sky-200/30 shadow-slate-950/70',
      progressBar: 'bg-gradient-to-r from-sky-200 via-blue-300 to-cyan-300',
      subText: 'text-sky-100/85',
      dialTickMajor: '#f0f9ff',
      dialTickMinor: 'rgba(186,230,253,0.32)',
      dialNumColor: '#f8fafc',
    },
  },
  {
    id: 'spring_blossom',
    name: 'Spring Blossom',
    shortName: 'Blossom',
    category: 'seasons',
    tagline: 'Soft dawn lavender-pink sky with rotating sakura petals drifting diagonally',
    effectId: 'spring_blossom',
    backdropGradient:
      'linear-gradient(158deg, #1b152d 0%, #342142 38%, #5b3252 72%, #824a65 100%)',
    ambientOverlay:
      'radial-gradient(ellipse at 20% 84%, rgba(251, 207, 232, 0.24) 0%, transparent 62%)',
    contrastVeil:
      'radial-gradient(ellipse 64% 56% at 50% 50%, rgba(24, 15, 36, 0.46) 0%, rgba(24, 15, 36, 0.16) 62%, transparent 100%)',
    swatchGradient: 'linear-gradient(150deg, #241838 0%, #6d3b61 55%, #f472b6 100%)',
    swatchTextColor: '#fff5f8',
    swatchAccentColor: '#fbcfe8',
    effectColors: {
      petalLight: '#fce7f3',
      petalMid: '#fbcfe8',
      petalDeep: '#f9a8d4',
      petalWarm: '#fde2e4',
    },
    themeStyles: {
      bg: 'bg-[#2b1b38]',
      clockText:
        'text-[#fff5f8] [text-shadow:0_0_28px_rgba(244,114,182,0.42),0_4px_18px_rgba(22,12,32,0.84)] transition-[color,text-shadow] duration-[600ms] ease-out',
      glow: 'bg-[radial-gradient(ellipse_at_center,rgba(244,114,182,0.16),transparent_72%)]',
      accent: 'text-[#fbcfe8]',
      border: 'border-pink-200/30',
      badgeBg: 'bg-fuchsia-950/50 text-pink-100 border-pink-200/35',
      handSec: '#f9a8d4',
      handMin: '#fce7f3',
      handHr: '#e879f9',
      dialBg: '#231630',
      dialBorder: '#f472b6',
      flipCard: 'bg-[#2c1b3b] text-[#fff5f8] border-pink-300/30 shadow-purple-950/60',
      progressBar: 'bg-gradient-to-r from-pink-200 via-rose-300 to-fuchsia-300',
      subText: 'text-pink-100/90',
      dialTickMajor: '#fce7f3',
      dialTickMinor: 'rgba(251,207,232,0.32)',
      dialNumColor: '#fff5f8',
    },
  },

  // =========================================================
  // COZY & AMBIENT
  // =========================================================
  {
    id: 'campfire',
    name: 'Campfire',
    shortName: 'Campfire',
    category: 'cozy',
    tagline: 'Charcoal night backdrop with flickering bottom firelight and curling embers',
    effectId: 'campfire',
    backdropGradient:
      'linear-gradient(180deg, #060507 0%, #0f0a08 54%, #1c0d07 86%, #281106 100%)',
    ambientOverlay:
      'radial-gradient(ellipse at 50% 102%, rgba(251, 146, 60, 0.24) 0%, rgba(220, 38, 38, 0.09) 45%, transparent 74%)',
    contrastVeil:
      'radial-gradient(ellipse 64% 56% at 50% 48%, rgba(8, 5, 4, 0.48) 0%, rgba(8, 5, 4, 0.16) 62%, transparent 100%)',
    swatchGradient: 'linear-gradient(180deg, #090708 0%, #241008 55%, #ea580c 100%)',
    swatchTextColor: '#fff0d6',
    swatchAccentColor: '#fdba74',
    effectColors: {
      core: '#fef08a',
      ember: '#fb923c',
      deep: '#dc2626',
    },
    themeStyles: {
      bg: 'bg-[#0c0807]',
      clockText:
        'text-[#fff0d6] [text-shadow:0_0_30px_rgba(251,146,60,0.48),0_4px_18px_rgba(8,4,2,0.92)] transition-[color,text-shadow] duration-[600ms] ease-out',
      glow: 'bg-[radial-gradient(ellipse_at_50%_90%,rgba(251,146,60,0.22),transparent_70%)]',
      accent: 'text-[#fdba74]',
      border: 'border-orange-400/30',
      badgeBg: 'bg-orange-950/60 text-amber-100 border-orange-400/35',
      handSec: '#fb923c',
      handMin: '#fde68a',
      handHr: '#ef4444',
      dialBg: '#120b08',
      dialBorder: '#fb923c',
      flipCard: 'bg-[#170e0a] text-[#fff0d6] border-orange-400/30 shadow-black/80',
      progressBar: 'bg-gradient-to-r from-red-500 via-orange-400 to-amber-300',
      subText: 'text-amber-200/85',
      dialTickMajor: '#fed7aa',
      dialTickMinor: 'rgba(253,186,116,0.28)',
      dialNumColor: '#fff7ed',
    },
  },
  {
    id: 'ambient_aurora',
    name: 'Aurora Borealis',
    shortName: 'Aurora',
    category: 'cozy',
    tagline: 'Dark arctic night sky with twinkling stars and fluid emerald-violet ribbons',
    effectId: 'aurora_borealis',
    backdropGradient:
      'linear-gradient(180deg, #020813 0%, #051324 55%, #07192b 88%, #040d18 100%)',
    ambientOverlay:
      'radial-gradient(ellipse at 50% 24%, rgba(52, 211, 153, 0.14) 0%, rgba(167, 139, 250, 0.08) 45%, transparent 72%)',
    contrastVeil:
      'radial-gradient(ellipse 64% 56% at 50% 52%, rgba(2, 8, 18, 0.48) 0%, rgba(2, 8, 18, 0.16) 62%, transparent 100%)',
    swatchGradient: 'linear-gradient(160deg, #020813 0%, #064e3b 52%, #22d3ee 82%, #8b5cf6 100%)',
    swatchTextColor: '#ecfdf5',
    swatchAccentColor: '#5eead4',
    effectColors: {
      emerald: '#34d399',
      cyan: '#22d3ee',
      violet: '#a78bfa',
    },
    themeStyles: {
      bg: 'bg-[#04101d]',
      clockText:
        'text-[#ecfdf5] [text-shadow:0_0_30px_rgba(52,211,153,0.42),0_4px_18px_rgba(2,8,18,0.9)] transition-[color,text-shadow] duration-[600ms] ease-out',
      glow: 'bg-[radial-gradient(ellipse_at_50%_30%,rgba(52,211,153,0.18),transparent_72%)]',
      accent: 'text-[#5eead4]',
      border: 'border-emerald-300/30',
      badgeBg: 'bg-emerald-950/55 text-teal-100 border-teal-300/35',
      handSec: '#34d399',
      handMin: '#5eead4',
      handHr: '#a78bfa',
      dialBg: '#061524',
      dialBorder: '#34d399',
      flipCard: 'bg-[#081a2c] text-[#ecfdf5] border-emerald-300/30 shadow-black/75',
      progressBar: 'bg-gradient-to-r from-emerald-300 via-cyan-300 to-violet-400',
      subText: 'text-teal-100/85',
      dialTickMajor: '#d1fae5',
      dialTickMinor: 'rgba(94,234,212,0.3)',
      dialNumColor: '#ecfdf5',
    },
  },
  {
    id: 'starry_night',
    name: 'Starry Night',
    shortName: 'Starry Night',
    category: 'cozy',
    tagline: 'Deep indigo cosmos with twinkling starlight and occasional shooting stars',
    effectId: 'starry_night',
    backdropGradient:
      'linear-gradient(175deg, #030512 0%, #080d26 48%, #10183c 84%, #06091a 100%)',
    ambientOverlay:
      'radial-gradient(ellipse 85% 42% at 52% 40%, rgba(129, 140, 248, 0.14) 0%, transparent 68%)',
    contrastVeil:
      'radial-gradient(ellipse 64% 56% at 50% 50%, rgba(3, 5, 18, 0.48) 0%, rgba(3, 5, 18, 0.18) 62%, transparent 100%)',
    swatchGradient: 'linear-gradient(165deg, #030512 0%, #111942 60%, #4f46e5 100%)',
    swatchTextColor: '#f1f5ff',
    swatchAccentColor: '#a5b4fc',
    effectColors: {
      white: '#f8fafc',
      blue: '#bfdbfe',
      indigo: '#c7d2fe',
      gold: '#fef3c7',
    },
    themeStyles: {
      bg: 'bg-[#06091b]',
      clockText:
        'text-[#f1f5ff] [text-shadow:0_0_28px_rgba(165,180,252,0.42),0_4px_18px_rgba(3,5,18,0.92)] transition-[color,text-shadow] duration-[600ms] ease-out',
      glow: 'bg-[radial-gradient(ellipse_at_center,rgba(129,140,248,0.16),transparent_72%)]',
      accent: 'text-[#a5b4fc]',
      border: 'border-indigo-300/30',
      badgeBg: 'bg-indigo-950/60 text-indigo-100 border-indigo-300/35',
      handSec: '#a5b4fc',
      handMin: '#f1f5ff',
      handHr: '#60a5fa',
      dialBg: '#080e28',
      dialBorder: '#818cf8',
      flipCard: 'bg-[#0b1233] text-[#f1f5ff] border-indigo-300/30 shadow-black/80',
      progressBar: 'bg-gradient-to-r from-indigo-300 via-sky-300 to-violet-300',
      subText: 'text-indigo-100/85',
      dialTickMajor: '#e0e7ff',
      dialTickMinor: 'rgba(165,180,252,0.28)',
      dialNumColor: '#f8fafc',
    },
  },
];

export const getAmbientStyleConfig = (id: AmbientStyleId): AmbientStyleConfig =>
  AMBIENT_STYLES.find((s) => s.id === id) || AMBIENT_STYLES[0];

export const getAmbientStylesByCategory = (
  category: AmbientStyleCategory
): AmbientStyleConfig[] => AMBIENT_STYLES.filter((s) => s.category === category);

export const isValidAmbientStyleId = (val: string | null): val is AmbientStyleId =>
  Boolean(val && AMBIENT_STYLES.some((s) => s.id === val));

export const isValidEffectIntensity = (val: string | null): val is EffectIntensity =>
  val === 'subtle' || val === 'normal' || val === 'vivid';
