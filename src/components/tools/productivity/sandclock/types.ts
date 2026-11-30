export type SandclockFinish = 'brass' | 'obsidian' | 'rosewood' | 'emerald' | 'theme';

export type SandclockRunMode = 'minute' | 'hour' | 'timer';

export type SandclockReadoutMode = 'digital' | 'flip' | 'minimal';

export interface SandclockFinishSpec {
  id: SandclockFinish;
  name: string;
  tagline: string;
  swatchClass: string;
  capLight: string;
  capMid: string;
  capDark: string;
  pillarLight: string;
  pillarMid: string;
  pillarDark: string;
  sandLight: string;
  sandMid: string;
  sandDark: string;
  sandShadow: string;
  sandGlint: string;
  streamGlow: string;
  glassTint: string;
}
