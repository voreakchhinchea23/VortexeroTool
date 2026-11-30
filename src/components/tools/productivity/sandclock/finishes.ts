import { SandclockFinish, SandclockFinishSpec } from './types';

export const SANDCLOCK_FINISHES: SandclockFinishSpec[] = [
  {
    id: 'brass',
    name: 'Antique Brass',
    tagline: 'Burnished brass pillars, walnut caps & warm Sahara amber silica sand',
    swatchClass: 'bg-gradient-to-br from-amber-300 via-amber-500 to-yellow-800',
    capLight: '#e7c275',
    capMid: '#9a6b28',
    capDark: '#3f280c',
    pillarLight: '#f8e3a3',
    pillarMid: '#b98734',
    pillarDark: '#5b3f11',
    sandLight: '#fde68a',
    sandMid: '#eab354',
    sandDark: '#b47424',
    sandShadow: '#6d4110',
    sandGlint: '#fffbeb',
    streamGlow: 'rgba(251, 191, 36, 0.35)',
    glassTint: 'rgba(255, 250, 235, 0.09)',
  },
  {
    id: 'obsidian',
    name: 'Obsidian Stardust',
    tagline: 'Machined gunmetal plates, brushed chrome columns & luminous silver-cyan quartz',
    swatchClass: 'bg-gradient-to-br from-slate-200 via-cyan-300 to-slate-800',
    capLight: '#94a3b8',
    capMid: '#334155',
    capDark: '#0f172a',
    pillarLight: '#e2e8f0',
    pillarMid: '#64748b',
    pillarDark: '#1e293b',
    sandLight: '#e0f2fe',
    sandMid: '#7dd3fc',
    sandDark: '#0284c7',
    sandShadow: '#0c4a6e',
    sandGlint: '#ffffff',
    streamGlow: 'rgba(125, 211, 252, 0.38)',
    glassTint: 'rgba(224, 242, 254, 0.08)',
  },
  {
    id: 'rosewood',
    name: 'Rosewood & Ivory',
    tagline: 'Hand-rubbed walnut veneer, bronze rods & warm blush alabaster sand',
    swatchClass: 'bg-gradient-to-br from-rose-200 via-orange-200 to-amber-950',
    capLight: '#9c5a3c',
    capMid: '#5a2e1d',
    capDark: '#261109',
    pillarLight: '#eec7a6',
    pillarMid: '#9d6b47',
    pillarDark: '#472b19',
    sandLight: '#fff1f2',
    sandMid: '#f5c6aa',
    sandDark: '#c9886b',
    sandShadow: '#7c4733',
    sandGlint: '#ffffff',
    streamGlow: 'rgba(251, 207, 232, 0.3)',
    glassTint: 'rgba(255, 241, 242, 0.08)',
  },
  {
    id: 'emerald',
    name: 'Copper & Jade',
    tagline: 'Spun red copper collars with crushed Celadon botanical mineral sand',
    swatchClass: 'bg-gradient-to-br from-emerald-200 via-teal-400 to-amber-800',
    capLight: '#d98a5f',
    capMid: '#8b4528',
    capDark: '#3c1b0e',
    pillarLight: '#f3b691',
    pillarMid: '#b5653c',
    pillarDark: '#592c17',
    sandLight: '#d1fae5',
    sandMid: '#34d399',
    sandDark: '#059669',
    sandShadow: '#064e3b',
    sandGlint: '#ecfdf5',
    streamGlow: 'rgba(52, 211, 153, 0.35)',
    glassTint: 'rgba(209, 250, 229, 0.08)',
  },
  {
    id: 'theme',
    name: 'Theme Adaptive',
    tagline: 'Synchronizes finish and mineral sand palette dynamically with your clock theme',
    swatchClass: 'bg-gradient-to-br from-fuchsia-400 via-indigo-400 to-cyan-400',
    capLight: '#cbd5e1',
    capMid: '#475569',
    capDark: '#0f172a',
    pillarLight: '#e2e8f0',
    pillarMid: '#94a3b8',
    pillarDark: '#334155',
    sandLight: '#f0abfc',
    sandMid: '#a855f7',
    sandDark: '#6366f1',
    sandShadow: '#312e81',
    sandGlint: '#faf5ff',
    streamGlow: 'rgba(168, 85, 247, 0.38)',
    glassTint: 'rgba(248, 250, 252, 0.08)',
  },
];

export const isValidSandclockFinish = (value: string | null): value is SandclockFinish => {
  return SANDCLOCK_FINISHES.some((f) => f.id === value);
};

const adjustHex = (hex: string, factor: number): string => {
  const clean = hex.replace('#', '');
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return hex;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const clampByte = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  const scale = (c: number) =>
    factor >= 1
      ? clampByte(c + (255 - c) * Math.min(1, factor - 1))
      : clampByte(c * Math.max(0, factor));
  const toHex = (n: number) => n.toString(16).padStart(2, '0');
  return `#${toHex(scale(r))}${toHex(scale(g))}${toHex(scale(b))}`;
};

const hexToRgba = (hex: string, alpha: number): string => {
  const clean = hex.replace('#', '');
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return `rgba(251, 191, 36, ${alpha})`;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

export const resolveSandclockFinishSpec = (
  finishId: SandclockFinish,
  themeAccentHex?: string,
  themeSecondaryHex?: string,
  isLightStage?: boolean
): SandclockFinishSpec => {
  const base = SANDCLOCK_FINISHES.find((f) => f.id === finishId) || SANDCLOCK_FINISHES[0];
  if (finishId !== 'theme') return base;

  const primary = themeAccentHex && /^#[0-9a-fA-F]{6}$/.test(themeAccentHex) ? themeAccentHex : '#38bdf8';
  const secondary =
    themeSecondaryHex && /^#[0-9a-fA-F]{6}$/.test(themeSecondaryHex)
      ? themeSecondaryHex
      : adjustHex(primary, 0.72);

  return {
    ...base,
    capLight: isLightStage ? '#cbd5e1' : adjustHex(secondary, 1.35),
    capMid: isLightStage ? '#64748b' : '#334155',
    capDark: isLightStage ? '#334155' : '#0b1120',
    pillarLight: isLightStage ? '#f1f5f9' : adjustHex(primary, 1.45),
    pillarMid: isLightStage ? '#94a3b8' : adjustHex(secondary, 0.9),
    pillarDark: isLightStage ? '#475569' : '#1e293b',
    sandLight: adjustHex(primary, 1.55),
    sandMid: primary,
    sandDark: adjustHex(secondary, 0.75),
    sandShadow: adjustHex(secondary, 0.38),
    sandGlint: '#ffffff',
    streamGlow: hexToRgba(primary, 0.38),
    glassTint: isLightStage ? 'rgba(15, 23, 42, 0.05)' : 'rgba(255, 255, 255, 0.08)',
  };
};
