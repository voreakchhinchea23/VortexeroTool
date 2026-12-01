import React, { useState, useEffect, useRef, useId, useMemo, useCallback } from 'react';
import {
  Clock,
  Maximize,
  Minimize,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
  Flag,
  Edit2,
  Check,
  Calendar as CalendarIcon,
  Radio,
  Type,
  ChevronDown,
  ChevronUp,
  Sun,
  Activity,
  Heart,
  Watch,
  Shuffle,
  Compass,
  Film,
  Power,
  Timer,
  MousePointerClick,
  Eye,
  SlidersHorizontal,
  Hourglass,
  RotateCw,
} from 'lucide-react';
import {
  CLOCK_EDITIONS,
  ClockEdition,
  ClockEditionCategory,
  ClockEditionMeta,
  CinemaEditionGlyph,
  ClockEditionOverlay,
  ClockEditionPowerMeter,
  getEditionThemeStyles,
  getEditionDigitFrameClass,
  getEditionFlipStyle,
  getEditionCalendarPanelClass,
  getEditionPrimaryBtnClass,
} from './clockEditions';
import {
  AMBIENT_STYLES,
  AMBIENT_STYLE_CATEGORIES,
  EFFECT_INTENSITY_OPTIONS,
  AMBIENT_EFFECT_REGISTRY,
  AmbientBackdropLayer,
  AmbientCanvasLayer,
  AmbientStylePicker,
  getAmbientStyleConfig,
  isValidAmbientStyleId,
  isValidEffectIntensity,
  type AmbientStyleId,
  type AmbientStyleCategory,
  type EffectIntensity,
  type AmbientStyleConfig,
} from './ambientClock';
import {
  SANDCLOCK_FINISHES,
  RealisticSandclock,
  isValidSandclockFinish,
  resolveSandclockFinishSpec,
  type SandclockFinish,
  type SandclockRunMode,
  type SandclockReadoutMode,
} from './sandclock';
export {
  CLOCK_EDITIONS,
  CinemaEditionGlyph,
  ClockEditionOverlay,
  ClockEditionPowerMeter,
  getEditionThemeStyles,
  getEditionDigitFrameClass,
  getEditionFlipStyle,
  getEditionCalendarPanelClass,
  getEditionPrimaryBtnClass,
  AMBIENT_STYLES,
  AMBIENT_STYLE_CATEGORIES,
  EFFECT_INTENSITY_OPTIONS,
  AMBIENT_EFFECT_REGISTRY,
  AmbientBackdropLayer,
  AmbientCanvasLayer,
  AmbientStylePicker,
  getAmbientStyleConfig,
  SANDCLOCK_FINISHES,
  RealisticSandclock,
  isValidSandclockFinish,
  resolveSandclockFinishSpec,
};
export type {
  ClockEdition,
  ClockEditionCategory,
  ClockEditionMeta,
  AmbientStyleId,
  AmbientStyleCategory,
  EffectIntensity,
  AmbientStyleConfig,
  SandclockFinish,
  SandclockRunMode,
  SandclockReadoutMode,
};

export type ClockTheme =
  | 'night_city'
  | 'cyberpunk'
  | 'synthwave'
  | 'tokyo_night'
  | 'tokyo_rain'
  | 'nord_aurora'
  | 'matrix'
  | 'amber_crt'
  | 'dracula'
  | 'catppuccin'
  | 'luxury_gold'
  | 'cosmic_nebula'
  | 'solar_flare'
  | 'rose_quartz'
  | 'swiss_bauhaus'
  | 'oled'
  | 'emerald'
  | 'slate'
  | 'kyoto_twilight'
  | 'abyss_ocean'
  | 'paper_studio'
  | 'warm_espresso'
  | 'toxic_lime'
  | 'frost_aurora'
  | 'midnight_velocity'
  | 'dreamy_lilac'
  | 'sahara_dune'
  | 'electric_violet'
  | 'matcha_minimal'
  | 'solarized_dark'
  | 'gruvbox_warm'
  | 'miami_sunset'
  | 'monokai_pro'
  | 'alpine_glacier'
  | 'crimson_eclipse'
  | 'california_dusk'
  | 'heartbeat_pulse'
  | 'sunrise_dawn'
  | 'sunset_twilight'
  | 'aurora_borealis'
  | 'breathing_glow'
  | 'neon_cyber_pulse'
  | 'ocean_waves'
  | 'fire_ember'
  | 'supernova'
  | 'reactive_plasma'
  | 'magnetic_aurora'
  | 'starlight_touch';

export type Mode = 'digital' | 'flip' | 'sandclock' | 'stacked' | 'radial' | 'words' | 'calendar' | 'analog' | 'pomodoro' | 'stopwatch';
export type FontStyle = 'mono' | 'sans' | 'serif' | 'digital' | 'condensed' | 'minimal';
export type ThemeCategory = 'all' | 'interactive' | 'animated' | 'cyber' | 'space' | 'warm' | 'minimal';
export type AnalogStyle =
  | 'chronometer'
  | 'bauhaus'
  | 'diver'
  | 'roman'
  | 'pilot'
  | 'atelier'
  | 'telemetry'
  | 'california'
  | 'tourbillon'
  | 'celestial'
  | 'chronograph'
  | 'artdeco'
  | 'orbital'
  | 'kintsugi'
  | 'orrery'
  | 'galaxy'
  | 'astrolabe'
  | 'blackhole'
  | 'gears'
  | 'cyberwave'
  | 'vice_palm'
  | 'creeper_dial'
  | 'phantom_mask'
  | 'golden_order'
  | 'leviathan_rune'
  | 'triforce_slate'
  | 'mjolnir_visor'
  | 'arcade_maze'
  | 'omnitrix'
  | 'jjk_void'
  | 'nichirin'
  | 'sharingan'
  | 'dragon_radar'
  | 'log_pose'
  | 'scout_wings'
  | 'pokeball_dex'
  | 'hawkins_83'
  | 'hexcore'
  | 'gallifreyan'
  | 'pip_boy'
  | 'arc_reactor'
  | 'galactic_trench'
  | 'matrix_code'
  | 'gotham_signal'
  | 'invincible'
  | 'dune'
  | 'doomsday'
  | 'spider_web'
  | 'evangelion'
  | 'tron_disc';
export type RadialStyle =
  | 'chronograph'
  | 'solar_orbit'
  | 'galaxy_vortex'
  | 'supernova'
  | 'blackhole_lens'
  | 'cyber_hud'
  | 'segmented_led'
  | 'turbine'
  | 'waveform'
  | 'dna_helix'
  | 'synth_prism'
  | 'fractal_mandala'
  | 'vice_city'
  | 'emerald_xp'
  | 'velvet_rebellion'
  | 'erdtree_grace'
  | 'omega_frost'
  | 'sheikah_orb'
  | 'cortana_ring'
  | 'maze_chomper'
  | 'omnitrix_core'
  | 'jjk_domain'
  | 'nichirin_flame'
  | 'chakra_seal'
  | 'ki_aura'
  | 'grand_line'
  | 'odm_telemetry'
  | 'pokedex_scan'
  | 'upside_down'
  | 'hextech_rune'
  | 'tardis_vortex'
  | 'vault_pip'
  | 'jarvis_hud'
  | 'kyber_core'
  | 'zion_construct'
  | 'batcomputer'
  | 'invincible_arc'
  | 'dune_eclipse'
  | 'doomsday_core'
  | 'spider_web'
  | 'nerv_hex'
  | 'tron_disc';
export type AnalogMotion = 'sweep' | 'tick';

export type BackgroundFx =
  | 'aurora'
  | 'solar'
  | 'galaxy'
  | 'warp'
  | 'orbital'
  | 'starfield'
  | 'waves'
  | 'grid'
  | 'bokeh'
  | 'ripple'
  | 'comic_burst'
  | 'sandstorm'
  | 'cyber_rain'
  | 'hex_field'
  | 'omnitrix_pulse'
  | 'cursed_aura'
  | 'matrix_rain'
  | 'ember_spores'
  | 'arcane_runes'
  | 'vice_sunset'
  | 'erdtree_petals'
  | 'pixel_arcade'
  | 'interactive_nodes'
  | 'touch_ripples'
  | 'none';

export interface AnalogStyleMeta {
  id: AnalogStyle;
  label: string;
  tagline: string;
  category: 'Classic' | 'Modern' | 'Sport' | 'Technical' | 'Cinema';
}

export interface RadialStyleMeta {
  id: RadialStyle;
  label: string;
  tagline: string;
  category: 'Classic' | 'Cosmic' | 'Technical' | 'Modern' | 'Cinema';
}

export type AnimationFx =
  | 'auto'
  | 'heartbeat'
  | 'sunrise'
  | 'sunset'
  | 'aurora'
  | 'breathe'
  | 'ocean'
  | 'fire'
  | 'supernova'
  | 'none';

export interface LapItem {
  id: number;
  time: number;
  lapDuration: number;
}

export interface ThemeStyles {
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
  defaultAnimation?: AnimationFx;
}

export const ANALOG_STYLES: AnalogStyleMeta[] = [
  {
    id: 'chronometer',
    label: 'Chronometer',
    tagline: 'Dauphine hands, railway minute track and 3 o clock date aperture',
    category: 'Classic',
  },
  {
    id: 'bauhaus',
    label: 'Bauhaus',
    tagline: 'Swiss modernist architectural batons and iconic lollipop second hand',
    category: 'Modern',
  },
  {
    id: 'diver',
    label: 'Diver Pro',
    tagline: 'Coin-edge 60m sport bezel, lume plots and broad-arrow hands',
    category: 'Sport',
  },
  {
    id: 'roman',
    label: 'Roman',
    tagline: 'Sunburst guilloche medallion, serif Roman numerals and Breguet hands',
    category: 'Classic',
  },
  {
    id: 'pilot',
    label: 'Pilot GMT',
    tagline: 'Flieger orientation triangle and live 6 o clock day-reserve sub-dial',
    category: 'Technical',
  },
  {
    id: 'atelier',
    label: 'Atelier',
    tagline: 'Minimalist gallery dial with sculpted 12 o clock concave orb',
    category: 'Modern',
  },
  {
    id: 'telemetry',
    label: 'Telemetry',
    tagline: 'Bearing azimuth reticle, skeleton hands and trailing radar sweep',
    category: 'Technical',
  },
  {
    id: 'california',
    label: 'California',
    tagline: 'Vintage explorer half-Roman upper and Arabic lower field dial',
    category: 'Sport',
  },
  {
    id: 'tourbillon',
    label: 'Tourbillon',
    tagline: 'Open-heart 6 o clock flying escapement cage and skeleton bridge',
    category: 'Technical',
  },
  {
    id: 'celestial',
    label: 'Moonphase',
    tagline: 'Astronomical starry nocturne with live synodic lunar aperture',
    category: 'Classic',
  },
  {
    id: 'chronograph',
    label: 'Tachymeter',
    tagline: 'Motorsport tachymeter bezel with live tri-compax racing sub-dials',
    category: 'Sport',
  },
  {
    id: 'artdeco',
    label: 'Art Deco',
    tagline: '1920s Metropolis stepped sector dial, sunburst rays and dagger hands',
    category: 'Modern',
  },
  {
    id: 'orbital',
    label: 'Orbital HUD',
    tagline: 'Concentric holographic rings with orbiting planetary time nodes',
    category: 'Technical',
  },
  {
    id: 'kintsugi',
    label: 'Zen Horizon',
    tagline: 'Wabi-sabi ceramic horizon ripple rings and katana blade hands',
    category: 'Modern',
  },
  {
    id: 'orrery',
    label: 'Solar System',
    tagline: 'Heliocentric live planetarium with real J2000 planetary orbits and comet',
    category: 'Technical',
  },
  {
    id: 'galaxy',
    label: 'Spiral Galaxy',
    tagline: 'Rotating barred spiral nebula with star-forming arms and cosmic dust',
    category: 'Modern',
  },
  {
    id: 'astrolabe',
    label: 'Astrolabe',
    tagline: 'Planispheric stereographic horizon plate with rotating golden zodiac rete',
    category: 'Classic',
  },
  {
    id: 'blackhole',
    label: 'Singularity',
    tagline: 'Relativistic event horizon with gravitationally lensed accretion plasma',
    category: 'Technical',
  },
  {
    id: 'gears',
    label: 'Automaton',
    tagline: 'Openworked 5-wheel meshing mechanical caliber and 4Hz balance wheel',
    category: 'Technical',
  },
  {
    id: 'cyberwave',
    label: 'Synthwave',
    tagline: 'Retrofuturistic sliced neon sunset with scrolling 3D laser horizon grid',
    category: 'Modern',
  },
  {
    id: 'vice_palm',
    label: 'Vice Palms VI',
    tagline: 'Leonida neon sunset gradient framed by coconut palm silhouettes and Ocean Drive teal hands',
    category: 'Cinema',
  },
  {
    id: 'creeper_dial',
    label: 'Overworld Block',
    tagline: 'Voxel emerald Creeper faceplate with blocky pixel indices and Diamond Sword hands',
    category: 'Cinema',
  },
  {
    id: 'phantom_mask',
    label: 'Phantom Calling',
    tagline: 'Stark Persona crimson-black-white skewed sector dial with rebel star emblem',
    category: 'Cinema',
  },
  {
    id: 'golden_order',
    label: 'Golden Order',
    tagline: 'Interlocking Elden Ring Great Runes engraved over obsidian grace dial face',
    category: 'Cinema',
  },
  {
    id: 'leviathan_rune',
    label: 'Nordic Omega',
    tagline: 'Carved Midgard frost bezel with Futhark rim ticks and blazing Spartan Omega crest',
    category: 'Cinema',
  },
  {
    id: 'triforce_slate',
    label: 'Sheikah Triforce',
    tagline: 'Electric cyan Sheikah constellation slate centering the glowing Golden Triforce triad',
    category: 'Cinema',
  },
  {
    id: 'mjolnir_visor',
    label: 'Mjolnir Visor',
    tagline: 'Spartan hex-mesh golden helmet visor with UNSC shield ring and Cortana blue sweep',
    category: 'Cinema',
  },
  {
    id: 'arcade_maze',
    label: 'Maze Chomper',
    tagline: '1980 neon arcade blue maze bezel with glowing power pellets and Pac-Man emblem',
    category: 'Cinema',
  },
  {
    id: 'omnitrix',
    label: 'Omnitrix',
    tagline: 'Galvan gunmetal bezel with 4 silver lock lugs and glowing green DNA hourglass core',
    category: 'Cinema',
  },
  {
    id: 'jjk_void',
    label: 'Unlimited Void',
    tagline: 'Domain Expansion abyss with converging Blue and Red infinity orbs and Hollow Purple halo',
    category: 'Cinema',
  },
  {
    id: 'nichirin',
    label: 'Nichirin Kagura',
    tagline: 'Katana tsuba collar, emerald Ichimatsu bezel and blazing Hinokami flame ring',
    category: 'Cinema',
  },
  {
    id: 'sharingan',
    label: 'Sharingan Seal',
    tagline: 'Crimson Mangekyou iris with 3 curved tomoe and shinobi kunai hands',
    category: 'Cinema',
  },
  {
    id: 'dragon_radar',
    label: 'Dragon Radar',
    tagline: 'Capsule Corp emerald oscilloscope radar displaying glowing Dragon Ball coordinates',
    category: 'Cinema',
  },
  {
    id: 'log_pose',
    label: 'Log Pose',
    tagline: 'Grand Line nautical brass compass rose dome with New World meridian arcs',
    category: 'Cinema',
  },
  {
    id: 'scout_wings',
    label: 'Survey Wings',
    tagline: 'Regiment steel dial with stylized Wings of Freedom chevrons and ODM blade hands',
    category: 'Cinema',
  },
  {
    id: 'pokeball_dex',
    label: 'Poke Chronometer',
    tagline: 'Crimson-and-pearl split chronometer face with glowing cyan scanner latch',
    category: 'Cinema',
  },
  {
    id: 'hawkins_83',
    label: 'Hawkins 1983',
    tagline: '1980s glowing crimson neon bars over an obsidian Creel House vintage dial',
    category: 'Cinema',
  },
  {
    id: 'hexcore',
    label: 'Arcane Hexcore',
    tagline: 'Piltover golden Art-Deco filigree enclosing a luminous Hextech cyan rune core',
    category: 'Cinema',
  },
  {
    id: 'gallifreyan',
    label: 'Gallifreyan',
    tagline: 'TARDIS cobalt dial inlaid with nested Circular Gallifreyan time-vortex glyphs',
    category: 'Cinema',
  },
  {
    id: 'pip_boy',
    label: 'Pip-Boy 3000',
    tagline: 'RobCo CRT phosphor green oscilloscope dial inside a Vault-Tec gear-tooth bezel',
    category: 'Cinema',
  },
  {
    id: 'arc_reactor',
    label: 'Arc Reactor',
    tagline: 'Stark Mark-85 palladium coil ring surrounding a glowing triangular reactor core',
    category: 'Cinema',
  },
  {
    id: 'galactic_trench',
    label: 'Trench Targeting',
    tagline: 'Starfighter targeting computer grid with Jedi cyan and Sith crimson saber hands',
    category: 'Cinema',
  },
  {
    id: 'matrix_code',
    label: 'Matrix Construct',
    tagline: 'Nebuchadnezzar phosphor emerald digital rain telemetry rings and CRT reticle',
    category: 'Cinema',
  },
  {
    id: 'gotham_signal',
    label: 'Gotham Signal',
    tagline: 'Stealth Kevlar matte dial swept by a warm amber Gotham searchlight beam',
    category: 'Cinema',
  },
  {
    id: 'invincible',
    label: 'Invincible',
    tagline: 'Viltrumite blue-and-yellow emblem face with bold graphic-novel comic ink indices',
    category: 'Cinema',
  },
  {
    id: 'dune',
    label: 'Dune Arrakis',
    tagline: 'Eclipsing Arrakis desert sun, twin orbiting moons and Fremen spice-blue hands',
    category: 'Cinema',
  },
  {
    id: 'doomsday',
    label: 'Doomsday',
    tagline: 'Riveted iron bunker bezel with crimson Minutes-to-Midnight danger quadrant',
    category: 'Cinema',
  },
  {
    id: 'spider_web',
    label: 'Spider-Verse',
    tagline: 'Brooklyn midnight multiverse portal web with cyan-magenta chromatic offset indices',
    category: 'Cinema',
  },
  {
    id: 'evangelion',
    label: 'NERV MAGI',
    tagline: 'Tactical cockpit octagonal AT-Field lattice with amber degree ticks and lance second hand',
    category: 'Cinema',
  },
  {
    id: 'tron_disc',
    label: 'Tron Disc',
    tagline: 'Obsidian Identity Disc with glowing dual cyan energy circuits and orange blade hand',
    category: 'Cinema',
  },
];

export const RADIAL_STYLES: RadialStyleMeta[] = [
  {
    id: 'chronograph',
    label: 'Chronograph',
    tagline: 'Precision 3-track chronometer with calibrated Vernier bezel and specular glow',
    category: 'Classic',
  },
  {
    id: 'solar_orbit',
    label: 'Solar System',
    tagline: 'Live J2000 planetary ephemeris with ringed Saturn, Earth-Moon and comet wake',
    category: 'Cosmic',
  },
  {
    id: 'galaxy_vortex',
    label: 'Spiral Galaxy',
    tagline: 'Rotating 4-arm barred galactic nebula halo enclosing a dark starlit core',
    category: 'Cosmic',
  },
  {
    id: 'supernova',
    label: 'Pulsar Nebula',
    tagline: 'Rotating relativistic twin magnetar beams and ionized shockwave arcs',
    category: 'Cosmic',
  },
  {
    id: 'blackhole_lens',
    label: 'Singularity',
    tagline: 'Gravitational lensing Einstein photon ring framing the event horizon',
    category: 'Cosmic',
  },
  {
    id: 'cyber_hud',
    label: 'Cyber HUD',
    tagline: 'Aerospace optical reticle with rotating azimuth degree ring and radar sweep',
    category: 'Technical',
  },
  {
    id: 'segmented_led',
    label: 'VU Turbine',
    tagline: 'Illuminated optical block equalizer matrix with decaying phosphor trail',
    category: 'Modern',
  },
  {
    id: 'turbine',
    label: 'Mach Iris',
    tagline: 'Rotating 16-blade swept titanium turbofan stator and riveted aerospace bezel',
    category: 'Technical',
  },
  {
    id: 'waveform',
    label: 'Sonic Wave',
    tagline: 'Live oscillating polar Fourier harmonic waves and acoustic resonance nodes',
    category: 'Modern',
  },
  {
    id: 'dna_helix',
    label: 'Bio Helix',
    tagline: 'Counter-twisting coiled double-helix strands with illuminated genetic base rungs',
    category: 'Technical',
  },
  {
    id: 'synth_prism',
    label: 'Synthwave',
    tagline: '80s Outrun sliced horizon crest, chromatic spectrum tracks and laser perspective grid',
    category: 'Modern',
  },
  {
    id: 'fractal_mandala',
    label: 'Sacred Mandala',
    tagline: 'Counter-rotating celestial brass lotus filigree and geometric astrolabe crown',
    category: 'Classic',
  },
  {
    id: 'vice_city',
    label: 'Vice Sunset',
    tagline: 'Sliced Miami sunset chamber framed by coconut palm silhouettes and neon teal arcs',
    category: 'Cinema',
  },
  {
    id: 'emerald_xp',
    label: 'Overworld XP',
    tagline: 'Voxel emerald Creeper bezel paired with Diamond cyan and glowing Experience Bar tracks',
    category: 'Cinema',
  },
  {
    id: 'velvet_rebellion',
    label: 'Rebel Card',
    tagline: 'Phantom Thieves crimson-black-white calling card bursts around an ink chamber',
    category: 'Cinema',
  },
  {
    id: 'erdtree_grace',
    label: 'Erdtree Grace',
    tagline: 'Interlocking Elden Ring sacred arcs gleaming inside an Erdtree shadow chamber',
    category: 'Cinema',
  },
  {
    id: 'omega_frost',
    label: 'Omega Frost',
    tagline: 'Dual Midgard ice-cyan and Leviathan crimson rings anchored by an Omega halo',
    category: 'Cinema',
  },
  {
    id: 'sheikah_orb',
    label: 'Sheikah Rune',
    tagline: 'Rotating cyan Sheikah constellation rings enclosing a golden Triforce chamber',
    category: 'Cinema',
  },
  {
    id: 'cortana_ring',
    label: 'Halo Array',
    tagline: 'Spartan Mjolnir amber shield track and Forerunner installation ring geometry',
    category: 'Cinema',
  },
  {
    id: 'maze_chomper',
    label: 'Arcade Maze',
    tagline: '1980 neon blue maze tracks dotted with power pellets and golden chomper arcs',
    category: 'Cinema',
  },
  {
    id: 'omnitrix_core',
    label: 'Omnitrix Core',
    tagline: 'Galvan 4-lug dial bezel with luminous green DNA hourglass geometry',
    category: 'Cinema',
  },
  {
    id: 'jjk_domain',
    label: 'Infinite Void',
    tagline: 'Limitless Blue and Reversal Red nodes converging around a Hollow Purple core',
    category: 'Cinema',
  },
  {
    id: 'nichirin_flame',
    label: 'Hinokami Arc',
    tagline: 'Ichimatsu green-black bezel with blazing Sun and Water Breathing ring tracks',
    category: 'Cinema',
  },
  {
    id: 'chakra_seal',
    label: 'Sharingan Seal',
    tagline: 'Eight-Trigrams seal rings with orbiting crimson tomoe and Kurama gold tracks',
    category: 'Cinema',
  },
  {
    id: 'ki_aura',
    label: 'Dragon Radar',
    tagline: 'Capsule Corp radar rings plotting 7 Dragon Ball signatures with golden Ki arcs',
    category: 'Cinema',
  },
  {
    id: 'grand_line',
    label: 'New World Pose',
    tagline: 'Triple-needle Log Pose compass crown with ocean-azure and sun-gold tracks',
    category: 'Cinema',
  },
  {
    id: 'odm_telemetry',
    label: 'ODM Pressure',
    tagline: 'Survey Corps emerald gas-pressure arc gauges with Titan lightning gold rim',
    category: 'Cinema',
  },
  {
    id: 'pokedex_scan',
    label: 'Pokedex Scanner',
    tagline: 'Crimson-and-pearl Poke Ball split bezel with cyan scanner telemetry rings',
    category: 'Cinema',
  },
  {
    id: 'upside_down',
    label: 'Upside Down',
    tagline: 'Hawkins 1983 crimson neon rift horizon with floating Upside Down ash spores',
    category: 'Cinema',
  },
  {
    id: 'hextech_rune',
    label: 'Hextech Rune',
    tagline: 'Piltover brass astrolabe framing glowing Hextech cyan and Zaun shimmer tracks',
    category: 'Cinema',
  },
  {
    id: 'tardis_vortex',
    label: 'Gallifrey Vortex',
    tagline: 'Rotating Circular Gallifreyan glyph rings orbiting a TARDIS cobalt chamber',
    category: 'Cinema',
  },
  {
    id: 'vault_pip',
    label: 'Vault-Tec Pip',
    tagline: 'Gear-cog Vault-33 outer bezel with glowing CRT phosphor S.P.E.C.I.A.L. meters',
    category: 'Cinema',
  },
  {
    id: 'jarvis_hud',
    label: 'J.A.R.V.I.S. HUD',
    tagline: '10-coil Stark Arc Reactor stator with holographic flight telemetry reticles',
    category: 'Cinema',
  },
  {
    id: 'kyber_core',
    label: 'Kyber Dual',
    tagline: 'Hyperspace starfield chamber with X-Wing targeting brackets and dual kyber arcs',
    category: 'Cinema',
  },
  {
    id: 'zion_construct',
    label: 'Zion Construct',
    tagline: 'Matrix emerald code telemetry rings pulsing inside a Nebuchadnezzar terminal',
    category: 'Cinema',
  },
  {
    id: 'batcomputer',
    label: 'Batcomputer',
    tagline: 'Gotham tactical sonar bezel with searchlight halo and Wayne-Tech amber arcs',
    category: 'Cinema',
  },
  {
    id: 'invincible_arc',
    label: 'Invincible',
    tagline: 'Viltrumite blue-yellow kinetic hero shield with comic speed-lines and emblem nodes',
    category: 'Cinema',
  },
  {
    id: 'dune_eclipse',
    label: 'Dune Arrakis',
    tagline: 'Golden desert solar eclipse corona, twin Arrakis moons and Fremen spice-blue horizon',
    category: 'Cinema',
  },
  {
    id: 'doomsday_core',
    label: 'Doomsday',
    tagline: 'Armored nuclear vault bezel, crimson Minutes-to-Midnight danger arc and reactor shutter',
    category: 'Cinema',
  },
  {
    id: 'spider_web',
    label: 'Spider-Verse',
    tagline: 'Multiverse dimensional spider-web spokes with CMYK cyan-magenta glitch aura',
    category: 'Cinema',
  },
  {
    id: 'nerv_hex',
    label: 'NERV AT-Field',
    tagline: 'Rotating octagonal AT-Field barrier geometry with NERV amber and Eva-01 sync arcs',
    category: 'Cinema',
  },
  {
    id: 'tron_disc',
    label: 'Tron Disc',
    tagline: 'Glowing Identity Disc dual light-circuit channels with rotating cyan-orange blades',
    category: 'Cinema',
  },
];

export const RADIAL_DARK_CHAMBER_STYLES: ReadonlySet<RadialStyle> = new Set([
  'solar_orbit',
  'galaxy_vortex',
  'supernova',
  'blackhole_lens',
  'synth_prism',
  'vice_city',
  'emerald_xp',
  'velvet_rebellion',
  'erdtree_grace',
  'omega_frost',
  'sheikah_orb',
  'cortana_ring',
  'maze_chomper',
  'omnitrix_core',
  'jjk_domain',
  'nichirin_flame',
  'chakra_seal',
  'ki_aura',
  'grand_line',
  'odm_telemetry',
  'pokedex_scan',
  'upside_down',
  'hextech_rune',
  'tardis_vortex',
  'vault_pip',
  'jarvis_hud',
  'kyber_core',
  'zion_construct',
  'batcomputer',
  'invincible_arc',
  'dune_eclipse',
  'doomsday_core',
  'spider_web',
  'nerv_hex',
  'tron_disc',
]);

export const CLOCK_BG_FX_OPTIONS: {
  id: BackgroundFx;
  label: string;
  shortLabel: string;
  tagline: string;
}[] = [
  { id: 'aurora', label: 'Bg: Aurora Ribbons', shortLabel: 'Aurora', tagline: 'Drifting cosmic silk aurora curtains' },
  { id: 'solar', label: 'Bg: Solar System', shortLabel: 'Solar', tagline: 'Orbiting planets, Saturn rings, live Earth moon and comet' },
  { id: 'galaxy', label: 'Bg: Spiral Galaxy', shortLabel: 'Galaxy', tagline: 'Perspective-tilted rotating multi-arm cosmic spiral nebula' },
  { id: 'warp', label: 'Bg: Hyperspace Warp', shortLabel: 'Warp', tagline: 'Radial starlight warp streaks accelerating into hyperspace' },
  { id: 'orbital', label: 'Bg: Orbital Halo', shortLabel: 'Orbital', tagline: 'Slowly rotating horological astrolabe rings' },
  { id: 'starfield', label: 'Bg: Starfield Drift', shortLabel: 'Starfield', tagline: 'Twinkling cosmic starlight and meteors' },
  { id: 'waves', label: 'Bg: Plasma Waves', shortLabel: 'Waves', tagline: 'Undulating multi-layer luminous plasma aurora sine ribbons' },
  { id: 'grid', label: 'Bg: Kinetic Grid', shortLabel: 'Grid', tagline: 'Scrolling technical lattice and scanner beam' },
  { id: 'bokeh', label: 'Bg: Ambient Bokeh', shortLabel: 'Bokeh', tagline: 'Floating luminous out-of-focus orbs' },
  { id: 'ripple', label: 'Bg: Sonar Ripple', shortLabel: 'Ripple', tagline: 'Expanding concentric pulse waves' },
  { id: 'comic_burst', label: 'Bg: Comic Speed', shortLabel: 'Comic', tagline: 'Rotating graphic-novel radial action lines and halftone burst' },
  { id: 'sandstorm', label: 'Bg: Arrakis Sand', shortLabel: 'Arrakis', tagline: 'Drifting golden desert spice dust and eclipsing twin-sun haze' },
  { id: 'cyber_rain', label: 'Bg: Neon Rain', shortLabel: 'Neon Rain', tagline: 'Cascading Night City vertical neon rain streaks and horizon glow' },
  { id: 'hex_field', label: 'Bg: AT-Field Hex', shortLabel: 'AT-Field', tagline: 'Pulsing concentric octagonal tactical AT-Field honeycomb lattice' },
  { id: 'omnitrix_pulse', label: 'Bg: Omnitrix Core', shortLabel: 'Omnitrix', tagline: 'Concentric pulsing Galvan green hourglass rings and DNA calibration halo' },
  { id: 'cursed_aura', label: 'Bg: Cursed Domain', shortLabel: 'Domain', tagline: 'Swirling Limitless Blue and Reversal Red cursed energy convergence' },
  { id: 'matrix_rain', label: 'Bg: Matrix Rain', shortLabel: 'Matrix', tagline: 'Cascading glowing emerald construct digital rain columns' },
  { id: 'ember_spores', label: 'Bg: Rift Spores', shortLabel: 'Spores', tagline: 'Rising glowing embers and Upside Down ash spores drifting skyward' },
  { id: 'arcane_runes', label: 'Bg: Arcane Runes', shortLabel: 'Arcane', tagline: 'Counter-rotating geometric Gallifreyan, Hextech and chakra seal rings' },
  { id: 'vice_sunset', label: 'Bg: Vice Coconut Sunset', shortLabel: 'Vice Palms', tagline: 'Swaying tropical coconut palm trees silhouetted against a sliced Leonida sunset' },
  { id: 'erdtree_petals', label: 'Bg: Erdtree Grace', shortLabel: 'Grace', tagline: 'Luminous golden Grace embers and Midgard frost mist drifting in space' },
  { id: 'pixel_arcade', label: 'Bg: Pixel Arcade', shortLabel: 'Pixels', tagline: 'Floating retro voxel XP blocks and luminous arcade cabinet pellets' },
  { id: 'interactive_nodes', label: 'Bg: Reactive Matrix', shortLabel: 'Reactive', tagline: 'Cursor-tracking luminous constellation mesh with magnetic spotlight and click starbursts' },
  { id: 'touch_ripples', label: 'Bg: Touch Liquid Halo', shortLabel: 'Touch Halo', tagline: 'Interactive liquid aurora field responding smoothly to pointer hover and clicks' },
  { id: 'none', label: 'Bg: Static (Off)', shortLabel: 'Off', tagline: 'Clean static theme canvas' },
];

export const INTERACTIVE_THEMES: ReadonlySet<ClockTheme> = new Set([
  'reactive_plasma',
  'magnetic_aurora',
  'starlight_touch',
]);

export const AUTO_MIX_INTERVAL_MS = 60 * 60 * 1000;

export const formatAutoMixCountdown = (remainingMs: number): string => {
  const totalSeconds = Math.max(0, Math.ceil(remainingMs / 1000));
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

const TIMEZONES = [
  { id: 'local', label: 'Local Device Time' },
  { id: 'UTC', label: 'UTC / GMT' },
  { id: 'Asia/Phnom_Penh', label: 'Phnom Penh / BKK (ICT +7)' },
  { id: 'Asia/Tokyo', label: 'Tokyo (JST +9)' },
  { id: 'Europe/London', label: 'London (GMT/BST)' },
  { id: 'America/New_York', label: 'New York (EST/EDT)' },
  { id: 'America/Los_Angeles', label: 'San Francisco (PST/PDT)' },
  { id: 'Europe/Paris', label: 'Paris / Berlin (CET)' },
  { id: 'Australia/Sydney', label: 'Sydney (AEST)' },
];

export const CLOCK_ANIMATION_FX_OPTIONS: { id: AnimationFx; label: string }[] = [
  { id: 'auto', label: 'Animation: Auto (Theme)' },
  { id: 'heartbeat', label: 'Animation: Heartbeat Pulse' },
  { id: 'sunrise', label: 'Animation: Sunrise Dawn' },
  { id: 'sunset', label: 'Animation: Sunset Twilight' },
  { id: 'aurora', label: 'Animation: Aurora Waves' },
  { id: 'breathe', label: 'Animation: Calm Breathing' },
  { id: 'ocean', label: 'Animation: Ocean Waves' },
  { id: 'fire', label: 'Animation: Campfire Ember' },
  { id: 'supernova', label: 'Animation: Cosmic Supernova' },
  { id: 'none', label: 'Animation: Off (Static)' },
];

export const RADIAL_GAUGE_CONFIG = {
  viewBoxSize: 320,
  center: 160,
  hoursRadius: 148,
  minutesRadius: 134,
  secondsRadius: 120,
  innerChamberRadius: 108,
  hoursStrokeWidth: 6,
  minutesStrokeWidth: 5.5,
  secondsStrokeWidth: 5,
  centerSafeInsetPercent: 20,
} as const;

export const CLOCK_THEMES: { id: ClockTheme; label: string; color: string; category: ThemeCategory }[] = [
  // Interactive Touch Reactive
  { id: 'reactive_plasma', label: 'Interactive Plasma', color: 'bg-gradient-to-tr from-[#00f5d4] via-[#a855f7] to-[#ff2e93]', category: 'interactive' },
  { id: 'magnetic_aurora', label: 'Touch Liquid Flux', color: 'bg-gradient-to-tr from-[#38bdf8] via-[#34d399] to-[#818cf8]', category: 'interactive' },
  { id: 'starlight_touch', label: 'Starlight Touch', color: 'bg-gradient-to-tr from-[#fde047] via-[#60a5fa] to-[#fb7185]', category: 'interactive' },

  // Dynamic & Animated
  { id: 'heartbeat_pulse', label: 'Heartbeat Pulse', color: 'bg-[#ff1a53]', category: 'animated' },
  { id: 'sunrise_dawn', label: 'Sunrise Dawn', color: 'bg-amber-400', category: 'animated' },
  { id: 'sunset_twilight', label: 'Sunset Twilight', color: 'bg-orange-500', category: 'animated' },
  { id: 'aurora_borealis', label: 'Aurora Borealis', color: 'bg-emerald-400', category: 'animated' },
  { id: 'breathing_glow', label: 'Calm Breathing', color: 'bg-sky-400', category: 'animated' },
  { id: 'neon_cyber_pulse', label: 'Neon Cyber Pulse', color: 'bg-[#00f0ff]', category: 'animated' },
  { id: 'ocean_waves', label: 'Ocean Waves', color: 'bg-cyan-400', category: 'animated' },
  { id: 'fire_ember', label: 'Campfire Ember', color: 'bg-orange-500', category: 'animated' },
  { id: 'supernova', label: 'Cosmic Supernova', color: 'bg-fuchsia-500', category: 'animated' },

  // Neon & Cyber
  { id: 'night_city', label: 'Night City 2077', color: 'bg-[#fcee0a]', category: 'cyber' },
  { id: 'cyberpunk', label: 'Cyber Neon', color: 'bg-cyan-400', category: 'cyber' },
  { id: 'synthwave', label: 'Synthwave 80s', color: 'bg-fuchsia-500', category: 'cyber' },
  { id: 'matrix', label: 'Matrix Terminal', color: 'bg-emerald-400', category: 'cyber' },
  { id: 'toxic_lime', label: 'Acid Cyber Lime', color: 'bg-[#ccff00]', category: 'cyber' },
  { id: 'electric_violet', label: 'Electric Ultraviolet', color: 'bg-[#d946ef]', category: 'cyber' },
  { id: 'midnight_velocity', label: 'Midnight Velocity', color: 'bg-[#ff2b44]', category: 'cyber' },
  { id: 'solarized_dark', label: 'Solarized Horizon', color: 'bg-[#2aa198]', category: 'cyber' },
  { id: 'miami_sunset', label: 'Miami Vice Synth', color: 'bg-[#f72585]', category: 'cyber' },
  { id: 'monokai_pro', label: 'Monokai Pro', color: 'bg-[#ffd866]', category: 'cyber' },
  { id: 'crimson_eclipse', label: 'Crimson Eclipse', color: 'bg-[#ff1744]', category: 'cyber' },

  // Space & Aurora
  { id: 'tokyo_night', label: 'Tokyo Night', color: 'bg-[#7aa2f7]', category: 'space' },
  { id: 'tokyo_rain', label: 'Tokyo Rain', color: 'bg-purple-400', category: 'space' },
  { id: 'nord_aurora', label: 'Nordic Aurora', color: 'bg-[#88c0d0]', category: 'space' },
  { id: 'cosmic_nebula', label: 'Cosmic Nebula', color: 'bg-pink-500', category: 'space' },
  { id: 'frost_aurora', label: 'Glacial Frost', color: 'bg-sky-300', category: 'space' },
  { id: 'abyss_ocean', label: 'Deep Abyss', color: 'bg-cyan-500', category: 'space' },

  // Warm & Sunset
  { id: 'amber_crt', label: 'Vintage Amber CRT', color: 'bg-[#ffb000]', category: 'warm' },
  { id: 'luxury_gold', label: 'Royal Obsidian Gold', color: 'bg-amber-400', category: 'warm' },
  { id: 'solar_flare', label: 'Solar Flare', color: 'bg-orange-500', category: 'warm' },
  { id: 'warm_espresso', label: 'Warm Espresso', color: 'bg-amber-700', category: 'warm' },
  { id: 'sahara_dune', label: 'Sahara Dune', color: 'bg-orange-400', category: 'warm' },
  { id: 'kyoto_twilight', label: 'Kyoto Twilight', color: 'bg-rose-500', category: 'warm' },
  { id: 'emerald', label: 'Emerald Forest', color: 'bg-teal-400', category: 'warm' },
  { id: 'gruvbox_warm', label: 'Gruvbox Retro', color: 'bg-[#fabd2f]', category: 'warm' },
  { id: 'california_dusk', label: 'California Dusk', color: 'bg-[#f43f5e]', category: 'warm' },

  // Minimal & Studio
  { id: 'paper_studio', label: 'Studio Paper (Light)', color: 'bg-slate-100 border border-slate-400', category: 'minimal' },
  { id: 'alpine_glacier', label: 'Nordic Glacier (Light)', color: 'bg-sky-100 border border-sky-400', category: 'minimal' },
  { id: 'oled', label: 'OLED Pure Black', color: 'bg-neutral-950 border border-neutral-600', category: 'minimal' },
  { id: 'swiss_bauhaus', label: 'Swiss Bauhaus', color: 'bg-rose-500', category: 'minimal' },
  { id: 'slate', label: 'Deep Slate', color: 'bg-slate-600', category: 'minimal' },
  { id: 'dracula', label: 'Dracula Gothic', color: 'bg-[#ff79c6]', category: 'minimal' },
  { id: 'catppuccin', label: 'Catppuccin Mocha', color: 'bg-[#cba6f7]', category: 'minimal' },
  { id: 'rose_quartz', label: 'Rose Quartz', color: 'bg-pink-300', category: 'minimal' },
  { id: 'dreamy_lilac', label: 'Dreamy Lilac', color: 'bg-purple-300', category: 'minimal' },
  { id: 'matcha_minimal', label: 'Matcha Zen', color: 'bg-lime-400', category: 'minimal' },
];

export type UnifiedMixEntry =
  | { kind: 'theme'; key: `theme:${ClockTheme}`; id: ClockTheme }
  | { kind: 'edition'; key: `edition:${ClockEdition}`; id: ClockEdition }
  | { kind: 'ambient'; key: `ambient:${AmbientStyleId}`; id: AmbientStyleId };

export const UNIFIED_MIX_CATALOG: UnifiedMixEntry[] = [
  ...CLOCK_THEMES.map((t) => ({
    kind: 'theme' as const,
    key: `theme:${t.id}` as const,
    id: t.id,
  })),
  ...CLOCK_EDITIONS.filter((e) => e.id !== 'classic').map((e) => ({
    kind: 'edition' as const,
    key: `edition:${e.id}` as const,
    id: e.id,
  })),
  ...AMBIENT_STYLES.filter((s) => s.id !== 'classic_studio').map((s) => ({
    kind: 'ambient' as const,
    key: `ambient:${s.id}` as const,
    id: s.id,
  })),
];

export const getActiveUnifiedMixKey = (
  theme: ClockTheme,
  clockEdition: ClockEdition,
  ambientStyleId: AmbientStyleId
): UnifiedMixEntry['key'] => {
  if (ambientStyleId !== 'classic_studio') {
    return `ambient:${ambientStyleId}`;
  }
  if (clockEdition !== 'classic') {
    return `edition:${clockEdition}`;
  }
  return `theme:${theme}`;
};

export interface ShuffleBagState<T, K extends string = string> {
  queue: T[];
  recentKeys: K[];
  poolSignature?: string;
}

export const createShuffleBag = <T, K extends string = string>(): ShuffleBagState<T, K> => ({
  queue: [],
  recentKeys: [],
});

export const shuffleArray = <T,>(
  items: readonly T[],
  rng: () => number = Math.random
): T[] => {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
};

export const drawFromShuffleBag = <T, K extends string = string>(
  bag: ShuffleBagState<T, K>,
  pool: readonly T[],
  getKey: (item: T) => K,
  currentKey?: K,
  options?: {
    recentLimit?: number;
    rng?: () => number;
  }
): T | null => {
  if (pool.length === 0) return null;
  if (pool.length === 1) {
    bag.queue = [];
    const onlyKey = getKey(pool[0]);
    bag.recentKeys = [onlyKey];
    bag.poolSignature = onlyKey;
    return pool[0];
  }

  const rng = options?.rng ?? Math.random;
  const recentLimit = Math.max(1, options?.recentLimit ?? 12);
  const signature = pool.map(getKey).join('|');

  if (bag.poolSignature !== signature) {
    bag.queue = [];
    bag.poolSignature = signature;
  } else {
    const poolByKey = new Map<K, T>();
    for (const item of pool) {
      poolByKey.set(getKey(item), item);
    }
    bag.queue = bag.queue
      .map((item) => poolByKey.get(getKey(item)))
      .filter((item): item is T => item !== undefined);
  }

  const hasDrawableInQueue = bag.queue.some((item) => getKey(item) !== currentKey);
  if (!hasDrawableInQueue) {
    const cooldownSize = Math.min(recentLimit, Math.max(1, Math.floor((pool.length - 1) / 2)));
    const blockedKeys = new Set<K>(bag.recentKeys.slice(-cooldownSize));
    if (currentKey !== undefined) {
      blockedKeys.add(currentKey);
    }

    const freshItems = pool.filter((item) => !blockedKeys.has(getKey(item)));
    const cooledItems = pool.filter((item) => blockedKeys.has(getKey(item)));

    const cooledWithoutCurrent =
      currentKey !== undefined
        ? cooledItems.filter((item) => getKey(item) !== currentKey)
        : cooledItems;
    const currentItems =
      currentKey !== undefined
        ? cooledItems.filter((item) => getKey(item) === currentKey)
        : [];

    bag.queue = [
      ...shuffleArray(freshItems, rng),
      ...shuffleArray(cooledWithoutCurrent, rng),
      ...currentItems,
    ];
  }

  let pickIdx = bag.queue.findIndex((item) => getKey(item) !== currentKey);
  if (pickIdx < 0) pickIdx = 0;

  const [picked] = bag.queue.splice(pickIdx, 1);
  if (pickIdx > 0 && bag.queue.length > 1) {
    const [skipped] = bag.queue.splice(0, 1);
    const reinsertAt = Math.min(bag.queue.length, Math.max(2, recentLimit));
    bag.queue.splice(reinsertAt, 0, skipped);
  }

  const pickedKey = getKey(picked);
  const maxHistory = Math.max(pool.length, recentLimit * 2);
  bag.recentKeys = [...bag.recentKeys.filter((k) => k !== pickedKey), pickedKey].slice(
    -maxHistory
  );
  return picked;
};

export const getClockThemeStyles = (theme: ClockTheme): ThemeStyles => {
  switch (theme) {
    case 'night_city':
      return {
        bg: 'bg-[#08080d]',
        clockText: 'text-[#fcee0a] drop-shadow-[0_0_35px_rgba(252,238,10,0.85)]',
        glow: 'bg-[radial-gradient(ellipse_at_center,rgba(252,238,10,0.12),transparent_70%)]',
        accent: 'text-[#00f0ff]',
        border: 'border-[#fcee0a]/30',
        badgeBg: 'bg-[#fcee0a]/15 text-[#fcee0a] border-[#fcee0a]/40',
        handSec: '#00f0ff',
        handMin: '#fcee0a',
        handHr: '#ff003c',
        dialBg: '#0e0e17',
        dialBorder: '#fcee0a',
        flipCard: 'bg-[#151522] text-[#fcee0a] border-[#fcee0a]/30 shadow-[#fcee0a]/20',
        progressBar: 'bg-[#fcee0a]',
      };
    case 'cyberpunk':
      return {
        bg: 'bg-[#050814]',
        clockText: 'text-cyan-400 drop-shadow-[0_0_35px_rgba(34,211,238,0.8)]',
        glow: 'bg-gradient-to-tr from-cyan-500/20 via-fuchsia-500/15 to-transparent',
        accent: 'text-fuchsia-400',
        border: 'border-cyan-500/30',
        badgeBg: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/40',
        handSec: '#22d3ee',
        handMin: '#e879f9',
        handHr: '#38bdf8',
        dialBg: '#090e24',
        dialBorder: '#22d3ee',
        flipCard: 'bg-[#0c1430] text-cyan-300 border-cyan-500/30 shadow-cyan-500/20',
        progressBar: 'bg-gradient-to-r from-cyan-400 to-fuchsia-500',
      };
    case 'synthwave':
      return {
        bg: 'bg-[#110726]',
        clockText: 'text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 via-pink-400 to-cyan-400 drop-shadow-[0_0_30px_rgba(232,121,249,0.7)]',
        glow: 'bg-gradient-to-b from-fuchsia-500/15 via-purple-500/10 to-cyan-500/15',
        accent: 'text-cyan-300',
        border: 'border-fuchsia-500/30',
        badgeBg: 'bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/40',
        handSec: '#22d3ee',
        handMin: '#f472b6',
        handHr: '#c084fc',
        dialBg: '#1a0c3a',
        dialBorder: '#f472b6',
        flipCard: 'bg-[#1c0e3d] text-fuchsia-300 border-fuchsia-500/30 shadow-fuchsia-500/20',
        progressBar: 'bg-gradient-to-r from-fuchsia-500 via-pink-500 to-cyan-400',
      };
    case 'tokyo_night':
      return {
        bg: 'bg-[#1a1b26]',
        clockText: 'text-[#7aa2f7] drop-shadow-[0_0_30px_rgba(122,162,247,0.75)]',
        glow: 'bg-gradient-to-tr from-[#7aa2f7]/15 via-[#bb9af7]/10 to-transparent',
        accent: 'text-[#f7768e]',
        border: 'border-[#7aa2f7]/30',
        badgeBg: 'bg-[#7aa2f7]/15 text-[#7aa2f7] border-[#7aa2f7]/40',
        handSec: '#f7768e',
        handMin: '#7aa2f7',
        handHr: '#bb9af7',
        dialBg: '#24283b',
        dialBorder: '#7aa2f7',
        flipCard: 'bg-[#24283b] text-[#7aa2f7] border-[#7aa2f7]/30 shadow-[#7aa2f7]/20',
        progressBar: 'bg-gradient-to-r from-[#7aa2f7] to-[#bb9af7]',
      };
    case 'tokyo_rain':
      return {
        bg: 'bg-[#0b0b1a]',
        clockText: 'text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 drop-shadow-[0_0_30px_rgba(192,132,252,0.7)]',
        glow: 'bg-gradient-to-r from-indigo-500/15 via-purple-500/15 to-pink-500/15',
        accent: 'text-pink-400',
        border: 'border-purple-500/30',
        badgeBg: 'bg-purple-500/15 text-purple-300 border-purple-500/40',
        handSec: '#f472b6',
        handMin: '#c084fc',
        handHr: '#818cf8',
        dialBg: '#15152e',
        dialBorder: '#c084fc',
        flipCard: 'bg-[#181838] text-purple-300 border-purple-500/30 shadow-purple-500/20',
        progressBar: 'bg-gradient-to-r from-purple-500 via-pink-400 to-indigo-400',
      };
    case 'nord_aurora':
      return {
        bg: 'bg-[#2e3440]',
        clockText: 'text-[#88c0d0] drop-shadow-[0_0_25px_rgba(136,192,208,0.7)]',
        glow: 'bg-gradient-to-tr from-[#88c0d0]/15 via-[#a3be8c]/15 to-transparent',
        accent: 'text-[#a3be8c]',
        border: 'border-[#88c0d0]/30',
        badgeBg: 'bg-[#88c0d0]/15 text-[#88c0d0] border-[#88c0d0]/40',
        handSec: '#bf616a',
        handMin: '#88c0d0',
        handHr: '#81a1c1',
        dialBg: '#3b4252',
        dialBorder: '#88c0d0',
        flipCard: 'bg-[#3b4252] text-[#88c0d0] border-[#88c0d0]/30 shadow-[#88c0d0]/20',
        progressBar: 'bg-gradient-to-r from-[#88c0d0] to-[#a3be8c]',
      };
    case 'matrix':
      return {
        bg: 'bg-[#020d06]',
        clockText: 'text-emerald-400 drop-shadow-[0_0_35px_rgba(52,211,153,0.85)]',
        glow: 'bg-emerald-500/10',
        accent: 'text-emerald-300',
        border: 'border-emerald-500/30',
        badgeBg: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
        handSec: '#34d399',
        handMin: '#10b981',
        handHr: '#059669',
        dialBg: '#051c0d',
        dialBorder: '#10b981',
        flipCard: 'bg-[#062411] text-emerald-400 border-emerald-500/30 shadow-emerald-500/20',
        progressBar: 'bg-emerald-400',
      };
    case 'amber_crt':
      return {
        bg: 'bg-[#0c0800]',
        clockText: 'text-[#ffb000] drop-shadow-[0_0_30px_rgba(255,176,0,0.85)]',
        glow: 'bg-[radial-gradient(ellipse_at_center,rgba(255,176,0,0.15),transparent_70%)]',
        accent: 'text-[#ffd066]',
        border: 'border-[#ffb000]/30',
        badgeBg: 'bg-[#ffb000]/15 text-[#ffb000] border-[#ffb000]/40',
        handSec: '#ffb000',
        handMin: '#e69d00',
        handHr: '#cc8b00',
        dialBg: '#1a1200',
        dialBorder: '#ffb000',
        flipCard: 'bg-[#1f1500] text-[#ffb000] border-[#ffb000]/30 shadow-[#ffb000]/20',
        progressBar: 'bg-[#ffb000]',
      };
    case 'dracula':
      return {
        bg: 'bg-[#282a36]',
        clockText: 'text-[#ff79c6] drop-shadow-[0_0_30px_rgba(255,121,198,0.75)]',
        glow: 'bg-gradient-to-tr from-[#ff79c6]/15 via-[#bd93f9]/15 to-[#50fa7b]/10',
        accent: 'text-[#50fa7b]',
        border: 'border-[#bd93f9]/30',
        badgeBg: 'bg-[#ff79c6]/15 text-[#ff79c6] border-[#ff79c6]/40',
        handSec: '#50fa7b',
        handMin: '#ff79c6',
        handHr: '#bd93f9',
        dialBg: '#383a59',
        dialBorder: '#ff79c6',
        flipCard: 'bg-[#383a59] text-[#ff79c6] border-[#bd93f9]/30 shadow-[#ff79c6]/20',
        progressBar: 'bg-gradient-to-r from-[#ff79c6] to-[#50fa7b]',
      };
    case 'catppuccin':
      return {
        bg: 'bg-[#1e1e2e]',
        clockText: 'text-[#cba6f7] drop-shadow-[0_0_25px_rgba(203,166,247,0.7)]',
        glow: 'bg-gradient-to-tr from-[#cba6f7]/15 via-[#f5c2e7]/15 to-[#89dceb]/10',
        accent: 'text-[#f5c2e7]',
        border: 'border-[#cba6f7]/30',
        badgeBg: 'bg-[#cba6f7]/15 text-[#cba6f7] border-[#cba6f7]/40',
        handSec: '#f5c2e7',
        handMin: '#cba6f7',
        handHr: '#89b4fa',
        dialBg: '#313244',
        dialBorder: '#cba6f7',
        flipCard: 'bg-[#313244] text-[#cba6f7] border-[#cba6f7]/30 shadow-[#cba6f7]/20',
        progressBar: 'bg-gradient-to-r from-[#cba6f7] to-[#f5c2e7]',
      };
    case 'luxury_gold':
      return {
        bg: 'bg-[#0a0a0d]',
        clockText: 'text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-300 to-amber-500 drop-shadow-[0_0_35px_rgba(251,191,36,0.75)]',
        glow: 'bg-[radial-gradient(ellipse_at_center,rgba(251,191,36,0.12),transparent_70%)]',
        accent: 'text-amber-300',
        border: 'border-amber-500/30',
        badgeBg: 'bg-amber-500/15 text-amber-300 border-amber-500/40',
        handSec: '#fbbf24',
        handMin: '#fef08a',
        handHr: '#f59e0b',
        dialBg: '#14141c',
        dialBorder: '#fbbf24',
        flipCard: 'bg-[#171722] text-amber-300 border-amber-500/30 shadow-amber-500/20',
        progressBar: 'bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500',
      };
    case 'cosmic_nebula':
      return {
        bg: 'bg-[#060613]',
        clockText: 'text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-300 to-pink-500 drop-shadow-[0_0_35px_rgba(244,114,182,0.75)]',
        glow: 'bg-gradient-to-r from-cyan-500/15 via-indigo-500/20 to-pink-500/15',
        accent: 'text-pink-400',
        border: 'border-indigo-500/30',
        badgeBg: 'bg-indigo-500/15 text-pink-300 border-indigo-500/40',
        handSec: '#ec4899',
        handMin: '#818cf8',
        handHr: '#38bdf8',
        dialBg: '#0d0d26',
        dialBorder: '#818cf8',
        flipCard: 'bg-[#111133] text-pink-300 border-indigo-500/30 shadow-pink-500/20',
        progressBar: 'bg-gradient-to-r from-cyan-400 via-indigo-400 to-pink-500',
      };
    case 'solar_flare':
      return {
        bg: 'bg-[#120a04]',
        clockText: 'text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-400 to-orange-500 drop-shadow-[0_0_30px_rgba(251,191,36,0.75)]',
        glow: 'bg-gradient-to-tr from-amber-500/15 via-orange-500/15 to-transparent',
        accent: 'text-amber-400',
        border: 'border-amber-500/30',
        badgeBg: 'bg-amber-500/15 text-amber-300 border-amber-500/40',
        handSec: '#fbbf24',
        handMin: '#f59e0b',
        handHr: '#d97706',
        dialBg: '#221307',
        dialBorder: '#f59e0b',
        flipCard: 'bg-[#261509] text-amber-400 border-amber-500/30 shadow-amber-500/20',
        progressBar: 'bg-gradient-to-r from-amber-400 to-orange-500',
      };
    case 'rose_quartz':
      return {
        bg: 'bg-[#170e14]',
        clockText: 'text-pink-300 drop-shadow-[0_0_25px_rgba(244,114,182,0.6)]',
        glow: 'bg-gradient-to-tr from-pink-500/15 via-rose-500/15 to-transparent',
        accent: 'text-pink-200',
        border: 'border-pink-500/30',
        badgeBg: 'bg-pink-500/15 text-pink-300 border-pink-500/40',
        handSec: '#f472b6',
        handMin: '#fbcfe8',
        handHr: '#f9a8d4',
        dialBg: '#291723',
        dialBorder: '#f472b6',
        flipCard: 'bg-[#291723] text-pink-300 border-pink-500/30 shadow-pink-500/20',
        progressBar: 'bg-gradient-to-r from-pink-400 to-rose-300',
      };
    case 'swiss_bauhaus':
      return {
        bg: 'bg-slate-900',
        clockText: 'text-white',
        glow: 'bg-slate-800/30',
        accent: 'text-rose-500',
        border: 'border-slate-800',
        badgeBg: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
        handSec: '#f43f5e',
        handMin: '#ffffff',
        handHr: '#94a3b8',
        dialBg: '#1e293b',
        dialBorder: '#f43f5e',
        flipCard: 'bg-slate-800 text-white border-slate-700 shadow-slate-950/40',
        progressBar: 'bg-rose-500',
      };
    case 'oled':
      return {
        bg: 'bg-black',
        clockText: 'text-white',
        glow: 'bg-transparent',
        accent: 'text-neutral-400',
        border: 'border-neutral-900',
        badgeBg: 'bg-neutral-900 text-white border-neutral-800',
        handSec: '#ffffff',
        handMin: '#a3a3a3',
        handHr: '#e5e5e5',
        dialBg: '#0a0a0a',
        dialBorder: '#404040',
        flipCard: 'bg-[#121212] text-white border-neutral-800 shadow-black',
        progressBar: 'bg-white',
      };
    case 'emerald':
      return {
        bg: 'bg-[#04120c]',
        clockText: 'text-teal-300 drop-shadow-[0_0_25px_rgba(45,212,191,0.7)]',
        glow: 'bg-teal-500/10',
        accent: 'text-teal-400',
        border: 'border-teal-500/30',
        badgeBg: 'bg-teal-500/15 text-teal-300 border-teal-500/40',
        handSec: '#2dd4bf',
        handMin: '#14b8a6',
        handHr: '#0f766e',
        dialBg: '#082418',
        dialBorder: '#14b8a6',
        flipCard: 'bg-[#082418] text-teal-300 border-teal-500/30 shadow-teal-500/20',
        progressBar: 'bg-teal-400',
      };
    case 'slate':
      return {
        bg: 'bg-[#0f172a]',
        clockText: 'text-slate-100',
        glow: 'bg-slate-800/40',
        accent: 'text-blue-400',
        border: 'border-slate-800',
        badgeBg: 'bg-blue-500/15 text-blue-300 border-blue-500/40',
        handSec: '#3b82f6',
        handMin: '#94a3b8',
        handHr: '#cbd5e1',
        dialBg: '#1e293b',
        dialBorder: '#3b82f6',
        flipCard: 'bg-[#1e293b] text-slate-100 border-slate-700 shadow-slate-950/40',
        progressBar: 'bg-blue-500',
      };
    case 'kyoto_twilight':
      return {
        bg: 'bg-[#140a10]',
        clockText: 'text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-rose-500 to-red-600 drop-shadow-[0_0_35px_rgba(244,63,94,0.8)]',
        glow: 'bg-gradient-to-tr from-rose-500/15 via-amber-500/10 to-red-600/15',
        accent: 'text-[#ff4757]',
        border: 'border-rose-500/30',
        badgeBg: 'bg-rose-500/15 text-rose-300 border-rose-500/40',
        handSec: '#ff4757',
        handMin: '#fb7185',
        handHr: '#f43f5e',
        dialBg: '#1f0d18',
        dialBorder: '#ff4757',
        flipCard: 'bg-[#220e1a] text-rose-300 border-rose-500/30 shadow-rose-500/20',
        progressBar: 'bg-gradient-to-r from-amber-400 via-rose-500 to-red-500',
      };
    case 'abyss_ocean':
      return {
        bg: 'bg-[#020b14]',
        clockText: 'text-transparent bg-clip-text bg-gradient-to-r from-teal-200 via-cyan-400 to-blue-500 drop-shadow-[0_0_35px_rgba(6,182,212,0.85)]',
        glow: 'bg-gradient-to-tr from-cyan-500/15 via-teal-500/10 to-blue-600/15',
        accent: 'text-[#00f2fe]',
        border: 'border-cyan-500/30',
        badgeBg: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/40',
        handSec: '#00f2fe',
        handMin: '#38bdf8',
        handHr: '#0284c7',
        dialBg: '#051829',
        dialBorder: '#00f2fe',
        flipCard: 'bg-[#061d33] text-cyan-300 border-cyan-500/30 shadow-cyan-500/20',
        progressBar: 'bg-gradient-to-r from-teal-300 via-cyan-400 to-blue-500',
      };
    case 'paper_studio':
      return {
        bg: 'bg-[#f8f9fa]',
        clockText: 'text-slate-900 drop-shadow-[0_2px_12px_rgba(0,0,0,0.06)]',
        glow: 'bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.04),transparent_70%)]',
        accent: 'text-rose-600',
        border: 'border-slate-300/80',
        badgeBg: 'bg-slate-200/90 text-slate-800 border-slate-300',
        handSec: '#ef4444',
        handMin: '#1e293b',
        handHr: '#0f172a',
        dialBg: '#ffffff',
        dialBorder: '#cbd5e1',
        flipCard: 'bg-white text-slate-900 border-slate-300 shadow-xl shadow-slate-300/50',
        subText: 'text-slate-600',
        dialTickMajor: '#0f172a',
        dialTickMinor: 'rgba(15,23,42,0.3)',
        dialNumColor: '#0f172a',
        progressBar: 'bg-rose-500',
        isLight: true,
      };
    case 'warm_espresso':
      return {
        bg: 'bg-[#160f0a]',
        clockText: 'text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-300 to-amber-600 drop-shadow-[0_0_25px_rgba(217,119,6,0.65)]',
        glow: 'bg-[radial-gradient(ellipse_at_center,rgba(217,119,6,0.12),transparent_70%)]',
        accent: 'text-[#fde68a]',
        border: 'border-amber-600/30',
        badgeBg: 'bg-amber-600/15 text-amber-200 border-amber-600/40',
        handSec: '#d97706',
        handMin: '#fde68a',
        handHr: '#b45309',
        dialBg: '#231710',
        dialBorder: '#d97706',
        flipCard: 'bg-[#271a12] text-amber-200 border-amber-600/30 shadow-amber-900/30',
        progressBar: 'bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600',
      };
    case 'toxic_lime':
      return {
        bg: 'bg-[#050a03]',
        clockText: 'text-[#ccff00] drop-shadow-[0_0_35px_rgba(204,255,0,0.85)]',
        glow: 'bg-[radial-gradient(ellipse_at_center,rgba(204,255,0,0.14),transparent_70%)]',
        accent: 'text-[#a3e635]',
        border: 'border-[#ccff00]/30',
        badgeBg: 'bg-[#ccff00]/15 text-[#ccff00] border-[#ccff00]/40',
        handSec: '#ccff00',
        handMin: '#bef264',
        handHr: '#84cc16',
        dialBg: '#0b1606',
        dialBorder: '#ccff00',
        flipCard: 'bg-[#0d1a08] text-[#ccff00] border-[#ccff00]/30 shadow-[#ccff00]/20',
        progressBar: 'bg-[#ccff00]',
      };
    case 'frost_aurora':
      return {
        bg: 'bg-[#06111e]',
        clockText: 'text-transparent bg-clip-text bg-gradient-to-r from-white via-sky-200 to-teal-200 drop-shadow-[0_0_30px_rgba(186,230,253,0.85)]',
        glow: 'bg-gradient-to-tr from-sky-500/15 via-teal-500/10 to-transparent',
        accent: 'text-[#7dd3fc]',
        border: 'border-sky-400/30',
        badgeBg: 'bg-sky-500/15 text-sky-200 border-sky-400/40',
        handSec: '#38bdf8',
        handMin: '#bae6fd',
        handHr: '#7dd3fc',
        dialBg: '#0b2038',
        dialBorder: '#38bdf8',
        flipCard: 'bg-[#0e2744] text-sky-200 border-sky-400/30 shadow-sky-500/20',
        progressBar: 'bg-gradient-to-r from-sky-300 via-teal-200 to-blue-400',
      };
    case 'midnight_velocity':
      return {
        bg: 'bg-[#0b0c10]',
        clockText: 'text-[#ff2b44] drop-shadow-[0_0_35px_rgba(255,43,68,0.9)]',
        glow: 'bg-[radial-gradient(ellipse_at_center,rgba(255,43,68,0.14),transparent_70%)]',
        accent: 'text-[#facc15]',
        border: 'border-red-500/30',
        badgeBg: 'bg-red-500/15 text-red-300 border-red-500/40',
        handSec: '#facc15',
        handMin: '#ff2b44',
        handHr: '#b91c1c',
        dialBg: '#161820',
        dialBorder: '#ff2b44',
        flipCard: 'bg-[#181924] text-[#ff2b44] border-red-500/30 shadow-red-500/20',
        progressBar: 'bg-gradient-to-r from-red-600 via-rose-500 to-amber-400',
      };
    case 'dreamy_lilac':
      return {
        bg: 'bg-[#120e22]',
        clockText: 'text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-pink-200 to-indigo-300 drop-shadow-[0_0_30px_rgba(216,180,254,0.7)]',
        glow: 'bg-gradient-to-tr from-purple-500/15 via-pink-500/10 to-indigo-500/15',
        accent: 'text-[#f472b6]',
        border: 'border-purple-400/30',
        badgeBg: 'bg-purple-500/15 text-purple-200 border-purple-400/40',
        handSec: '#c084fc',
        handMin: '#f472b6',
        handHr: '#a855f7',
        dialBg: '#1f183b',
        dialBorder: '#c084fc',
        flipCard: 'bg-[#231b42] text-purple-200 border-purple-400/30 shadow-purple-500/20',
        progressBar: 'bg-gradient-to-r from-purple-300 via-pink-300 to-indigo-400',
      };
    case 'sahara_dune':
      return {
        bg: 'bg-[#170e08]',
        clockText: 'text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-orange-400 to-rose-400 drop-shadow-[0_0_25px_rgba(251,146,60,0.7)]',
        glow: 'bg-[radial-gradient(ellipse_at_center,rgba(251,146,60,0.12),transparent_70%)]',
        accent: 'text-[#fb923c]',
        border: 'border-orange-500/30',
        badgeBg: 'bg-orange-500/15 text-orange-200 border-orange-500/40',
        handSec: '#f59e0b',
        handMin: '#fb923c',
        handHr: '#c2410c',
        dialBg: '#26160c',
        dialBorder: '#fb923c',
        flipCard: 'bg-[#2a180e] text-orange-200 border-orange-500/30 shadow-orange-950/40',
        progressBar: 'bg-gradient-to-r from-amber-300 via-orange-400 to-rose-400',
      };
    case 'electric_violet':
      return {
        bg: 'bg-[#0c0317]',
        clockText: 'text-[#d946ef] drop-shadow-[0_0_35px_rgba(217,70,239,0.85)]',
        glow: 'bg-[radial-gradient(ellipse_at_center,rgba(217,70,239,0.14),transparent_70%)]',
        accent: 'text-[#f0abfc]',
        border: 'border-fuchsia-500/30',
        badgeBg: 'bg-fuchsia-500/15 text-fuchsia-200 border-fuchsia-500/40',
        handSec: '#c084fc',
        handMin: '#e879f9',
        handHr: '#a21caf',
        dialBg: '#1b0733',
        dialBorder: '#d946ef',
        flipCard: 'bg-[#20093d] text-fuchsia-200 border-fuchsia-500/30 shadow-fuchsia-500/20',
        progressBar: 'bg-gradient-to-r from-fuchsia-400 via-purple-500 to-pink-500',
      };
    case 'matcha_minimal':
      return {
        bg: 'bg-[#09130d]',
        clockText: 'text-transparent bg-clip-text bg-gradient-to-r from-lime-200 via-emerald-300 to-green-400 drop-shadow-[0_0_28px_rgba(163,230,53,0.7)]',
        glow: 'bg-gradient-to-tr from-lime-500/12 via-emerald-600/10 to-transparent',
        accent: 'text-[#bef264]',
        border: 'border-lime-500/25',
        badgeBg: 'bg-lime-500/15 text-lime-300 border-lime-500/35',
        handSec: '#bef264',
        handMin: '#86efac',
        handHr: '#4ade80',
        dialBg: '#0f2216',
        dialBorder: '#86efac',
        flipCard: 'bg-[#11261a] text-lime-300 border-lime-500/30 shadow-lime-950/40',
        progressBar: 'bg-gradient-to-r from-lime-300 to-emerald-400',
      };
    case 'solarized_dark':
      return {
        bg: 'bg-[#002b36]',
        clockText: 'text-[#2aa198] drop-shadow-[0_0_30px_rgba(42,161,152,0.8)]',
        glow: 'bg-[radial-gradient(ellipse_at_center,rgba(42,161,152,0.14),transparent_70%)]',
        accent: 'text-[#b58900]',
        border: 'border-[#2aa198]/30',
        badgeBg: 'bg-[#2aa198]/15 text-[#2aa198] border-[#2aa198]/40',
        handSec: '#b58900',
        handMin: '#2aa198',
        handHr: '#268bd2',
        dialBg: '#073642',
        dialBorder: '#2aa198',
        flipCard: 'bg-[#073642] text-[#2aa198] border-[#2aa198]/30 shadow-[#002b36]',
        progressBar: 'bg-gradient-to-r from-[#2aa198] to-[#b58900]',
      };
    case 'gruvbox_warm':
      return {
        bg: 'bg-[#1d2021]',
        clockText: 'text-transparent bg-clip-text bg-gradient-to-r from-[#ebdbb2] via-[#fabd2f] to-[#fe8019] drop-shadow-[0_0_25px_rgba(250,189,47,0.7)]',
        glow: 'bg-[radial-gradient(ellipse_at_center,rgba(250,189,47,0.12),transparent_70%)]',
        accent: 'text-[#fabd2f]',
        border: 'border-[#d65d0e]/30',
        badgeBg: 'bg-[#fabd2f]/15 text-[#fabd2f] border-[#fabd2f]/40',
        handSec: '#fe8019',
        handMin: '#ebdbb2',
        handHr: '#fabd2f',
        dialBg: '#282828',
        dialBorder: '#fabd2f',
        flipCard: 'bg-[#282828] text-[#ebdbb2] border-[#fabd2f]/30 shadow-black/50',
        progressBar: 'bg-gradient-to-r from-[#fabd2f] via-[#fe8019] to-[#cc241d]',
      };
    case 'miami_sunset':
      return {
        bg: 'bg-[#0a0518]',
        clockText: 'text-transparent bg-clip-text bg-gradient-to-r from-[#00f5d4] via-[#7b2cbf] to-[#f72585] drop-shadow-[0_0_35px_rgba(247,37,133,0.8)]',
        glow: 'bg-gradient-to-tr from-[#00f5d4]/15 via-[#7209b7]/15 to-[#f72585]/15',
        accent: 'text-[#00f5d4]',
        border: 'border-[#f72585]/30',
        badgeBg: 'bg-[#f72585]/15 text-[#f72585] border-[#f72585]/40',
        handSec: '#00f5d4',
        handMin: '#f72585',
        handHr: '#7209b7',
        dialBg: '#150a2e',
        dialBorder: '#f72585',
        flipCard: 'bg-[#1a0e38] text-[#00f5d4] border-[#f72585]/30 shadow-[#f72585]/20',
        progressBar: 'bg-gradient-to-r from-[#00f5d4] via-[#7209b7] to-[#f72585]',
      };
    case 'monokai_pro':
      return {
        bg: 'bg-[#221f22]',
        clockText: 'text-[#ffd866] drop-shadow-[0_0_30px_rgba(255,216,102,0.85)]',
        glow: 'bg-gradient-to-tr from-[#ff6188]/15 via-[#ffd866]/15 to-[#a9dc76]/10',
        accent: 'text-[#ff6188]',
        border: 'border-[#ffd866]/30',
        badgeBg: 'bg-[#ffd866]/15 text-[#ffd866] border-[#ffd866]/40',
        handSec: '#ff6188',
        handMin: '#ffd866',
        handHr: '#78dce8',
        dialBg: '#2d2a2e',
        dialBorder: '#ffd866',
        flipCard: 'bg-[#2d2a2e] text-[#ffd866] border-[#ffd866]/30 shadow-black/40',
        progressBar: 'bg-gradient-to-r from-[#ff6188] via-[#ffd866] to-[#a9dc76]',
      };
    case 'alpine_glacier':
      return {
        bg: 'bg-[#f0f4f9]',
        clockText: 'text-[#0f172a] drop-shadow-[0_2px_14px_rgba(15,23,42,0.08)]',
        glow: 'bg-[radial-gradient(ellipse_at_center,rgba(2,132,199,0.08),transparent_70%)]',
        accent: 'text-[#0284c7]',
        border: 'border-slate-300',
        badgeBg: 'bg-sky-100/90 text-sky-900 border-sky-300',
        handSec: '#0284c7',
        handMin: '#1e293b',
        handHr: '#0f172a',
        dialBg: '#ffffff',
        dialBorder: '#38bdf8',
        flipCard: 'bg-white text-slate-900 border-slate-300 shadow-xl shadow-sky-900/10',
        subText: 'text-slate-600',
        dialTickMajor: '#0f172a',
        dialTickMinor: 'rgba(15,23,42,0.3)',
        dialNumColor: '#0f172a',
        progressBar: 'bg-gradient-to-r from-sky-400 to-blue-600',
        isLight: true,
      };
    case 'crimson_eclipse':
      return {
        bg: 'bg-[#080305]',
        clockText: 'text-[#ff1744] drop-shadow-[0_0_35px_rgba(255,23,68,0.9)]',
        glow: 'bg-[radial-gradient(ellipse_at_center,rgba(255,23,68,0.16),transparent_70%)]',
        accent: 'text-[#ff5252]',
        border: 'border-[#ff1744]/30',
        badgeBg: 'bg-[#ff1744]/15 text-[#ff5252] border-[#ff1744]/40',
        handSec: '#ff1744',
        handMin: '#ff5252',
        handHr: '#b71c1c',
        dialBg: '#140509',
        dialBorder: '#ff1744',
        flipCard: 'bg-[#1a080d] text-[#ff1744] border-[#ff1744]/30 shadow-[#ff1744]/20',
        progressBar: 'bg-[#ff1744]',
      };
    case 'california_dusk':
      return {
        bg: 'bg-[#10081c]',
        clockText: 'text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-rose-400 to-purple-500 drop-shadow-[0_0_30px_rgba(244,63,94,0.75)]',
        glow: 'bg-gradient-to-tr from-amber-500/15 via-rose-500/15 to-purple-600/15',
        accent: 'text-[#fbbf24]',
        border: 'border-rose-500/30',
        badgeBg: 'bg-rose-500/15 text-rose-300 border-rose-500/40',
        handSec: '#fbbf24',
        handMin: '#fb7185',
        handHr: '#c084fc',
        dialBg: '#1d0f30',
        dialBorder: '#fb7185',
        flipCard: 'bg-[#22123a] text-rose-300 border-rose-500/30 shadow-purple-950/40',
        progressBar: 'bg-gradient-to-r from-amber-300 via-rose-400 to-purple-500',
      };
    case 'heartbeat_pulse':
      return {
        bg: 'bg-[#080104]',
        clockText: 'text-[#ff1a53] drop-shadow-[0_0_35px_rgba(255,26,83,0.85)]',
        glow: 'bg-[radial-gradient(ellipse_at_center,rgba(255,26,83,0.22),transparent_70%)]',
        accent: 'text-[#ff4d79]',
        border: 'border-[#ff1a53]/40',
        badgeBg: 'bg-[#ff1a53]/20 text-[#ff1a53] border-[#ff1a53]/50',
        handSec: '#ff1a53',
        handMin: '#ff4d79',
        handHr: '#b30030',
        dialBg: '#120208',
        dialBorder: '#ff1a53',
        flipCard: 'bg-[#19030c] text-[#ff1a53] border-[#ff1a53]/40 shadow-[#ff1a53]/30',
        progressBar: 'bg-gradient-to-r from-[#b30030] via-[#ff1a53] to-[#ff4d79]',
        defaultAnimation: 'heartbeat',
      };
    case 'sunrise_dawn':
      return {
        bg: 'bg-gradient-to-t from-[#1a0a20] via-[#2f1124] to-[#0d091a]',
        clockText: 'text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-orange-300 to-rose-300 drop-shadow-[0_0_35px_rgba(251,191,36,0.85)]',
        glow: 'bg-gradient-to-t from-amber-500/25 via-rose-500/20 to-indigo-900/10',
        accent: 'text-amber-300',
        border: 'border-amber-500/35',
        badgeBg: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
        handSec: '#f59e0b',
        handMin: '#fbbf24',
        handHr: '#f43f5e',
        dialBg: '#1c0f24',
        dialBorder: '#fbbf24',
        flipCard: 'bg-[#25132d] text-amber-300 border-amber-500/30 shadow-amber-500/20',
        progressBar: 'bg-gradient-to-r from-amber-400 via-orange-400 to-rose-500',
        defaultAnimation: 'sunrise',
      };
    case 'sunset_twilight':
      return {
        bg: 'bg-gradient-to-b from-[#0c071e] via-[#260c2b] to-[#120618]',
        clockText: 'text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-pink-400 to-purple-400 drop-shadow-[0_0_35px_rgba(249,115,22,0.8)]',
        glow: 'bg-gradient-to-b from-purple-500/20 via-orange-500/20 to-fuchsia-900/25',
        accent: 'text-orange-400',
        border: 'border-orange-500/35',
        badgeBg: 'bg-orange-500/20 text-orange-300 border-orange-500/40',
        handSec: '#fb923c',
        handMin: '#f472b6',
        handHr: '#a855f7',
        dialBg: '#1b0c26',
        dialBorder: '#fb923c',
        flipCard: 'bg-[#220f30] text-orange-300 border-orange-500/30 shadow-orange-500/20',
        progressBar: 'bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500',
        defaultAnimation: 'sunset',
      };
    case 'aurora_borealis':
      return {
        bg: 'bg-[#030a12]',
        clockText: 'text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-teal-300 to-cyan-300 drop-shadow-[0_0_35px_rgba(52,211,153,0.85)]',
        glow: 'bg-gradient-to-tr from-emerald-500/25 via-teal-400/20 to-indigo-600/25',
        accent: 'text-emerald-300',
        border: 'border-emerald-400/35',
        badgeBg: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40',
        handSec: '#34d399',
        handMin: '#2dd4bf',
        handHr: '#38bdf8',
        dialBg: '#071622',
        dialBorder: '#34d399',
        flipCard: 'bg-[#0a1e2e] text-emerald-300 border-emerald-400/30 shadow-emerald-500/20',
        progressBar: 'bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400',
        defaultAnimation: 'aurora',
      };
    case 'breathing_glow':
      return {
        bg: 'bg-[#040a14]',
        clockText: 'text-sky-300 drop-shadow-[0_0_35px_rgba(56,189,248,0.85)]',
        glow: 'bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.25),transparent_70%)]',
        accent: 'text-cyan-300',
        border: 'border-sky-500/35',
        badgeBg: 'bg-sky-500/20 text-sky-300 border-sky-400/40',
        handSec: '#38bdf8',
        handMin: '#7dd3fc',
        handHr: '#0284c7',
        dialBg: '#081726',
        dialBorder: '#38bdf8',
        flipCard: 'bg-[#0b1f33] text-sky-300 border-sky-400/30 shadow-sky-500/20',
        progressBar: 'bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500',
        defaultAnimation: 'breathe',
      };
    case 'neon_cyber_pulse':
      return {
        bg: 'bg-[#06030c]',
        clockText: 'text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] via-[#ff00a0] to-[#ffe600] drop-shadow-[0_0_35px_rgba(0,240,255,0.9)]',
        glow: 'bg-gradient-to-tr from-[#00f0ff]/20 via-[#ff00a0]/20 to-[#ffe600]/15',
        accent: 'text-[#00f0ff]',
        border: 'border-[#00f0ff]/40',
        badgeBg: 'bg-[#00f0ff]/20 text-[#00f0ff] border-[#00f0ff]/50',
        handSec: '#00f0ff',
        handMin: '#ff00a0',
        handHr: '#ffe600',
        dialBg: '#12091f',
        dialBorder: '#00f0ff',
        flipCard: 'bg-[#170c29] text-[#00f0ff] border-[#00f0ff]/40 shadow-[#00f0ff]/25',
        progressBar: 'bg-gradient-to-r from-[#00f0ff] via-[#ff00a0] to-[#ffe600]',
        defaultAnimation: 'aurora',
      };
    case 'ocean_waves':
      return {
        bg: 'bg-[#020d1a]',
        clockText: 'text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-teal-300 to-blue-400 drop-shadow-[0_0_35px_rgba(45,212,191,0.85)]',
        glow: 'bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.25),transparent_70%)]',
        accent: 'text-teal-300',
        border: 'border-cyan-500/35',
        badgeBg: 'bg-cyan-500/20 text-cyan-300 border-cyan-400/40',
        handSec: '#06b6d4',
        handMin: '#2dd4bf',
        handHr: '#3b82f6',
        dialBg: '#051b33',
        dialBorder: '#06b6d4',
        flipCard: 'bg-[#07213d] text-cyan-300 border-cyan-500/30 shadow-cyan-500/20',
        progressBar: 'bg-gradient-to-r from-cyan-400 via-teal-300 to-blue-500',
        defaultAnimation: 'ocean',
      };
    case 'fire_ember':
      return {
        bg: 'bg-[#120502]',
        clockText: 'text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-red-500 drop-shadow-[0_0_35px_rgba(249,115,22,0.85)]',
        glow: 'bg-[radial-gradient(ellipse_at_center,rgba(239,68,68,0.22),transparent_70%)]',
        accent: 'text-amber-400',
        border: 'border-orange-500/40',
        badgeBg: 'bg-orange-500/20 text-orange-300 border-orange-500/50',
        handSec: '#ef4444',
        handMin: '#f97316',
        handHr: '#f59e0b',
        dialBg: '#1f0904',
        dialBorder: '#f97316',
        flipCard: 'bg-[#260c06] text-amber-300 border-orange-500/35 shadow-orange-500/25',
        progressBar: 'bg-gradient-to-r from-red-500 via-orange-500 to-amber-400',
        defaultAnimation: 'fire',
      };
    case 'supernova':
      return {
        bg: 'bg-[#090214]',
        clockText: 'text-transparent bg-clip-text bg-gradient-to-r from-[#e879f9] via-[#c084fc] to-[#38bdf8] drop-shadow-[0_0_35px_rgba(192,132,252,0.85)]',
        glow: 'bg-gradient-to-tr from-fuchsia-600/25 via-purple-600/20 to-sky-500/20',
        accent: 'text-[#e879f9]',
        border: 'border-purple-500/40',
        badgeBg: 'bg-purple-500/20 text-[#e879f9] border-purple-400/50',
        handSec: '#38bdf8',
        handMin: '#e879f9',
        handHr: '#c084fc',
        dialBg: '#16082b',
        dialBorder: '#c084fc',
        flipCard: 'bg-[#1e0a3b] text-fuchsia-300 border-purple-500/35 shadow-purple-950/40',
        progressBar: 'bg-gradient-to-r from-fuchsia-500 via-purple-400 to-sky-400',
        defaultAnimation: 'supernova',
      };
    case 'reactive_plasma':
      return {
        bg: 'bg-[#050312]',
        clockText: 'text-transparent bg-clip-text bg-gradient-to-r from-[#00f5d4] via-[#c084fc] to-[#ff2e93] drop-shadow-[0_0_35px_rgba(0,245,212,0.85)]',
        glow: 'bg-gradient-to-tr from-[#00f5d4]/22 via-[#a855f7]/18 to-[#ff2e93]/20',
        accent: 'text-[#00f5d4]',
        border: 'border-[#00f5d4]/45',
        badgeBg: 'bg-[#00f5d4]/15 text-[#99f6e4] border-[#00f5d4]/45',
        handSec: '#00f5d4',
        handMin: '#c084fc',
        handHr: '#ff2e93',
        dialBg: '#0b061f',
        dialBorder: '#00f5d4',
        flipCard: 'bg-[#11082d] text-[#67e8f9] border-[#00f5d4]/40 shadow-[#00f5d4]/25',
        progressBar: 'bg-gradient-to-r from-[#00f5d4] via-[#a855f7] to-[#ff2e93]',
        subText: 'text-teal-200/80',
        defaultAnimation: 'aurora',
      };
    case 'magnetic_aurora':
      return {
        bg: 'bg-[#030916]',
        clockText: 'text-transparent bg-clip-text bg-gradient-to-r from-[#38bdf8] via-[#34d399] to-[#818cf8] drop-shadow-[0_0_34px_rgba(56,189,248,0.85)]',
        glow: 'bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.25),rgba(52,211,153,0.12)_55%,transparent_76%)]',
        accent: 'text-[#34d399]',
        border: 'border-[#38bdf8]/45',
        badgeBg: 'bg-[#38bdf8]/15 text-[#bae6fd] border-[#38bdf8]/45',
        handSec: '#34d399',
        handMin: '#38bdf8',
        handHr: '#818cf8',
        dialBg: '#061428',
        dialBorder: '#38bdf8',
        flipCard: 'bg-[#081a33] text-[#7dd3fc] border-[#38bdf8]/40 shadow-[#38bdf8]/25',
        progressBar: 'bg-gradient-to-r from-[#38bdf8] via-[#34d399] to-[#818cf8]',
        subText: 'text-sky-200/80',
        defaultAnimation: 'ocean',
      };
    case 'starlight_touch':
      return {
        bg: 'bg-[#060610]',
        clockText: 'text-transparent bg-clip-text bg-gradient-to-r from-[#fde047] via-[#60a5fa] to-[#fb7185] drop-shadow-[0_0_34px_rgba(253,224,71,0.8)]',
        glow: 'bg-gradient-to-tr from-[#fde047]/16 via-[#60a5fa]/18 to-[#fb7185]/16',
        accent: 'text-[#fde047]',
        border: 'border-[#60a5fa]/45',
        badgeBg: 'bg-[#fde047]/15 text-[#fef08a] border-[#fde047]/45',
        handSec: '#fde047',
        handMin: '#60a5fa',
        handHr: '#fb7185',
        dialBg: '#0c0d1f',
        dialBorder: '#fde047',
        flipCard: 'bg-[#11132b] text-[#fef08a] border-[#60a5fa]/40 shadow-[#60a5fa]/25',
        progressBar: 'bg-gradient-to-r from-[#fde047] via-[#60a5fa] to-[#fb7185]',
        subText: 'text-blue-200/80',
        defaultAnimation: 'breathe',
      };
    default:
      return {
        bg: 'bg-[#08080d]',
        clockText: 'text-[#fcee0a] drop-shadow-[0_0_35px_rgba(252,238,10,0.85)]',
        glow: 'bg-[radial-gradient(ellipse_at_center,rgba(252,238,10,0.12),transparent_70%)]',
        accent: 'text-[#00f0ff]',
        border: 'border-[#fcee0a]/30',
        badgeBg: 'bg-[#fcee0a]/15 text-[#fcee0a] border-[#fcee0a]/40',
        handSec: '#00f0ff',
        handMin: '#fcee0a',
        handHr: '#ff003c',
        dialBg: '#0e0e17',
        dialBorder: '#fcee0a',
        flipCard: 'bg-[#151522] text-[#fcee0a] border-[#fcee0a]/30 shadow-[#fcee0a]/20',
        progressBar: 'bg-[#fcee0a]',
      };
  }
};

export interface FlipClockCardProps {
  value: string;
  label: string;
  isFullscreen: boolean;
  isWideFont: boolean;
  variant?: 'primary' | 'secondary';
  compact?: boolean;
  themeConfig: ThemeStyles;
  fontClassName: string;
  animationTextClass: string;
  edition?: ClockEdition;
}

export const FlipClockCard: React.FC<FlipClockCardProps> = ({
  value,
  label,
  isFullscreen,
  isWideFont,
  variant = 'primary',
  compact = false,
  themeConfig,
  fontClassName,
  animationTextClass,
  edition = 'classic',
}) => {
  const [flipState, setFlipState] = useState({
    current: value,
    previous: value,
    flipKey: 0,
    isFlipping: false,
  });

  if (value !== flipState.current) {
    setFlipState({
      current: value,
      previous: flipState.current,
      flipKey: flipState.flipKey + 1,
      isFlipping: true,
    });
  }

  useEffect(() => {
    if (!flipState.isFlipping) return;
    const activeKey = flipState.flipKey;
    const fallbackTimer = setTimeout(() => {
      setFlipState((prev) =>
        prev.flipKey === activeKey && prev.isFlipping
          ? { ...prev, previous: prev.current, isFlipping: false }
          : prev
      );
    }, 620);
    return () => clearTimeout(fallbackTimer);
  }, [flipState.isFlipping, flipState.flipKey]);

  const handleFlipAnimationEnd = (e: React.AnimationEvent<HTMLDivElement>) => {
    if (e.animationName !== 'flip-clock-bottom-settle') return;
    const activeKey = flipState.flipKey;
    setFlipState((prev) =>
      prev.flipKey === activeKey && prev.isFlipping
        ? { ...prev, previous: prev.current, isFlipping: false }
        : prev
    );
  };

  const isSecondary = variant === 'secondary';
  const sizeClass = compact
    ? isSecondary
      ? isFullscreen
        ? 'w-[clamp(2.8rem,min(9vw,13vh),8.5rem)] h-[clamp(3.8rem,min(12.5vw,17.5vh),11.5rem)]'
        : 'w-14 sm:w-20 md:w-24 h-20 sm:h-28 md:h-32'
      : isFullscreen
        ? 'w-[clamp(3.4rem,min(11.5vw,16.5vh),11.5rem)] h-[clamp(4.6rem,min(16vw,22vh),15.5rem)]'
        : 'w-16 sm:w-24 md:w-28 h-24 sm:h-32 md:h-36'
    : isSecondary
      ? isFullscreen
        ? 'w-[clamp(3.5rem,min(12.5vw,16.5vh),12.5rem)] h-[clamp(4.8rem,min(17.5vw,22.5vh),17.5rem)]'
        : 'w-16 sm:w-28 md:w-36 h-24 sm:h-36 md:h-44'
      : isFullscreen
        ? 'w-[clamp(4.2rem,min(17vw,22vh),17rem)] h-[clamp(5.8rem,min(24vw,30vh),24rem)]'
        : 'w-20 sm:w-36 md:w-44 h-28 sm:h-44 md:h-52';

  const flipEdition = getEditionFlipStyle(edition);
  const radiusClass = flipEdition.sharpRadius
    ? 'rounded-lg sm:rounded-xl'
    : isSecondary || compact
      ? isFullscreen
        ? 'rounded-2xl sm:rounded-[1.75rem]'
        : 'rounded-xl sm:rounded-2xl'
      : isFullscreen
        ? 'rounded-3xl sm:rounded-[2.5rem]'
        : 'rounded-2xl sm:rounded-3xl';

  const textSizeClass = compact
    ? isSecondary
      ? isFullscreen
        ? isWideFont
          ? 'text-[clamp(1.2rem,min(4.2vw,6vh),4.2rem)]'
          : 'text-[clamp(1.5rem,min(5.2vw,7.4vh),5.4rem)]'
        : isWideFont
          ? 'text-xl sm:text-2xl md:text-3xl'
          : 'text-2xl sm:text-3xl md:text-4xl'
      : isFullscreen
        ? isWideFont
          ? 'text-[clamp(1.5rem,min(5.4vw,7.6vh),5.4rem)]'
          : 'text-[clamp(1.85rem,min(6.8vw,9.2vh),7rem)]'
        : isWideFont
          ? 'text-2xl sm:text-3xl md:text-4xl'
          : 'text-3xl sm:text-4xl md:text-5xl'
    : isSecondary
      ? isFullscreen
        ? isWideFont
          ? 'text-[clamp(1.45rem,min(5.8vw,7.8vh),5.8rem)]'
          : 'text-[clamp(1.85rem,min(7.4vw,9.8vh),7.4rem)]'
        : isWideFont
          ? 'text-2xl sm:text-4xl md:text-5xl'
          : 'text-3xl sm:text-6xl md:text-7xl'
      : isFullscreen
        ? isWideFont
          ? 'text-[clamp(1.9rem,min(8.2vw,10.5vh),8.2rem)]'
          : 'text-[clamp(2.4rem,min(10.2vw,13vh),10.2rem)]'
        : isWideFont
          ? 'text-3xl sm:text-5xl md:text-6xl'
          : 'text-4xl sm:text-7xl md:text-8xl';

  const editionDigitFx = flipEdition.digitFx;
  const editionCardAura = flipEdition.cardAura;
  const editionSeamClass = flipEdition.seamClass;

  const digitClass = `leading-none tabular-nums ${fontClassName} ${textSizeClass} ${editionDigitFx}`;
  const isLight = !!themeConfig.isLight;
  const topSheenClass = isLight
    ? 'bg-gradient-to-b from-white/70 to-slate-900/[0.02]'
    : 'bg-gradient-to-b from-white/10 to-transparent';
  const bottomDepthClass = isLight
    ? 'bg-gradient-to-t from-slate-900/[0.07] via-transparent to-slate-900/[0.03]'
    : 'bg-gradient-to-t from-black/25 via-transparent to-black/15';
  const dynamicShadowGradientTop = isLight
    ? 'bg-gradient-to-b from-slate-900/20 to-slate-900/45'
    : 'bg-gradient-to-b from-black/35 to-black/75';
  const dynamicShadowGradientBottom = isLight
    ? 'bg-gradient-to-b from-slate-900/45 to-slate-900/15'
    : 'bg-gradient-to-b from-black/75 to-black/30';

  return (
    <div className="flex flex-col items-center">
      <div
        className={`relative select-none ${sizeClass} ${radiusClass} ${editionCardAura} ${isSecondary ? 'opacity-90' : ''} ${animationTextClass}`}
        aria-label={`${label}: ${flipState.current}`}
      >
        <div className={`flip-clock-stage relative w-full h-full ${radiusClass}`}>
          {/* Unified base silhouette for outer card drop shadow */}
          <div
            className={`absolute inset-0 ${radiusClass} ${themeConfig.flipCard} shadow-2xl pointer-events-none z-0`}
          />

          {/* 1. Static Upper Half (NEW value revealed beneath the falling flap) */}
          <div
            className={`flip-card-half-top absolute inset-x-0 top-0 h-1/2 overflow-hidden border-t border-x ${themeConfig.flipCard} !shadow-none z-[1]`}
          >
            <div className="absolute inset-x-0 top-0 h-[200%] flex items-center justify-center">
              <span className={digitClass}>{flipState.current}</span>
            </div>
            <div className={`absolute inset-0 ${topSheenClass} pointer-events-none`} />
            <div
              className={`absolute inset-x-0 bottom-0 h-[1px] ${
                isLight ? 'bg-slate-900/10' : 'bg-black/35'
              } pointer-events-none`}
            />
            {flipState.isFlipping && (
              <div
                key={`top-reveal-${flipState.flipKey}`}
                className={`absolute inset-0 ${dynamicShadowGradientTop} animate-flip-top-reveal-shadow pointer-events-none`}
              />
            )}
          </div>

          {/* 2. Static Lower Half (OLD value until the descending flap lands) */}
          <div
            className={`flip-card-half-bottom absolute inset-x-0 bottom-0 h-1/2 overflow-hidden border-b border-x ${themeConfig.flipCard} !shadow-none z-[1]`}
          >
            <div className="absolute inset-x-0 bottom-0 h-[200%] flex items-center justify-center">
              <span className={digitClass}>
                {flipState.isFlipping ? flipState.previous : flipState.current}
              </span>
            </div>
            <div className={`absolute inset-0 ${bottomDepthClass} pointer-events-none`} />
            <div
              className={`absolute inset-x-0 top-0 h-[1px] ${
                isLight ? 'bg-white/80' : 'bg-white/10'
              } pointer-events-none`}
            />
            {flipState.isFlipping && (
              <div
                key={`bot-cast-${flipState.flipKey}`}
                className={`absolute inset-0 ${dynamicShadowGradientBottom} animate-flip-bottom-cast-shadow pointer-events-none`}
              />
            )}
          </div>

          {/* 3. Flipping Upper Flap (OLD value folding forward 0deg -> -90deg) */}
          {flipState.isFlipping && (
            <div
              key={`top-flap-${flipState.flipKey}`}
              className={`flip-card-half-top animate-flip-top-flap absolute inset-x-0 top-0 h-1/2 overflow-hidden border-t border-x ${themeConfig.flipCard} !shadow-none z-[3]`}
            >
              <div className="absolute inset-x-0 top-0 h-[200%] flex items-center justify-center">
                <span className={digitClass}>{flipState.previous}</span>
              </div>
              <div className={`absolute inset-0 ${topSheenClass} pointer-events-none`} />
              <div
                className={`absolute inset-x-0 bottom-0 h-[1px] ${
                  isLight ? 'bg-slate-900/15' : 'bg-black/45'
                } pointer-events-none`}
              />
              <div
                className={`absolute inset-0 ${dynamicShadowGradientTop} animate-flip-top-flap-shadow pointer-events-none`}
              />
            </div>
          )}

          {/* 4. Flipping Lower Flap (NEW value swinging down 90deg -> 0deg) */}
          {flipState.isFlipping && (
            <div
              key={`bot-flap-${flipState.flipKey}`}
              onAnimationEnd={handleFlipAnimationEnd}
              className={`flip-card-half-bottom animate-flip-bottom-flap absolute inset-x-0 bottom-0 h-1/2 overflow-hidden border-b border-x ${themeConfig.flipCard} !shadow-none z-[4]`}
            >
              <div className="absolute inset-x-0 bottom-0 h-[200%] flex items-center justify-center">
                <span className={digitClass}>{flipState.current}</span>
              </div>
              <div className={`absolute inset-0 ${bottomDepthClass} pointer-events-none`} />
              <div
                className={`absolute inset-x-0 top-0 h-[1px] ${
                  isLight ? 'bg-white/90' : 'bg-white/15'
                } pointer-events-none`}
              />
              <div
                className={`absolute inset-0 ${dynamicShadowGradientBottom} animate-flip-bottom-flap-light pointer-events-none`}
              />
            </div>
          )}

          {/* Mechanical Center Split Seam & Side Hinge Brackets */}
          <div
            className={`absolute inset-x-0 top-1/2 -translate-y-1/2 h-[2px] z-20 pointer-events-none ${
              editionSeamClass ||
              (isLight
                ? 'bg-slate-900/20 shadow-[0_1px_0_rgba(255,255,255,0.8)]'
                : 'bg-black/60 shadow-[0_1px_0_rgba(255,255,255,0.06)]')
            }`}
          />
          <div
            className={`absolute left-[1px] top-1/2 -translate-y-1/2 w-1.5 sm:w-2 h-3.5 sm:h-4 rounded-r-md z-30 pointer-events-none ${
              isLight
                ? 'bg-slate-400/75 border-y border-r border-slate-500/35 shadow-inner'
                : 'bg-black/70 border-y border-r border-white/10 shadow-inner'
            }`}
          />
          <div
            className={`absolute right-[1px] top-1/2 -translate-y-1/2 w-1.5 sm:w-2 h-3.5 sm:h-4 rounded-l-md z-30 pointer-events-none ${
              isLight
                ? 'bg-slate-400/75 border-y border-l border-slate-500/35 shadow-inner'
                : 'bg-black/70 border-y border-l border-white/10 shadow-inner'
            }`}
          />
        </div>
      </div>

      <span
        className={`uppercase font-extrabold tracking-widest ${themeConfig.subText || 'text-slate-500'} ${
          isFullscreen ? 'text-xs sm:text-base mt-2 sm:mt-3' : 'text-[10px] sm:text-xs mt-2'
        }`}
      >
        {label}
      </span>
    </div>
  );
};

interface AnalogTimeSnapshot {
  nowMs: number;
  hours24: number;
  minutes: number;
  seconds: number;
  milliseconds: number;
  dayNum: number;
  weekdayShort: string;
  monthShort: string;
}

const tzSnapshotFormatterCache = new Map<string, Intl.DateTimeFormat>();

const getTimezoneSnapshot = (nowMs: number, timezone: string): AnalogTimeSnapshot => {
  const ms = ((nowMs % 1000) + 1000) % 1000;
  if (timezone && timezone !== 'local') {
    try {
      let formatter = tzSnapshotFormatterCache.get(timezone);
      if (!formatter) {
        formatter = new Intl.DateTimeFormat('en-US', {
          timeZone: timezone,
          hourCycle: 'h23',
          year: 'numeric',
          month: 'short',
          day: '2-digit',
          weekday: 'short',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        });
        tzSnapshotFormatterCache.set(timezone, formatter);
      }
      const parts = formatter.formatToParts(nowMs);
      const map: Record<string, string> = {};
      for (const p of parts) {
        if (p.type !== 'literal') {
          map[p.type] = p.value;
        }
      }
      return {
        nowMs,
        hours24: Number(map.hour ?? 0) % 24,
        minutes: Number(map.minute ?? 0) % 60,
        seconds: Number(map.second ?? 0) % 60,
        milliseconds: ms,
        dayNum: Number(map.day ?? 1),
        weekdayShort: (map.weekday || 'DAY').slice(0, 3).toUpperCase(),
        monthShort: (map.month || 'JAN').slice(0, 3).toUpperCase(),
      };
    } catch {
      // Fall back to local date snapshot below
    }
  }

  const d = new Date(nowMs);
  return {
    nowMs,
    hours24: d.getHours(),
    minutes: d.getMinutes(),
    seconds: d.getSeconds(),
    milliseconds: ms,
    dayNum: d.getDate(),
    weekdayShort: d.toLocaleDateString('en-US', { weekday: 'short' }).slice(0, 3).toUpperCase(),
    monthShort: d.toLocaleDateString('en-US', { month: 'short' }).slice(0, 3).toUpperCase(),
  };
};

const getAnalogSvgFont = (fontStyle: FontStyle, forceSerif = false) => {
  if (forceSerif || fontStyle === 'serif') {
    return {
      fontFamily: "Georgia, 'Times New Roman', serif",
      fontWeight: fontStyle === 'minimal' ? '500' : '700',
      scale: 1,
    };
  }
  switch (fontStyle) {
    case 'mono':
      return {
        fontFamily: "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace",
        fontWeight: '700',
        scale: 0.92,
      };
    case 'digital':
      return {
        fontFamily: "'Orbitron', 'JetBrains Mono', monospace",
        fontWeight: '700',
        scale: 0.82,
      };
    case 'condensed':
      return {
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
        fontWeight: '800',
        scale: 1.04,
      };
    case 'minimal':
      return {
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
        fontWeight: '300',
        scale: 0.98,
      };
    case 'sans':
    default:
      return {
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
        fontWeight: '700',
        scale: 1,
      };
  }
};

// Known astronomical New Moon reference: 2024-01-11T11:57:00Z
const SYNODIC_MONTH_MS = 29.530588853 * 86400 * 1000;
const NEW_MOON_EPOCH_MS = Date.UTC(2024, 0, 11, 11, 57, 0);

const computeLunarPhaseFraction = (nowMs: number): number => {
  const diff = nowMs - NEW_MOON_EPOCH_MS;
  return (((diff % SYNODIC_MONTH_MS) + SYNODIC_MONTH_MS) % SYNODIC_MONTH_MS) / SYNODIC_MONTH_MS;
};

const BG_STARFIELD_POINTS: { x: number; y: number; r: number; delay: string; dur: string; tone: 'sec' | 'min' | 'hr' }[] = [
  { x: 6, y: 12, r: 1.4, delay: '0s', dur: '3.6s', tone: 'sec' },
  { x: 14, y: 26, r: 1.9, delay: '0.8s', dur: '4.4s', tone: 'min' },
  { x: 22, y: 8, r: 1.1, delay: '1.7s', dur: '3.2s', tone: 'hr' },
  { x: 31, y: 38, r: 1.5, delay: '2.4s', dur: '4.8s', tone: 'sec' },
  { x: 39, y: 16, r: 2.1, delay: '0.3s', dur: '5.2s', tone: 'min' },
  { x: 48, y: 9, r: 1.2, delay: '1.1s', dur: '3.8s', tone: 'sec' },
  { x: 57, y: 24, r: 1.7, delay: '2.9s', dur: '4.1s', tone: 'hr' },
  { x: 66, y: 11, r: 1.3, delay: '0.5s', dur: '3.5s', tone: 'min' },
  { x: 74, y: 33, r: 2.0, delay: '1.9s', dur: '4.6s', tone: 'sec' },
  { x: 83, y: 15, r: 1.4, delay: '2.7s', dur: '3.9s', tone: 'min' },
  { x: 92, y: 22, r: 1.8, delay: '0.9s', dur: '5.0s', tone: 'hr' },
  { x: 9, y: 54, r: 1.6, delay: '1.4s', dur: '4.2s', tone: 'min' },
  { x: 17, y: 72, r: 1.2, delay: '2.1s', dur: '3.7s', tone: 'sec' },
  { x: 26, y: 84, r: 1.9, delay: '0.2s', dur: '4.9s', tone: 'hr' },
  { x: 36, y: 66, r: 1.3, delay: '1.6s', dur: '3.4s', tone: 'min' },
  { x: 44, y: 90, r: 1.7, delay: '2.5s', dur: '4.5s', tone: 'sec' },
  { x: 55, y: 78, r: 1.1, delay: '0.7s', dur: '3.9s', tone: 'hr' },
  { x: 63, y: 61, r: 2.0, delay: '1.8s', dur: '5.1s', tone: 'sec' },
  { x: 72, y: 86, r: 1.5, delay: '2.2s', dur: '4.0s', tone: 'min' },
  { x: 81, y: 68, r: 1.3, delay: '0.4s', dur: '3.6s', tone: 'hr' },
  { x: 89, y: 52, r: 1.8, delay: '1.3s', dur: '4.7s', tone: 'sec' },
  { x: 94, y: 82, r: 1.5, delay: '2.8s', dur: '4.3s', tone: 'min' },
  { x: 11, y: 39, r: 1.1, delay: '3.1s', dur: '4.0s', tone: 'hr' },
  { x: 86, y: 37, r: 1.2, delay: '1.5s', dur: '3.5s', tone: 'sec' },
];

const BG_BOKEH_ORBS: { x: number; y: number; size: number; delay: string; dur: string; tone: 'sec' | 'min' | 'hr' }[] = [
  { x: 12, y: 20, size: 120, delay: '0s', dur: '12s', tone: 'sec' },
  { x: 84, y: 18, size: 150, delay: '-2.5s', dur: '14s', tone: 'hr' },
  { x: 22, y: 76, size: 140, delay: '-5s', dur: '11s', tone: 'min' },
  { x: 76, y: 74, size: 110, delay: '-1.5s', dur: '13s', tone: 'sec' },
  { x: 48, y: 14, size: 95, delay: '-7s', dur: '10s', tone: 'min' },
  { x: 10, y: 50, size: 80, delay: '-3.5s', dur: '15s', tone: 'hr' },
  { x: 90, y: 48, size: 88, delay: '-6s', dur: '12.5s', tone: 'min' },
  { x: 52, y: 86, size: 130, delay: '-4s', dur: '14.5s', tone: 'hr' },
];

// Deterministic PRNG for procedural cosmic starfields and spiral nebula arms (zero Math.random in render)
const makeSeededRng = (seed: number) => {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
};

// Involute-inspired gear path builder centered at (cx, cy) with tooth 0 peak pointing at 0 deg (+X)
const buildGearPath = (cx: number, cy: number, teeth: number, outerR: number, rootR: number): string => {
  const step = (Math.PI * 2) / teeth;
  const pts: string[] = [];
  for (let i = 0; i < teeth; i++) {
    const base = i * step;
    const a0 = base - step * 0.42;
    const a1 = base - step * 0.22;
    const a2 = base + step * 0.22;
    const a3 = base + step * 0.42;
    const p0x = cx + rootR * Math.cos(a0);
    const p0y = cy + rootR * Math.sin(a0);
    const p1x = cx + outerR * Math.cos(a1);
    const p1y = cy + outerR * Math.sin(a1);
    const p2x = cx + outerR * Math.cos(a2);
    const p2y = cy + outerR * Math.sin(a2);
    const p3x = cx + rootR * Math.cos(a3);
    const p3y = cy + rootR * Math.sin(a3);
    pts.push(
      `${i === 0 ? 'M' : 'L'} ${p0x.toFixed(2)} ${p0y.toFixed(2)} L ${p1x.toFixed(2)} ${p1y.toFixed(2)} L ${p2x.toFixed(2)} ${p2y.toFixed(2)} L ${p3x.toFixed(2)} ${p3y.toFixed(2)}`
    );
  }
  return `${pts.join(' ')} Z`;
};

const buildSpiralPath = (
  cx: number,
  cy: number,
  startDeg: number,
  sweepDeg: number,
  rStart: number,
  rEnd: number,
  steps = 36
): string => {
  const cmds: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const angle = ((startDeg + sweepDeg * t) * Math.PI) / 180;
    const r = rStart + (rEnd - rStart) * Math.pow(t, 1.15);
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    cmds.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`);
  }
  return cmds.join(' ');
};

// J2000.0 mean heliocentric longitudes (degrees) for real-time Orrery planetary positions
const J2000_EPOCH_MS = Date.UTC(2000, 0, 1, 12, 0, 0);
const normDeg = (deg: number) => ((deg % 360) + 360) % 360;

const computeSolarSystemLongitudes = (nowMs: number) => {
  const d = (nowMs - J2000_EPOCH_MS) / 86400000;
  return {
    mercury: normDeg(252.25 + 4.09233445 * d),
    venus: normDeg(181.98 + 1.60213034 * d),
    earth: normDeg(100.46 + 0.98560912 * d),
    mars: normDeg(355.45 + 0.52403295 * d),
    jupiter: normDeg(34.4 + 0.08309121 * d),
    saturn: normDeg(49.94 + 0.03345965 * d),
  };
};

// Precomputed mathematically meshing 5-wheel Automaton gear train (module m = 2.6, zero overlap)
interface AutomatonGearSpec {
  id: string;
  cx: number;
  cy: number;
  teeth: number;
  rp: number;
  innerR: number;
  hubR: number;
  spokes: number;
  speedDegPerSec: number;
  phaseOffset: number;
  tone: 'gold' | 'steel' | 'bronze' | 'accent' | 'silver';
  path: string;
}

const AUTOMATON_GEARS: AutomatonGearSpec[] = (() => {
  const m = 2.6;
  const halfM = m * 0.5;
  const calcPhase = (parentPhase: number, parentTeeth: number, childTeeth: number, thetaDeg: number) => {
    const u1 = ((thetaDeg - parentPhase) * parentTeeth) / 360;
    return thetaDeg + 180 - (0.5 - u1) * (360 / childTeeth);
  };

  const aCx = 150;
  const aCy = 150;
  const aN = 24;
  const aRp = halfM * aN; // 31.2
  const aPhase = 0;

  const bN = 30;
  const bRp = halfM * bN; // 39.0
  const bTheta = -135;
  const bRad = (bTheta * Math.PI) / 180;
  const bCx = aCx + (aRp + bRp) * Math.cos(bRad);
  const bCy = aCy + (aRp + bRp) * Math.sin(bRad);
  const bPhase = calcPhase(aPhase, aN, bN, bTheta);

  const cN = 18;
  const cRp = halfM * cN; // 23.4
  const cTheta = -32;
  const cRad = (cTheta * Math.PI) / 180;
  const cCx = aCx + (aRp + cRp) * Math.cos(cRad);
  const cCy = aCy + (aRp + cRp) * Math.sin(cRad);
  const cPhase = calcPhase(aPhase, aN, cN, cTheta);

  const dN = 15;
  const dRp = halfM * dN; // 19.5
  const dTheta = 64;
  const dRad = (dTheta * Math.PI) / 180;
  const dCx = cCx + (cRp + dRp) * Math.cos(dRad);
  const dCy = cCy + (cRp + dRp) * Math.sin(dRad);
  const dPhase = calcPhase(cPhase, cN, dN, dTheta);

  const eN = 16;
  const eRp = halfM * eN; // 20.8
  const eTheta = 122;
  const eRad = (eTheta * Math.PI) / 180;
  const eCx = aCx + (aRp + eRp) * Math.cos(eRad);
  const eCy = aCy + (aRp + eRp) * Math.sin(eRad);
  const ePhase = calcPhase(aPhase, aN, eN, eTheta);

  const defs: Omit<AutomatonGearSpec, 'path'>[] = [
    { id: 'barrel', cx: bCx, cy: bCy, teeth: bN, rp: bRp, innerR: 29.5, hubR: 8.5, spokes: 6, speedDegPerSec: -4.8, phaseOffset: bPhase, tone: 'steel' },
    { id: 'third', cx: cCx, cy: cCy, teeth: cN, rp: cRp, innerR: 16.5, hubR: 6, spokes: 4, speedDegPerSec: -8.0, phaseOffset: cPhase, tone: 'bronze' },
    { id: 'escape', cx: dCx, cy: dCy, teeth: dN, rp: dRp, innerR: 13.5, hubR: 5, spokes: 5, speedDegPerSec: 9.6, phaseOffset: dPhase, tone: 'accent' },
    { id: 'winding', cx: eCx, cy: eCy, teeth: eN, rp: eRp, innerR: 14.5, hubR: 5.4, spokes: 4, speedDegPerSec: -9.0, phaseOffset: ePhase, tone: 'silver' },
    { id: 'center', cx: aCx, cy: aCy, teeth: aN, rp: aRp, innerR: 23, hubR: 7.4, spokes: 5, speedDegPerSec: 6.0, phaseOffset: aPhase, tone: 'gold' },
  ];

  return defs.map((g) => ({
    ...g,
    path: buildGearPath(g.cx, g.cy, g.teeth, g.rp + 1.85, g.rp - 2.15),
  }));
})();

const BALANCE_HAIRSPRING_PATH = buildSpiralPath(168, 204, 0, 1260, 3.2, 15.2, 64);

// Precomputed Spiral Galaxy dial arms & star clusters (300x300 viewBox)
const DIAL_GALAXY_ARMS = [
  { main: buildSpiralPath(150, 150, 10, 295, 9, 122, 40), sub: buildSpiralPath(150, 150, 22, 265, 14, 114, 34), tone: 'c1' as const },
  { main: buildSpiralPath(150, 150, 190, 295, 9, 122, 40), sub: buildSpiralPath(150, 150, 202, 265, 14, 114, 34), tone: 'c2' as const },
  { main: buildSpiralPath(150, 150, 100, 250, 14, 108, 34), sub: buildSpiralPath(150, 150, 112, 225, 18, 98, 28), tone: 'c3' as const },
  { main: buildSpiralPath(150, 150, 280, 250, 14, 108, 34), sub: buildSpiralPath(150, 150, 292, 225, 18, 98, 28), tone: 'c1' as const },
];

const DIAL_GALAXY_STARS: { x: number; y: number; r: number; op: number; hue: 'white' | 'gold' | 'c1' | 'c2' | 'pink' }[] = (() => {
  const rng = makeSeededRng(42071);
  const out: { x: number; y: number; r: number; op: number; hue: 'white' | 'gold' | 'c1' | 'c2' | 'pink' }[] = [];
  const armStarts = [10, 190, 100, 280];
  const hues: ('white' | 'gold' | 'c1' | 'c2' | 'pink')[] = ['white', 'white', 'c1', 'c2', 'gold', 'pink'];
  for (let i = 0; i < 84; i++) {
    const arm = armStarts[i % 4];
    const t = Math.pow(rng(), 0.78);
    const sweep = i % 4 < 2 ? 290 : 245;
    const spread = (rng() - 0.5) * (16 + t * 28);
    const angleRad = ((arm + sweep * t + spread) * Math.PI) / 180;
    const rad = 11 + t * 108 + (rng() - 0.5) * 9;
    const x = 150 + rad * Math.cos(angleRad);
    const y = 150 + rad * Math.sin(angleRad);
    out.push({
      x: Number(x.toFixed(2)),
      y: Number(y.toFixed(2)),
      r: Number((0.55 + rng() * 1.35).toFixed(2)),
      op: Number((0.35 + rng() * 0.62).toFixed(2)),
      hue: hues[Math.floor(rng() * hues.length)],
    });
  }
  return out;
})();

const DIAL_DEEP_STARS: { x: number; y: number; r: number; op: number }[] = (() => {
  const rng = makeSeededRng(91827);
  const stars: { x: number; y: number; r: number; op: number }[] = [];
  for (let i = 0; i < 56; i++) {
    const a = rng() * Math.PI * 2;
    const rad = 18 + Math.sqrt(rng()) * 112;
    stars.push({
      x: Number((150 + rad * Math.cos(a)).toFixed(2)),
      y: Number((150 + rad * Math.sin(a)).toFixed(2)),
      r: Number((0.45 + rng() * 0.95).toFixed(2)),
      op: Number((0.25 + rng() * 0.65).toFixed(2)),
    });
  }
  return stars;
})();

// Radial Gauge Studio deterministic helpers & precomputed tables (320x320 viewBox, center 160,160)
const ensureBrightHex = (hex: string | undefined, fallback: string): string => {
  if (!hex || typeof hex !== 'string' || !hex.startsWith('#')) return fallback;
  let clean = hex.slice(1);
  if (clean.length === 3) {
    clean = clean
      .split('')
      .map((c) => c + c)
      .join('');
  }
  if (clean.length !== 6) return fallback;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) return fallback;
  const lum = 0.299 * r + 0.587 * g + 0.114 * b;
  if (lum >= 110) return hex;
  const maxC = Math.max(r, g, b);
  const minC = Math.min(r, g, b);
  if (maxC - minC < 32 || maxC === 0) return fallback;
  const scale = 242 / maxC;
  const nr = Math.min(255, Math.round(r * scale + 28));
  const ng = Math.min(255, Math.round(g * scale + 28));
  const nb = Math.min(255, Math.round(b * scale + 28));
  return `#${nr.toString(16).padStart(2, '0')}${ng.toString(16).padStart(2, '0')}${nb.toString(16).padStart(2, '0')}`;
};

const RADIAL_GALAXY_ARMS = [
  { main: buildSpiralPath(160, 160, 12, 240, 86, 152, 34), sub: buildSpiralPath(160, 160, 26, 215, 92, 146, 28), tone: 'c1' as const },
  { main: buildSpiralPath(160, 160, 192, 240, 86, 152, 34), sub: buildSpiralPath(160, 160, 206, 215, 92, 146, 28), tone: 'c2' as const },
  { main: buildSpiralPath(160, 160, 102, 200, 94, 144, 28), sub: buildSpiralPath(160, 160, 114, 180, 98, 138, 24), tone: 'c3' as const },
  { main: buildSpiralPath(160, 160, 282, 200, 94, 144, 28), sub: buildSpiralPath(160, 160, 294, 180, 98, 138, 24), tone: 'c1' as const },
];

const RADIAL_GALAXY_STARS: { x: number; y: number; r: number; op: number; hue: 'white' | 'gold' | 'c1' | 'c2' | 'pink' }[] = (() => {
  const rng = makeSeededRng(73109);
  const out: { x: number; y: number; r: number; op: number; hue: 'white' | 'gold' | 'c1' | 'c2' | 'pink' }[] = [];
  const starts = [12, 192, 102, 282];
  const hues: ('white' | 'gold' | 'c1' | 'c2' | 'pink')[] = ['white', 'white', 'c1', 'c2', 'gold', 'pink'];
  for (let i = 0; i < 88; i++) {
    const arm = starts[i % 4];
    const t = Math.pow(rng(), 0.72);
    const sweep = i % 4 < 2 ? 235 : 195;
    const spread = (rng() - 0.5) * (14 + t * 24);
    const angleRad = ((arm + sweep * t + spread) * Math.PI) / 180;
    const rad = 88 + t * 64 + (rng() - 0.5) * 8;
    out.push({
      x: Number((160 + rad * Math.cos(angleRad)).toFixed(2)),
      y: Number((160 + rad * Math.sin(angleRad)).toFixed(2)),
      r: Number((0.6 + rng() * 1.4).toFixed(2)),
      op: Number((0.38 + rng() * 0.6).toFixed(2)),
      hue: hues[Math.floor(rng() * hues.length)],
    });
  }
  return out;
})();

const RADIAL_COSMIC_STARS: { x: number; y: number; r: number; op: number }[] = (() => {
  const rng = makeSeededRng(58241);
  const out: { x: number; y: number; r: number; op: number }[] = [];
  for (let i = 0; i < 64; i++) {
    const a = rng() * Math.PI * 2;
    const rad = 22 + Math.sqrt(rng()) * 130;
    // Keep inner time-chamber dust delicate so digits always read crisply
    const opBase = rad < 94 ? 0.14 + rng() * 0.22 : 0.3 + rng() * 0.55;
    out.push({
      x: Number((160 + rad * Math.cos(a)).toFixed(2)),
      y: Number((160 + rad * Math.sin(a)).toFixed(2)),
      r: Number((0.5 + rng() * 1.05).toFixed(2)),
      op: Number(opBase.toFixed(2)),
    });
  }
  return out;
})();

const RADIAL_ASTEROID_BELT: { x: number; y: number; r: number; op: number }[] = (() => {
  const rng = makeSeededRng(19403);
  const out: { x: number; y: number; r: number; op: number }[] = [];
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2 + (rng() - 0.5) * 0.08;
    const rad = 126.1 + (rng() - 0.5) * 2.2;
    out.push({
      x: Number((160 + rad * Math.cos(a)).toFixed(2)),
      y: Number((160 + rad * Math.sin(a)).toFixed(2)),
      r: Number((0.45 + rng() * 0.7).toFixed(2)),
      op: Number((0.28 + rng() * 0.48).toFixed(2)),
    });
  }
  return out;
})();

interface RadialSegmentSpec {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  frac: number;
}

const buildRadialSegmentSpecs = (count: number, rIn: number, rOut: number): RadialSegmentSpec[] => {
  const items: RadialSegmentSpec[] = [];
  for (let i = 0; i < count; i++) {
    const deg = (i / count) * 360 - 90;
    const rad = (deg * Math.PI) / 180;
    items.push({
      x1: Number((160 + rIn * Math.cos(rad)).toFixed(2)),
      y1: Number((160 + rIn * Math.sin(rad)).toFixed(2)),
      x2: Number((160 + rOut * Math.cos(rad)).toFixed(2)),
      y2: Number((160 + rOut * Math.sin(rad)).toFixed(2)),
      frac: (i + 1) / count,
    });
  }
  return items;
};

const RADIAL_LED_24 = buildRadialSegmentSpecs(24, 143.5, 152.5);
const RADIAL_LED_12 = buildRadialSegmentSpecs(12, 143.5, 152.5);
const RADIAL_LED_60_MIN = buildRadialSegmentSpecs(60, 130.5, 137.5);
const RADIAL_LED_60_SEC = buildRadialSegmentSpecs(60, 117.2, 122.8);

const RADIAL_TURBINE_BLADES: string[] = (() => {
  const blades: string[] = [];
  const count = 16;
  for (let i = 0; i < count; i++) {
    const base = (i * 2 * Math.PI) / count;
    const aIn1 = base;
    const aIn2 = base + 0.14;
    const aMid = base + 0.24;
    const aOut1 = base + 0.34;
    const aOut2 = base + 0.44;
    const rIn = 109.5;
    const rMid = 130;
    const rOut = 150.5;
    const p1x = (160 + rIn * Math.cos(aIn1)).toFixed(2);
    const p1y = (160 + rIn * Math.sin(aIn1)).toFixed(2);
    const c1x = (160 + rMid * Math.cos(aMid - 0.06)).toFixed(2);
    const c1y = (160 + rMid * Math.sin(aMid - 0.06)).toFixed(2);
    const p2x = (160 + rOut * Math.cos(aOut1)).toFixed(2);
    const p2y = (160 + rOut * Math.sin(aOut1)).toFixed(2);
    const p3x = (160 + rOut * Math.cos(aOut2)).toFixed(2);
    const p3y = (160 + rOut * Math.sin(aOut2)).toFixed(2);
    const c2x = (160 + rMid * Math.cos(aMid + 0.08)).toFixed(2);
    const c2y = (160 + rMid * Math.sin(aMid + 0.08)).toFixed(2);
    const p4x = (160 + rIn * Math.cos(aIn2)).toFixed(2);
    const p4y = (160 + rIn * Math.sin(aIn2)).toFixed(2);
    blades.push(`M ${p1x} ${p1y} Q ${c1x} ${c1y} ${p2x} ${p2y} L ${p3x} ${p3y} Q ${c2x} ${c2y} ${p4x} ${p4y} Z`);
  }
  return blades;
})();

const RADIAL_MANDALA_PETALS: string[] = (() => {
  const petals: string[] = [];
  const count = 12;
  for (let i = 0; i < count; i++) {
    const a0 = (i * 2 * Math.PI) / count - Math.PI / 2;
    const aL = a0 - 0.22;
    const aR = a0 + 0.22;
    const xBaseL = (160 + 109 * Math.cos(aL)).toFixed(2);
    const yBaseL = (160 + 109 * Math.sin(aL)).toFixed(2);
    const xTip = (160 + 153.5 * Math.cos(a0)).toFixed(2);
    const yTip = (160 + 153.5 * Math.sin(a0)).toFixed(2);
    const xCtrlL = (160 + 132 * Math.cos(a0 - 0.26)).toFixed(2);
    const yCtrlL = (160 + 132 * Math.sin(a0 - 0.26)).toFixed(2);
    const xCtrlR = (160 + 132 * Math.cos(a0 + 0.26)).toFixed(2);
    const yCtrlR = (160 + 132 * Math.sin(a0 + 0.26)).toFixed(2);
    const xBaseR = (160 + 109 * Math.cos(aR)).toFixed(2);
    const yBaseR = (160 + 109 * Math.sin(aR)).toFixed(2);
    petals.push(`M ${xBaseL} ${yBaseL} Q ${xCtrlL} ${yCtrlL} ${xTip} ${yTip} Q ${xCtrlR} ${yCtrlR} ${xBaseR} ${yBaseR}`);
  }
  return petals;
})();

const buildPolarHarmonicPath = (
  cx: number,
  cy: number,
  baseR: number,
  amp: number,
  lobes: number,
  phaseRad: number,
  progressFrac: number,
  steps = 72
): { d: string; tipX: number; tipY: number } => {
  const clamped = Math.min(1, Math.max(0.002, progressFrac));
  const segs = Math.max(4, Math.round(steps * clamped));
  const cmds: string[] = [];
  let lastX = cx;
  let lastY = cy - baseR;
  for (let i = 0; i <= segs; i++) {
    const t = (i / segs) * clamped;
    const theta = -Math.PI / 2 + t * Math.PI * 2;
    const r = baseR + amp * Math.sin(lobes * (t * Math.PI * 2) + phaseRad);
    const x = cx + r * Math.cos(theta);
    const y = cy + r * Math.sin(theta);
    lastX = x;
    lastY = y;
    cmds.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`);
  }
  if (clamped >= 0.999) cmds.push('Z');
  return { d: cmds.join(' '), tipX: lastX, tipY: lastY };
};

const buildToroidalHelixData = (
  cx: number,
  cy: number,
  meanR: number,
  amp: number,
  cycles: number,
  phaseRad: number,
  numRungs = 40
) => {
  const steps = 96;
  const pathA: string[] = [];
  const pathB: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const theta = -Math.PI / 2 + t * Math.PI * 2;
    const wave = amp * Math.sin(cycles * (t * Math.PI * 2) + phaseRad);
    const rA = meanR + wave;
    const rB = meanR - wave;
    pathA.push(`${i === 0 ? 'M' : 'L'} ${(cx + rA * Math.cos(theta)).toFixed(2)} ${(cy + rA * Math.sin(theta)).toFixed(2)}`);
    pathB.push(`${i === 0 ? 'M' : 'L'} ${(cx + rB * Math.cos(theta)).toFixed(2)} ${(cy + rB * Math.sin(theta)).toFixed(2)}`);
  }
  pathA.push('Z');
  pathB.push('Z');
  const rungs: { x1: number; y1: number; x2: number; y2: number; frac: number }[] = [];
  for (let i = 0; i < numRungs; i++) {
    const t = i / numRungs;
    const theta = -Math.PI / 2 + t * Math.PI * 2;
    const wave = amp * Math.sin(cycles * (t * Math.PI * 2) + phaseRad);
    const rA = meanR + wave;
    const rB = meanR - wave;
    rungs.push({
      x1: Number((cx + rA * Math.cos(theta)).toFixed(2)),
      y1: Number((cy + rA * Math.sin(theta)).toFixed(2)),
      x2: Number((cx + rB * Math.cos(theta)).toFixed(2)),
      y2: Number((cy + rB * Math.sin(theta)).toFixed(2)),
      frac: (i + 1) / numRungs,
    });
  }
  return { strandA: pathA.join(' '), strandB: pathB.join(' '), rungs };
};

// Precomputed Background Canvas geometry (800x600 viewBox)
const BG_SOLAR_PLANETS: {
  name: string;
  orbitR: number;
  size: number;
  period: string;
  delay: string;
  color: string;
  glow: string;
  hasRings?: boolean;
  hasMoon?: boolean;
  hasBands?: boolean;
}[] = [
  { name: 'mercury', orbitR: 92, size: 3.4, period: '16s', delay: '-3s', color: '#cbd5e1', glow: '#94a3b8' },
  { name: 'venus', orbitR: 128, size: 5.2, period: '26s', delay: '-14s', color: '#fde68a', glow: '#f59e0b' },
  { name: 'earth', orbitR: 168, size: 6.0, period: '38s', delay: '-8s', color: '#38bdf8', glow: '#0ea5e9', hasMoon: true },
  { name: 'mars', orbitR: 212, size: 4.5, period: '56s', delay: '-39s', color: '#fb7185', glow: '#e11d48' },
  { name: 'jupiter', orbitR: 268, size: 9.2, period: '86s', delay: '-22s', color: '#fdba74', glow: '#ea580c', hasBands: true },
  { name: 'saturn', orbitR: 326, size: 7.4, period: '124s', delay: '-76s', color: '#fef08a', glow: '#eab308', hasRings: true },
];

const BG_SOLAR_STARS: { x: number; y: number; r: number; op: number }[] = (() => {
  const rng = makeSeededRng(30319);
  const arr: { x: number; y: number; r: number; op: number }[] = [];
  for (let i = 0; i < 42; i++) {
    arr.push({
      x: Number((rng() * 800).toFixed(1)),
      y: Number((rng() * 600).toFixed(1)),
      r: Number((0.7 + rng() * 1.4).toFixed(2)),
      op: Number((0.25 + rng() * 0.6).toFixed(2)),
    });
  }
  return arr;
})();

const BG_GALAXY_ARMS = [
  { path: buildSpiralPath(400, 300, 0, 320, 18, 360, 44), tone: 'c1' as const, width: 34 },
  { path: buildSpiralPath(400, 300, 180, 320, 18, 360, 44), tone: 'c2' as const, width: 34 },
  { path: buildSpiralPath(400, 300, 90, 275, 24, 315, 38), tone: 'c3' as const, width: 24 },
  { path: buildSpiralPath(400, 300, 270, 275, 24, 315, 38), tone: 'c1' as const, width: 24 },
];

const BG_GALAXY_STARS: { x: number; y: number; r: number; op: number; tone: 'white' | 'c1' | 'c2' | 'c3' }[] = (() => {
  const rng = makeSeededRng(77123);
  const out: { x: number; y: number; r: number; op: number; tone: 'white' | 'c1' | 'c2' | 'c3' }[] = [];
  const arms = [0, 180, 90, 270];
  const tones: ('white' | 'c1' | 'c2' | 'c3')[] = ['white', 'white', 'c1', 'c2', 'c3'];
  for (let i = 0; i < 96; i++) {
    const arm = arms[i % 4];
    const t = Math.pow(rng(), 0.75);
    const sweep = i % 4 < 2 ? 320 : 275;
    const jitter = (rng() - 0.5) * (20 + t * 34);
    const rad = 20 + t * 338 + (rng() - 0.5) * 26;
    const a = ((arm + sweep * t + jitter) * Math.PI) / 180;
    out.push({
      x: Number((400 + rad * Math.cos(a)).toFixed(1)),
      y: Number((300 + rad * Math.sin(a)).toFixed(1)),
      r: Number((0.9 + rng() * 2.2).toFixed(2)),
      op: Number((0.3 + rng() * 0.65).toFixed(2)),
      tone: tones[Math.floor(rng() * tones.length)],
    });
  }
  return out;
})();

const BG_GALAXY_HALO: { x: number; y: number; r: number; op: number }[] = (() => {
  const rng = makeSeededRng(55821);
  const out: { x: number; y: number; r: number; op: number }[] = [];
  for (let i = 0; i < 36; i++) {
    const a = rng() * Math.PI * 2;
    const rad = 110 + rng() * 270;
    out.push({
      x: Number((400 + rad * Math.cos(a)).toFixed(1)),
      y: Number((300 + rad * Math.sin(a)).toFixed(1)),
      r: Number((0.8 + rng() * 1.6).toFixed(2)),
      op: Number((0.22 + rng() * 0.55).toFixed(2)),
    });
  }
  return out;
})();

const BG_WARP_STREAKS: { angle: number; length: number; thickness: number; dur: string; delay: string; tone: 'sec' | 'min' | 'hr' }[] = (() => {
  const rng = makeSeededRng(61429);
  const tones: ('sec' | 'min' | 'hr')[] = ['sec', 'min', 'hr'];
  const arr: { angle: number; length: number; thickness: number; dur: string; delay: string; tone: 'sec' | 'min' | 'hr' }[] = [];
  for (let i = 0; i < 40; i++) {
    const angle = Number(((i * 9 + (rng() - 0.5) * 6 + 360) % 360).toFixed(1));
    const durVal = 2.1 + rng() * 2.6;
    const delayVal = -(rng() * durVal);
    arr.push({
      angle,
      length: Math.round(52 + rng() * 76),
      thickness: Number((1.1 + rng() * 1.6).toFixed(1)),
      dur: `${durVal.toFixed(2)}s`,
      delay: `${delayVal.toFixed(2)}s`,
      tone: tones[i % 3],
    });
  }
  return arr;
})();

const BG_COMIC_RAYS: { deg: number; width: number; innerR: number; tone: 'sec' | 'min' | 'hr' }[] = (() => {
  const rng = makeSeededRng(84211);
  const tones: ('sec' | 'min' | 'hr')[] = ['min', 'hr', 'sec'];
  const arr: { deg: number; width: number; innerR: number; tone: 'sec' | 'min' | 'hr' }[] = [];
  for (let i = 0; i < 48; i++) {
    arr.push({
      deg: Number(((i * 7.5 + (rng() - 0.5) * 2.5 + 360) % 360).toFixed(1)),
      width: Number((1.2 + rng() * 3.4).toFixed(1)),
      innerR: Math.round(145 + rng() * 95),
      tone: tones[i % 3],
    });
  }
  return arr;
})();

const BG_SAND_MOTES: { top: number; size: number; dur: string; delay: string; isSpice: boolean }[] = (() => {
  const rng = makeSeededRng(41907);
  const arr: { top: number; size: number; dur: string; delay: string; isSpice: boolean }[] = [];
  for (let i = 0; i < 36; i++) {
    const durVal = 6.5 + rng() * 7.5;
    const delayVal = -(rng() * durVal);
    arr.push({
      top: Math.round(8 + rng() * 86),
      size: Number((2 + rng() * 4.5).toFixed(1)),
      dur: `${durVal.toFixed(2)}s`,
      delay: `${delayVal.toFixed(2)}s`,
      isSpice: i % 5 === 0,
    });
  }
  return arr;
})();

const BG_CYBER_RAIN_DROPS: { left: number; height: number; width: number; dur: string; delay: string; tone: 'sec' | 'min' | 'hr' }[] = (() => {
  const rng = makeSeededRng(92077);
  const tones: ('sec' | 'min' | 'hr')[] = ['min', 'hr', 'sec'];
  const arr: { left: number; height: number; width: number; dur: string; delay: string; tone: 'sec' | 'min' | 'hr' }[] = [];
  for (let i = 0; i < 38; i++) {
    const durVal = 2.6 + rng() * 3.8;
    const delayVal = -(rng() * durVal);
    arr.push({
      left: Number((2 + i * 2.55 + (rng() - 0.5) * 1.4).toFixed(1)),
      height: Math.round(48 + rng() * 94),
      width: Number((1.2 + rng() * 1.4).toFixed(1)),
      dur: `${durVal.toFixed(2)}s`,
      delay: `${delayVal.toFixed(2)}s`,
      tone: tones[i % 3],
    });
  }
  return arr;
})();

const BG_MATRIX_COLUMNS: { left: number; height: number; width: number; dur: string; delay: string; brightHead: boolean }[] = (() => {
  const rng = makeSeededRng(19991);
  const arr: { left: number; height: number; width: number; dur: string; delay: string; brightHead: boolean }[] = [];
  for (let i = 0; i < 34; i++) {
    const durVal = 2.8 + rng() * 4.2;
    const delayVal = -(rng() * durVal);
    arr.push({
      left: Number((1.8 + i * 2.85 + (rng() - 0.5) * 1.1).toFixed(1)),
      height: Math.round(72 + rng() * 120),
      width: Number((1.6 + rng() * 1.5).toFixed(1)),
      dur: `${durVal.toFixed(2)}s`,
      delay: `${delayVal.toFixed(2)}s`,
      brightHead: i % 2 === 0,
    });
  }
  return arr;
})();

const BG_EMBER_SPORES: { left: number; bottom: number; size: number; dur: string; delay: string; tone: 'sec' | 'min' | 'hr' }[] = (() => {
  const rng = makeSeededRng(19831);
  const tones: ('sec' | 'min' | 'hr')[] = ['sec', 'min', 'hr'];
  const arr: { left: number; bottom: number; size: number; dur: string; delay: string; tone: 'sec' | 'min' | 'hr' }[] = [];
  for (let i = 0; i < 38; i++) {
    const durVal = 5.5 + rng() * 7.5;
    const delayVal = -(rng() * durVal);
    arr.push({
      left: Number((3 + rng() * 94).toFixed(1)),
      bottom: Math.round(-6 + rng() * 28),
      size: Number((2.2 + rng() * 4.2).toFixed(1)),
      dur: `${durVal.toFixed(2)}s`,
      delay: `${delayVal.toFixed(2)}s`,
      tone: tones[i % 3],
    });
  }
  return arr;
})();

const BG_PIXEL_BLOCKS: { left: number; top: number; size: number; dur: string; delay: string; tone: 'sec' | 'min' | 'hr' }[] = (() => {
  const rng = makeSeededRng(19801);
  const tones: ('sec' | 'min' | 'hr')[] = ['sec', 'min', 'hr'];
  const arr: { left: number; top: number; size: number; dur: string; delay: string; tone: 'sec' | 'min' | 'hr' }[] = [];
  for (let i = 0; i < 32; i++) {
    const durVal = 4.6 + rng() * 5.2;
    const delayVal = -(rng() * durVal);
    arr.push({
      left: Number((4 + rng() * 92).toFixed(1)),
      top: Number((6 + rng() * 88).toFixed(1)),
      size: Math.round(5 + rng() * 9),
      dur: `${durVal.toFixed(2)}s`,
      delay: `${delayVal.toFixed(2)}s`,
      tone: tones[i % 3],
    });
  }
  return arr;
})();

const BG_REACTIVE_CONSTELLATION: { x: number; y: number; r: number; tone: 'sec' | 'min' | 'hr'; dur: string; delay: string }[] = (() => {
  const rng = makeSeededRng(20261);
  const tones: ('sec' | 'min' | 'hr')[] = ['sec', 'min', 'hr'];
  const arr: { x: number; y: number; r: number; tone: 'sec' | 'min' | 'hr'; dur: string; delay: string }[] = [];
  for (let i = 0; i < 24; i++) {
    const durVal = 3.2 + rng() * 3.8;
    const delayVal = -(rng() * durVal);
    arr.push({
      x: Math.round(52 + rng() * 696),
      y: Math.round(48 + rng() * 504),
      r: Number((2.2 + rng() * 2.8).toFixed(1)),
      tone: tones[i % 3],
      dur: `${durVal.toFixed(2)}s`,
      delay: `${delayVal.toFixed(2)}s`,
    });
  }
  return arr;
})();

const buildPolygonPoints = (cx: number, cy: number, sides: number, radius: number, rotDeg = 0): string => {
  const pts: string[] = [];
  for (let i = 0; i < sides; i++) {
    const rad = (((i * 360) / sides + rotDeg) * Math.PI) / 180;
    pts.push(`${(cx + radius * Math.cos(rad)).toFixed(1)},${(cy + radius * Math.sin(rad)).toFixed(1)}`);
  }
  return pts.join(' ');
};

export const ClockBackgroundLayer: React.FC<{
  bgFx: BackgroundFx;
  themeConfig: ThemeStyles;
  interactive?: boolean;
}> = React.memo(({
  bgFx,
  themeConfig,
  interactive = true,
}) => {
  const bgUid = useId().replace(/:/g, '');
  if (bgFx === 'none') return null;

  const isLight = Boolean(themeConfig.isLight);
  const c1 = themeConfig.handSec;
  const c2 = themeConfig.handMin;
  const c3 = themeConfig.handHr;
  const pickTone = (tone: 'sec' | 'min' | 'hr') => (tone === 'sec' ? c1 : tone === 'min' ? c2 : c3);

  return (
    <div
      data-testid="clock-bg-layer"
      data-bg-fx-active={bgFx}
      className={`absolute inset-0 overflow-hidden pointer-events-none select-none z-0 ${interactive ? 'clock-bg-parallax' : ''}`}
      aria-hidden="true"
    >
      {/* 1. AURORA RIBBONS */}
      {bgFx === 'aurora' && (
        <>
          <div
            className="animate-bg-aurora-a absolute -top-1/3 -left-1/4 w-[82%] h-[82%] rounded-full blur-3xl"
            style={{
              background: `radial-gradient(ellipse at center, ${c1} 0%, ${c2} 42%, transparent 74%)`,
              opacity: isLight ? 0.22 : 0.24,
            }}
          />
          <div
            className="animate-bg-aurora-b absolute -bottom-1/3 -right-1/4 w-[85%] h-[85%] rounded-full blur-3xl"
            style={{
              background: `radial-gradient(ellipse at center, ${c3} 0%, ${c1} 45%, transparent 75%)`,
              opacity: isLight ? 0.18 : 0.22,
            }}
          />
          <div
            className="animate-bg-aurora-a absolute top-1/4 left-1/4 w-[58%] h-[58%] rounded-full blur-2xl"
            style={{
              animationDuration: '21s',
              background: `radial-gradient(circle, ${c2} 0%, transparent 70%)`,
              opacity: isLight ? 0.12 : 0.14,
            }}
          />
        </>
      )}

      {/* 2. SOLAR SYSTEM ORRERY CANVAS */}
      {bgFx === 'solar' && (
        <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
          <defs>
            <radialGradient id={`${bgUid}-solar-corona`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fef08a" stopOpacity={isLight ? '0.42' : '0.45'} />
              <stop offset="28%" stopColor="#f59e0b" stopOpacity={isLight ? '0.2' : '0.24'} />
              <stop offset="58%" stopColor={c1} stopOpacity={isLight ? '0.08' : '0.11'} />
              <stop offset="100%" stopColor={c1} stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`${bgUid}-comet-tail`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0" />
              <stop offset="65%" stopColor="#bae6fd" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.95" />
            </linearGradient>
          </defs>

          {/* Distant Deep-Space Star Flecks */}
          {BG_SOLAR_STARS.map((s, idx) => (
            <circle
              key={idx}
              cx={s.x}
              cy={s.y}
              r={s.r}
              fill={isLight ? c3 : '#ffffff'}
              fillOpacity={isLight ? s.op * 0.45 : s.op * 0.72}
            />
          ))}

          {/* Pulsing Central Solar Corona Bloom Behind the Clock */}
          <circle cx="400" cy="300" r="210" fill={`url(#${bgUid}-solar-corona)`} className="animate-bg-solar-pulse" />

          {/* Concentric Planetary Orbit Tracks + Main Asteroid Belt */}
          {BG_SOLAR_PLANETS.map((p) => (
            <circle
              key={p.name}
              cx="400"
              cy="300"
              r={p.orbitR}
              fill="none"
              stroke={isLight ? c3 : '#ffffff'}
              strokeOpacity={isLight ? '0.16' : '0.14'}
              strokeWidth="1"
              strokeDasharray={p.name === 'saturn' ? '6 8' : undefined}
            />
          ))}
          <circle
            cx="400"
            cy="300"
            r="240"
            fill="none"
            stroke={c2}
            strokeOpacity={isLight ? '0.24' : '0.22'}
            strokeWidth="2.4"
            strokeDasharray="1.5 9.5"
            className="animate-bg-orbit-origin"
            style={{ animationDuration: '140s' }}
          />

          {/* Independently Orbiting Planets (view-box origin 400,300 prevents wobble) */}
          {BG_SOLAR_PLANETS.map((p) => {
            const px = 400 + p.orbitR;
            const py = 300;
            return (
              <g
                key={p.name}
                className="animate-bg-orbit-origin"
                style={{ animationDuration: p.period, animationDelay: p.delay }}
              >
                <circle cx={px} cy={py} r={p.size * 2.1} fill={p.glow} fillOpacity={isLight ? '0.18' : '0.26'} />
                {p.hasRings && (
                  <ellipse
                    cx={px}
                    cy={py}
                    rx={p.size * 2.35}
                    ry={p.size * 0.78}
                    transform={`rotate(-22 ${px} ${py})`}
                    fill="none"
                    stroke="#fde68a"
                    strokeWidth="2.2"
                    strokeOpacity="0.82"
                  />
                )}
                <circle cx={px} cy={py} r={p.size} fill={p.color} stroke="#ffffff" strokeOpacity="0.45" strokeWidth="0.7" />
                {p.hasBands && (
                  <>
                    <line x1={px - p.size * 0.85} y1={py - 2.4} x2={px + p.size * 0.85} y2={py - 2.4} stroke="#c2410c" strokeWidth="1.4" strokeOpacity="0.6" />
                    <line x1={px - p.size * 0.9} y1={py + 2.1} x2={px + p.size * 0.9} y2={py + 2.1} stroke="#9a3412" strokeWidth="1.2" strokeOpacity="0.55" />
                  </>
                )}
                {p.hasMoon && (
                  <g
                    className="animate-bg-orbit-origin"
                    style={{
                      transformBox: 'view-box',
                      transformOrigin: `${px}px ${py}px`,
                      animationDuration: '6s',
                    }}
                  >
                    <circle cx={px} cy={py} r={14} fill="none" stroke="#ffffff" strokeOpacity="0.18" strokeWidth="0.6" />
                    <circle cx={px + 14} cy={py} r={2.1} fill="#e2e8f0" />
                  </g>
                )}
              </g>
            );
          })}

          {/* Sweeping Outer Icy Comet */}
          <g className="animate-bg-orbit-origin" style={{ animationDuration: '24s', animationDelay: '-9s' }}>
            <path
              d="M 655 152 A 295 295 0 0 1 695 300"
              fill="none"
              stroke={`url(#${bgUid}-comet-tail)`}
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <circle cx="695" cy="300" r="3.4" fill="#ffffff" />
            <circle cx="695" cy="300" r="7.5" fill="#7dd3fc" fillOpacity="0.35" />
          </g>
        </svg>
      )}

      {/* 3. SPIRAL GALAXY CANVAS */}
      {bgFx === 'galaxy' && (
        <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
          <defs>
            <radialGradient id={`${bgUid}-gal-core`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fffbeb" stopOpacity={isLight ? '0.5' : '0.72'} />
              <stop offset="18%" stopColor={c1} stopOpacity={isLight ? '0.32' : '0.46'} />
              <stop offset="48%" stopColor={c2} stopOpacity={isLight ? '0.16' : '0.26'} />
              <stop offset="78%" stopColor={c3} stopOpacity={isLight ? '0.07' : '0.11'} />
              <stop offset="100%" stopColor={c3} stopOpacity="0" />
            </radialGradient>
            <filter id={`${bgUid}-nebula-blur`} x="-35%" y="-35%" width="170%" height="170%">
              <feGaussianBlur stdDeviation="13" />
            </filter>
          </defs>

          {/* Perspective-Tilted Galactic Disk */}
          <g transform="translate(400 300) scale(1 0.68) rotate(-14) translate(-400 -300)">
            <circle cx="400" cy="300" r="350" fill={`url(#${bgUid}-gal-core)`} />

            {/* Rotating 4-Arm Logarithmic Spiral Nebula & Arm Star Clusters */}
            <g className="animate-bg-galaxy-spin">
              {/* Soft Feathered Gaseous Nebula Arms */}
              <g filter={`url(#${bgUid}-nebula-blur)`}>
                {BG_GALAXY_ARMS.map((arm, idx) => {
                  const armCol = arm.tone === 'c1' ? c1 : arm.tone === 'c2' ? c2 : c3;
                  return (
                    <g key={idx}>
                      <path
                        d={arm.path}
                        fill="none"
                        stroke={armCol}
                        strokeWidth={arm.width * 1.45}
                        strokeOpacity={isLight ? '0.22' : '0.26'}
                        strokeLinecap="round"
                      />
                      <path
                        d={arm.path}
                        fill="none"
                        stroke="#f472b6"
                        strokeWidth={arm.width * 0.52}
                        strokeOpacity={isLight ? '0.14' : '0.18'}
                        strokeLinecap="round"
                      />
                      <path
                        d={arm.path}
                        fill="none"
                        stroke="#fffbeb"
                        strokeWidth={arm.width * 0.24}
                        strokeOpacity={isLight ? '0.18' : '0.26'}
                        strokeLinecap="round"
                      />
                    </g>
                  );
                })}
              </g>

              {BG_GALAXY_STARS.map((st, idx) => (
                <circle
                  key={idx}
                  cx={st.x}
                  cy={st.y}
                  r={st.r}
                  fill={st.tone === 'white' ? (isLight ? c3 : '#ffffff') : st.tone === 'c1' ? c1 : st.tone === 'c2' ? c2 : c3}
                  fillOpacity={isLight ? st.op * 0.55 : st.op * 0.85}
                />
              ))}
            </g>

            {/* Counter-Rotating Outer Star Halo for Multi-Layer Depth */}
            <g className="animate-bg-galaxy-counter">
              {BG_GALAXY_HALO.map((st, idx) => (
                <circle
                  key={idx}
                  cx={st.x}
                  cy={st.y}
                  r={st.r}
                  fill={isLight ? c2 : '#e0f2fe'}
                  fillOpacity={isLight ? st.op * 0.45 : st.op * 0.65}
                />
              ))}
            </g>
          </g>
        </svg>
      )}

      {/* 4. HYPERSPACE WARP CANVAS */}
      {bgFx === 'warp' && (
        <div className="absolute inset-0">
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[52%] h-[52%] rounded-full blur-3xl"
            style={{
              background: `radial-gradient(circle, ${c1} 0%, ${c2} 45%, transparent 74%)`,
              opacity: isLight ? 0.16 : 0.22,
            }}
          />
          {BG_WARP_STREAKS.map((st, idx) => {
            const col = pickTone(st.tone);
            return (
              <span
                key={idx}
                className="animate-bg-warp-streak absolute left-1/2 top-1/2 rounded-full"
                style={
                  {
                    '--warp-angle': `${st.angle}deg`,
                    width: `${st.length}px`,
                    height: `${st.thickness}px`,
                    marginTop: `-${st.thickness / 2}px`,
                    background: `linear-gradient(90deg, transparent 0%, ${col} 55%, ${isLight ? col : '#ffffff'} 100%)`,
                    opacity: isLight ? 0.62 : 0.9,
                    animationDuration: st.dur,
                    animationDelay: st.delay,
                  } as React.CSSProperties
                }
              />
            );
          })}
        </div>
      )}

      {/* 5. ORBITAL HALO */}
      {bgFx === 'orbital' && (
        <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
          <defs>
            <radialGradient id={`${bgUid}-orbital-core`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={c1} stopOpacity={isLight ? '0.16' : '0.18'} />
              <stop offset="55%" stopColor={c3} stopOpacity={isLight ? '0.05' : '0.07'} />
              <stop offset="100%" stopColor={c1} stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="400" cy="300" r="320" fill={`url(#${bgUid}-orbital-core)`} />
          <g className="animate-bg-spin-cw">
            <circle
              cx="400"
              cy="300"
              r="185"
              fill="none"
              stroke={c1}
              strokeOpacity={isLight ? '0.28' : '0.3'}
              strokeWidth="1.2"
              strokeDasharray="10 14"
            />
            <circle cx="585" cy="300" r="4" fill={c1} fillOpacity="0.85" />
            <circle cx="215" cy="300" r="2.6" fill={c2} fillOpacity="0.7" />
          </g>
          <g className="animate-bg-spin-ccw">
            <circle
              cx="400"
              cy="300"
              r="245"
              fill="none"
              stroke={c2}
              strokeOpacity={isLight ? '0.24' : '0.24'}
              strokeWidth="1.1"
              strokeDasharray="3 12 22 12"
            />
            <circle cx="400" cy="55" r="4.5" fill={c2} fillOpacity="0.8" />
            <circle cx="400" cy="545" r="3" fill={c3} fillOpacity="0.7" />
          </g>
          <g className="animate-bg-spin-ultra">
            <circle
              cx="400"
              cy="300"
              r="312"
              fill="none"
              stroke={c3}
              strokeOpacity={isLight ? '0.18' : '0.2'}
              strokeWidth="1.3"
              strokeDasharray="2 18"
            />
            <circle cx="621" cy="79" r="3.8" fill={c3} fillOpacity="0.78" />
          </g>
        </svg>
      )}

      {/* 6. STARFIELD DRIFT */}
      {bgFx === 'starfield' && (
        <>
          <div className="animate-bg-drift-layer absolute inset-0">
            <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
              {BG_STARFIELD_POINTS.map((st, idx) => (
                <circle
                  key={idx}
                  cx={st.x}
                  cy={st.y}
                  r={st.r * 0.24}
                  fill={isLight ? pickTone(st.tone) : '#ffffff'}
                  fillOpacity={isLight ? '0.6' : '0.9'}
                  className="animate-bg-star-twinkle"
                  style={{ animationDelay: st.delay, animationDuration: st.dur }}
                />
              ))}
            </svg>
          </div>
          <div
            className="animate-bg-shooting-star absolute top-[14%] left-[12%] w-28 h-[1.5px] rounded-full"
            style={{
              background: `linear-gradient(90deg, transparent, ${c1}, #ffffff)`,
              opacity: isLight ? 0.55 : 0.85,
            }}
          />
          <div
            className="animate-bg-shooting-star absolute top-[48%] left-[38%] w-24 h-[1.5px] rounded-full"
            style={{
              animationDelay: '4.5s',
              background: `linear-gradient(90deg, transparent, ${c2}, #ffffff)`,
              opacity: isLight ? 0.45 : 0.75,
            }}
          />
        </>
      )}

      {/* 7. PLASMA WAVES */}
      {bgFx === 'waves' && (
        <div className="absolute inset-0 overflow-hidden">
          <div className="animate-bg-wave-drift absolute bottom-0 left-0 w-[200%] h-[58%]" style={{ animationDuration: '24s' }}>
            <svg viewBox="0 0 1600 320" preserveAspectRatio="none" className="w-full h-full">
              <defs>
                <linearGradient id={`${bgUid}-wave-a`} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor={c3} stopOpacity={isLight ? '0.24' : '0.32'} />
                  <stop offset="100%" stopColor={c3} stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0,120 C200,40 400,200 600,120 C700,80 750,120 800,120 C1000,40 1200,200 1400,120 C1500,80 1550,120 1600,120 L1600,320 L0,320 Z"
                fill={`url(#${bgUid}-wave-a)`}
              />
              <path
                d="M0,120 C200,40 400,200 600,120 C700,80 750,120 800,120 C1000,40 1200,200 1400,120 C1500,80 1550,120 1600,120"
                fill="none"
                stroke={c3}
                strokeWidth="2"
                strokeOpacity={isLight ? '0.38' : '0.45'}
              />
            </svg>
          </div>

          <div className="animate-bg-wave-drift-rev absolute bottom-0 left-0 w-[200%] h-[46%]" style={{ animationDuration: '18s' }}>
            <svg viewBox="0 0 1600 320" preserveAspectRatio="none" className="w-full h-full">
              <defs>
                <linearGradient id={`${bgUid}-wave-b`} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor={c2} stopOpacity={isLight ? '0.26' : '0.34'} />
                  <stop offset="100%" stopColor={c2} stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0,145 C200,225 400,65 600,145 C700,185 750,145 800,145 C1000,225 1200,65 1400,145 C1500,185 1550,145 1600,145 L1600,320 L0,320 Z"
                fill={`url(#${bgUid}-wave-b)`}
              />
              <path
                d="M0,145 C200,225 400,65 600,145 C700,185 750,145 800,145 C1000,225 1200,65 1400,145 C1500,185 1550,145 1600,145"
                fill="none"
                stroke={c2}
                strokeWidth="2.2"
                strokeOpacity={isLight ? '0.42' : '0.52'}
              />
            </svg>
          </div>

          <div className="animate-bg-wave-drift absolute bottom-0 left-0 w-[200%] h-[34%]" style={{ animationDuration: '13s' }}>
            <svg viewBox="0 0 1600 320" preserveAspectRatio="none" className="w-full h-full">
              <defs>
                <linearGradient id={`${bgUid}-wave-c`} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor={c1} stopOpacity={isLight ? '0.3' : '0.38'} />
                  <stop offset="100%" stopColor={c1} stopOpacity="0.02" />
                </linearGradient>
              </defs>
              <path
                d="M0,150 C200,75 400,225 600,150 C700,112 750,150 800,150 C1000,75 1200,225 1400,150 C1500,112 1550,150 1600,150 L1600,320 L0,320 Z"
                fill={`url(#${bgUid}-wave-c)`}
              />
              <path
                d="M0,150 C200,75 400,225 600,150 C700,112 750,150 800,150 C1000,75 1200,225 1400,150 C1500,112 1550,150 1600,150"
                fill="none"
                stroke={c1}
                strokeWidth="2.4"
                strokeOpacity={isLight ? '0.5' : '0.62'}
              />
            </svg>
          </div>
        </div>
      )}

      {/* 8. KINETIC GRID */}
      {bgFx === 'grid' && (
        <>
          <div
            className="animate-bg-grid-scroll absolute -inset-x-0 -top-12 -bottom-12"
            style={{
              opacity: isLight ? 0.16 : 0.22,
              backgroundSize: '44px 44px',
              backgroundImage: `linear-gradient(to right, ${c1} 1px, transparent 1px), linear-gradient(to bottom, ${c1} 1px, transparent 1px)`,
            }}
          />
          <div
            className="animate-bg-scanline absolute inset-x-0 top-0 h-20"
            style={{
              background: `linear-gradient(to bottom, transparent, ${c1}26, ${c2}18, transparent)`,
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background: `radial-gradient(circle at 50% 50%, transparent 28%, ${isLight ? 'rgba(255,255,255,0.45)' : 'rgba(0,0,0,0.45)'} 100%)`,
            }}
          />
        </>
      )}

      {/* 9. AMBIENT BOKEH */}
      {bgFx === 'bokeh' && (
        <>
          {BG_BOKEH_ORBS.map((orb, idx) => (
            <div
              key={idx}
              className="animate-bg-bokeh-float absolute rounded-full blur-xl"
              style={{
                left: `${orb.x}%`,
                top: `${orb.y}%`,
                width: `${orb.size}px`,
                height: `${orb.size}px`,
                marginLeft: `-${orb.size / 2}px`,
                marginTop: `-${orb.size / 2}px`,
                background: `radial-gradient(circle, ${pickTone(orb.tone)} 0%, transparent 72%)`,
                opacity: isLight ? 0.24 : 0.26,
                animationDelay: orb.delay,
                animationDuration: orb.dur,
              }}
            />
          ))}
        </>
      )}

      {/* 10. SONAR RIPPLE */}
      {bgFx === 'ripple' && (
        <div className="absolute inset-0 flex items-center justify-center">
          {[0, 1.5, 3, 4.5].map((delaySec, idx) => (
            <span
              key={idx}
              className="animate-bg-ripple absolute w-[360px] h-[360px] sm:w-[460px] sm:h-[460px] rounded-full border-2"
              style={{
                borderColor: idx % 2 === 0 ? c1 : c2,
                animationDelay: `-${delaySec}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* 11. COMIC SPEED BURST (INVINCIBLE / SPIDER-VERSE) */}
      {bgFx === 'comic_burst' && (
        <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
          <defs>
            <radialGradient id={`${bgUid}-comic-glow`} cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor={c2} stopOpacity={isLight ? '0.16' : '0.22'} />
              <stop offset="62%" stopColor={c3} stopOpacity="0.06" />
              <stop offset="100%" stopColor="#000000" stopOpacity={isLight ? '0.06' : '0.32'} />
            </radialGradient>
          </defs>
          <rect width="800" height="600" fill={`url(#${bgUid}-comic-glow)`} />
          <g className="animate-bg-comic-pulse">
            {BG_COMIC_RAYS.map((ray, idx) => {
              const rad = (ray.deg * Math.PI) / 180;
              const x1 = 400 + ray.innerR * Math.cos(rad);
              const y1 = 300 + ray.innerR * Math.sin(rad);
              const x2 = 400 + 520 * Math.cos(rad);
              const y2 = 300 + 520 * Math.sin(rad);
              const strokeCol = idx % 3 === 0 ? '#020617' : pickTone(ray.tone);
              return (
                <line
                  key={idx}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={strokeCol}
                  strokeWidth={ray.width}
                  strokeOpacity={idx % 3 === 0 ? (isLight ? 0.14 : 0.34) : isLight ? 0.24 : 0.28}
                  strokeLinecap="round"
                />
              );
            })}
          </g>
        </svg>
      )}

      {/* 12. ARRAKIS SANDSTORM & TWIN-SUN ECLIPSE (DUNE) */}
      {bgFx === 'sandstorm' && (
        <div className="absolute inset-0 overflow-hidden">
          <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
            <defs>
              <radialGradient id={`${bgUid}-dune-sun`} cx="50%" cy="68%" r="48%">
                <stop offset="0%" stopColor="#fef3c7" stopOpacity={isLight ? '0.32' : '0.42'} />
                <stop offset="32%" stopColor="#f59e0b" stopOpacity={isLight ? '0.18' : '0.26'} />
                <stop offset="68%" stopColor="#92400e" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#92400e" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="400" cy="405" r="270" fill={`url(#${bgUid}-dune-sun)`} className="animate-bg-solar-pulse" />
            {/* Monumental Desert Dune Ridges */}
            <path
              d="M0,455 Q210,385 430,435 T800,415 L800,600 L0,600 Z"
              fill={isLight ? '#d97706' : '#451a03'}
              fillOpacity={isLight ? '0.14' : '0.46'}
            />
            <path
              d="M0,495 Q280,445 520,485 T800,468 L800,600 L0,600 Z"
              fill={isLight ? '#b45309' : '#1c0e06'}
              fillOpacity={isLight ? '0.18' : '0.72'}
            />
          </svg>
          {/* Drifting Golden Sand & Fremen Blue Spice Motes */}
          {BG_SAND_MOTES.map((m, idx) => (
            <span
              key={idx}
              className="animate-bg-sand-drift absolute left-0 rounded-full"
              style={{
                top: `${m.top}%`,
                width: `${m.size * (m.isSpice ? 1.2 : 3.2)}px`,
                height: `${m.size * 0.55}px`,
                background: m.isSpice
                  ? 'linear-gradient(90deg, transparent, #38bdf8, #bae6fd)'
                  : `linear-gradient(90deg, transparent, ${c2}, #fde68a)`,
                boxShadow: m.isSpice ? '0 0 8px #38bdf8' : undefined,
                opacity: m.isSpice ? 0.85 : 0.48,
                animationDuration: m.dur,
                animationDelay: m.delay,
              }}
            />
          ))}
        </div>
      )}

      {/* 13. NEON CYBER RAIN (CYBERPUNK / AKIRA) */}
      {bgFx === 'cyber_rain' && (
        <div className="absolute inset-0 overflow-hidden">
          <div
            className="absolute inset-x-0 bottom-0 h-1/3"
            style={{
              background: `linear-gradient(to top, ${c1}26, ${c2}12, transparent)`,
            }}
          />
          {BG_CYBER_RAIN_DROPS.map((drop, idx) => {
            const col = pickTone(drop.tone);
            return (
              <span
                key={idx}
                className="animate-bg-cyber-rain absolute top-0 rounded-full"
                style={{
                  left: `${drop.left}%`,
                  width: `${drop.width}px`,
                  height: `${drop.height}px`,
                  background: `linear-gradient(to bottom, transparent 0%, ${col} 75%, ${isLight ? col : '#ffffff'} 100%)`,
                  boxShadow: `0 0 8px ${col}`,
                  opacity: isLight ? 0.52 : 0.72,
                  animationDuration: drop.dur,
                  animationDelay: drop.delay,
                }}
              />
            );
          })}
        </div>
      )}

      {/* 14. AT-FIELD OCTAGONAL HEX LATTICE (EVANGELION / TRON) */}
      {bgFx === 'hex_field' && (
        <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
          <defs>
            <pattern id={`${bgUid}-hex-pat`} width="48" height="42" patternUnits="userSpaceOnUse">
              <polygon
                points="24,1 46,12 46,30 24,41 2,30 2,12"
                fill="none"
                stroke={c2}
                strokeWidth="0.8"
                strokeOpacity={isLight ? '0.16' : '0.18'}
              />
            </pattern>
          </defs>
          <rect width="800" height="600" fill={`url(#${bgUid}-hex-pat)`} />
          {[118, 178, 242, 306].map((r, idx) => (
            <polygon
              key={r}
              points={buildPolygonPoints(400, 300, 8, r, 22.5)}
              fill="none"
              stroke={idx % 2 === 0 ? c2 : c1}
              strokeWidth={idx === 1 ? '2.2' : '1.4'}
              strokeOpacity={isLight ? '0.32' : '0.45'}
              className="animate-bg-hex-pulse"
              style={{ animationDelay: `${-idx * 1.1}s` }}
            />
          ))}
        </svg>
      )}

      {/* 15. OMNITRIX CORE PULSE (BEN 10) */}
      {bgFx === 'omnitrix_pulse' && (
        <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
          <defs>
            <radialGradient id={`${bgUid}-omni-glow`} cx="50%" cy="50%" r="52%">
              <stop offset="0%" stopColor={c1} stopOpacity={isLight ? '0.2' : '0.28'} />
              <stop offset="52%" stopColor={c1} stopOpacity="0.08" />
              <stop offset="100%" stopColor={c1} stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="400" cy="300" r="290" fill={`url(#${bgUid}-omni-glow)`} className="animate-bg-omnitrix-pulse" />
          <g className="animate-bg-omnitrix-pulse" style={{ opacity: isLight ? 0.25 : 0.45 }}>
            <polygon points="275,90 525,90 400,300" fill="none" stroke={c1} strokeWidth="2.4" />
            <polygon points="275,510 525,510 400,300" fill="none" stroke={c1} strokeWidth="2.4" />
          </g>
          <g className="animate-bg-spin-cw">
            <circle cx="400" cy="300" r="225" fill="none" stroke={c1} strokeWidth="2" strokeDasharray="36 18" strokeOpacity={isLight ? '0.26' : '0.38'} />
          </g>
          <g className="animate-bg-spin-ccw">
            <circle cx="400" cy="300" r="268" fill="none" stroke={c2} strokeWidth="1.4" strokeDasharray="8 20" strokeOpacity={isLight ? '0.22' : '0.3'} />
          </g>
        </svg>
      )}

      {/* 16. CURSED DOMAIN CONVERGENCE (JUJUTSU KAISEN) */}
      {bgFx === 'cursed_aura' && (
        <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
          <defs>
            <radialGradient id={`${bgUid}-jjk-blue`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#00e5ff" stopOpacity={isLight ? '0.22' : '0.32'} />
              <stop offset="100%" stopColor="#00e5ff" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={`${bgUid}-jjk-red`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ff2a55" stopOpacity={isLight ? '0.2' : '0.3'} />
              <stop offset="100%" stopColor="#ff2a55" stopOpacity="0" />
            </radialGradient>
          </defs>
          <g className="animate-bg-cursed-swirl">
            <circle cx="310" cy="275" r="210" fill={`url(#${bgUid}-jjk-blue)`} />
            <circle cx="490" cy="325" r="210" fill={`url(#${bgUid}-jjk-red)`} />
            <circle cx="330" cy="300" r="158" fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeOpacity="0.34" />
            <circle cx="470" cy="300" r="158" fill="none" stroke="#ff2a55" strokeWidth="1.5" strokeOpacity="0.34" />
          </g>
          <g className="animate-bg-spin-ccw">
            <circle cx="400" cy="300" r="218" fill="none" stroke="#c084fc" strokeWidth="1.8" strokeDasharray="16 12" strokeOpacity="0.42" />
            <circle cx="400" cy="300" r="275" fill="none" stroke={c1} strokeWidth="1.1" strokeDasharray="4 14" strokeOpacity="0.32" />
          </g>
        </svg>
      )}

      {/* 17. MATRIX DIGITAL RAIN (THE MATRIX / PIP-BOY) */}
      {bgFx === 'matrix_rain' && (
        <div className="absolute inset-0 overflow-hidden">
          <div
            className="absolute inset-x-0 bottom-0 h-1/4"
            style={{
              background: `linear-gradient(to top, ${c2}22, transparent)`,
            }}
          />
          {BG_MATRIX_COLUMNS.map((col, idx) => (
            <span
              key={idx}
              className="animate-bg-cyber-rain absolute top-0 rounded-full"
              style={{
                left: `${col.left}%`,
                width: `${col.width}px`,
                height: `${col.height}px`,
                background: `repeating-linear-gradient(to bottom, transparent 0px, ${c2} 5px, transparent 8px, ${col.brightHead ? '#dcfce7' : c2} 12px)`,
                boxShadow: col.brightHead ? `0 0 8px ${c2}` : undefined,
                opacity: isLight ? 0.35 : 0.62,
                animationDuration: col.dur,
                animationDelay: col.delay,
              }}
            />
          ))}
        </div>
      )}

      {/* 18. RIFT SPORES & EMBERS (STRANGER THINGS / DEMON SLAYER / AOT) */}
      {bgFx === 'ember_spores' && (
        <div className="absolute inset-0 overflow-hidden">
          <div
            className="absolute inset-x-0 bottom-0 h-1/3"
            style={{
              background: `linear-gradient(to top, ${c1}24, ${c3}10, transparent)`,
            }}
          />
          {BG_EMBER_SPORES.map((sp, idx) => {
            const col = pickTone(sp.tone);
            return (
              <span
                key={idx}
                className="animate-bg-ember-rise absolute rounded-full"
                style={{
                  left: `${sp.left}%`,
                  bottom: `${sp.bottom}%`,
                  width: `${sp.size}px`,
                  height: `${sp.size}px`,
                  backgroundColor: col,
                  boxShadow: `0 0 ${sp.size * 2.5}px ${col}`,
                  opacity: isLight ? 0.55 : 0.85,
                  animationDuration: sp.dur,
                  animationDelay: sp.delay,
                }}
              />
            );
          })}
        </div>
      )}

      {/* 19. ARCANE RUNES & GALLIFREYAN CIRCLES (ARCANE / DOCTOR WHO / NARUTO / DBZ) */}
      {bgFx === 'arcane_runes' && (
        <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
          <g className="animate-bg-spin-cw">
            <circle cx="400" cy="300" r="240" fill="none" stroke={c2} strokeWidth="1.5" strokeOpacity={isLight ? '0.26' : '0.35'} strokeDasharray="28 10 6 10" />
            <circle cx="442" cy="300" r="172" fill="none" stroke={c1} strokeWidth="1.2" strokeOpacity={isLight ? '0.22' : '0.3'} />
            <circle cx="640" cy="300" r="6" fill={c2} fillOpacity="0.7" />
            <circle cx="160" cy="300" r="4.5" fill={c1} fillOpacity="0.65" />
          </g>
          <g className="animate-bg-spin-ccw">
            <circle cx="400" cy="300" r="292" fill="none" stroke={c3} strokeWidth="1.4" strokeOpacity={isLight ? '0.2' : '0.28'} strokeDasharray="12 16" />
            <polygon points={buildPolygonPoints(400, 300, 6, 206, 0)} fill="none" stroke={c2} strokeWidth="1.1" strokeOpacity={isLight ? '0.18' : '0.24'} />
            <circle cx="400" cy="94" r="5" fill={c3} fillOpacity="0.72" />
          </g>
        </svg>
      )}

      {/* 20. GTA 6 VICE COCONUT SUNSET */}
      {bgFx === 'vice_sunset' && (
        <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
          <defs>
            <linearGradient id={`${bgUid}-vice-sun`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fde047" />
              <stop offset="48%" stopColor="#ff8c42" />
              <stop offset="100%" stopColor="#ff2e93" />
            </linearGradient>
            <radialGradient id={`${bgUid}-vice-haze`} cx="50%" cy="62%" r="55%">
              <stop offset="0%" stopColor="#ff2e93" stopOpacity={isLight ? '0.16' : '0.28'} />
              <stop offset="55%" stopColor="#ff8c42" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#00f5d4" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="800" height="600" fill={`url(#${bgUid}-vice-haze)`} />
          {/* Sliced Sunset Orb */}
          <circle cx="400" cy="395" r="158" fill={`url(#${bgUid}-vice-sun)`} fillOpacity={isLight ? '0.22' : '0.32'} />
          {[355, 382, 412, 444, 478].map((yPos, idx) => (
            <line key={idx} x1="220" y1={yPos} x2="580" y2={yPos} stroke="#160423" strokeWidth={3 + idx * 1.4} strokeOpacity="0.65" />
          ))}
          {/* Horizon Waterline */}
          <line x1="0" y1="505" x2="800" y2="505" stroke="#00f5d4" strokeWidth="2" strokeOpacity="0.48" />
          <line x1="80" y1="532" x2="720" y2="532" stroke="#ff2e93" strokeWidth="1.2" strokeOpacity="0.35" />

          {/* Left Swaying Coconut Palm Silhouette */}
          <g className="animate-bg-palm-sway" fill="#090214" fillOpacity={isLight ? '0.35' : '0.72'} stroke="#ff2e93" strokeOpacity="0.45" strokeWidth="1">
            <path d="M 62 605 Q 72 440 128 248 L 140 252 Q 92 445 88 605 Z" />
            <circle cx="128" cy="260" r="8.5" fill="#2a0a28" stroke="#fde047" strokeWidth="1" />
            <circle cx="141" cy="262" r="8" fill="#2a0a28" stroke="#fde047" strokeWidth="1" />
            <circle cx="134" cy="272" r="7.5" fill="#2a0a28" stroke="#ff8c42" strokeWidth="1" />
            <path d="M 134 250 Q 75 208 26 232 Q 78 232 134 250 Z" />
            <path d="M 134 250 Q 86 168 42 152 Q 98 186 134 250 Z" />
            <path d="M 134 250 Q 138 158 164 118 Q 160 176 134 250 Z" />
            <path d="M 134 250 Q 192 174 236 184 Q 190 206 134 250 Z" />
            <path d="M 134 250 Q 198 220 230 258 Q 186 248 134 250 Z" />
          </g>

          {/* Right Swaying Coconut Palm Silhouette */}
          <g className="animate-bg-palm-sway" style={{ animationDelay: '-3.2s' }} fill="#090214" fillOpacity={isLight ? '0.35' : '0.72'} stroke="#00f5d4" strokeOpacity="0.45" strokeWidth="1">
            <path d="M 738 605 Q 728 452 676 232 L 664 236 Q 708 455 712 605 Z" />
            <circle cx="674" cy="244" r="8.5" fill="#0d182b" stroke="#00f5d4" strokeWidth="1" />
            <circle cx="661" cy="247" r="8" fill="#0d182b" stroke="#fde047" strokeWidth="1" />
            <circle cx="669" cy="256" r="7.5" fill="#0d182b" stroke="#ff2e93" strokeWidth="1" />
            <path d="M 670 234 Q 730 192 778 216 Q 726 216 670 234 Z" />
            <path d="M 670 234 Q 718 152 762 136 Q 706 170 670 234 Z" />
            <path d="M 670 234 Q 666 142 640 104 Q 644 162 670 234 Z" />
            <path d="M 670 234 Q 612 160 568 170 Q 614 190 670 234 Z" />
            <path d="M 670 234 Q 606 206 574 244 Q 618 234 670 234 Z" />
          </g>
        </svg>
      )}

      {/* 21. ERDTREE GRACE & FROST EMBERS (ELDEN RING / GOD OF WAR) */}
      {bgFx === 'erdtree_petals' && (
        <div className="absolute inset-0 overflow-hidden">
          <div
            className="absolute inset-x-0 bottom-0 h-1/2"
            style={{
              background: `radial-gradient(ellipse at 50% 100%, ${c2}22, ${c1}10, transparent 72%)`,
            }}
          />
          {BG_EMBER_SPORES.map((sp, idx) => {
            const col = idx % 2 === 0 ? c2 : c1;
            return (
              <span
                key={idx}
                className="animate-bg-ember-rise absolute rounded-full"
                style={{
                  left: `${sp.left}%`,
                  bottom: `${sp.bottom}%`,
                  width: `${sp.size * 1.15}px`,
                  height: `${sp.size * 1.15}px`,
                  backgroundColor: col,
                  boxShadow: `0 0 ${sp.size * 2.8}px ${col}`,
                  opacity: isLight ? 0.5 : 0.85,
                  animationDuration: sp.dur,
                  animationDelay: sp.delay,
                }}
              />
            );
          })}
        </div>
      )}

      {/* 22. PIXEL ARCADE & VOXEL XP BLOCKS (MINECRAFT / PAC-MAN) */}
      {bgFx === 'pixel_arcade' && (
        <div className="absolute inset-0 overflow-hidden">
          {BG_PIXEL_BLOCKS.map((blk, idx) => {
            const col = pickTone(blk.tone);
            return (
              <span
                key={idx}
                className="animate-bg-pixel-float absolute border"
                style={{
                  left: `${blk.left}%`,
                  top: `${blk.top}%`,
                  width: `${blk.size}px`,
                  height: `${blk.size}px`,
                  borderRadius: idx % 3 === 0 ? '9999px' : '2px',
                  backgroundColor: `${col}26`,
                  borderColor: `${col}88`,
                  boxShadow: `0 0 10px ${col}44`,
                  animationDuration: blk.dur,
                  animationDelay: blk.delay,
                }}
              />
            );
          })}
        </div>
      )}

      {/* 23. INTERACTIVE REACTIVE CONSTELLATION MESH */}
      {bgFx === 'interactive_nodes' && (
        <div className="absolute inset-0 overflow-hidden">
          <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
            <g stroke={c2} strokeOpacity={isLight ? '0.18' : '0.24'} strokeWidth="0.9">
              {BG_REACTIVE_CONSTELLATION.map((node, idx) => {
                const next = BG_REACTIVE_CONSTELLATION[(idx + 1) % BG_REACTIVE_CONSTELLATION.length];
                const alt = BG_REACTIVE_CONSTELLATION[(idx + 5) % BG_REACTIVE_CONSTELLATION.length];
                return (
                  <g key={idx}>
                    <line x1={node.x} y1={node.y} x2={next.x} y2={next.y} />
                    {idx % 2 === 0 && <line x1={node.x} y1={node.y} x2={alt.x} y2={alt.y} stroke={c1} strokeOpacity="0.16" />}
                  </g>
                );
              })}
            </g>
            {BG_REACTIVE_CONSTELLATION.map((node, idx) => {
              const col = pickTone(node.tone);
              return (
                <circle
                  key={idx}
                  cx={node.x}
                  cy={node.y}
                  r={node.r}
                  fill={col}
                  className="animate-bg-star-twinkle"
                  style={{ animationDuration: node.dur, animationDelay: node.delay }}
                />
              );
            })}
          </svg>
          <div
            className="absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: 'var(--clock-hover, 0)',
              background: `radial-gradient(circle 220px at var(--clock-mx, 50%) var(--clock-my, 50%), ${c1}36 0%, ${c2}1c 45%, transparent 74%)`,
            }}
          />
          <div className="clock-reactive-dotgrid absolute inset-0" style={{ opacity: 'var(--clock-hover, 0)' }} />
        </div>
      )}

      {/* 24. INTERACTIVE TOUCH LIQUID HALO & RIPPLES */}
      {bgFx === 'touch_ripples' && (
        <div className="absolute inset-0 overflow-hidden">
          <div
            className="animate-bg-aurora-a absolute -top-1/4 -left-1/4 w-[80%] h-[80%] rounded-full blur-3xl"
            style={{
              background: `radial-gradient(circle at center, ${c1} 0%, ${c2} 45%, transparent 74%)`,
              opacity: isLight ? 0.18 : 0.24,
            }}
          />
          <div
            className="animate-bg-aurora-b absolute -bottom-1/4 -right-1/4 w-[78%] h-[78%] rounded-full blur-3xl"
            style={{
              background: `radial-gradient(circle at center, ${c3} 0%, ${c1} 45%, transparent 74%)`,
              opacity: isLight ? 0.16 : 0.22,
            }}
          />
          <div
            className="absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: 'var(--clock-hover, 0)',
              background: `radial-gradient(circle 250px at var(--clock-mx, 50%) var(--clock-my, 50%), ${c1}42 0%, ${c2}22 38%, transparent 72%)`,
            }}
          />
          <div
            className="pointer-events-none absolute w-40 h-40 rounded-full border transition-opacity duration-300 -translate-x-1/2 -translate-y-1/2"
            style={{
              left: 'var(--clock-mx, 50%)',
              top: 'var(--clock-my, 50%)',
              borderColor: c1,
              opacity: 'calc(var(--clock-hover, 0) * 0.48)',
              boxShadow: `0 0 28px ${c1}55, inset 0 0 18px ${c2}44`,
            }}
          />
        </div>
      )}
    </div>
  );
});

export const AnalogStyleGlyph: React.FC<{ styleId: AnalogStyle }> = ({ styleId }) => {
  return (
    <svg viewBox="0 0 20 20" className="w-3.5 h-3.5 shrink-0" aria-hidden="true">
      <circle cx="10" cy="10" r="8.2" fill="none" stroke="currentColor" strokeWidth="1.4" strokeOpacity="0.85" />
      {styleId === 'chronometer' && (
        <>
          <circle cx="10" cy="10" r="6" fill="none" stroke="currentColor" strokeWidth="0.7" strokeOpacity="0.45" />
          <line x1="10" y1="10" x2="10" y2="5.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="10" y1="10" x2="13.8" y2="10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </>
      )}
      {styleId === 'bauhaus' && (
        <>
          <line x1="10" y1="2.8" x2="10" y2="5.5" stroke="currentColor" strokeWidth="1.8" />
          <line x1="10" y1="10" x2="14.5" y2="6.5" stroke="currentColor" strokeWidth="1.3" />
          <circle cx="14.5" cy="6.5" r="1.7" fill="currentColor" />
        </>
      )}
      {styleId === 'diver' && (
        <>
          <circle cx="10" cy="10" r="6.8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeOpacity="0.3" />
          <polygon points="10,4.8 8.3,2.2 11.7,2.2" fill="currentColor" />
          <line x1="10" y1="10" x2="13.5" y2="12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </>
      )}
      {styleId === 'roman' && (
        <>
          <circle cx="10" cy="10" r="4.5" fill="none" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.5" />
          <line x1="10" y1="10" x2="10" y2="5" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="10" cy="6.8" r="1.4" fill="none" stroke="currentColor" strokeWidth="1" />
        </>
      )}
      {styleId === 'pilot' && (
        <>
          <polygon points="10,3.2 8.2,6.2 11.8,6.2" fill="currentColor" />
          <circle cx="10" cy="13.8" r="2.1" fill="none" stroke="currentColor" strokeWidth="1" />
          <line x1="10" y1="10" x2="13.8" y2="10" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </>
      )}
      {styleId === 'atelier' && (
        <>
          <circle cx="10" cy="4.8" r="1.8" fill="currentColor" />
          <line x1="10" y1="10" x2="13.2" y2="12.2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          <line x1="10" y1="10" x2="7.2" y2="7.8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </>
      )}
      {styleId === 'telemetry' && (
        <>
          <line x1="3" y1="10" x2="17" y2="10" stroke="currentColor" strokeWidth="0.7" strokeOpacity="0.45" strokeDasharray="1.5 1.5" />
          <line x1="10" y1="3" x2="10" y2="17" stroke="currentColor" strokeWidth="0.7" strokeOpacity="0.45" strokeDasharray="1.5 1.5" />
          <path d="M10,10 L10,3.5 A6.5,6.5 0 0 1 15.6,6.8 Z" fill="currentColor" fillOpacity="0.35" />
        </>
      )}
      {styleId === 'california' && (
        <>
          <polygon points="10,5.2 8.4,3 11.6,3" fill="currentColor" />
          <line x1="3.4" y1="10" x2="5.6" y2="10" stroke="currentColor" strokeWidth="1.4" />
          <line x1="14.4" y1="10" x2="16.6" y2="10" stroke="currentColor" strokeWidth="1.4" />
          <line x1="10" y1="10" x2="13.2" y2="7.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </>
      )}
      {styleId === 'tourbillon' && (
        <>
          <circle cx="10" cy="13.8" r="2.7" fill="none" stroke="currentColor" strokeWidth="1.1" />
          <line x1="10" y1="11.1" x2="10" y2="16.5" stroke="currentColor" strokeWidth="0.9" />
          <line x1="7.3" y1="13.8" x2="12.7" y2="13.8" stroke="currentColor" strokeWidth="0.9" />
          <line x1="10" y1="10" x2="13.4" y2="6.6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </>
      )}
      {styleId === 'celestial' && (
        <>
          <path d="M11.6,7.2 A3.6,3.6 0 1,0 13.8,12.5 A2.8,2.8 0 1,1 11.6,7.2 Z" fill="currentColor" />
          <circle cx="14.2" cy="6.5" r="0.8" fill="currentColor" />
          <circle cx="6.2" cy="6.8" r="0.7" fill="currentColor" />
        </>
      )}
      {styleId === 'chronograph' && (
        <>
          <circle cx="6.4" cy="10" r="2" fill="none" stroke="currentColor" strokeWidth="0.95" />
          <circle cx="13.6" cy="10" r="2" fill="none" stroke="currentColor" strokeWidth="0.95" />
          <circle cx="10" cy="13.6" r="2" fill="none" stroke="currentColor" strokeWidth="0.95" />
          <line x1="10" y1="10" x2="12.2" y2="5.6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </>
      )}
      {styleId === 'artdeco' && (
        <>
          <rect x="6" y="6" width="8" height="8" fill="none" stroke="currentColor" strokeWidth="1" strokeOpacity="0.7" />
          <polygon points="10,4 11.3,10 10,11 8.7,10" fill="currentColor" />
          <line x1="10" y1="10" x2="14" y2="10" stroke="currentColor" strokeWidth="1.2" />
        </>
      )}
      {styleId === 'orbital' && (
        <>
          <circle cx="10" cy="10" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.1" strokeDasharray="16 6" />
          <circle cx="10" cy="10" r="3" fill="none" stroke="currentColor" strokeWidth="1.1" strokeDasharray="9 5" />
          <circle cx="14.5" cy="7" r="1.3" fill="currentColor" />
        </>
      )}
      {styleId === 'kintsugi' && (
        <>
          <path d="M3,12.5 Q9,10.5 17,12" fill="none" stroke="currentColor" strokeWidth="1.1" />
          <line x1="10" y1="10" x2="13.6" y2="6.2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          <line x1="10" y1="10" x2="7.2" y2="8.2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </>
      )}
      {styleId === 'orrery' && (
        <>
          <circle cx="10" cy="10" r="2.2" fill="currentColor" />
          <circle cx="10" cy="10" r="4.8" fill="none" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.65" />
          <circle cx="14.8" cy="10" r="1.2" fill="currentColor" />
          <circle cx="7.4" cy="5.8" r="1" fill="currentColor" />
        </>
      )}
      {styleId === 'galaxy' && (
        <>
          <circle cx="10" cy="10" r="1.6" fill="currentColor" />
          <path d="M10,10 C12.5,7 15.2,8.5 14.4,12.2" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M10,10 C7.5,13 4.8,11.5 5.6,7.8" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </>
      )}
      {styleId === 'astrolabe' && (
        <>
          <circle cx="10" cy="8.8" r="4.6" fill="none" stroke="currentColor" strokeWidth="1" />
          <line x1="10" y1="3" x2="10" y2="17" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.55" />
          <line x1="4" y1="10" x2="16" y2="10" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.55" />
        </>
      )}
      {styleId === 'blackhole' && (
        <>
          <circle cx="10" cy="10" r="3" fill="currentColor" />
          <ellipse cx="10" cy="10" rx="6.8" ry="2.2" transform="rotate(-18 10 10)" fill="none" stroke="currentColor" strokeWidth="1.25" />
        </>
      )}
      {styleId === 'gears' && (
        <>
          <circle cx="8.2" cy="8.5" r="2.9" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="1.6 1" />
          <circle cx="12.8" cy="12.2" r="2.4" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="1.5 0.9" />
          <circle cx="8.2" cy="8.5" r="0.9" fill="currentColor" />
        </>
      )}
      {styleId === 'cyberwave' && (
        <>
          <path d="M5.5,10.5 A4.5,4.5 0 0 1 14.5,10.5 Z" fill="currentColor" />
          <line x1="3.4" y1="12.2" x2="16.6" y2="12.2" stroke="currentColor" strokeWidth="1" />
          <line x1="5" y1="14.4" x2="15" y2="14.4" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.7" />
        </>
      )}
      {styleId === 'invincible' && (
        <>
          <path d="M5,6.8 H15 L13.4,9.8 H6.6 Z" fill="currentColor" />
          <rect x="8.6" y="10.4" width="2.8" height="4.8" fill="currentColor" />
        </>
      )}
      {styleId === 'dune' && (
        <>
          <circle cx="10" cy="9.2" r="3.6" fill="none" stroke="currentColor" strokeWidth="1.15" />
          <circle cx="10" cy="9.2" r="1.3" fill="currentColor" />
          <path d="M4.2,13.6 Q10,10.8 15.8,13.6" fill="none" stroke="currentColor" strokeWidth="1.2" />
        </>
      )}
      {styleId === 'doomsday' && (
        <>
          <path d="M10,2.2 A7.8,7.8 0 0 0 4.6,4.6 L10,10 Z" fill="currentColor" fillOpacity="0.55" />
          <line x1="10" y1="10" x2="8" y2="4.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </>
      )}
      {styleId === 'spider_web' && (
        <>
          <circle cx="10" cy="10" r="4.2" fill="none" stroke="currentColor" strokeWidth="0.9" />
          <line x1="10" y1="2.2" x2="10" y2="17.8" stroke="currentColor" strokeWidth="0.85" />
          <line x1="2.2" y1="10" x2="17.8" y2="10" stroke="currentColor" strokeWidth="0.85" />
          <line x1="4.6" y1="4.6" x2="15.4" y2="15.4" stroke="currentColor" strokeWidth="0.75" />
          <line x1="15.4" y1="4.6" x2="4.6" y2="15.4" stroke="currentColor" strokeWidth="0.75" />
        </>
      )}
      {styleId === 'evangelion' && (
        <>
          <polygon points="10,4 15.2,7 15.2,13 10,16 4.8,13 4.8,7" fill="none" stroke="currentColor" strokeWidth="1.15" />
          <circle cx="10" cy="10" r="1.5" fill="currentColor" />
        </>
      )}
      {styleId === 'tron_disc' && (
        <>
          <circle cx="10" cy="10" r="5" fill="none" stroke="currentColor" strokeWidth="1.25" strokeDasharray="6 3" />
          <circle cx="10" cy="10" r="1.6" fill="currentColor" />
        </>
      )}
      {styleId === 'omnitrix' && (
        <>
          <polygon points="5.8,5.6 14.2,5.6 10,10" fill="currentColor" />
          <polygon points="5.8,14.4 14.2,14.4 10,10" fill="currentColor" />
        </>
      )}
      {styleId === 'jjk_void' && (
        <>
          <circle cx="7.8" cy="10" r="3.6" fill="none" stroke="currentColor" strokeWidth="1.1" />
          <circle cx="12.2" cy="10" r="3.6" fill="none" stroke="currentColor" strokeWidth="1.1" />
          <circle cx="10" cy="10" r="1.3" fill="currentColor" />
        </>
      )}
      {styleId === 'nichirin' && (
        <>
          <rect x="6" y="6" width="4" height="4" fill="currentColor" />
          <rect x="10" y="10" width="4" height="4" fill="currentColor" />
          <line x1="4.8" y1="15.2" x2="15.2" y2="4.8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </>
      )}
      {styleId === 'sharingan' && (
        <>
          <circle cx="10" cy="10" r="4.5" fill="none" stroke="currentColor" strokeWidth="0.95" />
          <circle cx="10" cy="10" r="1.4" fill="currentColor" />
          <circle cx="10" cy="5.5" r="1.05" fill="currentColor" />
          <circle cx="13.9" cy="12.2" r="1.05" fill="currentColor" />
          <circle cx="6.1" cy="12.2" r="1.05" fill="currentColor" />
        </>
      )}
      {styleId === 'dragon_radar' && (
        <>
          <line x1="10" y1="3" x2="10" y2="17" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.55" />
          <line x1="3" y1="10" x2="17" y2="10" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.55" />
          <circle cx="12.5" cy="7.5" r="1.3" fill="currentColor" />
          <circle cx="7.5" cy="12" r="1.1" fill="currentColor" />
        </>
      )}
      {styleId === 'log_pose' && (
        <>
          <polygon points="10,3.8 11.4,10 10,16.2 8.6,10" fill="currentColor" />
          <polygon points="3.8,10 10,8.6 16.2,10 10,11.4" fill="currentColor" fillOpacity="0.55" />
        </>
      )}
      {styleId === 'scout_wings' && (
        <>
          <path d="M 4.5 6.5 L 10 9.5 L 15.5 6.5 L 13 13.5 L 10 11.5 L 7 13.5 Z" fill="currentColor" fillOpacity="0.85" />
        </>
      )}
      {styleId === 'pokeball_dex' && (
        <>
          <line x1="2.4" y1="10" x2="17.6" y2="10" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="10" cy="10" r="2.2" fill="currentColor" />
        </>
      )}
      {styleId === 'hawkins_83' && (
        <>
          <line x1="5" y1="6.5" x2="15" y2="6.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <polygon points="10,8 12.2,10 10,12 7.8,10" fill="currentColor" />
          <line x1="5" y1="13.5" x2="15" y2="13.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </>
      )}
      {styleId === 'hexcore' && (
        <>
          <polygon points="10,4 15.2,7 15.2,13 10,16 4.8,13 4.8,7" fill="none" stroke="currentColor" strokeWidth="1.1" />
          <circle cx="10" cy="10" r="2.1" fill="currentColor" />
        </>
      )}
      {styleId === 'gallifreyan' && (
        <>
          <circle cx="8.4" cy="9" r="3.4" fill="none" stroke="currentColor" strokeWidth="1.05" />
          <circle cx="12.2" cy="11.2" r="2.5" fill="none" stroke="currentColor" strokeWidth="1.05" />
          <circle cx="10" cy="10" r="1.1" fill="currentColor" />
        </>
      )}
      {styleId === 'pip_boy' && (
        <>
          <circle cx="10" cy="10" r="5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeDasharray="2 1.5" />
          <circle cx="10" cy="10" r="1.5" fill="currentColor" />
        </>
      )}
      {styleId === 'arc_reactor' && (
        <>
          <polygon points="6.2,7.2 13.8,7.2 10,14.5" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" />
          <circle cx="10" cy="10" r="1.3" fill="currentColor" />
        </>
      )}
      {styleId === 'galactic_trench' && (
        <>
          <line x1="5.5" y1="14.5" x2="14.5" y2="5.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="5.5" y1="5.5" x2="14.5" y2="14.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </>
      )}
      {styleId === 'matrix_code' && (
        <>
          <line x1="7" y1="5" x2="7" y2="13" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          <line x1="10" y1="4.5" x2="10" y2="15.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          <line x1="13" y1="6.5" x2="13" y2="14" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </>
      )}
      {styleId === 'gotham_signal' && (
        <>
          <path d="M 4.5 10 Q 7.2 7.4 9 9 L 10 7.2 L 11 9 Q 12.8 7.4 15.5 10 Q 12.8 11 10 13 Q 7.2 11 4.5 10 Z" fill="currentColor" />
        </>
      )}
      {styleId === 'vice_palm' && (
        <>
          <circle cx="10" cy="11.5" r="4.2" fill="currentColor" fillOpacity="0.3" />
          <path d="M 10 16 Q 11 12 10.4 8.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M 10.4 8.2 Q 7 6.8 5.2 8.8 M 10.4 8.2 Q 14 6.8 15.8 8.8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </>
      )}
      {styleId === 'creeper_dial' && (
        <>
          <rect x="6" y="6" width="8" height="8" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <rect x="7.5" y="7.5" width="1.8" height="1.8" fill="currentColor" />
          <rect x="10.7" y="7.5" width="1.8" height="1.8" fill="currentColor" />
          <rect x="9" y="10" width="2" height="2" fill="currentColor" />
        </>
      )}
      {styleId === 'phantom_mask' && (
        <>
          <polygon points="10,4.5 11.5,8.2 15.5,8.6 12.5,11.2 13.4,15 10,12.8 6.6,15 7.5,11.2 4.5,8.6 8.5,8.2" fill="currentColor" />
        </>
      )}
      {styleId === 'golden_order' && (
        <>
          <circle cx="10" cy="7.8" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.1" />
          <circle cx="7.8" cy="11.5" r="3" fill="none" stroke="currentColor" strokeWidth="1.05" />
          <circle cx="12.2" cy="11.5" r="3" fill="none" stroke="currentColor" strokeWidth="1.05" />
        </>
      )}
      {styleId === 'leviathan_rune' && (
        <>
          <path d="M 6.2 13.8 H 8.4 V 12.2 A 3.8 3.8 0 1 1 11.6 12.2 V 13.8 H 13.8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {styleId === 'triforce_slate' && (
        <>
          <polygon points="10,4.5 12.8,9.5 7.2,9.5" fill="currentColor" />
          <polygon points="7.2,9.5 10,14.5 4.4,14.5" fill="currentColor" />
          <polygon points="12.8,9.5 15.6,14.5 10,14.5" fill="currentColor" />
        </>
      )}
      {styleId === 'mjolnir_visor' && (
        <>
          <polygon points="6,7.2 14,7.2 15.2,10 13,12.8 7,12.8 4.8,10" fill="currentColor" fillOpacity="0.82" />
        </>
      )}
      {styleId === 'arcade_maze' && (
        <>
          <path d="M 10 10 L 14.2 7 A 5.2 5.2 0 1 0 14.2 13 Z" fill="currentColor" />
          <circle cx="15.2" cy="10" r="1.2" fill="currentColor" />
        </>
      )}
    </svg>
  );
};

interface AnalogDialFaceProps {
  uid: string;
  styleId: AnalogStyle;
  themeConfig: ThemeStyles;
  fontStyle: FontStyle;
  is24Hour: boolean;
  showDate: boolean;
  dayProgress: number;
  ampm: string;
  dayNum: number;
  weekdayShort: string;
  monthShort: string;
  timezoneLabel: string;
  lunarPhase: number;
}

const AnalogDialFace: React.FC<AnalogDialFaceProps> = React.memo(({
  uid,
  styleId,
  themeConfig,
  fontStyle,
  is24Hour,
  showDate,
  dayProgress,
  ampm,
  dayNum,
  weekdayShort,
  monthShort,
  timezoneLabel,
  lunarPhase,
}) => {
  const isLight = Boolean(themeConfig.isLight);
  const dialBase = themeConfig.dialBg;
  const borderAccent = themeConfig.dialBorder;
  const secColor = themeConfig.handSec;
  const majorTick = themeConfig.dialTickMajor || (isLight ? '#0f172a' : 'rgba(255,255,255,0.92)');
  const minorTick = themeConfig.dialTickMinor || (isLight ? 'rgba(15,23,42,0.34)' : 'rgba(255,255,255,0.28)');
  const numColor = themeConfig.dialNumColor || (isLight ? '#0f172a' : 'rgba(248,250,252,0.92)');
  const hairline = isLight ? 'rgba(15,23,42,0.12)' : 'rgba(255,255,255,0.12)';
  const subtleInk = isLight ? 'rgba(15,23,42,0.58)' : 'rgba(255,255,255,0.56)';
  const recessedBg = isLight ? 'rgba(15,23,42,0.06)' : 'rgba(0,0,0,0.42)';
  const fontMeta = getAnalogSvgFont(fontStyle, styleId === 'roman');
  const dayStr = dayNum.toString().padStart(2, '0');

  // Diver dark ceramic bezel ink stays bright white for crisp sports bezel readability
  const diverBezelBg = isLight ? '#1e293b' : '#090d16';
  const diverBezelInk = '#f8fafc';

  // Pilot 6 o'clock day-reserve sub-dial coordinates (center 150, 204, r=24)
  const pilotSubCx = 150;
  const pilotSubCy = 204;
  const pilotSubR = 17.5;
  const pilotArcCircumference = 2 * Math.PI * pilotSubR;
  const pilotArcSpan = pilotArcCircumference * 0.75; // 270 degree gauge
  const pilotFilledSpan = (Math.min(100, Math.max(0, dayProgress)) / 100) * pilotArcSpan;

  return (
    <g>
      {/* Dial Outer Base Circle */}
      <circle
        cx="150"
        cy="150"
        r="143"
        fill={dialBase}
        stroke={borderAccent}
        strokeWidth={styleId === 'atelier' ? '1.8' : styleId === 'telemetry' ? '1.5' : '3.5'}
        strokeOpacity={styleId === 'atelier' ? '0.55' : styleId === 'telemetry' ? '0.35' : '0.55'}
      />

      {/* Recessed Sunburst Depth Sheen Overlay */}
      <circle cx="150" cy="150" r="141.5" fill={`url(#${uid}-dial-depth)`} pointerEvents="none" />

      {/* STYLE 1: CHRONOMETER */}
      {styleId === 'chronometer' && (
        <g>
          <circle cx="150" cy="150" r="137" fill="none" stroke={hairline} strokeWidth="1" />
          <circle cx="150" cy="150" r="131" fill="none" stroke={hairline} strokeWidth="0.9" />
          <circle cx="150" cy="150" r="122" fill="none" stroke={hairline} strokeWidth="0.9" />

          {/* 60 Railway Minute Rungs */}
          {[...Array(60)].map((_, i) => {
            const isHour = i % 5 === 0;
            const isQuad = i % 15 === 0;
            return (
              <line
                key={i}
                x1="150"
                y1="19"
                x2="150"
                y2="28"
                stroke={isQuad ? borderAccent : isHour ? majorTick : minorTick}
                strokeWidth={isQuad ? '2.5' : isHour ? '1.9' : '0.95'}
                transform={`rotate(${i * 6} 150 150)`}
              />
            );
          })}

          {/* Applied Metallic Hour Batons */}
          {[...Array(12)].map((_, idx) => {
            if (showDate && idx === 3) return null;
            if (idx === 0) {
              return (
                <g key={idx}>
                  <rect x="146.8" y="30.5" width="2.4" height="10" rx="0.8" fill={majorTick} />
                  <rect x="150.8" y="30.5" width="2.4" height="10" rx="0.8" fill={majorTick} />
                </g>
              );
            }
            return (
              <rect
                key={idx}
                x={idx % 3 === 0 ? '148' : '148.7'}
                y="30.5"
                width={idx % 3 === 0 ? '4' : '2.6'}
                height={idx % 3 === 0 ? '10.5' : '8.5'}
                rx="1"
                fill={idx % 3 === 0 ? borderAccent : majorTick}
                fillOpacity={idx % 3 === 0 ? '0.95' : '0.8'}
                transform={`rotate(${idx * 30} 150 150)`}
              />
            );
          })}

          {/* Crisp Hour Numerals (3 replaced cleanly by date aperture when showDate) */}
          {[12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((num, idx) => {
            if (showDate && num === 3) return null;
            const rad = ((idx * 30 - 90) * Math.PI) / 180;
            const r = 95;
            return (
              <text
                key={num}
                x={150 + r * Math.cos(rad)}
                y={150 + r * Math.sin(rad)}
                textAnchor="middle"
                dominantBaseline="central"
                fill={numColor}
                fontSize={13.5 * fontMeta.scale}
                fontWeight={fontMeta.fontWeight}
                fontFamily={fontMeta.fontFamily}
              >
                {num}
              </text>
            );
          })}

          {/* Framed 3 o'clock Date Window */}
          {showDate && (
            <g>
              <rect
                x="231"
                y="141"
                width="27"
                height="18"
                rx="3"
                fill={recessedBg}
                stroke={borderAccent}
                strokeWidth="1.2"
                strokeOpacity="0.75"
              />
              <text
                x="244.5"
                y="150"
                textAnchor="middle"
                dominantBaseline="central"
                fill={numColor}
                fontSize="10.5"
                fontWeight="700"
                fontFamily="'JetBrains Mono', ui-monospace, monospace"
              >
                {dayStr}
              </text>
            </g>
          )}

          {/* Brand & Chronometer Micro Signature */}
          <text
            x="150"
            y="84"
            textAnchor="middle"
            dominantBaseline="central"
            fill={subtleInk}
            fontSize="6.4"
            fontWeight="700"
            letterSpacing="2.2"
            fontFamily="system-ui, sans-serif"
          >
            CHRONOMETER
          </text>
          <text
            x="150"
            y="211"
            textAnchor="middle"
            dominantBaseline="central"
            fill={secColor}
            fillOpacity="0.88"
            fontSize="6.5"
            fontWeight="700"
            letterSpacing="2"
            fontFamily="'JetBrains Mono', ui-monospace, monospace"
          >
            {showDate ? `${weekdayShort} • ${monthShort}` : 'AUTOMATIC'}
          </text>
        </g>
      )}

      {/* STYLE 2: SWISS BAUHAUS */}
      {styleId === 'bauhaus' && (
        <g>
          <circle cx="150" cy="150" r="139" fill="none" stroke={hairline} strokeWidth="0.8" />
          {[...Array(60)].map((_, i) => {
            const isHour = i % 5 === 0;
            const isQuad = i % 15 === 0;
            const isTwelve = i === 0;
            return (
              <line
                key={i}
                x1="150"
                y1="14.5"
                x2="150"
                y2={isTwelve ? '44' : isQuad ? '42' : isHour ? '37' : '22'}
                stroke={isTwelve ? secColor : isHour ? majorTick : minorTick}
                strokeWidth={isTwelve ? '6' : isQuad ? '4.6' : isHour ? '3.4' : '1.2'}
                strokeLinecap="butt"
                transform={`rotate(${i * 6} 150 150)`}
              />
            );
          })}

          <text
            x="150"
            y="86"
            textAnchor="middle"
            dominantBaseline="central"
            fill={subtleInk}
            fontSize="6.8"
            fontWeight="700"
            letterSpacing="3"
            fontFamily="system-ui, sans-serif"
          >
            BAUHAUS
          </text>

          {showDate && (
            <g>
              <rect
                x="126"
                y="200"
                width="48"
                height="16"
                rx="8"
                fill={recessedBg}
                stroke={hairline}
                strokeWidth="1"
              />
              <text
                x="150"
                y="208"
                textAnchor="middle"
                dominantBaseline="central"
                fill={numColor}
                fontSize="8"
                fontWeight="700"
                letterSpacing="0.8"
                fontFamily="'JetBrains Mono', ui-monospace, monospace"
              >
                {weekdayShort} {dayStr}
              </text>
            </g>
          )}
        </g>
      )}

      {/* STYLE 3: DIVER PRO SUBMARINER */}
      {styleId === 'diver' && (
        <g>
          {/* Coin-Edge Outer Notches */}
          {[...Array(72)].map((_, i) => (
            <line
              key={i}
              x1="150"
              y1="4.8"
              x2="150"
              y2="8"
              stroke={borderAccent}
              strokeOpacity="0.45"
              strokeWidth="1.2"
              transform={`rotate(${i * 5} 150 150)`}
            />
          ))}

          {/* Ceramic Graduated Dive Bezel */}
          <circle cx="150" cy="150" r="132" fill="none" stroke={diverBezelBg} strokeWidth="22" />
          <circle cx="150" cy="150" r="132" fill="none" stroke={borderAccent} strokeWidth="22" strokeOpacity="0.1" />
          <circle cx="150" cy="150" r="143" fill="none" stroke={borderAccent} strokeWidth="1.5" strokeOpacity="0.65" />
          <circle cx="150" cy="150" r="121" fill="none" stroke={borderAccent} strokeWidth="1.4" strokeOpacity="0.55" />

          {/* 12 o'clock Luminous Bezel Triangle + Pip */}
          <polygon points="150,27.5 143,10.5 157,10.5" fill={secColor} fillOpacity="0.92" />
          <circle cx="150" cy="16.5" r="2.2" fill="#ffffff" />

          {/* First-15 Minute Decompression Bezel Hash Ticks + 5-min Markers */}
          {[...Array(60)].map((_, i) => {
            if (i === 0) return null;
            if (i % 10 === 0) return null; // numbers placed cleanly at 10,20,30,40,50
            if (i < 15) {
              return (
                <line
                  key={i}
                  x1="150"
                  y1="11.5"
                  x2="150"
                  y2={i % 5 === 0 ? '24.5' : '19'}
                  stroke={diverBezelInk}
                  strokeOpacity={i % 5 === 0 ? '0.92' : '0.68'}
                  strokeWidth={i % 5 === 0 ? '2.2' : '1.1'}
                  transform={`rotate(${i * 6} 150 150)`}
                />
              );
            }
            if (i % 5 === 0) {
              return (
                <line
                  key={i}
                  x1="150"
                  y1="12.5"
                  x2="150"
                  y2="23.5"
                  stroke={diverBezelInk}
                  strokeOpacity="0.78"
                  strokeWidth="2.2"
                  transform={`rotate(${i * 6} 150 150)`}
                />
              );
            }
            return null;
          })}

          {/* Bezel Numerals: 10, 20, 30, 40, 50 */}
          {[10, 20, 30, 40, 50].map((val) => {
            const flipBottom = val >= 20 && val <= 40;
            return (
              <text
                key={val}
                x="150"
                y="18.2"
                textAnchor="middle"
                dominantBaseline="central"
                fill={diverBezelInk}
                fontSize="10.2"
                fontWeight="800"
                fontFamily="system-ui, sans-serif"
                transform={`rotate(${val * 6} 150 150)${flipBottom ? ' rotate(180 150 18.2)' : ''}`}
              >
                {val}
              </text>
            );
          })}

          {/* Inner Dial Minute Ticks */}
          {[...Array(60)].map((_, i) => (
            <line
              key={i}
              x1="150"
              y1="32"
              x2="150"
              y2={i % 5 === 0 ? '38.5' : '36'}
              stroke={i % 5 === 0 ? majorTick : minorTick}
              strokeWidth={i % 5 === 0 ? '1.8' : '0.9'}
              transform={`rotate(${i * 6} 150 150)`}
            />
          ))}

          {/* Diver Lume Hour Plots */}
          {/* 12: Inverted Triangle */}
          <polygon points="150,62 141.5,43.5 158.5,43.5" fill={majorTick} stroke={borderAccent} strokeWidth="1.2" />
          {/* 6 & 9: Bold Luminous Rectangles */}
          <rect x="146.8" y="236" width="6.4" height="17" rx="1.6" fill={majorTick} stroke={borderAccent} strokeWidth="1.2" />
          <rect x="47" y="146.8" width="17" height="6.4" rx="1.6" fill={majorTick} stroke={borderAccent} strokeWidth="1.2" />

          {/* 3: Cyclops Framed Date Aperture or Rectangle Plot */}
          {showDate ? (
            <g>
              <rect
                x="227"
                y="140.5"
                width="26"
                height="19"
                rx="3.5"
                fill={recessedBg}
                stroke={borderAccent}
                strokeWidth="1.5"
              />
              <text
                x="240"
                y="150"
                textAnchor="middle"
                dominantBaseline="central"
                fill={numColor}
                fontSize="10.8"
                fontWeight="800"
                fontFamily="'JetBrains Mono', ui-monospace, monospace"
              >
                {dayStr}
              </text>
            </g>
          ) : (
            <rect x="236" y="146.8" width="17" height="6.4" rx="1.6" fill={majorTick} stroke={borderAccent} strokeWidth="1.2" />
          )}

          {/* Circular Lume Dots at 1, 2, 4, 5, 7, 8, 10, 11 */}
          {[1, 2, 4, 5, 7, 8, 10, 11].map((hr) => {
            const rad = ((hr * 30 - 90) * Math.PI) / 180;
            const r = 97;
            return (
              <circle
                key={hr}
                cx={150 + r * Math.cos(rad)}
                cy={150 + r * Math.sin(rad)}
                r="5.2"
                fill={majorTick}
                stroke={borderAccent}
                strokeWidth="1.4"
              />
            );
          })}

          <text
            x="150"
            y="84"
            textAnchor="middle"
            dominantBaseline="central"
            fill={subtleInk}
            fontSize="6.4"
            fontWeight="800"
            letterSpacing="2.2"
            fontFamily="system-ui, sans-serif"
          >
            SUBMARINE PRO
          </text>
          <text
            x="150"
            y="214"
            textAnchor="middle"
            dominantBaseline="central"
            fill={secColor}
            fontSize="6.2"
            fontWeight="700"
            letterSpacing="1.6"
            fontFamily="'JetBrains Mono', ui-monospace, monospace"
          >
            200M / 660FT
          </text>
        </g>
      )}

      {/* STYLE 4: HERITAGE ROMAN */}
      {styleId === 'roman' && (
        <g>
          <circle cx="150" cy="150" r="138" fill="none" stroke={borderAccent} strokeWidth="1" strokeOpacity="0.4" />
          {/* Outer 60 Pearl Dots */}
          {[...Array(60)].map((_, i) => (
            <circle
              key={i}
              cx="150"
              cy="17"
              r={i % 5 === 0 ? '2.1' : '0.95'}
              fill={i % 5 === 0 ? borderAccent : minorTick}
              transform={`rotate(${i * 6} 150 150)`}
            />
          ))}

          {/* Guilloche Inner Sunburst Medallion */}
          <g clipPath={`url(#${uid}-roman-clip)`} opacity={isLight ? '0.09' : '0.075'}>
            {[...Array(36)].map((_, i) => (
              <line
                key={i}
                x1="150"
                y1="72"
                x2="150"
                y2="150"
                stroke={majorTick}
                strokeWidth="0.9"
                transform={`rotate(${i * 10} 150 150)`}
              />
            ))}
          </g>
          <circle cx="150" cy="150" r="76" fill="none" stroke={hairline} strokeWidth="1" />
          <circle cx="150" cy="150" r="71" fill="none" stroke={borderAccent} strokeWidth="0.9" strokeOpacity="0.35" />

          {/* Roman Numerals I - XII */}
          {['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'].map((roman, idx) => {
            const rad = ((idx * 30 - 90) * Math.PI) / 180;
            const r = 106;
            return (
              <text
                key={roman}
                x={150 + r * Math.cos(rad)}
                y={150 + r * Math.sin(rad)}
                textAnchor="middle"
                dominantBaseline="central"
                fill={idx % 3 === 0 ? borderAccent : numColor}
                fontSize={13.5 * fontMeta.scale}
                fontWeight="700"
                fontFamily={fontMeta.fontFamily}
                letterSpacing="0.5"
              >
                {roman}
              </text>
            );
          })}

          <text
            x="150"
            y="102"
            textAnchor="middle"
            dominantBaseline="central"
            fill={subtleInk}
            fontSize="6.4"
            fontWeight="700"
            letterSpacing="2.4"
            fontFamily="Georgia, serif"
          >
            GENEVE
          </text>

          {showDate && (
            <g>
              <rect
                x="133"
                y="196"
                width="34"
                height="17"
                rx="2.5"
                fill={recessedBg}
                stroke={borderAccent}
                strokeWidth="1.1"
                strokeOpacity="0.65"
              />
              <text
                x="150"
                y="204.5"
                textAnchor="middle"
                dominantBaseline="central"
                fill={numColor}
                fontSize="9.5"
                fontWeight="700"
                fontFamily="Georgia, serif"
              >
                {dayStr}
              </text>
            </g>
          )}
        </g>
      )}

      {/* STYLE 5: PILOT COCKPIT */}
      {styleId === 'pilot' && (
        <g>
          <circle cx="150" cy="150" r="137" fill="none" stroke={hairline} strokeWidth="1" />

          {/* 60 Bold Instrument Minute Ticks */}
          {[...Array(60)].map((_, i) => {
            const isHour = i % 5 === 0;
            return (
              <line
                key={i}
                x1="150"
                y1="15.5"
                x2="150"
                y2={isHour ? '29.5' : '24'}
                stroke={isHour ? majorTick : minorTick}
                strokeWidth={isHour ? '3.1' : '1.2'}
                transform={`rotate(${i * 6} 150 150)`}
              />
            );
          })}

          {/* Flieger 12 o'clock Triangle + Flanking Dots */}
          <polygon points="150,35.5 141.5,53.5 158.5,53.5" fill={secColor} />
          <circle cx="137" cy="45" r="2.3" fill={majorTick} />
          <circle cx="163" cy="45" r="2.3" fill={majorTick} />

          {/* Aviation Numerals 1-11 (6 reserved for Day-Reserve Sub-Dial) */}
          {[1, 2, 3, 4, 5, 7, 8, 9, 10, 11].map((num) => {
            const rad = ((num * 30 - 90) * Math.PI) / 180;
            const r = 101;
            return (
              <text
                key={num}
                x={150 + r * Math.cos(rad)}
                y={150 + r * Math.sin(rad)}
                textAnchor="middle"
                dominantBaseline="central"
                fill={numColor}
                fontSize={16 * fontMeta.scale}
                fontWeight={fontMeta.fontWeight}
                fontFamily={fontMeta.fontFamily}
              >
                {num}
              </text>
            );
          })}

          {/* Optional Inner 24-Hour Military Ring when 24-Hour mode active */}
          {is24Hour && [13, 14, 15, 16, 17, 19, 20, 21, 22, 23].map((num) => {
            const rad = (((num % 12) * 30 - 90) * Math.PI) / 180;
            const r = 74;
            return (
              <text
                key={num}
                x={150 + r * Math.cos(rad)}
                y={150 + r * Math.sin(rad)}
                textAnchor="middle"
                dominantBaseline="central"
                fill={borderAccent}
                fillOpacity="0.65"
                fontSize="7.4"
                fontWeight="700"
                fontFamily="'JetBrains Mono', ui-monospace, monospace"
              >
                {num}
              </text>
            );
          })}

          {/* Top Instrument Tag */}
          <text
            x="150"
            y="84"
            textAnchor="middle"
            dominantBaseline="central"
            fill={subtleInk}
            fontSize="6.4"
            fontWeight="800"
            letterSpacing="2.2"
            fontFamily="system-ui, sans-serif"
          >
            FLIEGER GMT
          </text>

          {/* Cockpit Date Plate when enabled */}
          {showDate && (
            <g>
              <rect
                x="122"
                y="94"
                width="56"
                height="15"
                rx="3"
                fill={recessedBg}
                stroke={hairline}
                strokeWidth="1"
              />
              <text
                x="150"
                y="101.5"
                textAnchor="middle"
                dominantBaseline="central"
                fill={numColor}
                fontSize="7.8"
                fontWeight="700"
                letterSpacing="0.8"
                fontFamily="'JetBrains Mono', ui-monospace, monospace"
              >
                {weekdayShort} {monthShort} {dayStr}
              </text>
            </g>
          )}

          {/* Live 6-o'clock Power Reserve / Day Progress Sub-Dial */}
          <g>
            <circle cx={pilotSubCx} cy={pilotSubCy} r="24" fill={recessedBg} stroke={hairline} strokeWidth="1.2" />
            <circle
              cx={pilotSubCx}
              cy={pilotSubCy}
              r={pilotSubR}
              fill="none"
              stroke={hairline}
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeDasharray={`${pilotArcSpan} ${pilotArcCircumference}`}
              transform={`rotate(135 ${pilotSubCx} ${pilotSubCy})`}
            />
            <circle
              cx={pilotSubCx}
              cy={pilotSubCy}
              r={pilotSubR}
              fill="none"
              stroke={secColor}
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeDasharray={`${pilotFilledSpan} ${pilotArcCircumference}`}
              transform={`rotate(135 ${pilotSubCx} ${pilotSubCy})`}
            />
            <text
              x={pilotSubCx}
              y={pilotSubCy + 11.5}
              textAnchor="middle"
              dominantBaseline="central"
              fill={subtleInk}
              fontSize="5.8"
              fontWeight="800"
              letterSpacing="0.7"
              fontFamily="'JetBrains Mono', ui-monospace, monospace"
            >
              DAY {dayProgress}%
            </text>
          </g>
        </g>
      )}

      {/* STYLE 6: ATELIER DOT GALLERY MINIMAL */}
      {styleId === 'atelier' && (
        <g>
          {/* Minimalist Cardinal Hairlines at 3, 6, 9 */}
          {[90, 180, 270].map((deg) => (
            <line
              key={deg}
              x1="150"
              y1="14"
              x2="150"
              y2="21.5"
              stroke={minorTick}
              strokeWidth="1.4"
              strokeLinecap="round"
              transform={`rotate(${deg} 150 150)`}
            />
          ))}

          {/* Sculpted Signature 12 o'clock Concave Orb */}
          <circle cx="150" cy="40" r="11.5" fill={`url(#${uid}-atelier-orb)`} stroke={borderAccent} strokeOpacity="0.45" strokeWidth="1" />
          <circle cx="146.5" cy="36.5" r="3" fill="#ffffff" fillOpacity="0.28" />

          <text
            x="150"
            y="228"
            textAnchor="middle"
            dominantBaseline="central"
            fill={subtleInk}
            fontSize="6"
            fontWeight="600"
            letterSpacing="3.4"
            fontFamily="system-ui, sans-serif"
          >
            ATELIER
          </text>

          {showDate && (
            <text
              x="150"
              y="210"
              textAnchor="middle"
              dominantBaseline="central"
              fill={numColor}
              fillOpacity="0.68"
              fontSize="8.5"
              fontWeight="600"
              letterSpacing="1.6"
              fontFamily="'JetBrains Mono', ui-monospace, monospace"
            >
              {weekdayShort} • {dayStr}
            </text>
          )}
        </g>
      )}

      {/* STYLE 7: TELEMETRY HUD */}
      {styleId === 'telemetry' && (
        <g>
          {/* Broken Segmented Tactical Rings */}
          <circle
            cx="150"
            cy="150"
            r="142.5"
            fill="none"
            stroke={borderAccent}
            strokeWidth="2.5"
            strokeOpacity="0.5"
            strokeDasharray="66 18"
            transform="rotate(-33 150 150)"
          />
          <circle cx="150" cy="150" r="134" fill="none" stroke={hairline} strokeWidth="0.9" />
          <circle cx="150" cy="150" r="95" fill="none" stroke={hairline} strokeWidth="0.9" strokeDasharray="4 5" />
          <circle cx="150" cy="150" r="56" fill="none" stroke={hairline} strokeWidth="0.8" />

          {/* Crosshair Center Reticle Lines */}
          <line x1="36" y1="150" x2="132" y2="150" stroke={hairline} strokeWidth="0.9" strokeDasharray="3 4" />
          <line x1="168" y1="150" x2="264" y2="150" stroke={hairline} strokeWidth="0.9" strokeDasharray="3 4" />
          <line x1="150" y1="36" x2="150" y2="132" stroke={hairline} strokeWidth="0.9" strokeDasharray="3 4" />
          <line x1="150" y1="168" x2="150" y2="264" stroke={hairline} strokeWidth="0.9" strokeDasharray="3 4" />

          {/* 90 Precision Degree / Sector Ticks */}
          {[...Array(60)].map((_, i) => {
            const isMajor = i % 5 === 0;
            const isQuad = i % 15 === 0;
            return (
              <line
                key={i}
                x1="150"
                y1="19"
                x2="150"
                y2={isQuad ? '30' : isMajor ? '27' : '23.5'}
                stroke={isQuad ? secColor : isMajor ? majorTick : minorTick}
                strokeWidth={isQuad ? '2.2' : isMajor ? '1.5' : '0.8'}
                transform={`rotate(${i * 6} 150 150)`}
              />
            );
          })}

          {/* Azimuth Cardinal Degree Markers */}
          {[
            { label: '000°', x: 150, y: 40 },
            { label: '090°', x: 256, y: 150 },
            { label: '180°', x: 150, y: 260 },
            { label: '270°', x: 44, y: 150 },
          ].map((item) => (
            <text
              key={item.label}
              x={item.x}
              y={item.y}
              textAnchor="middle"
              dominantBaseline="central"
              fill={borderAccent}
              fontSize="7.4"
              fontWeight="700"
              fontFamily="'JetBrains Mono', ui-monospace, monospace"
            >
              {item.label}
            </text>
          ))}

          {/* Four-Quadrant Telemetry Status Tags */}
          <text
            x="96"
            y="96"
            textAnchor="middle"
            dominantBaseline="central"
            fill={subtleInk}
            fontSize="6.8"
            fontWeight="700"
            letterSpacing="1"
            fontFamily="'JetBrains Mono', ui-monospace, monospace"
          >
            {timezoneLabel}
          </text>
          <text
            x="204"
            y="96"
            textAnchor="middle"
            dominantBaseline="central"
            fill={secColor}
            fontSize="6.8"
            fontWeight="700"
            letterSpacing="1"
            fontFamily="'JetBrains Mono', ui-monospace, monospace"
          >
            {is24Hour ? '24H-SYS' : `${ampm || '12H'}`}
          </text>
          <text
            x="96"
            y="204"
            textAnchor="middle"
            dominantBaseline="central"
            fill={subtleInk}
            fontSize="6.8"
            fontWeight="700"
            letterSpacing="0.8"
            fontFamily="'JetBrains Mono', ui-monospace, monospace"
          >
            DAY {dayProgress}%
          </text>
          <text
            x="204"
            y="204"
            textAnchor="middle"
            dominantBaseline="central"
            fill={numColor}
            fillOpacity="0.82"
            fontSize="6.8"
            fontWeight="700"
            letterSpacing="0.8"
            fontFamily="'JetBrains Mono', ui-monospace, monospace"
          >
            {showDate ? `${monthShort} ${dayStr}` : 'ONLINE'}
          </text>
        </g>
      )}

      {/* STYLE 8: CALIFORNIA FIELD */}
      {styleId === 'california' && (
        <g>
          <circle cx="150" cy="150" r="137" fill="none" stroke={hairline} strokeWidth="1" />
          <circle cx="150" cy="150" r="131" fill="none" stroke={hairline} strokeWidth="0.9" />
          <circle cx="150" cy="150" r="123" fill="none" stroke={hairline} strokeWidth="0.9" />

          {[...Array(60)].map((_, i) => (
            <line
              key={i}
              x1="150"
              y1="19"
              x2="150"
              y2="27"
              stroke={i % 5 === 0 ? majorTick : minorTick}
              strokeWidth={i % 5 === 0 ? '2' : '0.9'}
              transform={`rotate(${i * 6} 150 150)`}
            />
          ))}

          {/* Luminous Perimeter Pips at Every Hour */}
          {[...Array(12)].map((_, idx) => {
            const rad = ((idx * 30 - 90) * Math.PI) / 180;
            return (
              <circle
                key={idx}
                cx={150 + 118 * Math.cos(rad)}
                cy={150 + 118 * Math.sin(rad)}
                r={idx === 0 ? '2.5' : '1.7'}
                fill={idx % 3 === 0 ? secColor : borderAccent}
              />
            );
          })}

          {/* 12 o'clock Inverted Explorer Triangle */}
          <polygon points="150,60 141.5,42 158.5,42" fill={majorTick} stroke={borderAccent} strokeWidth="1.1" />

          {/* Upper Semicircle Roman Numerals: I, II, X, XI */}
          {[
            { idx: 1, text: 'I' },
            { idx: 2, text: 'II' },
            { idx: 10, text: 'X' },
            { idx: 11, text: 'XI' },
          ].map(({ idx, text }) => {
            const rad = ((idx * 30 - 90) * Math.PI) / 180;
            const r = 98;
            return (
              <text
                key={text}
                x={150 + r * Math.cos(rad)}
                y={150 + r * Math.sin(rad)}
                textAnchor="middle"
                dominantBaseline="central"
                fill={numColor}
                fontSize={14.5 * fontMeta.scale}
                fontWeight={fontMeta.fontWeight}
                fontFamily={fontMeta.fontFamily}
              >
                {text}
              </text>
            );
          })}

          {/* Cardinal 6 and 9 Horizontal / Vertical Explorer Batons */}
          <rect x="147.2" y="236" width="5.6" height="16" rx="2" fill={majorTick} stroke={borderAccent} strokeWidth="0.9" />
          <rect x="48" y="147.2" width="16" height="5.6" rx="2" fill={majorTick} stroke={borderAccent} strokeWidth="0.9" />

          {/* Cardinal 3: Vintage Framed Date Aperture or Horizontal Baton */}
          {showDate ? (
            <g>
              <rect
                x="228"
                y="141"
                width="27"
                height="18"
                rx="3"
                fill={recessedBg}
                stroke={borderAccent}
                strokeWidth="1.2"
                strokeOpacity="0.75"
              />
              <text
                x="241.5"
                y="150"
                textAnchor="middle"
                dominantBaseline="central"
                fill={numColor}
                fontSize="10.2"
                fontWeight="700"
                fontFamily="'JetBrains Mono', ui-monospace, monospace"
              >
                {dayStr}
              </text>
            </g>
          ) : (
            <rect x="236" y="147.2" width="16" height="5.6" rx="2" fill={majorTick} stroke={borderAccent} strokeWidth="0.9" />
          )}

          {/* Lower Semicircle Arabic Numerals: 4, 5, 7, 8 */}
          {[4, 5, 7, 8].map((num) => {
            const rad = ((num * 30 - 90) * Math.PI) / 180;
            const r = 98;
            return (
              <text
                key={num}
                x={150 + r * Math.cos(rad)}
                y={150 + r * Math.sin(rad)}
                textAnchor="middle"
                dominantBaseline="central"
                fill={numColor}
                fontSize={14.5 * fontMeta.scale}
                fontWeight={fontMeta.fontWeight}
                fontFamily={fontMeta.fontFamily}
              >
                {num}
              </text>
            );
          })}

          <text
            x="150"
            y="84"
            textAnchor="middle"
            dominantBaseline="central"
            fill={subtleInk}
            fontSize="6.4"
            fontWeight="700"
            letterSpacing="2.2"
            fontFamily="system-ui, sans-serif"
          >
            CALIFORNIA FIELD
          </text>
          <text
            x="150"
            y="212"
            textAnchor="middle"
            dominantBaseline="central"
            fill={secColor}
            fillOpacity="0.9"
            fontSize="6.4"
            fontWeight="700"
            letterSpacing="1.8"
            fontFamily="'JetBrains Mono', ui-monospace, monospace"
          >
            {showDate ? `${weekdayShort} • ${monthShort}` : 'EXPLORER'}
          </text>
        </g>
      )}

      {/* STYLE 9: TOURBILLON (OPEN-HEART SKELETON ESCAPEMENT) */}
      {styleId === 'tourbillon' && (
        <g>
          {/* Outer Satin Track Rings */}
          <circle cx="150" cy="150" r="137" fill="none" stroke={borderAccent} strokeWidth="1.2" strokeOpacity="0.45" />
          <circle cx="150" cy="150" r="130" fill="none" stroke={hairline} strokeWidth="0.9" />

          {/* Exposed Corner Movement Screws on Chapter Ring */}
          {[45, 135, 225, 315].map((deg) => (
            <g key={deg} transform={`rotate(${deg} 150 150)`}>
              <circle cx="150" cy="17" r="2.7" fill={recessedBg} stroke={borderAccent} strokeWidth="0.9" strokeOpacity="0.8" />
              <line x1="148.4" y1="17" x2="151.6" y2="17" stroke={borderAccent} strokeWidth="0.8" />
            </g>
          ))}

          {/* 60 Perimeter Minute Graduations */}
          {[...Array(60)].map((_, i) => (
            <line
              key={i}
              x1="150"
              y1="20"
              x2="150"
              y2={i % 5 === 0 ? '28.5' : '24.5'}
              stroke={i % 5 === 0 ? majorTick : minorTick}
              strokeWidth={i % 5 === 0 ? '1.8' : '0.8'}
              transform={`rotate(${i * 6} 150 150)`}
            />
          ))}

          {/* Applied Beveled Baton Indices (Skip 6 o'clock for Open-Heart Aperture) */}
          {[1, 2, 3, 4, 5, 7, 8, 9, 10, 11].map((idx) => (
            <rect
              key={idx}
              x="148.2"
              y="32"
              width="3.6"
              height="14"
              rx="1.2"
              fill={majorTick}
              stroke={borderAccent}
              strokeWidth="0.6"
              transform={`rotate(${idx * 30} 150 150)`}
            />
          ))}
          {/* Dual 12 o'clock Twin Faceted Batons */}
          <rect x="145.6" y="31" width="3.3" height="16" rx="1" fill={secColor} />
          <rect x="151.1" y="31" width="3.3" height="16" rx="1" fill={secColor} />

          {/* Upper Skeletonized Bridge Plate with Cotes de Geneve Stripes */}
          <g clipPath={`url(#${uid}-geneva-clip)`}>
            <circle cx="150" cy="150" r="70" fill={recessedBg} />
            {[-64, -52, -40, -28, -16, -4, 8, 20, 32, 44, 56].map((xOff) => (
              <line
                key={xOff}
                x1={150 + xOff}
                y1="78"
                x2={150 + xOff}
                y2="152"
                stroke={majorTick}
                strokeWidth="5"
                strokeOpacity={isLight ? '0.07' : '0.065'}
              />
            ))}
          </g>
          <path
            d="M 80 150 A 70 70 0 0 1 220 150"
            fill="none"
            stroke={borderAccent}
            strokeWidth="1.2"
            strokeOpacity="0.55"
          />

          {/* Twin Exposed Mainspring Gear Drums */}
          {[116, 184].map((gx) => (
            <g key={gx} opacity="0.88">
              <circle cx={gx} cy="112" r="19" fill={dialBase} fillOpacity="0.55" stroke={borderAccent} strokeWidth="1.2" strokeOpacity="0.7" />
              <circle cx={gx} cy="112" r="15" fill="none" stroke={majorTick} strokeWidth="1.2" strokeDasharray="3 2.5" strokeOpacity="0.5" />
              {[0, 60, 120].map((sp) => (
                <line
                  key={sp}
                  x1={gx}
                  y1="97"
                  x2={gx}
                  y2="127"
                  stroke={hairline}
                  strokeWidth="1.5"
                  transform={`rotate(${sp} ${gx} 112)`}
                />
              ))}
              <circle cx={gx} cy="112" r="4" fill={borderAccent} fillOpacity="0.8" />
              <circle cx={gx} cy="112" r="1.8" fill={secColor} />
            </g>
          ))}

          {/* Top Jewel Bearing & Heritage Signature */}
          <circle cx="150" cy="79" r="3.4" fill={secColor} stroke={borderAccent} strokeWidth="0.9" />
          <circle cx="150" cy="79" r="1.3" fill="#ffffff" fillOpacity="0.7" />
          <text
            x="150"
            y="60"
            textAnchor="middle"
            dominantBaseline="central"
            fill={subtleInk}
            fontSize="6.4"
            fontWeight="800"
            letterSpacing="2.4"
            fontFamily="system-ui, sans-serif"
          >
            TOURBILLON
          </text>

          {/* 6 o'clock Open-Heart Tourbillon Chamber Frame */}
          <circle cx="150" cy="198" r="33" fill={isLight ? '#1e293b' : '#050811'} stroke={borderAccent} strokeWidth="2.2" strokeOpacity="0.85" />
          <circle cx="150" cy="198" r="28" fill="none" stroke={hairline} strokeWidth="0.9" strokeDasharray="2 3" />
          {/* Horizontal Twin-Screw Balance Bridge */}
          <path d="M 113 198 Q 150 202 187 198" fill="none" stroke={borderAccent} strokeWidth="3.2" strokeOpacity="0.8" strokeLinecap="round" />
          <circle cx="116" cy="198" r="2.2" fill={majorTick} />
          <circle cx="184" cy="198" r="2.2" fill={majorTick} />

          {/* 3 o'clock Date Window */}
          {showDate && (
            <g>
              <rect
                x="218"
                y="141.5"
                width="27"
                height="17"
                rx="2.5"
                fill={recessedBg}
                stroke={borderAccent}
                strokeWidth="1.1"
                strokeOpacity="0.7"
              />
              <text
                x="231.5"
                y="150"
                textAnchor="middle"
                dominantBaseline="central"
                fill={numColor}
                fontSize="9.8"
                fontWeight="700"
                fontFamily="'JetBrains Mono', ui-monospace, monospace"
              >
                {dayStr}
              </text>
            </g>
          )}

          <text
            x="150"
            y="244"
            textAnchor="middle"
            dominantBaseline="central"
            fill={subtleInk}
            fontSize="5.8"
            fontWeight="700"
            letterSpacing="1.8"
            fontFamily="'JetBrains Mono', ui-monospace, monospace"
          >
            CAL. VT-60S
          </text>
        </g>
      )}

      {/* STYLE 10: CELESTIAL MOONPHASE */}
      {styleId === 'celestial' && (() => {
        const moonCx = 150;
        const moonCy = 188;
        const moonR = 16;
        const theta = lunarPhase * 2 * Math.PI;
        const rx = Math.max(0.15, Math.abs(Math.cos(theta)) * moonR);
        const isWaxing = lunarPhase < 0.5;
        const outerSweep = isWaxing ? 1 : 0;
        const innerSweep = isWaxing
          ? (lunarPhase < 0.25 ? 0 : 1)
          : (lunarPhase < 0.75 ? 0 : 1);
        const moonLitPath = `M ${moonCx} ${moonCy - moonR} A ${moonR} ${moonR} 0 0 ${outerSweep} ${moonCx} ${moonCy + moonR} A ${rx.toFixed(2)} ${moonR} 0 0 ${innerSweep} ${moonCx} ${moonCy - moonR} Z`;
        const illumPct = Math.round(((1 - Math.cos(theta)) / 2) * 100);

        return (
          <g>
            {/* Outer Precision Minute Chapter Track */}
            <circle cx="150" cy="150" r="137" fill="none" stroke={borderAccent} strokeWidth="1" strokeOpacity="0.45" />
            <circle cx="150" cy="150" r="131" fill="none" stroke={hairline} strokeWidth="0.9" />
            {[...Array(60)].map((_, i) => (
              <line
                key={i}
                x1="150"
                y1="19"
                x2="150"
                y2={i % 5 === 0 ? '26.5' : '22.5'}
                stroke={i % 5 === 0 ? majorTick : minorTick}
                strokeWidth={i % 5 === 0 ? '1.6' : '0.8'}
                transform={`rotate(${i * 6} 150 150)`}
              />
            ))}

            {/* Inner Celestial Sky Ecliptic Rings */}
            <circle cx="150" cy="150" r="102" fill="none" stroke={borderAccent} strokeWidth="0.9" strokeOpacity="0.35" strokeDasharray="3 4" />
            <circle cx="150" cy="150" r="95" fill="none" stroke={hairline} strokeWidth="0.8" />

            {/* Applied Faceted Spear Hour Indices (12 is Celestial Star Emblem) */}
            {[...Array(12)].map((_, idx) => (
              <g key={idx} transform={`rotate(${idx * 30} 150 150)`}>
                {idx === 0 ? (
                  <polygon points="150,48 145.8,31.5 154.2,31.5" fill={secColor} stroke={borderAccent} strokeWidth="0.7" />
                ) : (
                  <polygon points="150,46 147.6,33 152.4,33" fill={idx % 3 === 0 ? borderAccent : majorTick} />
                )}
              </g>
            ))}

            {/* Seeded Celestial Starlight Coordinates around Upper Hemisphere */}
            {[
              { x: 96, y: 108, s: 2.2 },
              { x: 112, y: 84, s: 1.5 },
              { x: 188, y: 84, s: 1.6 },
              { x: 204, y: 108, s: 2.1 },
              { x: 84, y: 136, s: 1.3 },
              { x: 216, y: 136, s: 1.4 },
            ].map((st, idx) => (
              <path
                key={idx}
                d={`M ${st.x} ${st.y - st.s} L ${st.x + st.s * 0.32} ${st.y - st.s * 0.32} L ${st.x + st.s} ${st.y} L ${st.x + st.s * 0.32} ${st.y + st.s * 0.32} L ${st.x} ${st.y + st.s} L ${st.x - st.s * 0.32} ${st.y + st.s * 0.32} L ${st.x - st.s} ${st.y} L ${st.x - st.s * 0.32} ${st.y - st.s * 0.32} Z`}
                fill={borderAccent}
                fillOpacity="0.65"
              />
            ))}

            {/* Upper Constellation Connector Hairline */}
            <polyline
              points="96,108 112,84 150,74 188,84 204,108"
              fill="none"
              stroke={borderAccent}
              strokeWidth="0.6"
              strokeOpacity="0.25"
              strokeDasharray="2 3"
            />

            <text
              x="150"
              y="66"
              textAnchor="middle"
              dominantBaseline="central"
              fill={subtleInk}
              fontSize="6"
              fontWeight="700"
              letterSpacing="2.4"
              fontFamily="Georgia, serif"
            >
              CELESTIAL
            </text>

            {/* Date Pill beneath 12 o'clock */}
            {showDate && (
              <g>
                <rect
                  x="126"
                  y="78"
                  width="48"
                  height="15"
                  rx="7.5"
                  fill={recessedBg}
                  stroke={borderAccent}
                  strokeWidth="0.9"
                  strokeOpacity="0.55"
                />
                <text
                  x="150"
                  y="85.5"
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill={numColor}
                  fontSize="7.4"
                  fontWeight="700"
                  letterSpacing="0.8"
                  fontFamily="'JetBrains Mono', ui-monospace, monospace"
                >
                  {monthShort} {dayStr}
                </text>
              </g>
            )}

            {/* Iconic Cloud-Shoulder Astronomical Moonphase Aperture */}
            <g clipPath={`url(#${uid}-moon-clip)`}>
              <rect x="106" y="158" width="88" height="52" fill="#070d1e" />
              <circle cx="126" cy="176" r="0.85" fill="#ffffff" fillOpacity="0.75" />
              <circle cx="174" cy="176" r="0.85" fill="#ffffff" fillOpacity="0.75" />
              <circle cx="135" cy="169" r="0.6" fill="#fde68a" fillOpacity="0.8" />
              <circle cx="166" cy="168" r="0.7" fill="#fde68a" fillOpacity="0.8" />
              <circle cx="119" cy="190" r="0.65" fill="#ffffff" fillOpacity="0.6" />
              <circle cx="180" cy="189" r="0.65" fill="#ffffff" fillOpacity="0.6" />

              {/* Unlit Lunar Shadow Disc */}
              <circle cx={moonCx} cy={moonCy} r={moonR} fill="#16213e" />
              {/* Illuminated Phase Shape */}
              {illumPct > 1 && (
                <path d={moonLitPath} fill={`url(#${uid}-moon-glow)`} />
              )}
              <circle cx={moonCx} cy={moonCy} r={moonR} fill="none" stroke="#ffffff" strokeOpacity="0.14" strokeWidth="0.6" />
            </g>
            {/* Polished Aperture Rim Outline */}
            <path
              d="M 110 202 A 40 40 0 0 1 190 202 Q 170 191 160 198 A 10.5 10.5 0 0 1 140 198 Q 130 191 110 202 Z"
              fill="none"
              stroke={borderAccent}
              strokeWidth="1.5"
              strokeOpacity="0.85"
            />
            <text
              x="150"
              y="222"
              textAnchor="middle"
              dominantBaseline="central"
              fill={subtleInk}
              fontSize="6"
              fontWeight="700"
              letterSpacing="1.6"
              fontFamily="'JetBrains Mono', ui-monospace, monospace"
            >
              LUNA {illumPct}%
            </text>
          </g>
        );
      })()}

      {/* STYLE 11: CHRONOGRAPH (TRI-COMPAX TACHYMETER) */}
      {styleId === 'chronograph' && (
        <g>
          {/* Outer Anodized Motorsport Tachymeter Bezel */}
          <circle cx="150" cy="150" r="142.5" fill={diverBezelBg} />
          <circle cx="150" cy="150" r="122" fill={dialBase} stroke={borderAccent} strokeWidth="1.6" strokeOpacity="0.7" />
          <circle cx="150" cy="150" r="122" fill={`url(#${uid}-dial-depth)`} pointerEvents="none" />

          {/* Authentic Logarithmic Tachymeter Speed Scale */}
          {[
            { label: '60', angle: 0 },
            { label: 'TACHY', angle: 24, isTag: true },
            { label: '500', angle: 43.2 },
            { label: '400', angle: 54 },
            { label: '300', angle: 72 },
            { label: '240', angle: 90 },
            { label: '200', angle: 108 },
            { label: '160', angle: 135 },
            { label: '140', angle: 154.3 },
            { label: '120', angle: 180 },
            { label: '100', angle: 216 },
            { label: '90', angle: 240 },
            { label: '80', angle: 270 },
            { label: '70', angle: 308.6 },
            { label: '65', angle: 332.3 },
          ].map((item) => {
            const flipBottom = item.angle >= 100 && item.angle <= 260;
            return (
              <g key={item.label} transform={`rotate(${item.angle} 150 150)`}>
                {!item.isTag && (
                  <circle cx="150" cy="126.2" r="1.2" fill={item.angle === 0 ? secColor : diverBezelInk} fillOpacity="0.9" />
                )}
                <text
                  x="150"
                  y="17.8"
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill={item.isTag ? secColor : diverBezelInk}
                  fontSize={item.isTag ? '5.4' : '7.1'}
                  fontWeight="800"
                  letterSpacing={item.isTag ? '0.9' : '0.2'}
                  fontFamily="'JetBrains Mono', ui-monospace, monospace"
                  transform={flipBottom ? 'rotate(180 150 17.8)' : undefined}
                >
                  {item.label}
                </text>
              </g>
            );
          })}

          {/* Inner 1/5th-Second Chronograph Track */}
          {[...Array(60)].map((_, i) => (
            <line
              key={i}
              x1="150"
              y1="29.5"
              x2="150"
              y2={i % 5 === 0 ? '36.5' : '33'}
              stroke={i % 5 === 0 ? majorTick : minorTick}
              strokeWidth={i % 5 === 0 ? '1.8' : '0.8'}
              transform={`rotate(${i * 6} 150 150)`}
            />
          ))}

          {/* Applied Racing Lume Indices at Non-Sub-Dial Hours */}
          {[0, 1, 2, 4, 5, 7, 8, 10, 11].map((idx) => (
            <g key={idx} transform={`rotate(${idx * 30} 150 150)`}>
              {idx === 0 ? (
                <polygon points="150,53 144,39 156,39" fill={secColor} stroke={borderAccent} strokeWidth="0.6" />
              ) : (
                <rect x="148" y="38.5" width="4" height="10" rx="1.2" fill={majorTick} stroke={borderAccent} strokeWidth="0.5" />
              )}
            </g>
          ))}

          {/* Tri-Compax Sub-Dials: 9h (60 SEC), 3h (24H), 6h (60 MIN) */}
          {[
            { cx: 102, cy: 150, tag: 'SEC', topLabel: '60' },
            { cx: 198, cy: 150, tag: '24H', topLabel: '24' },
            { cx: 150, cy: 198, tag: 'MIN', topLabel: '60' },
          ].map((sd) => (
            <g key={sd.tag}>
              <circle cx={sd.cx} cy={sd.cy} r="23.5" fill={recessedBg} stroke={borderAccent} strokeWidth="1.2" strokeOpacity="0.6" />
              <circle cx={sd.cx} cy={sd.cy} r="19" fill="none" stroke={hairline} strokeWidth="0.8" />
              {[...Array(12)].map((_, t) => (
                <line
                  key={t}
                  x1={sd.cx}
                  y1={sd.cy - 22.5}
                  x2={sd.cx}
                  y2={t % 3 === 0 ? sd.cy - 18 : sd.cy - 20}
                  stroke={t % 3 === 0 ? majorTick : minorTick}
                  strokeWidth={t % 3 === 0 ? '1.3' : '0.7'}
                  transform={`rotate(${t * 30} ${sd.cx} ${sd.cy})`}
                />
              ))}
              <text
                x={sd.cx}
                y={sd.cy - 12.5}
                textAnchor="middle"
                dominantBaseline="central"
                fill={subtleInk}
                fontSize="5.2"
                fontWeight="800"
                fontFamily="'JetBrains Mono', ui-monospace, monospace"
              >
                {sd.topLabel}
              </text>
              <text
                x={sd.cx}
                y={sd.cy + 12}
                textAnchor="middle"
                dominantBaseline="central"
                fill={secColor}
                fontSize="5"
                fontWeight="800"
                letterSpacing="0.8"
                fontFamily="'JetBrains Mono', ui-monospace, monospace"
              >
                {sd.tag}
              </text>
            </g>
          ))}

          {/* Top Signature */}
          <text
            x="150"
            y="84"
            textAnchor="middle"
            dominantBaseline="central"
            fill={subtleInk}
            fontSize="6.2"
            fontWeight="800"
            letterSpacing="2"
            fontFamily="system-ui, sans-serif"
          >
            CHRONOGRAPH
          </text>

          {/* 4:30 Date Window when showDate is active */}
          {showDate && (
            <g>
              <rect
                x="185"
                y="188"
                width="24"
                height="16"
                rx="3"
                fill={recessedBg}
                stroke={borderAccent}
                strokeWidth="1.1"
                strokeOpacity="0.7"
              />
              <text
                x="197"
                y="196"
                textAnchor="middle"
                dominantBaseline="central"
                fill={numColor}
                fontSize="8.8"
                fontWeight="700"
                fontFamily="'JetBrains Mono', ui-monospace, monospace"
              >
                {dayStr}
              </text>
            </g>
          )}
        </g>
      )}

      {/* STYLE 12: ART DECO (1920s METROPOLIS SECTOR) */}
      {styleId === 'artdeco' && (
        <g>
          {/* Stepped Architectural Sector Rings */}
          <circle cx="150" cy="150" r="137" fill="none" stroke={borderAccent} strokeWidth="2.2" strokeOpacity="0.72" />
          <circle cx="150" cy="150" r="130" fill="none" stroke={hairline} strokeWidth="0.9" />
          <circle cx="150" cy="150" r="92" fill="none" stroke={borderAccent} strokeWidth="1.2" strokeOpacity="0.55" />
          <circle cx="150" cy="150" r="56" fill="none" stroke={borderAccent} strokeWidth="1" strokeOpacity="0.4" />

          {/* Sunburst Art Deco Fan Rays */}
          <g opacity={isLight ? '0.11' : '0.095'}>
            {[...Array(24)].map((_, i) => (
              <line
                key={i}
                x1="150"
                y1="56"
                x2="150"
                y2="92"
                stroke={borderAccent}
                strokeWidth="1.3"
                transform={`rotate(${i * 15} 150 150)`}
              />
            ))}
          </g>

          {/* Diagonal Art Deco Corner Frame Motif */}
          <rect
            x="108"
            y="108"
            width="84"
            height="84"
            fill="none"
            stroke={hairline}
            strokeWidth="0.9"
            transform="rotate(45 150 150)"
          />

          {/* 60 Crisp Geometric Ticks */}
          {[...Array(60)].map((_, i) => (
            <line
              key={i}
              x1="150"
              y1="21"
              x2="150"
              y2={i % 5 === 0 ? '28' : '24.5'}
              stroke={i % 5 === 0 ? borderAccent : minorTick}
              strokeWidth={i % 5 === 0 ? '1.6' : '0.8'}
              transform={`rotate(${i * 6} 150 150)`}
            />
          ))}

          {/* Elongated Tapered Chevron Baguette Markers for Intermediate Hours */}
          {[1, 2, 4, 5, 7, 8, 10, 11].map((idx) => (
            <polygon
              key={idx}
              points="150,51 146.5,33 153.5,33"
              fill={idx % 2 === 1 ? majorTick : borderAccent}
              fillOpacity={idx % 2 === 1 ? '0.88' : '0.75'}
              transform={`rotate(${idx * 30} 150 150)`}
            />
          ))}

          {/* Bold Architectural Cardinal Pylon Numerals */}
          {[
            { label: '12', x: 150, y: 42 },
            { label: '3', x: 256, y: 150 },
            { label: '6', x: 150, y: 256 },
            { label: '9', x: 44, y: 150 },
          ].map((item) => (
            <g key={item.label}>
              <polygon
                points={`${item.x},${item.y - 12} ${item.x + 12},${item.y} ${item.x},${item.y + 12} ${item.x - 12},${item.y}`}
                fill="none"
                stroke={borderAccent}
                strokeWidth="0.8"
                strokeOpacity="0.45"
              />
              <text
                x={item.x}
                y={item.y}
                textAnchor="middle"
                dominantBaseline="central"
                fill={item.label === '12' ? secColor : numColor}
                fontSize={16 * fontMeta.scale}
                fontWeight="800"
                fontFamily="Georgia, serif"
              >
                {item.label}
              </text>
            </g>
          ))}

          <text
            x="150"
            y="84"
            textAnchor="middle"
            dominantBaseline="central"
            fill={subtleInk}
            fontSize="6"
            fontWeight="800"
            letterSpacing="3"
            fontFamily="Georgia, serif"
          >
            METROPOLIS
          </text>

          {showDate && (
            <g>
              <polygon
                points="126,214 132,206 168,206 174,214 168,222 132,222"
                fill={recessedBg}
                stroke={borderAccent}
                strokeWidth="1"
                strokeOpacity="0.68"
              />
              <text
                x="150"
                y="214"
                textAnchor="middle"
                dominantBaseline="central"
                fill={numColor}
                fontSize="8.4"
                fontWeight="700"
                letterSpacing="1"
                fontFamily="'JetBrains Mono', ui-monospace, monospace"
              >
                {weekdayShort} {dayStr}
              </text>
            </g>
          )}
        </g>
      )}

      {/* STYLE 13: ORBITAL HUD (PLANETARY RINGS) */}
      {styleId === 'orbital' && (
        <g>
          {/* Outer Azimuth Track Ring */}
          <circle cx="150" cy="150" r="137" fill="none" stroke={hairline} strokeWidth="0.9" />
          {[...Array(72)].map((_, i) => (
            <circle
              key={i}
              cx="150"
              cy="17"
              r={i % 6 === 0 ? '1.7' : '0.85'}
              fill={i % 18 === 0 ? secColor : i % 6 === 0 ? majorTick : minorTick}
              transform={`rotate(${i * 5} 150 150)`}
            />
          ))}

          {/* Three Concentric Orbital Tracks (Hours r=64, Minutes r=94, Seconds r=124) */}
          <circle cx="150" cy="150" r="124" fill="none" stroke={hairline} strokeWidth="4.5" />
          <circle cx="150" cy="150" r="94" fill="none" stroke={hairline} strokeWidth="4.5" />
          <circle cx="150" cy="150" r="64" fill="none" stroke={hairline} strokeWidth="4.5" />

          {/* Crosshair Axis Hairlines */}
          <line x1="20" y1="150" x2="280" y2="150" stroke={hairline} strokeWidth="0.7" strokeDasharray="3 5" />
          <line x1="150" y1="20" x2="150" y2="280" stroke={hairline} strokeWidth="0.7" strokeDasharray="3 5" />

          {/* Clean Telemetry Tags Inside Inner Orbit Hub */}
          <text
            x="150"
            y="108"
            textAnchor="middle"
            dominantBaseline="central"
            fill={subtleInk}
            fontSize="6"
            fontWeight="800"
            letterSpacing="2.2"
            fontFamily="'JetBrains Mono', ui-monospace, monospace"
          >
            ORBITAL
          </text>
          <text
            x="150"
            y="190"
            textAnchor="middle"
            dominantBaseline="central"
            fill={secColor}
            fontSize="6.4"
            fontWeight="700"
            letterSpacing="1.2"
            fontFamily="'JetBrains Mono', ui-monospace, monospace"
          >
            {showDate ? `${monthShort} ${dayStr}` : `DAY ${dayProgress}%`}
          </text>
        </g>
      )}

      {/* STYLE 14: KINTSUGI (ZEN HORIZON CERAMIC & GOLD) */}
      {styleId === 'kintsugi' && (
        <g>
          {/* Asymmetrical Enso Calligraphy Ring */}
          <circle
            cx="150"
            cy="150"
            r="116"
            fill="none"
            stroke={borderAccent}
            strokeWidth="2.2"
            strokeOpacity="0.34"
            strokeLinecap="round"
            strokeDasharray="610 140"
            transform="rotate(-118 150 150)"
          />

          {/* Metallic Kintsugi Fracture Seams Crossing the Ceramic Dial */}
          <path
            d="M 24 186 Q 74 176 116 156 T 150 150 Q 204 140 278 118"
            fill="none"
            stroke={borderAccent}
            strokeWidth="2.4"
            strokeOpacity="0.78"
            strokeLinecap="round"
          />
          <path
            d="M 24 186 Q 74 176 116 156 T 150 150 Q 204 140 278 118"
            fill="none"
            stroke="#ffffff"
            strokeWidth="0.7"
            strokeOpacity="0.45"
            strokeLinecap="round"
          />
          <path
            d="M 116 156 Q 108 192 86 244"
            fill="none"
            stroke={borderAccent}
            strokeWidth="1.5"
            strokeOpacity="0.58"
            strokeLinecap="round"
          />
          <path
            d="M 206 138 Q 222 104 218 58"
            fill="none"
            stroke={borderAccent}
            strokeWidth="1.2"
            strokeOpacity="0.45"
            strokeLinecap="round"
          />

          {/* Subtle Off-Center Zen Water Ripple Arcs */}
          <circle cx="150" cy="212" r="24" fill="none" stroke={hairline} strokeWidth="0.8" />
          <circle cx="150" cy="212" r="42" fill="none" stroke={hairline} strokeWidth="0.7" strokeOpacity="0.65" />

          {/* Minimalist Ceramic Rice-Grain Hour Markers */}
          {[...Array(12)].map((_, idx) => (
            <g key={idx} transform={`rotate(${idx * 30} 150 150)`}>
              {idx === 0 ? (
                <>
                  <rect x="146" y="24" width="3.2" height="14" rx="1.6" fill={secColor} />
                  <rect x="150.8" y="24" width="3.2" height="14" rx="1.6" fill={secColor} />
                </>
              ) : idx % 3 === 0 ? (
                <rect x="148" y="24" width="4" height="12" rx="2" fill={majorTick} />
              ) : (
                <circle cx="150" cy="29" r="2.1" fill={borderAccent} fillOpacity="0.78" />
              )}
            </g>
          ))}

          {showDate && (
            <text
              x="150"
              y="88"
              textAnchor="middle"
              dominantBaseline="central"
              fill={subtleInk}
              fontSize="7.8"
              fontWeight="600"
              letterSpacing="2"
              fontFamily="'JetBrains Mono', ui-monospace, monospace"
            >
              {weekdayShort} • {dayStr}
            </text>
          )}

          {/* Traditional Minimalist Hanko Stamp Seal at 6 o'clock */}
          <g>
            <rect
              x="141"
              y="204"
              width="18"
              height="18"
              rx="3"
              fill="none"
              stroke={secColor}
              strokeWidth="1.4"
              strokeOpacity="0.85"
            />
            <text
              x="150"
              y="213"
              textAnchor="middle"
              dominantBaseline="central"
              fill={secColor}
              fontSize="6.5"
              fontWeight="800"
              letterSpacing="0.8"
              fontFamily="'JetBrains Mono', ui-monospace, monospace"
            >
              ZEN
            </text>
          </g>
        </g>
      )}

      {/* STYLE 15: SOLAR SYSTEM ORRERY (Real-Time Heliocentric Planetarium) */}
      {styleId === 'orrery' && (
        <g>
          {/* Deep Midnight Sapphire Space Dome */}
          <circle cx="150" cy="150" r="141" fill={`url(#${uid}-space-dome)`} stroke={borderAccent} strokeWidth="2.4" strokeOpacity="0.65" />
          <circle cx="150" cy="150" r="130" fill="none" stroke="rgba(253,230,138,0.28)" strokeWidth="1" />
          <circle cx="150" cy="150" r="139" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="0.7" />

          {/* Outer Astronomical Degree & Ecliptic Bezel */}
          {[...Array(60)].map((_, i) => {
            const isHour = i % 5 === 0;
            const isQuad = i % 15 === 0;
            return (
              <line
                key={i}
                x1="150"
                y1={isQuad ? '10.5' : isHour ? '12' : '14'}
                x2="150"
                y2="19.5"
                stroke={isQuad ? '#fde68a' : isHour ? '#f8fafc' : 'rgba(226,232,240,0.34)'}
                strokeWidth={isQuad ? '2.2' : isHour ? '1.4' : '0.75'}
                strokeLinecap="round"
                transform={`rotate(${i * 6} 150 150)`}
              />
            );
          })}

          {/* 12 Faceted Gold Ecliptic Hour Diamonds */}
          {[...Array(12)].map((_, idx) => {
            const a = ((idx * 30 - 90) * Math.PI) / 180;
            const x = 150 + 134.5 * Math.cos(a);
            const y = 150 + 134.5 * Math.sin(a);
            const isCard = idx % 3 === 0;
            return isCard ? (
              <polygon
                key={idx}
                points={`${x},${y - 3.6} ${x + 2.8},${y} ${x},${y + 3.6} ${x - 2.8},${y}`}
                fill="#fde68a"
                stroke="#b45309"
                strokeWidth="0.5"
              />
            ) : (
              <circle key={idx} cx={x} cy={y} r="1.4" fill="rgba(248,250,252,0.75)" />
            );
          })}

          {/* Deep-Field Starry Background */}
          {DIAL_DEEP_STARS.map((s, idx) => (
            <circle key={idx} cx={s.x} cy={s.y} r={s.r} fill="#e0f2fe" fillOpacity={s.op * 0.85} />
          ))}

          {/* 6 Concentric Planetary Orbits + Main Asteroid Belt */}
          {[33, 47, 64, 80, 100, 118].map((r, idx) => (
            <circle
              key={r}
              cx="150"
              cy="150"
              r={r}
              fill="none"
              stroke={idx === 2 ? '#38bdf8' : '#fde68a'}
              strokeOpacity={idx === 2 ? '0.32' : '0.2'}
              strokeWidth={idx === 2 ? '0.95' : '0.75'}
              strokeDasharray={idx >= 4 ? '4 5' : undefined}
            />
          ))}
          <circle
            cx="150"
            cy="150"
            r="90"
            fill="none"
            stroke="rgba(226,232,240,0.34)"
            strokeWidth="2.2"
            strokeDasharray="1 5.5"
          />

          {/* Subtle Meridian Crosshairs */}
          <line x1="28" y1="150" x2="272" y2="150" stroke="rgba(255,255,255,0.06)" strokeWidth="0.7" />
          <line x1="150" y1="28" x2="150" y2="272" stroke="rgba(255,255,255,0.06)" strokeWidth="0.7" />

          {/* Micro Horology Signatures */}
          <text
            x="150"
            y="26.5"
            textAnchor="middle"
            dominantBaseline="central"
            fill="#fde68a"
            fillOpacity="0.82"
            fontSize="5.4"
            fontWeight="700"
            letterSpacing="2.2"
            fontFamily="'JetBrains Mono', ui-monospace, monospace"
          >
            SOLARIS ORRERY
          </text>
          {showDate && (
            <text
              x="150"
              y="273.5"
              textAnchor="middle"
              dominantBaseline="central"
              fill="#cbd5e1"
              fillOpacity="0.85"
              fontSize="5.8"
              fontWeight="700"
              letterSpacing="1.6"
              fontFamily="'JetBrains Mono', ui-monospace, monospace"
            >
              {monthShort} {dayStr} • J2000
            </text>
          )}
        </g>
      )}

      {/* STYLE 16: SPIRAL GALAXY (Barred Spiral Nebula & Compass Star Indices) */}
      {styleId === 'galaxy' && (
        <g>
          <circle cx="150" cy="150" r="141" fill={`url(#${uid}-space-dome)`} stroke={borderAccent} strokeWidth="2.2" strokeOpacity="0.65" />
          <circle cx="150" cy="150" r="130" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="0.9" />
          <circle cx="150" cy="150" r="138" fill="none" stroke={secColor} strokeOpacity="0.22" strokeWidth="0.8" strokeDasharray="3 6" />

          {/* 60 Fine Stardust Minute Ticks */}
          {[...Array(60)].map((_, i) => {
            const isHour = i % 5 === 0;
            return (
              <line
                key={i}
                x1="150"
                y1={isHour ? '11.5' : '14.5'}
                x2="150"
                y2="19.5"
                stroke={isHour ? '#ffffff' : 'rgba(226,232,240,0.34)'}
                strokeWidth={isHour ? '1.5' : '0.7'}
                strokeLinecap="round"
                transform={`rotate(${i * 6} 150 150)`}
              />
            );
          })}

          {/* 4-Point Cardinal Compass Stars at 12, 3, 6, 9 */}
          {[0, 90, 180, 270].map((deg) => {
            const rad = ((deg - 90) * Math.PI) / 180;
            const cx = 150 + 134 * Math.cos(rad);
            const cy = 150 + 134 * Math.sin(rad);
            const s = deg === 0 ? 5.2 : 4.1;
            return (
              <polygon
                key={deg}
                points={`${cx},${cy - s} ${cx + s * 0.28},${cy - s * 0.28} ${cx + s},${cy} ${cx + s * 0.28},${cy + s * 0.28} ${cx},${cy + s} ${cx - s * 0.28},${cy + s * 0.28} ${cx - s},${cy} ${cx - s * 0.28},${cy - s * 0.28}`}
                fill={deg === 0 ? secColor : '#f8fafc'}
              />
            );
          })}

          <text
            x="150"
            y="268"
            textAnchor="middle"
            dominantBaseline="central"
            fill="#e2e8f0"
            fillOpacity="0.72"
            fontSize="5.4"
            fontWeight="700"
            letterSpacing="2.4"
            fontFamily="'JetBrains Mono', ui-monospace, monospace"
          >
            {showDate ? `NGC-72 • ${monthShort} ${dayStr}` : 'SPIRAL GALAXY'}
          </text>
        </g>
      )}

      {/* STYLE 17: ASTROLABE (Planispheric Stereographic Projection Plate) */}
      {styleId === 'astrolabe' && (
        <g>
          {/* Outer Engraved Brass/Silver Mater Limb */}
          <circle
            cx="150"
            cy="150"
            r="141"
            fill={isLight ? '#f5efe0' : '#0b1020'}
            stroke={isLight ? '#92400e' : '#d4af37'}
            strokeWidth="2.8"
            strokeOpacity="0.72"
          />
          <circle cx="150" cy="150" r="137.5" fill="none" stroke={isLight ? 'rgba(146,64,14,0.35)' : 'rgba(212,175,55,0.4)'} strokeWidth="0.9" />
          <circle cx="150" cy="150" r="118.5" fill="none" stroke={isLight ? '#92400e' : '#d4af37'} strokeWidth="1.6" strokeOpacity="0.7" />
          <circle
            cx="150"
            cy="150"
            r="116.5"
            fill={isLight ? '#ebe1c8' : '#0f172a'}
            stroke={isLight ? 'rgba(146,64,14,0.28)' : 'rgba(212,175,55,0.28)'}
            strokeWidth="0.8"
          />

          {/* 72 Five-Degree Limb Graduations */}
          {[...Array(72)].map((_, i) => {
            const isMajor = i % 6 === 0;
            return (
              <line
                key={i}
                x1="150"
                y1="10.5"
                x2="150"
                y2={isMajor ? '17.5' : '14.5'}
                stroke={isLight ? '#78350f' : '#e2c275'}
                strokeOpacity={isMajor ? '0.88' : '0.4'}
                strokeWidth={isMajor ? '1.3' : '0.7'}
                transform={`rotate(${i * 5} 150 150)`}
              />
            );
          })}

          {/* 12 Classical Roman Numerals on the Mater Limb */}
          {['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'].map((rom, idx) => {
            const deg = idx * 30;
            const rad = ((deg - 90) * Math.PI) / 180;
            const x = 150 + 128 * Math.cos(rad);
            const y = 150 + 128 * Math.sin(rad);
            return (
              <text
                key={rom}
                x={x}
                y={y}
                textAnchor="middle"
                dominantBaseline="central"
                fill={isLight ? '#451a03' : '#f3d997'}
                fontSize={idx % 3 === 0 ? '9.8' : '8.2'}
                fontWeight="700"
                fontFamily="Georgia, 'Times New Roman', serif"
              >
                {rom}
              </text>
            );
          })}

          {/* Stereographic Tympan (Climate Plate: Tropics, Almucantars, Azimuths) */}
          <g clipPath={`url(#${uid}-astrolabe-clip)`}>
            {/* Capricorn, Equator & Cancer Circles */}
            <circle cx="150" cy="150" r="106" fill="none" stroke={isLight ? 'rgba(120,53,15,0.34)' : 'rgba(212,175,55,0.3)'} strokeWidth="0.9" />
            <circle cx="150" cy="150" r="76" fill="none" stroke={isLight ? 'rgba(120,53,15,0.48)' : 'rgba(212,175,55,0.45)'} strokeWidth="1.05" strokeDasharray="3 3" />
            <circle cx="150" cy="150" r="46" fill="none" stroke={isLight ? 'rgba(120,53,15,0.34)' : 'rgba(212,175,55,0.3)'} strokeWidth="0.85" />

            {/* Stereographic Almucantar Altitude Circles Centered Toward Zenith */}
            {[
              { cy: 108, r: 22 },
              { cy: 102, r: 40 },
              { cy: 94, r: 60 },
              { cy: 84, r: 82 },
              { cy: 70, r: 108 },
            ].map((alm, idx) => (
              <circle
                key={idx}
                cx="150"
                cy={alm.cy}
                r={alm.r}
                fill="none"
                stroke={isLight ? 'rgba(120,53,15,0.24)' : 'rgba(148,163,184,0.28)'}
                strokeWidth={idx === 4 ? '1.15' : '0.75'}
              />
            ))}

            {/* Curved Azimuth Meridian Arcs Converging at Zenith (150, 108) */}
            {[-95, -52, -24, 24, 52, 95].map((offset, idx) => (
              <path
                key={idx}
                d={`M 150 108 Q ${150 + offset} 175 ${150 + offset * 1.45} 266`}
                fill="none"
                stroke={isLight ? 'rgba(120,53,15,0.2)' : 'rgba(148,163,184,0.22)'}
                strokeWidth="0.7"
              />
            ))}

            {/* Prime Meridian & East-West Celestial Axes */}
            <line x1="150" y1="34" x2="150" y2="266" stroke={isLight ? 'rgba(120,53,15,0.34)' : 'rgba(212,175,55,0.32)'} strokeWidth="0.85" />
            <line x1="34" y1="150" x2="266" y2="150" stroke={isLight ? 'rgba(120,53,15,0.34)' : 'rgba(212,175,55,0.32)'} strokeWidth="0.85" />
          </g>

          {showDate && (
            <g>
              <rect
                x="122"
                y="224"
                width="56"
                height="15"
                rx="7.5"
                fill={isLight ? '#f5efe0' : '#0b1020'}
                stroke={isLight ? '#92400e' : '#d4af37'}
                strokeWidth="0.9"
                strokeOpacity="0.75"
              />
              <text
                x="150"
                y="231.5"
                textAnchor="middle"
                dominantBaseline="central"
                fill={isLight ? '#78350f' : '#f3d997'}
                fontSize="6.4"
                fontWeight="700"
                letterSpacing="1"
                fontFamily="Georgia, 'Times New Roman', serif"
              >
                {monthShort} {dayStr}
              </text>
            </g>
          )}
        </g>
      )}

      {/* STYLE 18: SINGULARITY (Relativistic Black Hole & Gravitational Lensing) */}
      {styleId === 'blackhole' && (
        <g>
          <circle cx="150" cy="150" r="141" fill="#020308" stroke={borderAccent} strokeWidth="2.2" strokeOpacity="0.6" />
          <circle cx="150" cy="150" r="131" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="0.8" />

          {/* Faint Background Gravitational-Well Coordinate Mesh */}
          {[70, 92, 114].map((r) => (
            <circle key={r} cx="150" cy="150" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="0.65" strokeDasharray="2 7" />
          ))}
          {DIAL_DEEP_STARS.slice(0, 34).map((s, idx) => (
            <circle key={idx} cx={s.x} cy={s.y} r={s.r * 0.85} fill="#e2e8f0" fillOpacity={s.op * 0.55} />
          ))}

          {/* Precision Telemetry Outer Chapter Ticks */}
          {[...Array(60)].map((_, i) => {
            const isHour = i % 5 === 0;
            const isQuad = i % 15 === 0;
            if (isQuad) return null;
            return (
              <line
                key={i}
                x1="150"
                y1={isHour ? '11.5' : '14.5'}
                x2="150"
                y2="19.5"
                stroke={isHour ? '#fde68a' : 'rgba(248,250,252,0.28)'}
                strokeWidth={isHour ? '1.6' : '0.7'}
                strokeLinecap="round"
                transform={`rotate(${i * 6} 150 150)`}
              />
            );
          })}

          {/* Bold Telemetry Cardinal Markers 00 / 03 / 06 / 09 */}
          {[
            { label: '12', x: 150, y: 18 },
            { label: '03', x: 282, y: 150 },
            { label: '06', x: 150, y: 282 },
            { label: '09', x: 18, y: 150 },
          ].map((m) => (
            <text
              key={m.label}
              x={m.x}
              y={m.y}
              textAnchor="middle"
              dominantBaseline="central"
              fill="#fffbeb"
              fontSize="9.5"
              fontWeight="800"
              letterSpacing="0.8"
              fontFamily="'JetBrains Mono', ui-monospace, monospace"
            >
              {m.label}
            </text>
          ))}

          <text
            x="150"
            y="264"
            textAnchor="middle"
            dominantBaseline="central"
            fill="#fb923c"
            fillOpacity="0.78"
            fontSize="5.4"
            fontWeight="700"
            letterSpacing="2.2"
            fontFamily="'JetBrains Mono', ui-monospace, monospace"
          >
            {showDate ? `SINGULARITY • ${monthShort} ${dayStr}` : 'EVENT HORIZON'}
          </text>
        </g>
      )}

      {/* STYLE 19: AUTOMATON (Openworked Skeleton Mechanical Caliber) */}
      {styleId === 'gears' && (
        <g>
          {/* Outer Satin Metallic Chapter Bezel */}
          <circle
            cx="150"
            cy="150"
            r="141"
            fill={isLight ? '#e2e8f0' : '#0f172a'}
            stroke={borderAccent}
            strokeWidth="2.8"
            strokeOpacity="0.7"
          />
          <circle cx="150" cy="150" r="137" fill="none" stroke={hairline} strokeWidth="0.9" />

          {/* Recessed Dark Openworked Movement Cavity */}
          <circle
            cx="150"
            cy="150"
            r="116"
            fill={isLight ? '#141c2c' : '#070b14'}
            stroke={borderAccent}
            strokeWidth="1.6"
            strokeOpacity="0.6"
          />

          {/* Subtle Geneva Stripes on the Deep Mainplate */}
          <g clipPath={`url(#${uid}-gears-clip)`} opacity="0.24">
            {[...Array(11)].map((_, idx) => (
              <rect
                key={idx}
                x={36 + idx * 21}
                y="32"
                width="10"
                height="236"
                fill="rgba(255,255,255,0.12)"
              />
            ))}
          </g>

          {/* Engraved Caliber Signature */}
          <text
            x="150"
            y="53"
            textAnchor="middle"
            dominantBaseline="central"
            fill="rgba(226,232,240,0.45)"
            fontSize="5.3"
            fontWeight="700"
            letterSpacing="2"
            fontFamily="'JetBrains Mono', ui-monospace, monospace"
          >
            CAL. VX-05 • 24 JEWELS
          </text>

          {/* 60 Precision Chapter Ring Ticks */}
          {[...Array(60)].map((_, i) => {
            const isHour = i % 5 === 0;
            const isQuad = i % 15 === 0;
            if (isQuad) return null;
            return (
              <line
                key={i}
                x1="150"
                y1={isHour ? '14' : '16.5'}
                x2="150"
                y2={isHour ? '27' : '22.5'}
                stroke={isHour ? majorTick : minorTick}
                strokeWidth={isHour ? '2.4' : '0.85'}
                strokeLinecap="round"
                transform={`rotate(${i * 6} 150 150)`}
              />
            );
          })}

          {/* Crisp Metallic Cardinal Numerals 60 / 15 / 30 / 45 */}
          {[
            { txt: '60', x: 150, y: 21 },
            { txt: '15', x: 279, y: 150 },
            { txt: '30', x: 150, y: 279 },
            { txt: '45', x: 21, y: 150 },
          ].map((c) => (
            <text
              key={c.txt}
              x={c.x}
              y={c.y}
              textAnchor="middle"
              dominantBaseline="central"
              fill={c.txt === '60' ? secColor : numColor}
              fontSize="10.2"
              fontWeight="800"
              fontFamily="'JetBrains Mono', ui-monospace, monospace"
            >
              {c.txt}
            </text>
          ))}

          {/* Four Chamfered Bezel Screws */}
          {[45, 135, 225, 315].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const sx = 150 + 128 * Math.cos(rad);
            const sy = 150 + 128 * Math.sin(rad);
            return (
              <g key={deg}>
                <circle cx={sx} cy={sy} r="2.7" fill="#38bdf8" fillOpacity="0.85" stroke="#0f172a" strokeWidth="0.6" />
                <line x1={sx - 2} y1={sy - 1} x2={sx + 2} y2={sy + 1} stroke="#0f172a" strokeWidth="0.7" />
              </g>
            );
          })}

          {showDate && (
            <g>
              <rect x="64" y="142" width="32" height="16" rx="3" fill="rgba(2,6,23,0.88)" stroke="#d4af37" strokeWidth="0.9" />
              <text
                x="80"
                y="150"
                textAnchor="middle"
                dominantBaseline="central"
                fill="#fef08a"
                fontSize="8.2"
                fontWeight="800"
                fontFamily="'JetBrains Mono', ui-monospace, monospace"
              >
                {dayStr}
              </text>
            </g>
          )}
        </g>
      )}

      {/* STYLE 20: SYNTHWAVE (Retrofuturistic Sliced Sunset & 3D Laser Grid) */}
      {styleId === 'cyberwave' && (
        <g>
          {/* Outer Neon-Chrome Bezel */}
          <circle cx="150" cy="150" r="141" fill="#090418" stroke="#f472b6" strokeWidth="2.6" strokeOpacity="0.82" />
          <circle cx="150" cy="150" r="131" fill="none" stroke="#22d3ee" strokeWidth="1.2" strokeOpacity="0.75" />

          {/* Clipped Synthwave Panorama Inside r=130 */}
          <g clipPath={`url(#${uid}-dome-clip)`}>
            {/* Twilight Outrun Sky */}
            <rect x="18" y="18" width="264" height="146" fill={`url(#${uid}-synth-sky)`} />
            {/* Deep Neon Grid Floor */}
            <rect x="18" y="164" width="264" height="120" fill="#12052b" />

            {/* Retro Sky Stars */}
            {DIAL_DEEP_STARS.filter((s) => s.y < 146).map((s, idx) => (
              <circle key={idx} cx={s.x} cy={s.y} r={s.r} fill={idx % 3 === 0 ? '#67e8f9' : '#ffffff'} fillOpacity={s.op * 0.85} />
            ))}

            {/* Iconic Sliced Outrun Sunset */}
            <g clipPath={`url(#${uid}-synth-sun-clip)`}>
              <circle cx="150" cy="130" r="52" fill={`url(#${uid}-synth-sun)`} />
              {/* Horizontal Retrowave Scan Cutouts */}
              <rect x="94" y="132" width="112" height="2.4" fill="#2b0b52" />
              <rect x="94" y="139" width="112" height="3.2" fill="#3a0d63" />
              <rect x="94" y="147" width="112" height="4.2" fill="#4c1073" />
              <rect x="94" y="156" width="112" height="5.4" fill="#5e137e" />
            </g>

            {/* Twin Silhouetted Neon Wireframe Mountain Peaks Along Horizon */}
            <polygon
              points="18,164 52,130 78,148 106,120 132,164"
              fill="#0d0420"
              stroke="#22d3ee"
              strokeWidth="1.35"
              strokeLinejoin="round"
            />
            <polyline points="52,130 62,164 78,148 94,164 106,120 112,164" fill="none" stroke="#22d3ee" strokeOpacity="0.38" strokeWidth="0.8" />

            <polygon
              points="168,164 198,124 224,146 250,128 282,164"
              fill="#0d0420"
              stroke="#f472b6"
              strokeWidth="1.35"
              strokeLinejoin="round"
            />
            <polyline points="198,124 206,164 224,146 238,164 250,128 256,164" fill="none" stroke="#f472b6" strokeOpacity="0.4" strokeWidth="0.8" />

            {/* Neon Horizon Laser Line */}
            <line x1="18" y1="164" x2="282" y2="164" stroke="#f472b6" strokeWidth="2.2" />
            <line x1="18" y1="164" x2="282" y2="164" stroke="#ffffff" strokeWidth="0.8" strokeOpacity="0.8" />

            {/* 3D Perspective Vanishing Rays Across Ground Plane */}
            {[-210, -145, -95, -55, -24, 0, 24, 55, 95, 145, 210].map((dx, idx) => (
              <line
                key={idx}
                x1="150"
                y1="164"
                x2={150 + dx}
                y2="286"
                stroke={idx % 2 === 0 ? '#ec4899' : '#22d3ee'}
                strokeOpacity="0.58"
                strokeWidth="0.95"
              />
            ))}
          </g>

          {/* Outer Bezel Retro Neon Markers */}
          {[...Array(12)].map((_, idx) => {
            const isCard = idx % 3 === 0;
            return (
              <rect
                key={idx}
                x={isCard ? '148.2' : '149'}
                y="10.5"
                width={isCard ? '3.6' : '2'}
                height={isCard ? '8.5' : '6'}
                rx="1"
                fill={idx === 0 ? '#fde047' : isCard ? '#22d3ee' : '#f472b6'}
                transform={`rotate(${idx * 30} 150 150)`}
              />
            );
          })}

          <text
            x="150"
            y="262"
            textAnchor="middle"
            dominantBaseline="central"
            fill="#67e8f9"
            fontSize="6"
            fontWeight="800"
            letterSpacing="2.4"
            fontFamily="'Orbitron', 'JetBrains Mono', monospace"
          >
            {showDate ? `OUTRUN • ${weekdayShort} ${dayStr}` : 'SYNTHWAVE 84'}
          </text>
        </g>
      )}

      {/* STYLE 21: INVINCIBLE HERO EMBLEM */}
      {styleId === 'invincible' && (
        <g>
          <circle cx="150" cy="150" r="142" fill="#0066eb" stroke="#020617" strokeWidth="4.5" />
          <circle cx="150" cy="150" r="134" fill="none" stroke="#ffe600" strokeWidth="3.2" />
          {/* Iconic Geometric Hero Chest Chevron Emblem */}
          <path d="M 68 96 H 232 L 204 134 H 96 Z" fill="#ffe600" fillOpacity="0.92" stroke="#020617" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M 126 144 H 174 L 168 232 H 132 Z" fill="#ffe600" fillOpacity="0.92" stroke="#020617" strokeWidth="2.8" strokeLinejoin="round" />
          {/* Subtle Stylized Comic Crimson Action Flecks */}
          <circle cx="222" cy="84" r="4.2" fill="#ef4444" stroke="#020617" strokeWidth="0.9" />
          <circle cx="233" cy="96" r="2.2" fill="#ef4444" />
          <circle cx="82" cy="218" r="3.4" fill="#ef4444" stroke="#020617" strokeWidth="0.8" />
          {/* Heavy Graphic-Novel Hour Indices */}
          {[...Array(12)].map((_, idx) => {
            const isCard = idx % 3 === 0;
            return (
              <rect
                key={idx}
                x={isCard ? '146.5' : '148'}
                y="19"
                width={isCard ? '7' : '4'}
                height={isCard ? '18' : '12'}
                rx="1.2"
                fill={isCard ? '#ffe600' : '#ffffff'}
                stroke="#020617"
                strokeWidth="1.6"
                transform={`rotate(${idx * 30} 150 150)`}
              />
            );
          })}
          <text
            x="150"
            y="72"
            textAnchor="middle"
            dominantBaseline="central"
            fill="#ffffff"
            stroke="#020617"
            strokeWidth="0.8"
            paintOrder="stroke"
            fontSize="8.5"
            fontWeight="900"
            letterSpacing="2.2"
            fontFamily="system-ui, sans-serif"
          >
            INVINCIBLE
          </text>
          {showDate && (
            <text
              x="150"
              y="252"
              textAnchor="middle"
              dominantBaseline="central"
              fill="#ffe600"
              stroke="#020617"
              strokeWidth="0.7"
              paintOrder="stroke"
              fontSize="7.5"
              fontWeight="900"
              letterSpacing="1.6"
              fontFamily="'JetBrains Mono', monospace"
            >
              {weekdayShort} {dayStr}
            </text>
          )}
        </g>
      )}

      {/* STYLE 22: DUNE ARRAKIS DESERT ECLIPSE */}
      {styleId === 'dune' && (
        <g>
          <circle cx="150" cy="150" r="142" fill="#170d06" stroke="#d97706" strokeWidth="2.8" />
          <circle cx="150" cy="150" r="134" fill="none" stroke="#f59e0b" strokeOpacity="0.28" strokeWidth="1" />
          {/* Eclipsing Golden Arrakis Sun & Spice-Blue Corona */}
          <circle cx="150" cy="150" r="76" fill="#f59e0b" fillOpacity="0.13" />
          <circle cx="150" cy="150" r="62" fill="#0d0703" stroke="#fbbf24" strokeWidth="1.8" strokeOpacity="0.82" />
          <circle cx="150" cy="150" r="66" fill="none" stroke="#38bdf8" strokeWidth="0.9" strokeOpacity="0.55" strokeDasharray="3 6" />
          {/* Twin Moons of Arrakis */}
          <circle cx="102" cy="96" r="10.5" fill="#fde68a" fillOpacity="0.22" stroke="#fbbf24" strokeWidth="0.9" />
          <circle cx="204" cy="196" r="6.5" fill="#38bdf8" fillOpacity="0.24" stroke="#38bdf8" strokeWidth="0.9" />
          {/* Desert Dune Ridge Curve */}
          <path d="M 30 218 Q 105 182 162 206 T 270 198" fill="none" stroke="#d97706" strokeWidth="1.4" strokeOpacity="0.62" />
          {/* Minimalist Imperial Sand-Gold Batons */}
          {[...Array(12)].map((_, idx) => {
            const isCard = idx % 3 === 0;
            return (
              <line
                key={idx}
                x1="150"
                y1="18"
                x2="150"
                y2={isCard ? '34' : '26'}
                stroke={isCard ? '#38bdf8' : '#fde68a'}
                strokeWidth={isCard ? '2.4' : '1.2'}
                strokeLinecap="round"
                transform={`rotate(${idx * 30} 150 150)`}
              />
            );
          })}
          <text
            x="150"
            y="64"
            textAnchor="middle"
            dominantBaseline="central"
            fill="#fde68a"
            fontSize="8.5"
            fontWeight="400"
            letterSpacing="6.5"
            fontFamily="Georgia, serif"
          >
            ARRAKIS
          </text>
          <text
            x="150"
            y="240"
            textAnchor="middle"
            dominantBaseline="central"
            fill="#38bdf8"
            fontSize="6.4"
            fontWeight="700"
            letterSpacing="2.8"
            fontFamily="'JetBrains Mono', monospace"
          >
            {showDate ? `CYCLE ${monthShort} ${dayStr}` : 'SPICE MELANGE'}
          </text>
        </g>
      )}

      {/* STYLE 23: DOOMSDAY MINUTES-TO-MIDNIGHT VAULT */}
      {styleId === 'doomsday' && (
        <g>
          <circle cx="150" cy="150" r="142" fill="#0d0f13" stroke="#52525b" strokeWidth="4" />
          <circle cx="150" cy="150" r="133" fill="none" stroke="#ef4444" strokeOpacity="0.45" strokeWidth="1.2" />
          {/* Iconic 11:45 - 12:00 Crimson Minutes-to-Midnight Danger Quadrant */}
          <path d="M 150 150 L 30 150 A 120 120 0 0 1 150 30 Z" fill="#dc2626" fillOpacity="0.22" />
          <path d="M 30 150 A 120 120 0 0 1 150 30" fill="none" stroke="#ff2a00" strokeWidth="5.5" strokeOpacity="0.88" />
          {/* Riveted Steel Bunker Bolts */}
          {[...Array(12)].map((_, idx) => {
            const rad = ((idx * 30 - 90) * Math.PI) / 180;
            return (
              <circle
                key={idx}
                cx={150 + 137.5 * Math.cos(rad)}
                cy={150 + 137.5 * Math.sin(rad)}
                r="2.2"
                fill="#71717a"
                stroke="#09090b"
                strokeWidth="0.7"
              />
            );
          })}
          {/* Tactical Countdown Ticks (Minutes 45..60 Highlighted Red/Amber) */}
          {[...Array(60)].map((_, i) => {
            const isDanger = i >= 45 || i === 0;
            const isHour = i % 5 === 0;
            return (
              <line
                key={i}
                x1="150"
                y1="23"
                x2="150"
                y2={isHour ? '36' : '29'}
                stroke={isDanger ? (isHour ? '#ff2a00' : '#f59e0b') : isHour ? '#f8fafc' : 'rgba(248,250,252,0.28)'}
                strokeWidth={isHour ? '2.4' : '1'}
                transform={`rotate(${i * 6} 150 150)`}
              />
            );
          })}
          <circle cx="150" cy="150" r="84" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="0.9" strokeDasharray="4 4" />
          <text
            x="150"
            y="84"
            textAnchor="middle"
            dominantBaseline="central"
            fill="#ff3b1f"
            fontSize="7.4"
            fontWeight="900"
            letterSpacing="2.4"
            fontFamily="'JetBrains Mono', monospace"
          >
            DOOMSDAY
          </text>
          <text
            x="150"
            y="218"
            textAnchor="middle"
            dominantBaseline="central"
            fill="#f59e0b"
            fontSize="6.4"
            fontWeight="800"
            letterSpacing="2"
            fontFamily="'JetBrains Mono', monospace"
          >
            {showDate ? `VAULT • ${weekdayShort} ${dayStr}` : 'TO MIDNIGHT'}
          </text>
        </g>
      )}

      {/* STYLE 24: SPIDER-VERSE MULTIVERSE WEB */}
      {styleId === 'spider_web' && (
        <g>
          <circle cx="150" cy="150" r="142" fill="#0d0524" stroke="#ff2a85" strokeWidth="3.2" />
          <circle cx="148.5" cy="148.5" r="136" fill="none" stroke="#00f5ff" strokeWidth="1.6" strokeOpacity="0.82" />
          {/* Geometric Multiverse Spider-Web Spokes & Concentric Rings */}
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg, idx) => (
            <line
              key={deg}
              x1="150"
              y1="150"
              x2="150"
              y2="16"
              stroke={idx % 2 === 0 ? '#00f5ff' : '#ff2a85'}
              strokeWidth="0.95"
              strokeOpacity="0.42"
              transform={`rotate(${deg} 150 150)`}
            />
          ))}
          {[36, 68, 98, 126].map((r, idx) => (
            <polygon
              key={r}
              points={buildPolygonPoints(150, 150, 12, r, 0)}
              fill="none"
              stroke={idx % 2 === 0 ? '#ff2a85' : '#00f5ff'}
              strokeWidth={idx === 3 ? '1.4' : '0.95'}
              strokeOpacity="0.48"
            />
          ))}
          {/* Chromatic Cyan + Magenta Offset Hour Indices */}
          {[...Array(12)].map((_, idx) => {
            const isCard = idx % 3 === 0;
            return (
              <g key={idx} transform={`rotate(${idx * 30} 150 150)`}>
                <rect x={isCard ? '146.5' : '148'} y="17.5" width={isCard ? '5' : '3'} height={isCard ? '14' : '9'} fill="#00f5ff" />
                <rect x={isCard ? '148.5' : '149'} y="18.5" width={isCard ? '5' : '3'} height={isCard ? '14' : '9'} fill="#ff2a85" />
                <rect x={isCard ? '147.5' : '148.5'} y="18" width={isCard ? '5' : '3'} height={isCard ? '14' : '9'} fill="#ffffff" />
              </g>
            );
          })}
          <text
            x="150"
            y="84"
            textAnchor="middle"
            dominantBaseline="central"
            fill="#00f5ff"
            fontSize="6.6"
            fontWeight="900"
            letterSpacing="2.4"
            fontFamily="'JetBrains Mono', monospace"
          >
            EARTH-1610
          </text>
          <text
            x="150"
            y="222"
            textAnchor="middle"
            dominantBaseline="central"
            fill="#ff2a85"
            fontSize="6.6"
            fontWeight="900"
            letterSpacing="2"
            fontFamily="'JetBrains Mono', monospace"
          >
            {showDate ? `${weekdayShort} • ${monthShort} ${dayStr}` : 'SPIDER-VERSE'}
          </text>
        </g>
      )}

      {/* STYLE 25: EVANGELION NERV MAGI AT-FIELD */}
      {styleId === 'evangelion' && (
        <g>
          <circle cx="150" cy="150" r="142" fill="#060302" stroke="#ff6a00" strokeWidth="3.2" />
          {/* Layered Octagonal AT-Field Barrier Geometry */}
          {[126, 98, 68, 40].map((r, idx) => (
            <polygon
              key={r}
              points={buildPolygonPoints(150, 150, 8, r, 22.5)}
              fill="none"
              stroke={idx === 1 ? '#ff1e27' : idx === 3 ? '#39ff14' : '#ff6a00'}
              strokeWidth={idx === 0 ? '2' : '1.25'}
              strokeOpacity={idx === 0 ? '0.8' : '0.52'}
            />
          ))}
          {[...Array(60)].map((_, i) => {
            const isHour = i % 5 === 0;
            return (
              <line
                key={i}
                x1="150"
                y1="14"
                x2="150"
                y2={isHour ? '27' : '20'}
                stroke={i % 15 === 0 ? '#39ff14' : isHour ? '#ff7b00' : 'rgba(255,106,0,0.34)'}
                strokeWidth={isHour ? '2.2' : '0.9'}
                transform={`rotate(${i * 6} 150 150)`}
              />
            );
          })}
          <text
            x="150"
            y="78"
            textAnchor="middle"
            dominantBaseline="central"
            fill="#ff7b00"
            fontSize="7"
            fontWeight="800"
            letterSpacing="2.4"
            fontFamily="'JetBrains Mono', monospace"
          >
            NERV // MAGI-01
          </text>
          <text
            x="150"
            y="224"
            textAnchor="middle"
            dominantBaseline="central"
            fill="#39ff14"
            fontSize="6.4"
            fontWeight="800"
            letterSpacing="2"
            fontFamily="'JetBrains Mono', monospace"
          >
            {showDate ? `AT-FIELD • ${weekdayShort} ${dayStr}` : 'INTERNAL ACTIVE'}
          </text>
        </g>
      )}

      {/* STYLE 26: TRON LEGACY IDENTITY DISC */}
      {styleId === 'tron_disc' && (
        <g>
          <circle cx="150" cy="150" r="142" fill="#020812" stroke="#00f2ff" strokeWidth="3.5" />
          <circle cx="150" cy="150" r="131" fill="none" stroke="#00f2ff" strokeWidth="5.5" strokeOpacity="0.22" />
          <circle cx="150" cy="150" r="126" fill="none" stroke="#00f2ff" strokeWidth="1.8" strokeOpacity="0.88" strokeDasharray="56 14" />
          <circle cx="150" cy="150" r="96" fill="none" stroke="#00f2ff" strokeWidth="1.2" strokeOpacity="0.48" strokeDasharray="24 12" />
          <circle cx="150" cy="150" r="62" fill="none" stroke="#ff6b00" strokeWidth="1.6" strokeOpacity="0.72" strokeDasharray="18 16" />
          {[...Array(12)].map((_, idx) => {
            const isCard = idx % 3 === 0;
            return (
              <line
                key={idx}
                x1="150"
                y1="26"
                x2="150"
                y2={isCard ? '44' : '35'}
                stroke={isCard ? '#00f2ff' : '#38bdf8'}
                strokeWidth={isCard ? '3' : '1.4'}
                strokeLinecap="round"
                transform={`rotate(${idx * 30} 150 150)`}
              />
            );
          })}
          <text
            x="150"
            y="74"
            textAnchor="middle"
            dominantBaseline="central"
            fill="#67f8ff"
            fontSize="6.8"
            fontWeight="800"
            letterSpacing="3.4"
            fontFamily="'Orbitron', 'JetBrains Mono', monospace"
          >
            THE GRID
          </text>
          <text
            x="150"
            y="228"
            textAnchor="middle"
            dominantBaseline="central"
            fill="#ff7b1a"
            fontSize="6.2"
            fontWeight="800"
            letterSpacing="2.4"
            fontFamily="'Orbitron', 'JetBrains Mono', monospace"
          >
            {showDate ? `DISC • ${weekdayShort} ${dayStr}` : 'IDENTITY DISC'}
          </text>
        </g>
      )}

      {/* STYLE 27: BEN 10 OMNITRIX */}
      {styleId === 'omnitrix' && (
        <g>
          <circle cx="150" cy="150" r="142" fill="#0b120d" stroke="#94a3b8" strokeWidth="4" />
          <circle cx="150" cy="150" r="133" fill="none" stroke="#65ff00" strokeOpacity="0.45" strokeWidth="1.5" />
          {[45, 135, 225, 315].map((deg) => (
            <rect
              key={deg}
              x="140"
              y="4"
              width="20"
              height="14"
              rx="3"
              fill="#cbd5e1"
              stroke="#020617"
              strokeWidth="1.5"
              transform={`rotate(${deg} 150 150)`}
            />
          ))}
          {/* Iconic Galvan Omnitrix Hourglass Core */}
          <path d="M 52 54 H 248 L 150 150 Z" fill="#65ff00" fillOpacity="0.24" stroke="#65ff00" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M 52 246 H 248 L 150 150 Z" fill="#65ff00" fillOpacity="0.24" stroke="#65ff00" strokeWidth="2.4" strokeLinejoin="round" />
          <circle cx="150" cy="150" r="128" fill="none" stroke="#09110b" strokeWidth="6" />
          {[...Array(12)].map((_, idx) => {
            const isCard = idx % 3 === 0;
            return (
              <rect
                key={idx}
                x={isCard ? '147' : '148.5'}
                y="20"
                width={isCard ? '6' : '3'}
                height={isCard ? '14' : '8'}
                rx="1.2"
                fill={isCard ? '#65ff00' : '#bbf7d0'}
                transform={`rotate(${idx * 30} 150 150)`}
              />
            );
          })}
          <text x="150" y="72" textAnchor="middle" dominantBaseline="central" fill="#ecfccb" fontSize="7.5" fontWeight="900" letterSpacing="2.4" fontFamily="'Orbitron', monospace">
            OMNITRIX
          </text>
          <text x="150" y="232" textAnchor="middle" dominantBaseline="central" fill="#65ff00" fontSize="6.4" fontWeight="800" letterSpacing="2" fontFamily="'JetBrains Mono', monospace">
            {showDate ? `DNA • ${weekdayShort} ${dayStr}` : 'HERO TIME'}
          </text>
        </g>
      )}

      {/* STYLE 28: JUJUTSU KAISEN UNLIMITED VOID */}
      {styleId === 'jjk_void' && (
        <g>
          <circle cx="150" cy="150" r="142" fill="#060312" stroke="#a855f7" strokeWidth="3.2" />
          <circle cx="150" cy="150" r="133" fill="none" stroke="#38bdf8" strokeOpacity="0.35" strokeWidth="1" />
          {/* Converging Limitless Blue & Reversal Red Spheres */}
          <circle cx="114" cy="150" r="56" fill="#00e5ff" fillOpacity="0.16" stroke="#38bdf8" strokeWidth="1.5" strokeOpacity="0.65" />
          <circle cx="186" cy="150" r="56" fill="#ff2a55" fillOpacity="0.16" stroke="#ff2a55" strokeWidth="1.5" strokeOpacity="0.65" />
          <circle cx="150" cy="150" r="36" fill="#c084fc" fillOpacity="0.22" stroke="#e9d5ff" strokeWidth="1.2" strokeDasharray="4 4" />
          {[...Array(12)].map((_, idx) => {
            const isCard = idx % 3 === 0;
            return (
              <polygon
                key={idx}
                points={isCard ? '150,18 154,28 150,36 146,28' : '150,20 152,27 150,32 148,27'}
                fill={idx % 2 === 0 ? '#38bdf8' : '#ff2a55'}
                transform={`rotate(${idx * 30} 150 150)`}
              />
            );
          })}
          <text x="150" y="74" textAnchor="middle" dominantBaseline="central" fill="#f8fafc" fontSize="7" fontWeight="800" letterSpacing="2.4" fontFamily="'Orbitron', monospace">
            UNLIMITED VOID
          </text>
          <text x="150" y="230" textAnchor="middle" dominantBaseline="central" fill="#c084fc" fontSize="6.4" fontWeight="800" letterSpacing="2" fontFamily="'JetBrains Mono', monospace">
            {showDate ? `DOMAIN • ${weekdayShort} ${dayStr}` : 'HOLLOW PURPLE'}
          </text>
        </g>
      )}

      {/* STYLE 29: DEMON SLAYER NICHIRIN KAGURA */}
      {styleId === 'nichirin' && (
        <g>
          <circle cx="150" cy="150" r="142" fill="#0b0808" stroke="#f97316" strokeWidth="3" />
          {/* Ichimatsu Emerald-Obsidian Segmented Bezel */}
          {[...Array(24)].map((_, idx) => (
            <path
              key={idx}
              d="M 145 11 L 155 11 L 154 20 L 146 20 Z"
              fill={idx % 2 === 0 ? '#10b981' : '#18181b'}
              stroke="#09090b"
              strokeWidth="0.6"
              transform={`rotate(${idx * 15} 150 150)`}
            />
          ))}
          {/* Katana Tsuba Handguard Inner Collar */}
          <polygon points={buildPolygonPoints(150, 150, 8, 88, 22.5)} fill="none" stroke="#f97316" strokeWidth="1.6" strokeOpacity="0.65" />
          <circle cx="150" cy="150" r="64" fill="none" stroke="#38bdf8" strokeWidth="1.2" strokeOpacity="0.45" strokeDasharray="16 8" />
          {[...Array(12)].map((_, idx) => (
            <line
              key={idx}
              x1="150"
              y1="24"
              x2="150"
              y2={idx % 3 === 0 ? '36' : '31'}
              stroke={idx % 3 === 0 ? '#fbbf24' : '#34d399'}
              strokeWidth={idx % 3 === 0 ? '2.4' : '1.4'}
              strokeLinecap="round"
              transform={`rotate(${idx * 30} 150 150)`}
            />
          ))}
          <text x="150" y="78" textAnchor="middle" dominantBaseline="central" fill="#fed7aa" fontSize="7" fontWeight="800" letterSpacing="2.2" fontFamily="Georgia, serif">
            HINOKAMI
          </text>
          <text x="150" y="226" textAnchor="middle" dominantBaseline="central" fill="#34d399" fontSize="6.4" fontWeight="800" letterSpacing="1.8" fontFamily="'JetBrains Mono', monospace">
            {showDate ? `CORPS • ${weekdayShort} ${dayStr}` : 'NICHIRIN'}
          </text>
        </g>
      )}

      {/* STYLE 30: NARUTO SHARINGAN SEAL */}
      {styleId === 'sharingan' && (
        <g>
          <circle cx="150" cy="150" r="142" fill="#180506" stroke="#dc2626" strokeWidth="3.5" />
          <circle cx="150" cy="150" r="118" fill="#7f1d1d" fillOpacity="0.28" stroke="#ef4444" strokeWidth="1.8" />
          <circle cx="150" cy="150" r="78" fill="none" stroke="#09090b" strokeWidth="2.5" />
          <circle cx="150" cy="150" r="78" fill="none" stroke="#ff7a00" strokeOpacity="0.45" strokeWidth="1" />
          {/* 3 Iconic Curved Tomoe Around Inner Ring */}
          {[0, 120, 240].map((deg) => (
            <g key={deg} transform={`rotate(${deg} 150 150)`}>
              <circle cx="150" cy="72" r="9" fill="#09090b" stroke="#ff7a00" strokeWidth="1.2" />
              <path d="M 150 63 Q 163 68 158 80" fill="none" stroke="#09090b" strokeWidth="4.2" strokeLinecap="round" />
            </g>
          ))}
          {[...Array(12)].map((_, idx) => (
            <line
              key={idx}
              x1="150"
              y1="16"
              x2="150"
              y2={idx % 3 === 0 ? '30' : '24'}
              stroke={idx % 3 === 0 ? '#fde047' : '#ef4444'}
              strokeWidth={idx % 3 === 0 ? '2.4' : '1.3'}
              transform={`rotate(${idx * 30} 150 150)`}
            />
          ))}
          <text x="150" y="46" textAnchor="middle" dominantBaseline="central" fill="#fde047" fontSize="6.8" fontWeight="800" letterSpacing="2.4" fontFamily="'JetBrains Mono', monospace">
            KONOHA // SEAL
          </text>
          <text x="150" y="254" textAnchor="middle" dominantBaseline="central" fill="#fca5a5" fontSize="6.4" fontWeight="800" letterSpacing="1.8" fontFamily="'JetBrains Mono', monospace">
            {showDate ? `SAGE • ${weekdayShort} ${dayStr}` : 'CHAKRA LINK'}
          </text>
        </g>
      )}

      {/* STYLE 31: DRAGON BALL Z RADAR */}
      {styleId === 'dragon_radar' && (
        <g>
          <circle cx="150" cy="150" r="142" fill="#052314" stroke="#facc15" strokeWidth="3.2" />
          {/* Capsule Corp Green Coordinate Radar Grid */}
          {[60, 95, 130, 170, 205, 240].map((pos) => (
            <g key={pos} stroke="#22c55e" strokeOpacity="0.22" strokeWidth="0.9">
              <line x1={pos} y1="14" x2={pos} y2="286" />
              <line x1="14" y1={pos} x2="286" y2={pos} />
            </g>
          ))}
          <circle cx="150" cy="150" r="95" fill="none" stroke="#22c55e" strokeOpacity="0.38" strokeWidth="1.1" />
          <circle cx="150" cy="150" r="52" fill="none" stroke="#22c55e" strokeOpacity="0.35" strokeWidth="1" />
          {/* Glowing Amber Dragon Ball Blips */}
          {[
            { x: 112, y: 98 },
            { x: 198, y: 116 },
            { x: 184, y: 196 },
            { x: 96, y: 188 },
          ].map((b, idx) => (
            <g key={idx}>
              <circle cx={b.x} cy={b.y} r="7.5" fill="#facc15" fillOpacity="0.24" />
              <circle cx={b.x} cy={b.y} r="4.2" fill="#facc15" stroke="#fef08a" strokeWidth="1" />
            </g>
          ))}
          {[...Array(12)].map((_, idx) => (
            <line
              key={idx}
              x1="150"
              y1="14"
              x2="150"
              y2={idx % 3 === 0 ? '28' : '22'}
              stroke={idx % 3 === 0 ? '#facc15' : '#4ade80'}
              strokeWidth={idx % 3 === 0 ? '2.4' : '1.2'}
              transform={`rotate(${idx * 30} 150 150)`}
            />
          ))}
          <text x="150" y="42" textAnchor="middle" dominantBaseline="central" fill="#fef08a" fontSize="6.8" fontWeight="800" letterSpacing="2" fontFamily="'Orbitron', monospace">
            CAPSULE CORP
          </text>
          <text x="150" y="256" textAnchor="middle" dominantBaseline="central" fill="#4ade80" fontSize="6.2" fontWeight="800" letterSpacing="1.8" fontFamily="'JetBrains Mono', monospace">
            {showDate ? `RADAR • ${weekdayShort} ${dayStr}` : '7 BALLS LOCKED'}
          </text>
        </g>
      )}

      {/* STYLE 32: ONE PIECE LOG POSE */}
      {styleId === 'log_pose' && (
        <g>
          <circle cx="150" cy="150" r="142" fill="#06192e" stroke="#fbbf24" strokeWidth="3.5" />
          <circle cx="150" cy="150" r="126" fill="none" stroke="#38bdf8" strokeOpacity="0.4" strokeWidth="1.2" />
          {/* 8-Point Grand Line Compass Rose */}
          <polygon points="150,42 162,138 150,150 138,138" fill="#ef4444" fillOpacity="0.35" stroke="#fbbf24" strokeWidth="1" />
          <polygon points="150,258 162,162 150,150 138,162" fill="#38bdf8" fillOpacity="0.3" stroke="#fbbf24" strokeWidth="1" />
          <polygon points="42,150 138,138 150,150 138,162" fill="#38bdf8" fillOpacity="0.25" stroke="#fbbf24" strokeWidth="1" />
          <polygon points="258,150 162,138 150,150 162,162" fill="#38bdf8" fillOpacity="0.25" stroke="#fbbf24" strokeWidth="1" />
          {[...Array(12)].map((_, idx) => (
            <line
              key={idx}
              x1="150"
              y1="15"
              x2="150"
              y2={idx % 3 === 0 ? '30' : '23'}
              stroke={idx % 3 === 0 ? '#fbbf24' : '#7dd3fc'}
              strokeWidth={idx % 3 === 0 ? '2.4' : '1.2'}
              transform={`rotate(${idx * 30} 150 150)`}
            />
          ))}
          <text x="150" y="78" textAnchor="middle" dominantBaseline="central" fill="#fef08a" fontSize="7" fontWeight="800" letterSpacing="2.4" fontFamily="Georgia, serif">
            GRAND LINE
          </text>
          <text x="150" y="226" textAnchor="middle" dominantBaseline="central" fill="#38bdf8" fontSize="6.4" fontWeight="800" letterSpacing="2" fontFamily="'JetBrains Mono', monospace">
            {showDate ? `POSE • ${weekdayShort} ${dayStr}` : 'NEW WORLD'}
          </text>
        </g>
      )}

      {/* STYLE 33: ATTACK ON TITAN SURVEY WINGS */}
      {styleId === 'scout_wings' && (
        <g>
          <circle cx="150" cy="150" r="142" fill="#0b130e" stroke="#10b981" strokeWidth="3.2" />
          <circle cx="150" cy="150" r="128" fill="none" stroke="#94a3b8" strokeOpacity="0.3" strokeWidth="1.2" />
          {/* Stylized Wings of Freedom Emblem */}
          <path d="M 88 102 L 150 138 L 212 102 L 184 186 L 150 162 L 116 186 Z" fill="#059669" fillOpacity="0.22" stroke="#e2e8f0" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M 108 118 L 150 144 L 192 118 L 174 174 L 150 156 L 126 174 Z" fill="#38bdf8" fillOpacity="0.16" />
          {[...Array(12)].map((_, idx) => (
            <line
              key={idx}
              x1="150"
              y1="16"
              x2="150"
              y2={idx % 3 === 0 ? '30' : '23'}
              stroke={idx % 3 === 0 ? '#facc15' : '#e2e8f0'}
              strokeWidth={idx % 3 === 0 ? '2.4' : '1.2'}
              transform={`rotate(${idx * 30} 150 150)`}
            />
          ))}
          <text x="150" y="64" textAnchor="middle" dominantBaseline="central" fill="#e2e8f0" fontSize="6.8" fontWeight="800" letterSpacing="2.4" fontFamily="'JetBrains Mono', monospace">
            SURVEY CORPS
          </text>
          <text x="150" y="236" textAnchor="middle" dominantBaseline="central" fill="#10b981" fontSize="6.4" fontWeight="800" letterSpacing="1.8" fontFamily="'JetBrains Mono', monospace">
            {showDate ? `WALL • ${weekdayShort} ${dayStr}` : 'ODM TACTICAL'}
          </text>
        </g>
      )}

      {/* STYLE 34: POKEMON POKEBALL CHRONOMETER */}
      {styleId === 'pokeball_dex' && (
        <g>
          <circle cx="150" cy="150" r="142" fill="#140a0e" stroke="#ef4444" strokeWidth="3.2" />
          <path d="M 12 150 A 138 138 0 0 1 288 150 Z" fill="#ef4444" fillOpacity="0.2" />
          <path d="M 12 150 A 138 138 0 0 0 288 150 Z" fill="#f8fafc" fillOpacity="0.08" />
          <line x1="12" y1="150" x2="288" y2="150" stroke="#09090b" strokeWidth="10" />
          <line x1="12" y1="150" x2="288" y2="150" stroke="#38bdf8" strokeOpacity="0.4" strokeWidth="1.4" />
          <circle cx="150" cy="150" r="30" fill="#0f172a" stroke="#f8fafc" strokeWidth="3.2" />
          <circle cx="150" cy="150" r="18" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.6" />
          {[...Array(12)].map((_, idx) => (
            <circle
              key={idx}
              cx="150"
              cy="22"
              r={idx % 3 === 0 ? '3.2' : '1.8'}
              fill={idx % 3 === 0 ? '#facc15' : '#f8fafc'}
              transform={`rotate(${idx * 30} 150 150)`}
            />
          ))}
          <text x="150" y="72" textAnchor="middle" dominantBaseline="central" fill="#fecaca" fontSize="7" fontWeight="800" letterSpacing="2.4" fontFamily="'Orbitron', monospace">
            POKEDEX OS
          </text>
          <text x="150" y="228" textAnchor="middle" dominantBaseline="central" fill="#38bdf8" fontSize="6.4" fontWeight="800" letterSpacing="2" fontFamily="'JetBrains Mono', monospace">
            {showDate ? `DEX • ${weekdayShort} ${dayStr}` : 'TRAINER SYNC'}
          </text>
        </g>
      )}

      {/* STYLE 35: STRANGER THINGS HAWKINS 1983 */}
      {styleId === 'hawkins_83' && (
        <g>
          <circle cx="150" cy="150" r="142" fill="#080204" stroke="#ff1e2d" strokeWidth="3" />
          <circle cx="150" cy="150" r="126" fill="none" stroke="#dc2626" strokeOpacity="0.35" strokeWidth="1" />
          <line x1="48" y1="90" x2="252" y2="90" stroke="#ff1e2d" strokeWidth="2.2" strokeOpacity="0.82" />
          <line x1="48" y1="210" x2="252" y2="210" stroke="#ff1e2d" strokeWidth="2.2" strokeOpacity="0.82" />
          {[...Array(12)].map((_, idx) => (
            <line
              key={idx}
              x1="150"
              y1="16"
              x2="150"
              y2={idx % 3 === 0 ? '31' : '24'}
              stroke={idx % 3 === 0 ? '#ff4d5a' : '#7f1d1d'}
              strokeWidth={idx % 3 === 0 ? '2.4' : '1.4'}
              transform={`rotate(${idx * 30} 150 150)`}
            />
          ))}
          <text x="150" y="72" textAnchor="middle" dominantBaseline="central" fill="#ff4d5a" fontSize="8" fontWeight="700" letterSpacing="3" fontFamily="Georgia, serif">
            HAWKINS 83
          </text>
          <text x="150" y="230" textAnchor="middle" dominantBaseline="central" fill="#fca5a5" fontSize="6.2" fontWeight="700" letterSpacing="2.2" fontFamily="'JetBrains Mono', monospace">
            {showDate ? `RIFT • ${weekdayShort} ${dayStr}` : 'UPSIDE DOWN'}
          </text>
        </g>
      )}

      {/* STYLE 36: ARCANE PILTOVER HEXCORE */}
      {styleId === 'hexcore' && (
        <g>
          <circle cx="150" cy="150" r="142" fill="#060d1c" stroke="#fbbf24" strokeWidth="3.2" />
          <polygon points={buildPolygonPoints(150, 150, 6, 118, 0)} fill="none" stroke="#d97706" strokeWidth="1.6" strokeOpacity="0.72" />
          <polygon points={buildPolygonPoints(150, 150, 6, 86, 30)} fill="none" stroke="#38bdf8" strokeWidth="1.4" strokeOpacity="0.65" />
          <circle cx="150" cy="150" r="56" fill="#38bdf8" fillOpacity="0.1" stroke="#ec4899" strokeWidth="1.1" strokeDasharray="5 5" />
          {[...Array(12)].map((_, idx) => (
            <polygon
              key={idx}
              points="150,16 153,26 150,33 147,26"
              fill={idx % 3 === 0 ? '#38bdf8' : '#fbbf24'}
              transform={`rotate(${idx * 30} 150 150)`}
            />
          ))}
          <text x="150" y="70" textAnchor="middle" dominantBaseline="central" fill="#fde68a" fontSize="7" fontWeight="800" letterSpacing="2.6" fontFamily="Georgia, serif">
            HEXTECH
          </text>
          <text x="150" y="232" textAnchor="middle" dominantBaseline="central" fill="#38bdf8" fontSize="6.2" fontWeight="800" letterSpacing="2" fontFamily="'JetBrains Mono', monospace">
            {showDate ? `PILTOVER • ${weekdayShort} ${dayStr}` : 'HEXCORE'}
          </text>
        </g>
      )}

      {/* STYLE 37: DOCTOR WHO GALLIFREYAN TARDIS */}
      {styleId === 'gallifreyan' && (
        <g>
          <circle cx="150" cy="150" r="142" fill="#061430" stroke="#3b82f6" strokeWidth="3.4" />
          <circle cx="150" cy="150" r="126" fill="none" stroke="#fbbf24" strokeWidth="1.6" strokeOpacity="0.75" />
          {/* Nested Circular Gallifreyan Geometric Glyphs */}
          <circle cx="116" cy="126" r="46" fill="none" stroke="#fbbf24" strokeWidth="1.2" strokeOpacity="0.55" />
          <circle cx="184" cy="174" r="42" fill="none" stroke="#93c5fd" strokeWidth="1.2" strokeOpacity="0.55" />
          <circle cx="176" cy="112" r="24" fill="none" stroke="#fde68a" strokeWidth="1.1" strokeOpacity="0.65" />
          <circle cx="118" cy="186" r="20" fill="none" stroke="#60a5fa" strokeWidth="1.1" strokeOpacity="0.6" />
          {[...Array(12)].map((_, idx) => (
            <circle
              key={idx}
              cx="150"
              cy="20"
              r={idx % 3 === 0 ? '3.5' : '1.8'}
              fill={idx % 3 === 0 ? '#fbbf24' : '#93c5fd'}
              transform={`rotate(${idx * 30} 150 150)`}
            />
          ))}
          <text x="150" y="56" textAnchor="middle" dominantBaseline="central" fill="#fef3c7" fontSize="7" fontWeight="800" letterSpacing="2.4" fontFamily="'Orbitron', monospace">
            GALLIFREY
          </text>
          <text x="150" y="246" textAnchor="middle" dominantBaseline="central" fill="#93c5fd" fontSize="6.2" fontWeight="800" letterSpacing="2" fontFamily="'JetBrains Mono', monospace">
            {showDate ? `TARDIS • ${weekdayShort} ${dayStr}` : 'TIME VORTEX'}
          </text>
        </g>
      )}

      {/* STYLE 38: FALLOUT PIP-BOY 3000 */}
      {styleId === 'pip_boy' && (
        <g>
          <circle cx="150" cy="150" r="142" fill="#041407" stroke="#4ade80" strokeWidth="3.2" />
          <circle cx="150" cy="150" r="134" fill="none" stroke="#facc15" strokeWidth="4.2" strokeDasharray="8 11" strokeOpacity="0.55" />
          <circle cx="150" cy="150" r="108" fill="none" stroke="#4ade80" strokeWidth="1" strokeOpacity="0.35" />
          <line x1="22" y1="150" x2="278" y2="150" stroke="#4ade80" strokeOpacity="0.2" strokeWidth="1" />
          <line x1="150" y1="22" x2="150" y2="278" stroke="#4ade80" strokeOpacity="0.2" strokeWidth="1" />
          {[...Array(24)].map((_, idx) => (
            <line
              key={idx}
              x1="150"
              y1="24"
              x2="150"
              y2={idx % 2 === 0 ? '35' : '29'}
              stroke={idx % 6 === 0 ? '#facc15' : '#4ade80'}
              strokeWidth={idx % 2 === 0 ? '2' : '1'}
              transform={`rotate(${idx * 15} 150 150)`}
            />
          ))}
          <text x="150" y="68" textAnchor="middle" dominantBaseline="central" fill="#4ade80" fontSize="7" fontWeight="800" letterSpacing="2.2" fontFamily="'JetBrains Mono', monospace">
            PIP-BOY 3000
          </text>
          <text x="150" y="232" textAnchor="middle" dominantBaseline="central" fill="#facc15" fontSize="6.2" fontWeight="800" letterSpacing="2" fontFamily="'JetBrains Mono', monospace">
            {showDate ? `VAULT 33 • ${weekdayShort} ${dayStr}` : 'V.A.T.S. READY'}
          </text>
        </g>
      )}

      {/* STYLE 39: IRON MAN ARC REACTOR */}
      {styleId === 'arc_reactor' && (
        <g>
          <circle cx="150" cy="150" r="142" fill="#060d1a" stroke="#38bdf8" strokeWidth="3.2" />
          {/* 10 Glowing Palladium Coil Windings */}
          {[...Array(10)].map((_, idx) => (
            <rect
              key={idx}
              x="141"
              y="18"
              width="18"
              height="16"
              rx="3"
              fill="#0c2d48"
              stroke="#7dd3fc"
              strokeWidth="1.6"
              transform={`rotate(${idx * 36} 150 150)`}
            />
          ))}
          <circle cx="150" cy="150" r="98" fill="none" stroke="#fbbf24" strokeWidth="1.4" strokeOpacity="0.6" />
          {/* Iconic Inverted Triangular Reactor Core */}
          <polygon points="88,112 212,112 150,218" fill="#38bdf8" fillOpacity="0.16" stroke="#bae6fd" strokeWidth="2.4" strokeLinejoin="round" />
          <polygon points="104,122 196,122 150,200" fill="none" stroke="#38bdf8" strokeWidth="1.2" strokeOpacity="0.7" />
          <text x="150" y="74" textAnchor="middle" dominantBaseline="central" fill="#bae6fd" fontSize="7" fontWeight="800" letterSpacing="2.4" fontFamily="'Orbitron', monospace">
            STARK MK-85
          </text>
          <text x="150" y="242" textAnchor="middle" dominantBaseline="central" fill="#fbbf24" fontSize="6.2" fontWeight="800" letterSpacing="2" fontFamily="'JetBrains Mono', monospace">
            {showDate ? `HUD • ${weekdayShort} ${dayStr}` : 'ARC REACTOR'}
          </text>
        </g>
      )}

      {/* STYLE 40: STAR WARS TRENCH TARGETING */}
      {styleId === 'galactic_trench' && (
        <g>
          <circle cx="150" cy="150" r="142" fill="#040710" stroke="#facc15" strokeWidth="3" />
          {DIAL_DEEP_STARS.slice(0, 32).map((s, idx) => (
            <circle key={idx} cx={s.x} cy={s.y} r={s.r} fill="#ffffff" fillOpacity={s.op * 0.7} />
          ))}
          {/* X-Wing Targeting Computer Horizon Box */}
          <rect x="82" y="92" width="136" height="116" fill="none" stroke="#facc15" strokeWidth="1.1" strokeOpacity="0.45" />
          <line x1="36" y1="150" x2="264" y2="150" stroke="#facc15" strokeWidth="0.9" strokeOpacity="0.38" />
          <line x1="150" y1="36" x2="150" y2="264" stroke="#facc15" strokeWidth="0.9" strokeOpacity="0.38" />
          {[...Array(12)].map((_, idx) => (
            <rect
              key={idx}
              x="148"
              y="16"
              width="4"
              height={idx % 3 === 0 ? '14' : '8'}
              fill={idx % 2 === 0 ? '#38bdf8' : '#ff1e38'}
              transform={`rotate(${idx * 30} 150 150)`}
            />
          ))}
          <text x="150" y="66" textAnchor="middle" dominantBaseline="central" fill="#facc15" fontSize="6.8" fontWeight="800" letterSpacing="2.4" fontFamily="'Orbitron', monospace">
            STAY ON TARGET
          </text>
          <text x="150" y="236" textAnchor="middle" dominantBaseline="central" fill="#38bdf8" fontSize="6.2" fontWeight="800" letterSpacing="2" fontFamily="'JetBrains Mono', monospace">
            {showDate ? `SECTOR • ${weekdayShort} ${dayStr}` : 'HYPERDRIVE'}
          </text>
        </g>
      )}

      {/* STYLE 41: THE MATRIX CONSTRUCT */}
      {styleId === 'matrix_code' && (
        <g>
          <circle cx="150" cy="150" r="142" fill="#020e06" stroke="#00ff66" strokeWidth="3" />
          {[32, 62, 92, 120].map((r, idx) => (
            <circle
              key={r}
              cx="150"
              cy="150"
              r={r}
              fill="none"
              stroke="#00ff66"
              strokeWidth="1"
              strokeOpacity={0.22 + idx * 0.08}
              strokeDasharray="4 6"
            />
          ))}
          {[...Array(24)].map((_, idx) => (
            <line
              key={idx}
              x1="150"
              y1="16"
              x2="150"
              y2={idx % 2 === 0 ? '30' : '23'}
              stroke={idx % 6 === 0 ? '#dcfce7' : '#00ff66'}
              strokeWidth={idx % 2 === 0 ? '2.2' : '1.1'}
              transform={`rotate(${idx * 15} 150 150)`}
            />
          ))}
          <text x="150" y="72" textAnchor="middle" dominantBaseline="central" fill="#00ff66" fontSize="7" fontWeight="800" letterSpacing="2.6" fontFamily="'JetBrains Mono', monospace">
            CONSTRUCT 01
          </text>
          <text x="150" y="228" textAnchor="middle" dominantBaseline="central" fill="#86efac" fontSize="6.2" fontWeight="800" letterSpacing="2" fontFamily="'JetBrains Mono', monospace">
            {showDate ? `ZION • ${weekdayShort} ${dayStr}` : 'SYSTEM ANOMALY'}
          </text>
        </g>
      )}

      {/* STYLE 42: BATMAN GOTHAM SIGNAL */}
      {styleId === 'gotham_signal' && (
        <g>
          <circle cx="150" cy="150" r="142" fill="#080a0e" stroke="#fbbf24" strokeWidth="3" />
          {/* Warm Amber Gotham Searchlight Halo */}
          <ellipse cx="150" cy="150" rx="88" ry="62" fill="#fbbf24" fillOpacity="0.14" stroke="#fbbf24" strokeOpacity="0.45" strokeWidth="1.5" />
          <path d="M 76 150 Q 112 114 134 134 L 150 112 L 166 134 Q 188 114 224 150 Q 188 164 150 192 Q 112 164 76 150 Z" fill="#090b10" stroke="#fbbf24" strokeOpacity="0.48" strokeWidth="1.4" />
          {[...Array(12)].map((_, idx) => (
            <rect
              key={idx}
              x={idx % 3 === 0 ? '147.5' : '148.5'}
              y="18"
              width={idx % 3 === 0 ? '5' : '3'}
              height={idx % 3 === 0 ? '15' : '9'}
              fill={idx % 3 === 0 ? '#fbbf24' : '#94a3b8'}
              transform={`rotate(${idx * 30} 150 150)`}
            />
          ))}
          <text x="150" y="64" textAnchor="middle" dominantBaseline="central" fill="#fbbf24" fontSize="7" fontWeight="800" letterSpacing="2.6" fontFamily="'Orbitron', monospace">
            WAYNE-OS
          </text>
          <text x="150" y="236" textAnchor="middle" dominantBaseline="central" fill="#94a3b8" fontSize="6.2" fontWeight="800" letterSpacing="2" fontFamily="'JetBrains Mono', monospace">
            {showDate ? `GOTHAM • ${weekdayShort} ${dayStr}` : 'BATCOMPUTER'}
          </text>
        </g>
      )}

      {/* STYLE 43: GTA 6 VICE PALMS VI */}
      {styleId === 'vice_palm' && (
        <g>
          <defs>
            <linearGradient id={`${uid}-vice-dial-sky`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1d062d" />
              <stop offset="55%" stopColor="#581c87" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#9d174d" stopOpacity="0.55" />
            </linearGradient>
          </defs>
          <circle cx="150" cy="150" r="142" fill={`url(#${uid}-vice-dial-sky)`} stroke="#ff2e93" strokeWidth="3.2" />
          {/* Sliced Sunset Orb behind indices */}
          <circle cx="150" cy="164" r="76" fill="#ff8c42" fillOpacity="0.34" stroke="#fde047" strokeOpacity="0.4" strokeWidth="1.2" />
          {[155, 170, 185, 200].map((yPos, idx) => (
            <line key={idx} x1="78" y1={yPos} x2="222" y2={yPos} stroke="#1d062d" strokeWidth={2.5 + idx * 0.9} />
          ))}
          {/* Twin Silhouetted Coconut Palm Trees Inside Dial */}
          <g fill="#090214" stroke="#00f5d4" strokeOpacity="0.45" strokeWidth="0.9">
            <path d="M 80 250 Q 86 205 102 158 L 106 160 Q 93 206 90 250 Z" />
            <circle cx="101" cy="162" r="3.4" fill="#2a0a28" stroke="#fde047" strokeWidth="0.7" />
            <circle cx="107" cy="163" r="3.2" fill="#2a0a28" stroke="#fde047" strokeWidth="0.7" />
            <path d="M 103 158 Q 82 142 66 152 Q 86 150 103 158 Z" />
            <path d="M 103 158 Q 88 128 74 122 Q 94 138 103 158 Z" />
            <path d="M 103 158 Q 124 134 140 138 Q 122 146 103 158 Z" />

            <path d="M 220 250 Q 214 205 198 158 L 194 160 Q 207 206 210 250 Z" />
            <circle cx="199" cy="162" r="3.4" fill="#0d182b" stroke="#00f5d4" strokeWidth="0.7" />
            <circle cx="193" cy="163" r="3.2" fill="#0d182b" stroke="#fde047" strokeWidth="0.7" />
            <path d="M 197 158 Q 218 142 234 152 Q 214 150 197 158 Z" />
            <path d="M 197 158 Q 212 128 226 122 Q 206 138 197 158 Z" />
            <path d="M 197 158 Q 176 134 160 138 Q 178 146 197 158 Z" />
          </g>
          {[...Array(12)].map((_, idx) => (
            <rect
              key={idx}
              x="148"
              y="16"
              width="4"
              height={idx % 3 === 0 ? '14' : '8'}
              rx="2"
              fill={idx % 3 === 0 ? '#00f5d4' : '#ff2e93'}
              transform={`rotate(${idx * 30} 150 150)`}
            />
          ))}
          <text x="150" y="64" textAnchor="middle" dominantBaseline="central" fill="#fef08a" fontSize="8.5" fontWeight="900" letterSpacing="2.8" fontFamily="'Orbitron', sans-serif">
            VICE VI
          </text>
          <text x="150" y="236" textAnchor="middle" dominantBaseline="central" fill="#00f5d4" fontSize="6.2" fontWeight="800" letterSpacing="2.2" fontFamily="'JetBrains Mono', monospace">
            {showDate ? `LEONIDA • ${weekdayShort} ${dayStr}` : 'LEONIDA SUNSET'}
          </text>
        </g>
      )}

      {/* STYLE 44: MINECRAFT OVERWORLD BLOCK */}
      {styleId === 'creeper_dial' && (
        <g>
          <circle cx="150" cy="150" r="142" fill="#0d1a0f" stroke="#22c55e" strokeWidth="3.5" />
          {/* Top-center Voxel Creeper Medallion */}
          <g transform="translate(132, 46)">
            <rect x="0" y="0" width="36" height="36" rx="2" fill="#22c55e" fillOpacity="0.22" stroke="#4ade80" strokeWidth="1.5" />
            <rect x="6" y="7" width="8" height="8" fill="#4ade80" />
            <rect x="22" y="7" width="8" height="8" fill="#4ade80" />
            <rect x="14" y="15" width="8" height="7" fill="#4ade80" />
            <rect x="10" y="19" width="4" height="10" fill="#4ade80" />
            <rect x="22" y="19" width="4" height="10" fill="#4ade80" />
          </g>
          {[...Array(12)].map((_, idx) => (
            <rect
              key={idx}
              x="146.5"
              y="18"
              width="7"
              height={idx % 3 === 0 ? '12' : '7'}
              fill={idx % 3 === 0 ? '#22d3ee' : '#4ade80'}
              transform={`rotate(${idx * 30} 150 150)`}
            />
          ))}
          <text x="150" y="226" textAnchor="middle" dominantBaseline="central" fill="#4ade80" fontSize="6.4" fontWeight="800" letterSpacing="2" fontFamily="'JetBrains Mono', monospace">
            {showDate ? `OVERWORLD • ${weekdayShort} ${dayStr}` : 'LVL 30 XP'}
          </text>
        </g>
      )}

      {/* STYLE 45: PERSONA 5 PHANTOM CALLING */}
      {styleId === 'phantom_mask' && (
        <g>
          <circle cx="150" cy="150" r="142" fill="#09090b" stroke="#dc2626" strokeWidth="3.5" />
          {/* Skewed Stark Red/White Sector Shapes */}
          <polygon points="150,150 28,88 74,26" fill="#dc2626" fillOpacity="0.55" />
          <polygon points="150,150 272,212 226,274" fill="#dc2626" fillOpacity="0.55" />
          {/* Stark White Phantom Rebel Star */}
          <polygon points="150,48 156,64 173,65 160,76 164,92 150,83 136,92 140,76 127,65 144,64" fill="#ffffff" stroke="#050505" strokeWidth="1.5" />
          {[...Array(12)].map((_, idx) => (
            <polygon
              key={idx}
              points="146,16 154,16 151,32 149,32"
              fill={idx % 2 === 0 ? '#ffffff' : '#dc2626'}
              transform={`rotate(${idx * 30} 150 150)`}
            />
          ))}
          <text x="150" y="232" textAnchor="middle" dominantBaseline="central" fill="#ffffff" fontSize="6.5" fontWeight="900" letterSpacing="2.2" fontFamily="'Plus Jakarta Sans', sans-serif">
            {showDate ? `PHANTOM • ${weekdayShort} ${dayStr}` : 'TAKE YOUR TIME'}
          </text>
        </g>
      )}

      {/* STYLE 46: ELDEN RING GOLDEN ORDER */}
      {styleId === 'golden_order' && (
        <g>
          <circle cx="150" cy="150" r="142" fill="#0c0904" stroke="#d97706" strokeWidth="3" />
          {/* Four Interlocking Great Runes */}
          <circle cx="150" cy="118" r="44" fill="none" stroke="#fbbf24" strokeOpacity="0.55" strokeWidth="2.2" />
          <circle cx="122" cy="160" r="42" fill="none" stroke="#f59e0b" strokeOpacity="0.48" strokeWidth="2" />
          <circle cx="178" cy="160" r="42" fill="none" stroke="#fef08a" strokeOpacity="0.48" strokeWidth="2" />
          <line x1="150" y1="48" x2="150" y2="252" stroke="#fef3c7" strokeOpacity="0.48" strokeWidth="2" />
          <path d="M 96 106 Q 150 144 204 106" fill="none" stroke="#fbbf24" strokeOpacity="0.52" strokeWidth="2" />
          {[...Array(12)].map((_, idx) => (
            <polygon
              key={idx}
              points="150,15 153,24 150,33 147,24"
              fill={idx % 3 === 0 ? '#fef08a' : '#d97706'}
              transform={`rotate(${idx * 30} 150 150)`}
            />
          ))}
          <text x="150" y="238" textAnchor="middle" dominantBaseline="central" fill="#fbbf24" fontSize="6.2" fontWeight="800" letterSpacing="2.4" fontFamily="'Orbitron', serif">
            {showDate ? `GRACE • ${weekdayShort} ${dayStr}` : 'ELDEN RING'}
          </text>
        </g>
      )}

      {/* STYLE 47: GOD OF WAR NORDIC OMEGA */}
      {styleId === 'leviathan_rune' && (
        <g>
          <circle cx="150" cy="150" r="142" fill="#0b1220" stroke="#ef4444" strokeWidth="3.2" />
          <circle cx="150" cy="150" r="118" fill="none" stroke="#38bdf8" strokeOpacity="0.42" strokeWidth="1.8" strokeDasharray="10 6" />
          {/* Engraving Omega Crest */}
          <path d="M 122 104 H 134 V 96 A 20 20 0 1 1 166 96 V 104 H 178" fill="none" stroke="#ef4444" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
          {[...Array(24)].map((_, idx) => (
            <line
              key={idx}
              x1="150"
              y1="16"
              x2="150"
              y2={idx % 2 === 0 ? '29' : '22'}
              stroke={idx % 6 === 0 ? '#ef4444' : '#38bdf8'}
              strokeWidth={idx % 2 === 0 ? '2.4' : '1.2'}
              transform={`rotate(${idx * 15} 150 150)`}
            />
          ))}
          <text x="150" y="228" textAnchor="middle" dominantBaseline="central" fill="#7dd3fc" fontSize="6.4" fontWeight="800" letterSpacing="2.2" fontFamily="'Orbitron', serif">
            {showDate ? `MIDGARD • ${weekdayShort} ${dayStr}` : 'RAGNAROK'}
          </text>
        </g>
      )}

      {/* STYLE 48: ZELDA SHEIKAH TRIFORCE */}
      {styleId === 'triforce_slate' && (
        <g>
          <circle cx="150" cy="150" r="142" fill="#071722" stroke="#06b6d4" strokeWidth="3" />
          <circle cx="150" cy="150" r="116" fill="none" stroke="#22d3ee" strokeOpacity="0.35" strokeWidth="1.4" strokeDasharray="6 6" />
          {/* Golden Triforce Pyramid Emblem */}
          <g transform="translate(116, 48)" fill="#facc15" fillOpacity="0.85" stroke="#fde047" strokeWidth="1">
            <polygon points="34,0 48,24 20,24" />
            <polygon points="20,24 34,48 6,48" />
            <polygon points="48,24 62,48 34,48" />
          </g>
          {[...Array(12)].map((_, idx) => (
            <circle
              key={idx}
              cx="150"
              cy="22"
              r={idx % 3 === 0 ? '3.5' : '2'}
              fill={idx % 3 === 0 ? '#facc15' : '#22d3ee'}
              transform={`rotate(${idx * 30} 150 150)`}
            />
          ))}
          <text x="150" y="232" textAnchor="middle" dominantBaseline="central" fill="#22d3ee" fontSize="6.4" fontWeight="800" letterSpacing="2.2" fontFamily="'Orbitron', monospace">
            {showDate ? `HYRULE • ${weekdayShort} ${dayStr}` : 'SHEIKAH SLATE'}
          </text>
        </g>
      )}

      {/* STYLE 49: HALO MJOLNIR VISOR */}
      {styleId === 'mjolnir_visor' && (
        <g>
          <circle cx="150" cy="150" r="142" fill="#0b1523" stroke="#fbbf24" strokeWidth="3.2" />
          <polygon points={buildPolygonPoints(150, 150, 6, 114, 0)} fill="#fbbf24" fillOpacity="0.06" stroke="#fbbf24" strokeOpacity="0.45" strokeWidth="1.5" />
          <polygon points={buildPolygonPoints(150, 150, 6, 78, 30)} fill="none" stroke="#38bdf8" strokeOpacity="0.45" strokeWidth="1.2" />
          {[...Array(12)].map((_, idx) => (
            <rect
              key={idx}
              x="148"
              y="16"
              width="4"
              height={idx % 3 === 0 ? '14' : '8'}
              fill={idx % 3 === 0 ? '#fbbf24' : '#38bdf8'}
              transform={`rotate(${idx * 30} 150 150)`}
            />
          ))}
          <text x="150" y="66" textAnchor="middle" dominantBaseline="central" fill="#fbbf24" fontSize="6.8" fontWeight="800" letterSpacing="2.4" fontFamily="'Orbitron', monospace">
            UNSC // 117
          </text>
          <text x="150" y="234" textAnchor="middle" dominantBaseline="central" fill="#38bdf8" fontSize="6.2" fontWeight="800" letterSpacing="2" fontFamily="'JetBrains Mono', monospace">
            {showDate ? `MJOLNIR • ${weekdayShort} ${dayStr}` : 'SHIELDS 100%'}
          </text>
        </g>
      )}

      {/* STYLE 50: PAC-MAN ARCADE MAZE */}
      {styleId === 'arcade_maze' && (
        <g>
          <circle cx="150" cy="150" r="142" fill="#03071d" stroke="#2563eb" strokeWidth="4" />
          <circle cx="150" cy="150" r="126" fill="none" stroke="#38bdf8" strokeOpacity="0.48" strokeWidth="1.4" />
          {/* Power Pellets on Hours, Classic Pac-Man at 12 */}
          {[...Array(12)].map((_, idx) => (
            <circle
              key={idx}
              cx="150"
              cy="22"
              r={idx % 3 === 0 ? '4.8' : '2.2'}
              fill={idx % 3 === 0 ? '#fef08a' : '#ffffff'}
              transform={`rotate(${idx * 30} 150 150)`}
            />
          ))}
          <path d="M 150 74 L 166 64 A 18 18 0 1 0 166 84 Z" fill="#facc15" />
          <text x="150" y="232" textAnchor="middle" dominantBaseline="central" fill="#fde047" fontSize="6.6" fontWeight="900" letterSpacing="2.2" fontFamily="'JetBrains Mono', monospace">
            {showDate ? `1UP • ${weekdayShort} ${dayStr}` : 'INSERT COIN'}
          </text>
        </g>
      )}
    </g>
  );
});

export interface AnalogClockDialProps {
  styleId: AnalogStyle;
  motionMode: AnalogMotion;
  timezone: string;
  baseTime: Date;
  is24Hour: boolean;
  showSeconds: boolean;
  showDate: boolean;
  fontStyle: FontStyle;
  themeConfig: ThemeStyles;
  dayProgress: number;
  ampm: string;
}

export const AnalogClockDial: React.FC<AnalogClockDialProps> = ({
  styleId,
  motionMode,
  timezone,
  baseTime,
  is24Hour,
  showSeconds,
  showDate,
  fontStyle,
  themeConfig,
  dayProgress,
  ampm,
}) => {
  const uid = useId().replace(/:/g, '');
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPrefersReducedMotion(mq.matches);
    update();
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, []);

  const isSweeping = motionMode === 'sweep' && showSeconds && !prefersReducedMotion;
  const [liveSnapshot, setLiveSnapshot] = useState<AnalogTimeSnapshot>(() =>
    getTimezoneSnapshot(Date.now(), timezone)
  );

  useEffect(() => {
    if (!isSweeping) return;
    let rafId = 0;
    const loop = () => {
      setLiveSnapshot(getTimezoneSnapshot(Date.now(), timezone));
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [isSweeping, timezone]);

  const activeSnapshot: AnalogTimeSnapshot = useMemo(() => {
    if (isSweeping) return liveSnapshot;
    return {
      nowMs: baseTime.getTime(),
      hours24: baseTime.getHours(),
      minutes: baseTime.getMinutes(),
      seconds: baseTime.getSeconds(),
      milliseconds: 0,
      dayNum: baseTime.getDate(),
      weekdayShort: baseTime.toLocaleDateString('en-US', { weekday: 'short' }).slice(0, 3).toUpperCase(),
      monthShort: baseTime.toLocaleDateString('en-US', { month: 'short' }).slice(0, 3).toUpperCase(),
    };
  }, [isSweeping, liveSnapshot, baseTime]);

  const secFloat = activeSnapshot.seconds + (isSweeping ? activeSnapshot.milliseconds / 1000 : 0);
  const continuousSec = activeSnapshot.nowMs / 1000;
  const secAngle = secFloat * 6;
  const minAngle = activeSnapshot.minutes * 6 + secFloat * 0.1;
  const hrAngle = (activeSnapshot.hours24 % 12) * 30 + activeSnapshot.minutes * 0.5 + secFloat * (0.5 / 60);

  const isLight = Boolean(themeConfig.isLight);
  const dialBase = themeConfig.dialBg;
  const borderAccent = themeConfig.dialBorder;
  const secColor = themeConfig.handSec;
  const minColor = themeConfig.handMin;
  const hrColor = themeConfig.handHr;
  const darkCavityHr = isLight ? '#fde68a' : hrColor;
  const darkCavityMin = isLight ? '#f8fafc' : minColor;
  const darkCavitySec = isLight ? '#38bdf8' : secColor;
  const bevelEdge = isLight ? 'rgba(15,23,42,0.2)' : 'rgba(255,255,255,0.22)';
  const shadowColor = isLight ? 'rgba(15,23,42,0.18)' : 'rgba(0,0,0,0.6)';
  const handShadowStyle = { filter: `drop-shadow(0 2px 4px ${shadowColor})` };

  const timezoneLabel = useMemo(() => {
    if (!timezone || timezone === 'local') return 'LOCAL';
    const segment = timezone.split('/').pop() || timezone;
    return segment.replace(/_/g, ' ').slice(0, 6).toUpperCase();
  }, [timezone]);

  // Pilot 6 o'clock day-reserve sub-dial needle angle (-135deg to +135deg)
  const pilotNeedleAngle = -135 + (Math.min(100, Math.max(0, dayProgress)) / 100) * 270;

  // Minute-bucketed lunar phase so static dial remains smoothly memoized during 60fps sweep
  const minuteBucket = Math.floor(baseTime.getTime() / 60000);
  const lunarPhase = useMemo(() => computeLunarPhaseFraction(minuteBucket * 60000), [minuteBucket]);

  // Live complication angles for Tourbillon cage, Chronograph sub-dials, Orbital nodes & 6 Showcase Dials
  const tourbillonCageAngle = (secFloat * 60) % 360;
  const chrono24Angle = ((activeSnapshot.hours24 + activeSnapshot.minutes / 60) / 24) * 360;

  const orbHrRad = (((hrAngle % 360) - 90) * Math.PI) / 180;
  const orbMinRad = (((minAngle % 360) - 90) * Math.PI) / 180;
  const orbSecRad = (((secAngle % 360) - 90) * Math.PI) / 180;
  const orbHrCirc = 2 * Math.PI * 64;
  const orbMinCirc = 2 * Math.PI * 94;
  const orbSecCirc = 2 * Math.PI * 124;

  // Real-time J2000 planetary longitudes (Solar System Orrery) & continuous motion angles
  const solarLongitudes = styleId === 'orrery' ? computeSolarSystemLongitudes(activeSnapshot.nowMs) : null;
  const solarCoronaAngle = (continuousSec * 8) % 360;
  const earthMoonAngle = (continuousSec * 42) % 360;
  const galaxySpinAngle = (continuousSec * 5.5) % 360;
  const galaxyCounterAngle = (-continuousSec * 1.6) % 360;
  const astrolabeReteAngle = (continuousSec * 4.5) % 360;
  const blackholePlasmaAngle = (continuousSec * 38) % 360;
  const blackholeRingAngle = (-continuousSec * 26) % 360;
  const balanceWheelAngle = prefersReducedMotion ? 0 : Math.sin(continuousSec * Math.PI * 8) * 26;

  return (
    <svg viewBox="0 0 300 300" className="w-full h-full drop-shadow-2xl select-none">
      <defs>
        <radialGradient id={`${uid}-dial-depth`} cx="50%" cy="46%" r="55%">
          <stop offset="0%" stopColor={isLight ? '#ffffff' : '#ffffff'} stopOpacity={isLight ? '0.55' : '0.06'} />
          <stop offset="68%" stopColor={isLight ? '#e2e8f0' : '#000000'} stopOpacity="0" />
          <stop offset="100%" stopColor={isLight ? '#0f172a' : '#000000'} stopOpacity={isLight ? '0.09' : '0.38'} />
        </radialGradient>

        <radialGradient id={`${uid}-atelier-orb`} cx="35%" cy="32%" r="65%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
          <stop offset="35%" stopColor={secColor} stopOpacity="0.95" />
          <stop offset="100%" stopColor={borderAccent} stopOpacity="0.95" />
        </radialGradient>

        <radialGradient id={`${uid}-moon-glow`} cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#fffbeb" stopOpacity="1" />
          <stop offset="60%" stopColor="#fde68a" stopOpacity="0.96" />
          <stop offset="100%" stopColor="#d97706" stopOpacity="0.92" />
        </radialGradient>

        <radialGradient id={`${uid}-space-dome`} cx="50%" cy="48%" r="54%">
          <stop offset="0%" stopColor="#0f1b3d" stopOpacity="1" />
          <stop offset="52%" stopColor="#070c1e" stopOpacity="1" />
          <stop offset="100%" stopColor="#02040a" stopOpacity="1" />
        </radialGradient>

        <radialGradient id={`${uid}-sun-core`} cx="45%" cy="42%" r="55%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="36%" stopColor="#fef08a" stopOpacity="1" />
          <stop offset="72%" stopColor="#f59e0b" stopOpacity="0.96" />
          <stop offset="100%" stopColor="#ea580c" stopOpacity="0.85" />
        </radialGradient>

        <radialGradient id={`${uid}-galaxy-core`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
          <stop offset="22%" stopColor="#fef08a" stopOpacity="0.85" />
          <stop offset="50%" stopColor={darkCavitySec} stopOpacity="0.42" />
          <stop offset="78%" stopColor="#7c3aed" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#02040a" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={`${uid}-orrery-comet`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
          <stop offset="60%" stopColor="#bae6fd" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.98" />
        </linearGradient>

        <radialGradient id={`${uid}-bh-halo`} cx="50%" cy="50%" r="50%">
          <stop offset="28%" stopColor="#000000" stopOpacity="0" />
          <stop offset="46%" stopColor="#fb923c" stopOpacity="0.58" />
          <stop offset="64%" stopColor="#f59e0b" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={`${uid}-bh-disk`} x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#9a3412" stopOpacity="0.12" />
          <stop offset="20%" stopColor="#f97316" stopOpacity="0.88" />
          <stop offset="42%" stopColor="#fef08a" stopOpacity="0.98" />
          <stop offset="52%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="65%" stopColor="#fbbf24" stopOpacity="0.95" />
          <stop offset="84%" stopColor="#ea580c" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#7c2d12" stopOpacity="0.1" />
        </linearGradient>

        <radialGradient id={`${uid}-ruby-jewel`} cx="35%" cy="32%" r="65%">
          <stop offset="0%" stopColor="#fda4af" stopOpacity="1" />
          <stop offset="45%" stopColor="#e11d48" stopOpacity="1" />
          <stop offset="100%" stopColor="#881337" stopOpacity="1" />
        </radialGradient>

        <linearGradient id={`${uid}-synth-sky`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#060214" />
          <stop offset="48%" stopColor="#1e0742" />
          <stop offset="82%" stopColor="#581c87" />
          <stop offset="100%" stopColor="#db2777" />
        </linearGradient>

        <linearGradient id={`${uid}-synth-sun`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="38%" stopColor="#fb923c" />
          <stop offset="72%" stopColor="#f43f5e" />
          <stop offset="100%" stopColor="#c026d3" />
        </linearGradient>

        <linearGradient id={`${uid}-radar-grad`} x1="15%" y1="65%" x2="95%" y2="5%">
          <stop offset="0%" stopColor={secColor} stopOpacity="0" />
          <stop offset="55%" stopColor={secColor} stopOpacity="0.09" />
          <stop offset="100%" stopColor={secColor} stopOpacity="0.28" />
        </linearGradient>

        <linearGradient id={`${uid}-glass-sheen`} x1="0%" y1="0%" x2="80%" y2="85%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={isLight ? '0.45' : '0.11'} />
          <stop offset="42%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>

        <clipPath id={`${uid}-roman-clip`}>
          <circle cx="150" cy="150" r="76" />
        </clipPath>

        <clipPath id={`${uid}-geneva-clip`}>
          <path d="M 80 150 A 70 70 0 0 1 220 150 Z" />
        </clipPath>

        <clipPath id={`${uid}-moon-clip`}>
          <path d="M 110 202 A 40 40 0 0 1 190 202 Q 170 191 160 198 A 10.5 10.5 0 0 1 140 198 Q 130 191 110 202 Z" />
        </clipPath>

        <clipPath id={`${uid}-dome-clip`}>
          <circle cx="150" cy="150" r="130" />
        </clipPath>

        <clipPath id={`${uid}-astrolabe-clip`}>
          <circle cx="150" cy="150" r="116" />
        </clipPath>

        <clipPath id={`${uid}-gears-clip`}>
          <circle cx="150" cy="150" r="115" />
        </clipPath>

        <clipPath id={`${uid}-synth-sun-clip`}>
          <circle cx="150" cy="130" r="52" />
        </clipPath>

        <filter id={`${uid}-nebula-blur`} x="-35%" y="-35%" width="170%" height="170%">
          <feGaussianBlur stdDeviation="5.2" />
        </filter>

        <filter id={`${uid}-bh-glow`} x="-35%" y="-35%" width="170%" height="170%">
          <feGaussianBlur stdDeviation="3.0" />
        </filter>
      </defs>

      {/* Memoized Static Watch Dial Layers */}
      <AnalogDialFace
        uid={uid}
        styleId={styleId}
        themeConfig={themeConfig}
        fontStyle={fontStyle}
        is24Hour={is24Hour}
        showDate={showDate}
        dayProgress={dayProgress}
        ampm={ampm}
        dayNum={activeSnapshot.dayNum}
        weekdayShort={activeSnapshot.weekdayShort}
        monthShort={activeSnapshot.monthShort}
        timezoneLabel={timezoneLabel}
        lunarPhase={lunarPhase}
      />

      {/* Telemetry Dynamic Radar Sweep Cone */}
      {styleId === 'telemetry' && showSeconds && (
        <g transform={`rotate(${secAngle} 150 150)`} pointerEvents="none">
          <path
            d="M 150 150 L 65.7 56.4 A 126 126 0 0 1 150 24 Z"
            fill={`url(#${uid}-radar-grad)`}
          />
        </g>
      )}

      {/* Pilot Sub-Dial Live Needle */}
      {styleId === 'pilot' && (
        <g transform={`rotate(${pilotNeedleAngle} 150 204)`} pointerEvents="none">
          <line x1="150" y1="208" x2="150" y2="190" stroke={secColor} strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="150" cy="204" r="2.2" fill={secColor} />
        </g>
      )}

      {/* Tourbillon Live Rotating Escapement Lyre Cage at 6 o'clock */}
      {styleId === 'tourbillon' && (
        <g pointerEvents="none">
          <g transform={`rotate(${tourbillonCageAngle} 150 198)`}>
            <circle cx="150" cy="198" r="21" fill="none" stroke={secColor} strokeWidth="1.4" strokeOpacity="0.85" />
            <circle cx="150" cy="198" r="14" fill="none" stroke={borderAccent} strokeWidth="1.1" strokeDasharray="3 2.5" />
            {[0, 120, 240].map((sp) => (
              <g key={sp} transform={`rotate(${sp} 150 198)`}>
                <line x1="150" y1="177" x2="150" y2="198" stroke={secColor} strokeWidth="1.5" strokeLinecap="round" />
                <circle cx="150" cy="177" r="1.8" fill={borderAccent} />
              </g>
            ))}
          </g>
          <circle cx="150" cy="198" r="3.4" fill={secColor} stroke="#ffffff" strokeWidth="0.9" />
        </g>
      )}

      {/* Chronograph Live Tri-Compax Sub-Dial Needles */}
      {styleId === 'chronograph' && (
        <g pointerEvents="none">
          {/* 9h Running Seconds Sub-Dial Needle */}
          <g transform={`rotate(${secAngle} 102 150)`}>
            <line x1="102" y1="155" x2="102" y2="132" stroke={secColor} strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="102" cy="150" r="2.3" fill={secColor} />
          </g>
          {/* 3h 24-Hour Indicator Sub-Dial Needle */}
          <g transform={`rotate(${chrono24Angle} 198 150)`}>
            <line x1="198" y1="155" x2="198" y2="133" stroke={hrColor} strokeWidth="1.7" strokeLinecap="round" />
            <circle cx="198" cy="150" r="2.3" fill={hrColor} />
          </g>
          {/* 6h Minute Totalizer Sub-Dial Needle */}
          <g transform={`rotate(${minAngle} 150 198)`}>
            <line x1="150" y1="203" x2="150" y2="180" stroke={minColor} strokeWidth="1.7" strokeLinecap="round" />
            <circle cx="150" cy="198" r="2.3" fill={minColor} />
          </g>
        </g>
      )}

      {/* Orbital HUD Live Sweeping Progress Rings & Planetary Time Nodes */}
      {styleId === 'orbital' && (
        <g pointerEvents="none">
          {/* Hours Ring (r=64) */}
          <circle
            cx="150"
            cy="150"
            r="64"
            fill="none"
            stroke={hrColor}
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeDasharray={orbHrCirc}
            strokeDashoffset={orbHrCirc * (1 - (hrAngle % 360) / 360)}
            transform="rotate(-90 150 150)"
          />
          <circle
            cx={150 + 64 * Math.cos(orbHrRad)}
            cy={150 + 64 * Math.sin(orbHrRad)}
            r="4.6"
            fill="#ffffff"
            stroke={hrColor}
            strokeWidth="2.2"
            style={{ filter: `drop-shadow(0 0 6px ${hrColor})` }}
          />

          {/* Minutes Ring (r=94) */}
          <circle
            cx="150"
            cy="150"
            r="94"
            fill="none"
            stroke={minColor}
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeDasharray={orbMinCirc}
            strokeDashoffset={orbMinCirc * (1 - (minAngle % 360) / 360)}
            transform="rotate(-90 150 150)"
          />
          <circle
            cx={150 + 94 * Math.cos(orbMinRad)}
            cy={150 + 94 * Math.sin(orbMinRad)}
            r="4.8"
            fill="#ffffff"
            stroke={minColor}
            strokeWidth="2.2"
            style={{ filter: `drop-shadow(0 0 6px ${minColor})` }}
          />

          {/* Seconds Orbit Ring (r=124) */}
          {showSeconds && (
            <>
              <circle
                cx="150"
                cy="150"
                r="124"
                fill="none"
                stroke={secColor}
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeDasharray={orbSecCirc}
                strokeDashoffset={orbSecCirc * (1 - (secAngle % 360) / 360)}
                transform="rotate(-90 150 150)"
              />
              <circle
                cx={150 + 124 * Math.cos(orbSecRad)}
                cy={150 + 124 * Math.sin(orbSecRad)}
                r="5.2"
                fill="#ffffff"
                stroke={secColor}
                strokeWidth="2.2"
                style={{ filter: `drop-shadow(0 0 8px ${secColor})` }}
              />
            </>
          )}
        </g>
      )}

      {/* STYLE 15 DYNAMIC: SOLAR SYSTEM ORRERY LIVE PLANETS, MOON & COMET */}
      {styleId === 'orrery' && solarLongitudes && (
        <g pointerEvents="none">
          {/* Central Radiant Sun with Slowly Rotating Solar Corona */}
          <circle cx="150" cy="150" r="24" fill="#f59e0b" fillOpacity="0.2" />
          <g transform={`rotate(${solarCoronaAngle} 150 150)`} opacity="0.65">
            {[...Array(12)].map((_, idx) => (
              <line
                key={idx}
                x1="150"
                y1="131.5"
                x2="150"
                y2="136.5"
                stroke="#fde68a"
                strokeWidth={idx % 2 === 0 ? '1.6' : '1'}
                strokeLinecap="round"
                transform={`rotate(${idx * 30} 150 150)`}
              />
            ))}
          </g>
          <circle
            cx="150"
            cy="150"
            r="13.5"
            fill={`url(#${uid}-sun-core)`}
            style={{ filter: 'drop-shadow(0 0 10px rgba(251,191,36,0.8))' }}
          />

          {/* 6 Real-Time J2000 Heliocentric Planets */}
          {(() => {
            const pos = (deg: number, r: number) => {
              const rad = ((deg - 90) * Math.PI) / 180;
              return { x: 150 + r * Math.cos(rad), y: 150 + r * Math.sin(rad) };
            };
            const merc = pos(solarLongitudes.mercury, 33);
            const venus = pos(solarLongitudes.venus, 47);
            const earth = pos(solarLongitudes.earth, 64);
            const mars = pos(solarLongitudes.mars, 80);
            const jup = pos(solarLongitudes.jupiter, 100);
            const sat = pos(solarLongitudes.saturn, 118);
            const moonRad = ((earthMoonAngle - 90) * Math.PI) / 180;
            const moonX = earth.x + 9.4 * Math.cos(moonRad);
            const moonY = earth.y + 9.4 * Math.sin(moonRad);

            return (
              <>
                {/* Mercury */}
                <circle cx={merc.x} cy={merc.y} r="2.8" fill="#cbd5e1" stroke="#475569" strokeWidth="0.6" />

                {/* Venus */}
                <circle cx={venus.x} cy={venus.y} r="5.6" fill="#fde68a" fillOpacity="0.2" />
                <circle cx={venus.x} cy={venus.y} r="4.0" fill="#fde68a" stroke="#d97706" strokeWidth="0.6" />

                {/* Earth + Live Orbiting Moon */}
                <circle cx={earth.x} cy={earth.y} r="9.4" fill="none" stroke="rgba(186,230,253,0.34)" strokeWidth="0.6" />
                <circle cx={earth.x} cy={earth.y} r="6.8" fill="#38bdf8" fillOpacity="0.22" />
                <circle cx={earth.x} cy={earth.y} r="4.6" fill="#0284c7" stroke="#bae6fd" strokeWidth="0.7" />
                <path
                  d={`M ${earth.x - 2.4} ${earth.y - 1.2} Q ${earth.x} ${earth.y - 2.6} ${earth.x + 2.2} ${earth.y + 0.4} Q ${earth.x} ${earth.y + 2.2} ${earth.x - 1.8} ${earth.y + 1.2} Z`}
                  fill="#22c55e"
                  fillOpacity="0.88"
                />
                <circle cx={moonX} cy={moonY} r="1.75" fill="#f1f5f9" stroke="#64748b" strokeWidth="0.4" />

                {/* Mars */}
                <circle cx={mars.x} cy={mars.y} r="5.2" fill="#f97316" fillOpacity="0.2" />
                <circle cx={mars.x} cy={mars.y} r="3.6" fill="#ea580c" stroke="#fdba74" strokeWidth="0.55" />
                <circle cx={mars.x - 0.8} cy={mars.y - 1.6} r="0.8" fill="#fff7ed" fillOpacity="0.8" />

                {/* Jupiter with Cloud Bands & Great Red Spot */}
                <circle cx={jup.x} cy={jup.y} r="9.8" fill="#fdba74" fillOpacity="0.18" />
                <circle cx={jup.x} cy={jup.y} r="6.9" fill="#fed7aa" stroke="#b45309" strokeWidth="0.7" />
                <line x1={jup.x - 6.1} y1={jup.y - 2.1} x2={jup.x + 6.1} y2={jup.y - 2.1} stroke="#c2410c" strokeWidth="1.4" strokeOpacity="0.7" />
                <line x1={jup.x - 6.4} y1={jup.y + 1.2} x2={jup.x + 6.4} y2={jup.y + 1.2} stroke="#9a3412" strokeWidth="1.2" strokeOpacity="0.65" />
                <ellipse cx={jup.x + 2.1} cy={jup.y + 2.2} rx="1.6" ry="1.05" fill="#dc2626" />

                {/* Saturn with Authentic Back/Front Tilted Double Rings */}
                <g transform={`rotate(-24 ${sat.x} ${sat.y})`}>
                  <path
                    d={`M ${sat.x - 12.6} ${sat.y} A 12.6 4.1 0 0 1 ${sat.x + 12.6} ${sat.y}`}
                    fill="none"
                    stroke="#fde68a"
                    strokeWidth="2.4"
                    strokeOpacity="0.75"
                  />
                  <circle cx={sat.x} cy={sat.y} r="5.5" fill="#fef08a" stroke="#b45309" strokeWidth="0.65" />
                  <path
                    d={`M ${sat.x - 12.6} ${sat.y} A 12.6 4.1 0 0 0 ${sat.x + 12.6} ${sat.y}`}
                    fill="none"
                    stroke="#fef3c7"
                    strokeWidth="2.5"
                    strokeOpacity="0.92"
                  />
                  <path
                    d={`M ${sat.x - 9.8} ${sat.y} A 9.8 3.1 0 0 0 ${sat.x + 9.8} ${sat.y}`}
                    fill="none"
                    stroke="#d97706"
                    strokeWidth="0.9"
                    strokeOpacity="0.65"
                  />
                </g>
              </>
            );
          })()}

          {/* Live Sweeping Comet Synced to Seconds Hand */}
          {showSeconds && (
            <g transform={`rotate(${secAngle} 150 150)`}>
              <path
                d="M 88 41 A 126.5 126.5 0 0 1 150 23.5"
                fill="none"
                stroke={`url(#${uid}-orrery-comet)`}
                strokeWidth="2.6"
                strokeLinecap="round"
              />
              <circle cx="150" cy="23.5" r="5.5" fill="#38bdf8" fillOpacity="0.35" />
              <circle cx="150" cy="23.5" r="2.3" fill="#ffffff" />
            </g>
          )}
        </g>
      )}

      {/* STYLE 16 DYNAMIC: SPIRAL GALAXY ROTATING NEBULA & STAR CLUSTERS */}
      {styleId === 'galaxy' && (
        <g clipPath={`url(#${uid}-dome-clip)`} pointerEvents="none">
          {/* Counter-Drifting Deep Background Starfield */}
          <g transform={`rotate(${galaxyCounterAngle} 150 150)`}>
            {DIAL_DEEP_STARS.map((s, idx) => (
              <circle key={idx} cx={s.x} cy={s.y} r={s.r} fill="#cbd5e1" fillOpacity={s.op * 0.65} />
            ))}
          </g>

          {/* Rotating 4-Arm Barred Spiral Galaxy */}
          <g transform={`rotate(${galaxySpinAngle} 150 150)`}>
            <circle cx="150" cy="150" r="95" fill={`url(#${uid}-galaxy-core)`} />
            <g filter={`url(#${uid}-nebula-blur)`}>
              {DIAL_GALAXY_ARMS.map((arm, idx) => {
                const armCol = arm.tone === 'c1' ? darkCavitySec : arm.tone === 'c2' ? '#a855f7' : '#38bdf8';
                return (
                  <g key={idx}>
                    <path d={arm.main} fill="none" stroke={armCol} strokeWidth="18" strokeOpacity="0.34" strokeLinecap="round" />
                    <path d={arm.main} fill="none" stroke={armCol} strokeWidth="8.5" strokeOpacity="0.46" strokeLinecap="round" />
                    <path d={arm.sub} fill="none" stroke="#f472b6" strokeWidth="6.5" strokeOpacity="0.32" strokeLinecap="round" />
                    <path d={arm.main} fill="none" stroke="#e0f2fe" strokeWidth="2.4" strokeOpacity="0.38" strokeLinecap="round" />
                  </g>
                );
              })}
              {/* Soft Diffused Galactic Bar Aura */}
              <ellipse cx="150" cy="150" rx="28" ry="11" transform="rotate(14 150 150)" fill="#fef08a" fillOpacity="0.58" />
            </g>

            {/* Glowing Tilted Galactic Core Bar */}
            <ellipse cx="150" cy="150" rx="18" ry="6.8" transform="rotate(14 150 150)" fill="#fef08a" fillOpacity="0.52" />
            <ellipse cx="150" cy="150" rx="11" ry="4.4" transform="rotate(14 150 150)" fill="#ffffff" fillOpacity="0.92" />

            {/* Spiral Arm Star Clusters & H-II Regions */}
            {DIAL_GALAXY_STARS.map((st, idx) => {
              const col =
                st.hue === 'white'
                  ? '#ffffff'
                  : st.hue === 'gold'
                    ? '#fde68a'
                    : st.hue === 'pink'
                      ? '#f472b6'
                      : st.hue === 'c1'
                        ? darkCavitySec
                        : '#7dd3fc';
              return <circle key={idx} cx={st.x} cy={st.y} r={st.r} fill={col} fillOpacity={st.op} />;
            })}
          </g>
        </g>
      )}

      {/* STYLE 17 DYNAMIC: ASTROLABE ROTATING GOLDEN ZODIAC RETE & STAR POINTERS */}
      {styleId === 'astrolabe' && (
        <g clipPath={`url(#${uid}-astrolabe-clip)`} pointerEvents="none">
          <g transform={`rotate(${astrolabeReteAngle} 150 150)`}>
            {/* Pierced Equatorial Support Arcs */}
            <circle
              cx="150"
              cy="150"
              r="105"
              fill="none"
              stroke={isLight ? '#92400e' : '#d4af37'}
              strokeWidth="2.4"
              strokeOpacity="0.62"
              strokeDasharray="68 24"
            />
            <line
              x1="46"
              y1="150"
              x2="254"
              y2="150"
              stroke={isLight ? '#92400e' : '#d4af37'}
              strokeWidth="1.6"
              strokeOpacity="0.55"
            />
            <line
              x1="150"
              y1="46"
              x2="150"
              y2="254"
              stroke={isLight ? '#92400e' : '#d4af37'}
              strokeWidth="1.6"
              strokeOpacity="0.55"
            />

            {/* Authentic Off-Center Ecliptic Zodiac Ring */}
            <circle
              cx="150"
              cy="126"
              r="76"
              fill="none"
              stroke={isLight ? '#78350f' : '#f5d08a'}
              strokeWidth="6.2"
              strokeOpacity="0.82"
            />
            <circle
              cx="150"
              cy="126"
              r="76"
              fill="none"
              stroke={isLight ? '#fef3c7' : '#0f172a'}
              strokeWidth="1.1"
              strokeDasharray="1.6 38.2"
            />
            <circle
              cx="150"
              cy="126"
              r="79.2"
              fill="none"
              stroke={isLight ? '#b45309' : '#fde68a'}
              strokeWidth="0.9"
            />
            <circle
              cx="150"
              cy="126"
              r="72.8"
              fill="none"
              stroke={isLight ? '#b45309' : '#fde68a'}
              strokeWidth="0.9"
            />

            {/* 6 Ornate Flame-Curved Astrolabe Star Pointers */}
            {[
              { x1: 150, y1: 50, qx: 162, qy: 72, x2: 156, y2: 88 },
              { x1: 222, y1: 126, qx: 204, qy: 112, x2: 188, y2: 118 },
              { x1: 78, y1: 126, qx: 96, qy: 112, x2: 112, y2: 118 },
              { x1: 204, y1: 180, qx: 184, qy: 174, x2: 176, y2: 160 },
              { x1: 96, y1: 180, qx: 116, qy: 174, x2: 124, y2: 160 },
              { x1: 150, y1: 202, qx: 140, qy: 186, x2: 148, y2: 174 },
            ].map((sp, idx) => (
              <g key={idx}>
                <path
                  d={`M ${sp.x1} ${sp.y1} Q ${sp.qx} ${sp.qy} ${sp.x2} ${sp.y2}`}
                  fill="none"
                  stroke={isLight ? '#78350f' : '#fde68a'}
                  strokeWidth="2.1"
                  strokeLinecap="round"
                />
                <circle cx={sp.x2} cy={sp.y2} r="2.1" fill={isLight ? '#d97706' : '#ffffff'} />
              </g>
            ))}
          </g>
        </g>
      )}

      {/* STYLE 18 DYNAMIC: SINGULARITY (Gargantua Gravitational Lensing & Relativistic Accretion) */}
      {styleId === 'blackhole' && (
        <g clipPath={`url(#${uid}-dome-clip)`} pointerEvents="none">
          {/* Gravitational Lensing Corona Halo */}
          <circle cx="150" cy="150" r="88" fill={`url(#${uid}-bh-halo)`} />

          {/* Tilted Relativistic Accretion Plane (-16 deg) */}
          <g transform="rotate(-16 150 150)">
            {/* Seamless Gravitationally Lensed Upper & Lower Light Envelope (Blurred Relativistic Bloom) */}
            <g filter={`url(#${uid}-bh-glow)`}>
              <ellipse cx="150" cy="146" rx="58" ry="52" fill="none" stroke="#f97316" strokeWidth="11" strokeOpacity="0.34" />
              <ellipse cx="150" cy="147" rx="51" ry="45" fill="none" stroke="#fde68a" strokeWidth="4.8" strokeOpacity="0.62" />
              <ellipse cx="150" cy="153" rx="46" ry="39" fill="none" stroke="#ea580c" strokeWidth="7.5" strokeOpacity="0.28" />
              <path
                d="M 30 150 A 120 27 0 0 1 270 150"
                fill="none"
                stroke={`url(#${uid}-bh-disk)`}
                strokeWidth="13"
                strokeOpacity="0.54"
                strokeLinecap="round"
              />
            </g>

            {/* Fine Continuous Relativistic Lensing Caustics */}
            <ellipse cx="150" cy="148" rx="46" ry="41" fill="none" stroke="#fffbeb" strokeWidth="1.25" strokeOpacity="0.55" />
            <ellipse cx="150" cy="152" rx="43" ry="37" fill="none" stroke="#fbbf24" strokeWidth="1.2" strokeOpacity="0.4" />

            {/* Back-Half Equatorial Accretion Disk */}
            <path
              d="M 32 150 A 118 27 0 0 1 268 150"
              fill="none"
              stroke={`url(#${uid}-bh-disk)`}
              strokeWidth="8.5"
              strokeOpacity="0.62"
              strokeLinecap="round"
            />

            {/* Event Horizon Pure Obsidian Shadow Sphere + Incandescent Photon Ring */}
            <circle cx="150" cy="150" r="35.5" fill="#000000" />
            <circle cx="150" cy="150" r="36.2" fill="none" stroke="#fb923c" strokeWidth="2.4" strokeOpacity="0.88" />
            <circle cx="150" cy="150" r="35.2" fill="none" stroke="#fffbeb" strokeWidth="1.15" strokeOpacity="0.95" />

            {/* Shimmering Einstein Photon Ring Arc */}
            <g transform={`rotate(${blackholeRingAngle} 150 150)`}>
              <circle
                cx="150"
                cy="150"
                r="38.2"
                fill="none"
                stroke="#ffffff"
                strokeWidth="1.4"
                strokeDasharray="24 44 12 68"
                strokeLinecap="round"
                strokeOpacity="0.85"
              />
            </g>

            {/* Front-Half Sweeping Relativistic Accretion Disk Crossing In Front of the Shadow */}
            <path
              d="M 28 150 A 122 28 0 0 0 272 150"
              fill="none"
              stroke="#ea580c"
              strokeWidth="15"
              strokeOpacity="0.38"
              strokeLinecap="round"
              filter={`url(#${uid}-bh-glow)`}
            />
            <path d="M 34 150 A 116 25 0 0 0 266 150" fill="none" stroke={`url(#${uid}-bh-disk)`} strokeWidth="7.5" strokeLinecap="round" />
            <path d="M 48 150 A 102 20 0 0 0 252 150" fill="none" stroke="#fffbeb" strokeWidth="2.2" strokeOpacity="0.92" strokeLinecap="round" />

            {/* Live Orbiting Doppler-Beamed Relativistic Plasma Filaments */}
            {[0, 120, 240].map((offset, idx) => {
              const deg = (blackholePlasmaAngle + offset) % 360;
              const rad = (deg * Math.PI) / 180;
              const rx = idx === 0 ? 104 : idx === 1 ? 84 : 64;
              const ry = rx * 0.21;
              const px = 150 + rx * Math.cos(rad);
              const py = 150 + ry * Math.sin(rad);
              // Hide plasma particles passing behind the event horizon shadow (upper half inside r=36)
              const behindHole = Math.sin(rad) < 0 && Math.abs(px - 150) < 37;
              if (behindHole) return null;
              return (
                <g key={idx}>
                  <ellipse cx={px} cy={py} rx={5.5 - idx * 0.8} ry="1.8" fill="#fef08a" fillOpacity="0.88" />
                  <circle cx={px} cy={py} r="1.4" fill="#ffffff" />
                </g>
              );
            })}
          </g>
        </g>
      )}

      {/* STYLE 19 DYNAMIC: AUTOMATON 5-WHEEL MESHING GEAR TRAIN & 4HZ BALANCE WHEEL */}
      {styleId === 'gears' && (
        <g clipPath={`url(#${uid}-gears-clip)`} pointerEvents="none">
          {/* 5 Mathematically Meshing Counter-Rotating Toothed Wheels */}
          {AUTOMATON_GEARS.map((g) => {
            const angle = (g.phaseOffset + continuousSec * g.speedDegPerSec) % 360;
            const fillCol =
              g.tone === 'gold'
                ? '#d4af37'
                : g.tone === 'steel'
                  ? '#94a3b8'
                  : g.tone === 'bronze'
                    ? '#c27849'
                    : g.tone === 'accent'
                      ? darkCavitySec
                      : '#cbd5e1';
            const strokeCol =
              g.tone === 'gold'
                ? '#fef08a'
                : g.tone === 'bronze'
                  ? '#fdba74'
                  : g.tone === 'accent'
                    ? '#ffffff'
                    : '#e2e8f0';

            return (
              <g key={g.id}>
                <g transform={`rotate(${angle} ${g.cx} ${g.cy})`}>
                  {/* Outer Toothed Gear Rim */}
                  <path d={g.path} fill={fillCol} fillOpacity="0.88" stroke={strokeCol} strokeWidth="0.65" strokeOpacity="0.7" />
                  {/* Openworked Cavity Cutout */}
                  <circle cx={g.cx} cy={g.cy} r={g.innerR} fill="#090e1a" stroke={fillCol} strokeWidth="1.2" />
                  {/* Sculpted Spokes */}
                  {[...Array(g.spokes)].map((_, spIdx) => (
                    <line
                      key={spIdx}
                      x1={g.cx}
                      y1={g.cy - g.innerR}
                      x2={g.cx}
                      y2={g.cy}
                      stroke={fillCol}
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      transform={`rotate(${(spIdx * 360) / g.spokes} ${g.cx} ${g.cy})`}
                    />
                  ))}
                  {/* Central Collet Hub */}
                  <circle cx={g.cx} cy={g.cy} r={g.hubR} fill={fillCol} stroke={strokeCol} strokeWidth="0.65" />
                </g>
                {/* Synthetic Ruby Pivot Bearing */}
                <circle cx={g.cx} cy={g.cy} r={g.id === 'barrel' ? 3.2 : 2.5} fill={`url(#${uid}-ruby-jewel)`} stroke="#fde68a" strokeWidth="0.7" />
              </g>
            );
          })}

          {/* Openworked Architectural Movement Bridges */}
          <path
            d="M 52 106 Q 100 76 150 150"
            fill="none"
            stroke="#475569"
            strokeWidth="5.2"
            strokeLinecap="round"
            strokeOpacity="0.62"
          />
          <path
            d="M 52 106 Q 100 76 150 150"
            fill="none"
            stroke="#e2e8f0"
            strokeWidth="0.8"
            strokeOpacity="0.45"
          />
          <path
            d="M 150 150 Q 198 104 238 148"
            fill="none"
            stroke="#475569"
            strokeWidth="4.6"
            strokeLinecap="round"
            strokeOpacity="0.58"
          />

          {/* Live 4Hz Oscillating Swiss Balance Wheel & Spiral Hairspring at (168, 204) */}
          <g>
            {/* Stationary Blued-Steel Balance Cock */}
            <path d="M 168 204 L 216 230" stroke="#38bdf8" strokeWidth="3.2" strokeLinecap="round" strokeOpacity="0.75" />
            {/* Coiled Spiral Hairspring */}
            <path d={BALANCE_HAIRSPRING_PATH} fill="none" stroke="#38bdf8" strokeWidth="0.9" strokeOpacity="0.88" />
            {/* Oscillating Balance Rim + Poise Screws */}
            <g transform={`rotate(${balanceWheelAngle} 168 204)`}>
              <circle cx="168" cy="204" r="20" fill="none" stroke="#f5d08a" strokeWidth="2.8" />
              <line x1="148" y1="204" x2="188" y2="204" stroke="#f5d08a" strokeWidth="2" />
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
                const rad = (deg * Math.PI) / 180;
                return (
                  <circle
                    key={deg}
                    cx={168 + 21.5 * Math.cos(rad)}
                    cy={204 + 21.5 * Math.sin(rad)}
                    r="1.15"
                    fill="#fde68a"
                  />
                );
              })}
            </g>
            {/* Incabloc Ruby Shock Jewel */}
            <circle cx="168" cy="204" r="3.4" fill={`url(#${uid}-ruby-jewel)`} stroke="#fde68a" strokeWidth="0.95" />
          </g>
        </g>
      )}

      {/* STYLE 20 DYNAMIC: SYNTHWAVE SCROLLING 3D LASER PERSPECTIVE GRID */}
      {styleId === 'cyberwave' && (
        <g clipPath={`url(#${uid}-dome-clip)`} pointerEvents="none">
          {[0, 1, 2, 3, 4, 5, 6].map((idx) => {
            const phase = ((idx / 7) + (prefersReducedMotion ? 0 : continuousSec * 0.3)) % 1;
            const y = 164 + Math.pow(phase, 2.2) * 120;
            return (
              <line
                key={idx}
                x1="18"
                y1={y}
                x2="282"
                y2={y}
                stroke={idx % 2 === 0 ? '#f472b6' : '#22d3ee'}
                strokeWidth={0.65 + phase * 1.45}
                strokeOpacity={0.28 + phase * 0.7}
              />
            );
          })}
        </g>
      )}

      {/* ================= HOUR HAND BY STYLE ================= */}
      <g transform={`rotate(${hrAngle} 150 150)`} style={handShadowStyle}>
        {styleId === 'chronometer' && (
          <>
            <polygon
              points="150,162 144.6,146 147.6,76 150,70 152.4,76 155.4,146"
              fill={hrColor}
              stroke={bevelEdge}
              strokeWidth="0.7"
            />
            <polygon points="150,162 150,70 152.4,76 155.4,146" fill="#000000" fillOpacity="0.22" />
            <line x1="150" y1="138" x2="150" y2="83" stroke="#ffffff" strokeOpacity="0.72" strokeWidth="1.4" strokeLinecap="round" />
          </>
        )}

        {styleId === 'bauhaus' && (
          <polygon
            points="146.3,162 146.3,82 150,75 153.7,82 153.7,162"
            fill={hrColor}
            stroke={bevelEdge}
            strokeWidth="0.7"
          />
        )}

        {styleId === 'diver' && (
          <>
            <rect x="147.3" y="105" width="5.4" height="55" rx="1.4" fill={hrColor} stroke={bevelEdge} strokeWidth="0.7" />
            <circle cx="150" cy="97.5" r="8.4" fill={dialBase} stroke={hrColor} strokeWidth="2.8" />
            <line x1="150" y1="97.5" x2="150" y2="89.5" stroke={hrColor} strokeWidth="1.6" />
            <line x1="150" y1="97.5" x2="156.9" y2="101.5" stroke={hrColor} strokeWidth="1.6" />
            <line x1="150" y1="97.5" x2="143.1" y2="101.5" stroke={hrColor} strokeWidth="1.6" />
            <polygon points="147.2,90 150,74 152.8,90" fill={hrColor} />
          </>
        )}

        {styleId === 'roman' && (
          <>
            <polygon points="148.2,158 148.8,94 151.2,94 151.8,158" fill={hrColor} />
            <circle cx="150" cy="161" r="2.6" fill={hrColor} />
            <circle cx="150" cy="88" r="5.8" fill="none" stroke={hrColor} strokeWidth="2.5" />
            <polygon points="148.7,82.5 150,67 151.3,82.5" fill={hrColor} />
          </>
        )}

        {styleId === 'pilot' && (
          <>
            <polygon
              points="150,162 144.8,144 146.5,84 150,72 153.5,84 155.2,144"
              fill={hrColor}
              stroke={bevelEdge}
              strokeWidth="0.9"
            />
            <polygon points="147.8,138 148,87 150,78 152,87 152.2,138" fill="#ffffff" fillOpacity="0.32" />
          </>
        )}

        {styleId === 'atelier' && (
          <polygon
            points="150,158 147.4,144 148.6,78 150,71 151.4,78 152.6,144"
            fill={hrColor}
          />
        )}

        {styleId === 'telemetry' && (
          <>
            <polygon
              points="146.5,160 144.8,104 150,73 155.2,104 153.5,160"
              fill={dialBase}
              fillOpacity="0.35"
              stroke={hrColor}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <polygon points="147.8,90 150,73 152.2,90" fill={hrColor} />
          </>
        )}

        {styleId === 'california' && (
          <>
            <polygon
              points="148,158 146.2,112 144.4,102 150,72 155.6,102 153.8,112 152,158"
              fill={hrColor}
              stroke={bevelEdge}
              strokeWidth="0.7"
            />
            <polygon
              points="147,108 146.3,102 150,79 153.7,102 153,108"
              fill="#ffffff"
              fillOpacity="0.45"
            />
          </>
        )}

        {styleId === 'tourbillon' && (
          <>
            <polygon
              points="150,162 145.6,142 147.2,86 150,72 152.8,86 154.4,142"
              fill={dialBase}
              fillOpacity="0.28"
              stroke={hrColor}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <polygon points="148,91 150,72 152,91" fill={hrColor} />
          </>
        )}

        {styleId === 'celestial' && (
          <>
            <path d="M 148,158 C 145.2,126 145.8,98 150,71 C 154.2,98 154.8,126 152,158 Z" fill={hrColor} stroke={bevelEdge} strokeWidth="0.7" />
            <circle cx="150" cy="86" r="2" fill="#ffffff" fillOpacity="0.65" />
          </>
        )}

        {styleId === 'chronograph' && (
          <>
            <rect x="146.8" y="84" width="6.4" height="74" rx="1.8" fill={hrColor} stroke={bevelEdge} strokeWidth="0.7" />
            <polygon points="147.8,85 150,70 152.2,85" fill={hrColor} />
            <line x1="150" y1="138" x2="150" y2="88" stroke="#ffffff" strokeOpacity="0.78" strokeWidth="1.6" strokeLinecap="round" />
          </>
        )}

        {styleId === 'artdeco' && (
          <>
            <polygon points="150,164 144.8,142 147.4,84 150,69 152.6,84 155.2,142" fill={hrColor} stroke={bevelEdge} strokeWidth="0.8" />
            <polygon points="150,164 150,69 152.6,84 155.2,142" fill="#000000" fillOpacity="0.22" />
          </>
        )}

        {styleId === 'orbital' && (
          <>
            <line x1="150" y1="150" x2="150" y2="86" stroke={hrColor} strokeWidth="2.6" strokeOpacity="0.88" strokeLinecap="round" />
            <line x1="150" y1="150" x2="150" y2="164" stroke={hrColor} strokeWidth="2.6" strokeOpacity="0.45" strokeLinecap="round" />
          </>
        )}

        {styleId === 'kintsugi' && (
          <>
            <polygon points="150,162 146.5,146 148.2,80 150,70 151.8,80 153.5,146" fill={hrColor} />
            <line x1="150" y1="142" x2="150" y2="75" stroke={borderAccent} strokeWidth="0.7" strokeOpacity="0.5" />
          </>
        )}

        {styleId === 'orrery' && (
          <>
            <polygon
              points="148.2,158 147.4,96 150,72 152.6,96 151.8,158"
              fill="#fde68a"
              stroke="#78350f"
              strokeWidth="0.8"
            />
            <polygon points="150,79 152,88 150,95 148,88" fill="#ffffff" />
          </>
        )}

        {styleId === 'galaxy' && (
          <>
            <polygon
              points="150,164 146.4,144 148,80 150,69 152,80 153.6,144"
              fill={darkCavityHr}
              stroke="#ffffff"
              strokeWidth="0.8"
            />
            <line x1="150" y1="138" x2="150" y2="78" stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round" />
          </>
        )}

        {styleId === 'astrolabe' && (
          <>
            <polygon
              points="148,162 148.4,98 151.6,98 152,162"
              fill={isLight ? '#78350f' : '#f5d08a'}
              stroke={isLight ? '#451a03' : '#78350f'}
              strokeWidth="0.6"
            />
            <circle cx="150" cy="90" r="6.2" fill="none" stroke={isLight ? '#78350f' : '#f5d08a'} strokeWidth="2.2" />
            <circle cx="150" cy="90" r="2.2" fill={isLight ? '#d97706' : '#fffbeb'} />
            <polygon points="148.4,84 150,69 151.6,84" fill={isLight ? '#78350f' : '#f5d08a'} />
          </>
        )}

        {styleId === 'blackhole' && (
          <>
            <polygon
              points="150,162 145.8,142 147.6,84 150,70 152.4,84 154.2,142"
              fill="#020617"
              stroke="#fde68a"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            <polygon points="148.2,90 150,72 151.8,90" fill="#fffbeb" />
          </>
        )}

        {styleId === 'gears' && (
          <>
            <polygon
              points="150,162 145.2,142 146.6,86 150,70 153.4,86 154.8,142"
              fill="rgba(2,6,23,0.45)"
              stroke={darkCavityHr}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <polygon points="148,92 150,71 152,92" fill="#ffffff" />
          </>
        )}

        {styleId === 'cyberwave' && (
          <>
            <polygon
              points="150,162 146,144 147.8,82 150,69 152.2,82 154,144"
              fill="#090418"
              stroke="#22d3ee"
              strokeWidth="2"
              strokeLinejoin="round"
              style={{ filter: 'drop-shadow(0 0 6px #22d3ee)' }}
            />
            <line x1="150" y1="138" x2="150" y2="78" stroke="#ffffff" strokeWidth="1.3" strokeLinecap="round" />
          </>
        )}

        {styleId === 'invincible' && (
          <polygon
            points="150,162 144.5,144 146.4,80 150,68 153.6,80 155.5,144"
            fill="#ffffff"
            stroke="#020617"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
        )}

        {styleId === 'dune' && (
          <>
            <polygon points="150,162 146.5,144 148.2,80 150,69 151.8,80 153.5,144" fill="#fde68a" stroke="#78350f" strokeWidth="0.9" />
            <line x1="150" y1="136" x2="150" y2="82" stroke="#38bdf8" strokeWidth="1.4" strokeLinecap="round" />
          </>
        )}

        {styleId === 'doomsday' && (
          <>
            <polygon points="146.5,162 146.5,82 150,68 153.5,82 153.5,162" fill="#e4e4e7" stroke="#09090b" strokeWidth="1.4" />
            <polygon points="148.2,92 150,73 151.8,92" fill="#ff2a00" />
          </>
        )}

        {styleId === 'spider_web' && (
          <>
            <polygon points="148.5,162 144.5,144 146.8,80 150,68 153.2,80 155.5,144" fill="#00f5ff" fillOpacity="0.85" transform="translate(-1.5 -1)" />
            <polygon points="148.5,162 144.5,144 146.8,80 150,68 153.2,80 155.5,144" fill="#ff2a85" fillOpacity="0.85" transform="translate(1.5 1)" />
            <polygon points="150,162 146,144 147.8,82 150,69 152.2,82 154,144" fill="#ffffff" />
          </>
        )}

        {styleId === 'evangelion' && (
          <>
            <polygon points="150,162 145.6,144 147.4,82 150,69 152.6,82 154.4,144" fill="#090503" stroke="#ff7b00" strokeWidth="2.1" strokeLinejoin="round" />
            <line x1="150" y1="138" x2="150" y2="80" stroke="#39ff14" strokeWidth="1.5" strokeLinecap="round" />
          </>
        )}

        {styleId === 'tron_disc' && (
          <>
            <polygon
              points="150,162 146,144 147.8,82 150,69 152.2,82 154,144"
              fill="#020812"
              stroke="#00f2ff"
              strokeWidth="2.1"
              strokeLinejoin="round"
              style={{ filter: 'drop-shadow(0 0 6px #00f2ff)' }}
            />
            <line x1="150" y1="136" x2="150" y2="79" stroke="#ffffff" strokeWidth="1.25" strokeLinecap="round" />
          </>
        )}

        {styleId === 'omnitrix' && (
          <>
            <polygon points="150,162 144.8,144 147,82 150,68 153,82 155.2,144" fill="#0f172a" stroke="#cbd5e1" strokeWidth="1.8" strokeLinejoin="round" />
            <line x1="150" y1="136" x2="150" y2="79" stroke="#65ff00" strokeWidth="2.2" strokeLinecap="round" />
          </>
        )}

        {styleId === 'jjk_void' && (
          <>
            <polygon points="150,162 145.6,144 147.4,82 150,68 152.6,82 154.4,144" fill="#0a0618" stroke="#ff2a55" strokeWidth="1.8" strokeLinejoin="round" />
            <line x1="150" y1="136" x2="150" y2="79" stroke="#e9d5ff" strokeWidth="1.4" strokeLinecap="round" />
          </>
        )}

        {styleId === 'nichirin' && (
          <>
            <polygon points="150,162 146.4,144 147.8,82 150,68 152.2,82 153.6,144" fill="#18181b" stroke="#34d399" strokeWidth="1.8" strokeLinejoin="round" />
            <line x1="150" y1="136" x2="150" y2="78" stroke="#fed7aa" strokeWidth="1.3" strokeLinecap="round" />
          </>
        )}

        {styleId === 'sharingan' && (
          <>
            <polygon points="150,162 146,144 147.5,88 150,68 152.5,88 154,144" fill="#09090b" stroke="#fde047" strokeWidth="1.6" strokeLinejoin="round" />
            <line x1="150" y1="138" x2="150" y2="82" stroke="#ef4444" strokeWidth="1.4" strokeLinecap="round" />
          </>
        )}

        {styleId === 'dragon_radar' && (
          <>
            <polygon points="150,162 145.5,144 147.5,82 150,68 152.5,82 154.5,144" fill="#38bdf8" stroke="#082f49" strokeWidth="1.2" strokeLinejoin="round" />
            <line x1="150" y1="136" x2="150" y2="79" stroke="#fef08a" strokeWidth="1.4" strokeLinecap="round" />
          </>
        )}

        {styleId === 'log_pose' && (
          <>
            <polygon points="150,162 145.6,144 147.6,82 150,68 152.4,82 154.4,144" fill="#38bdf8" stroke="#082f49" strokeWidth="1.2" strokeLinejoin="round" />
            <line x1="150" y1="136" x2="150" y2="80" stroke="#fef08a" strokeWidth="1.4" strokeLinecap="round" />
          </>
        )}

        {styleId === 'scout_wings' && (
          <>
            <polygon points="150,162 146.4,144 148,80 150,68 152,80 153.6,144" fill="#10b981" stroke="#022c22" strokeWidth="1.2" strokeLinejoin="round" />
            <line x1="150" y1="136" x2="150" y2="78" stroke="#f8fafc" strokeWidth="1.4" strokeLinecap="round" />
          </>
        )}

        {styleId === 'pokeball_dex' && (
          <>
            <polygon points="150,162 145.8,144 147.6,82 150,68 152.4,82 154.2,144" fill="#ef4444" stroke="#09090b" strokeWidth="1.4" strokeLinejoin="round" />
            <line x1="150" y1="136" x2="150" y2="79" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" />
          </>
        )}

        {styleId === 'hawkins_83' && (
          <>
            <polygon points="150,162 145.8,144 147.6,82 150,68 152.4,82 154.2,144" fill="#090204" stroke="#dc2626" strokeWidth="1.8" strokeLinejoin="round" />
            <line x1="150" y1="136" x2="150" y2="80" stroke="#fca5a5" strokeWidth="1.2" strokeLinecap="round" />
          </>
        )}

        {styleId === 'hexcore' && (
          <>
            <polygon points="150,162 145.8,144 147.6,82 150,68 152.4,82 154.2,144" fill="#ec4899" stroke="#060d1c" strokeWidth="1.2" strokeLinejoin="round" />
            <line x1="150" y1="136" x2="150" y2="79" stroke="#fde68a" strokeWidth="1.4" strokeLinecap="round" />
          </>
        )}

        {styleId === 'gallifreyan' && (
          <>
            <polygon points="150,162 145.8,144 147.6,82 150,68 152.4,82 154.2,144" fill="#fde68a" stroke="#1e3a8a" strokeWidth="1.2" strokeLinejoin="round" />
            <circle cx="150" cy="94" r="3.5" fill="none" stroke="#1e3a8a" strokeWidth="1.2" />
          </>
        )}

        {styleId === 'pip_boy' && (
          <>
            <polygon points="146.5,162 146.5,82 150,69 153.5,82 153.5,162" fill="#22c55e" stroke="#041407" strokeWidth="1.3" />
            <line x1="150" y1="136" x2="150" y2="80" stroke="#dcfce7" strokeWidth="1.3" strokeLinecap="round" />
          </>
        )}

        {styleId === 'arc_reactor' && (
          <>
            <polygon points="150,162 145.6,144 147.5,82 150,68 152.5,82 154.4,144" fill="#fbbf24" stroke="#060d1a" strokeWidth="1.3" strokeLinejoin="round" />
            <line x1="150" y1="136" x2="150" y2="79" stroke="#bae6fd" strokeWidth="1.4" strokeLinecap="round" />
          </>
        )}

        {styleId === 'galactic_trench' && (
          <>
            <polygon points="150,162 146,144 147.8,82 150,68 152.2,82 154,144" fill="#facc15" stroke="#040710" strokeWidth="1.2" strokeLinejoin="round" />
            <line x1="150" y1="136" x2="150" y2="79" stroke="#ffffff" strokeWidth="1.3" strokeLinecap="round" />
          </>
        )}

        {styleId === 'matrix_code' && (
          <>
            <polygon points="146.8,162 146.8,82 150,69 153.2,82 153.2,162" fill="#020e06" stroke="#16a34a" strokeWidth="1.8" />
            <line x1="150" y1="136" x2="150" y2="79" stroke="#00ff66" strokeWidth="1.4" strokeLinecap="round" />
          </>
        )}

        {styleId === 'gotham_signal' && (
          <>
            <polygon points="150,162 145.6,144 147.5,82 150,68 152.5,82 154.4,144" fill="#1e293b" stroke="#fbbf24" strokeWidth="1.6" strokeLinejoin="round" />
            <line x1="150" y1="136" x2="150" y2="79" stroke="#f8fafc" strokeWidth="1.3" strokeLinecap="round" />
          </>
        )}

        {styleId === 'vice_palm' && (
          <>
            <polygon points="150,162 145.6,144 147.5,82 150,68 152.5,82 154.4,144" fill="#ff2e93" stroke="#160423" strokeWidth="1.3" strokeLinejoin="round" />
            <line x1="150" y1="136" x2="150" y2="79" stroke="#fde047" strokeWidth="1.4" strokeLinecap="round" />
          </>
        )}

        {styleId === 'creeper_dial' && (
          <>
            <polygon points="146.5,162 146.5,82 150,69 153.5,82 153.5,162" fill="#a3e635" stroke="#052e16" strokeWidth="1.5" />
            <line x1="150" y1="136" x2="150" y2="80" stroke="#dcfce7" strokeWidth="1.4" strokeLinecap="round" />
          </>
        )}

        {styleId === 'phantom_mask' && (
          <>
            <polygon points="150,162 145.2,144 147.4,82 150,68 152.6,82 154.8,144" fill="#dc2626" stroke="#050505" strokeWidth="1.6" strokeLinejoin="round" />
            <line x1="150" y1="136" x2="150" y2="79" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" />
          </>
        )}

        {styleId === 'golden_order' && (
          <>
            <polygon points="150,162 145.8,144 147.6,82 150,68 152.4,82 154.2,144" fill="#d97706" stroke="#090704" strokeWidth="1.2" strokeLinejoin="round" />
            <line x1="150" y1="136" x2="150" y2="79" stroke="#fef3c7" strokeWidth="1.4" strokeLinecap="round" />
          </>
        )}

        {styleId === 'leviathan_rune' && (
          <>
            <polygon points="150,162 145.4,144 147.6,82 150,68 152.4,82 154.6,144" fill="#ef4444" stroke="#0b1220" strokeWidth="1.3" strokeLinejoin="round" />
            <line x1="150" y1="136" x2="150" y2="79" stroke="#f8fafc" strokeWidth="1.3" strokeLinecap="round" />
          </>
        )}

        {styleId === 'triforce_slate' && (
          <>
            <polygon points="150,162 145.8,144 147.6,82 150,68 152.4,82 154.2,144" fill="#fbbf24" stroke="#071722" strokeWidth="1.2" strokeLinejoin="round" />
            <line x1="150" y1="136" x2="150" y2="79" stroke="#ffffff" strokeWidth="1.3" strokeLinecap="round" />
          </>
        )}

        {styleId === 'mjolnir_visor' && (
          <>
            <polygon points="150,162 145.6,144 147.6,82 150,68 152.4,82 154.4,144" fill="#f59e0b" stroke="#07111c" strokeWidth="1.3" strokeLinejoin="round" />
            <line x1="150" y1="136" x2="150" y2="79" stroke="#fef3c7" strokeWidth="1.3" strokeLinecap="round" />
          </>
        )}

        {styleId === 'arcade_maze' && (
          <>
            <polygon points="150,162 145.8,144 147.6,82 150,68 152.4,82 154.2,144" fill="#f43f5e" stroke="#03071d" strokeWidth="1.3" strokeLinejoin="round" />
            <line x1="150" y1="136" x2="150" y2="79" stroke="#ffe4e6" strokeWidth="1.3" strokeLinecap="round" />
          </>
        )}
      </g>

      {/* ================= MINUTE HAND BY STYLE ================= */}
      <g transform={`rotate(${minAngle} 150 150)`} style={handShadowStyle}>
        {styleId === 'chronometer' && (
          <>
            <polygon
              points="150,166 146.2,146 148.5,43 150,35 151.5,43 153.8,146"
              fill={minColor}
              stroke={bevelEdge}
              strokeWidth="0.7"
            />
            <polygon points="150,166 150,35 151.5,43 153.8,146" fill="#000000" fillOpacity="0.2" />
            <line x1="150" y1="138" x2="150" y2="50" stroke="#ffffff" strokeOpacity="0.75" strokeWidth="1.2" strokeLinecap="round" />
          </>
        )}

        {styleId === 'bauhaus' && (
          <polygon
            points="147.4,166 147.4,40 150,33 152.6,40 152.6,166"
            fill={minColor}
            stroke={bevelEdge}
            strokeWidth="0.6"
          />
        )}

        {styleId === 'diver' && (
          <>
            <polygon
              points="147.5,164 146.8,108 148.4,42 150,35 151.6,42 153.2,108 152.5,164"
              fill={minColor}
              stroke={bevelEdge}
              strokeWidth="0.7"
            />
            <line x1="150" y1="132" x2="150" y2="49" stroke="#ffffff" strokeOpacity="0.75" strokeWidth="1.6" strokeLinecap="round" />
          </>
        )}

        {styleId === 'roman' && (
          <>
            <polygon points="148.4,162 149.1,59 150,32 150.9,59 151.6,162" fill={minColor} />
            <circle cx="150" cy="54" r="3.8" fill="none" stroke={minColor} strokeWidth="2.1" />
          </>
        )}

        {styleId === 'pilot' && (
          <>
            <polygon
              points="150,165 146.5,144 147.8,44 150,33 152.2,44 153.5,144"
              fill={minColor}
              stroke={bevelEdge}
              strokeWidth="0.8"
            />
            <polygon points="148.8,138 148.8,47 150,39 151.2,47 151.2,138" fill="#ffffff" fillOpacity="0.35" />
          </>
        )}

        {styleId === 'atelier' && (
          <polygon points="150,162 148.2,146 149,38 150,31 151,38 151.8,146" fill={minColor} />
        )}

        {styleId === 'telemetry' && (
          <>
            <polygon
              points="147.3,164 146.2,63 150,33 153.8,63 152.7,164"
              fill={dialBase}
              fillOpacity="0.35"
              stroke={minColor}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <polygon points="148.2,52 150,33 151.8,52" fill={minColor} />
          </>
        )}

        {styleId === 'california' && (
          <>
            <rect x="148" y="62" width="4" height="100" rx="1" fill={minColor} stroke={bevelEdge} strokeWidth="0.6" />
            <polygon points="149,62 150,34 151,62" fill={minColor} />
          </>
        )}

        {styleId === 'tourbillon' && (
          <>
            <polygon
              points="150,166 146.8,145 148,54 150,34 152,54 153.2,145"
              fill={dialBase}
              fillOpacity="0.28"
              stroke={minColor}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <polygon points="148.4,54 150,34 151.6,54" fill={minColor} />
          </>
        )}

        {styleId === 'celestial' && (
          <path d="M 148.4,162 C 146.4,122 147,68 150,33 C 153,68 153.6,122 151.6,162 Z" fill={minColor} stroke={bevelEdge} strokeWidth="0.6" />
        )}

        {styleId === 'chronograph' && (
          <>
            <rect x="147.6" y="48" width="4.8" height="114" rx="1.4" fill={minColor} stroke={bevelEdge} strokeWidth="0.6" />
            <polygon points="148.4,49 150,33 151.6,49" fill={minColor} />
            <line x1="150" y1="138" x2="150" y2="52" stroke="#ffffff" strokeOpacity="0.78" strokeWidth="1.4" strokeLinecap="round" />
          </>
        )}

        {styleId === 'artdeco' && (
          <>
            <polygon points="150,166 146.4,145 148.2,48 150,32 151.8,48 153.6,145" fill={minColor} stroke={bevelEdge} strokeWidth="0.7" />
            <polygon points="150,166 150,32 151.8,48 153.6,145" fill="#000000" fillOpacity="0.2" />
          </>
        )}

        {styleId === 'orbital' && (
          <>
            <line x1="150" y1="150" x2="150" y2="56" stroke={minColor} strokeWidth="2" strokeOpacity="0.9" strokeLinecap="round" />
            <line x1="150" y1="150" x2="150" y2="165" stroke={minColor} strokeWidth="2" strokeOpacity="0.45" strokeLinecap="round" />
          </>
        )}

        {styleId === 'kintsugi' && (
          <>
            <polygon points="150,165 147.4,146 148.7,44 150,32 151.3,44 152.6,146" fill={minColor} />
            <line x1="150" y1="142" x2="150" y2="38" stroke={borderAccent} strokeWidth="0.6" strokeOpacity="0.5" />
          </>
        )}

        {styleId === 'orrery' && (
          <>
            <polygon
              points="148.8,162 148.4,50 150,32 151.6,50 151.2,162"
              fill="#f8fafc"
              stroke="#0f172a"
              strokeWidth="0.7"
            />
            <circle cx="150" cy="48" r="2.2" fill="#fde68a" />
          </>
        )}

        {styleId === 'galaxy' && (
          <>
            <polygon
              points="150,166 147.4,145 148.7,42 150,31 151.3,42 152.6,145"
              fill={darkCavityMin}
              stroke="#ffffff"
              strokeWidth="0.65"
            />
            <line x1="150" y1="138" x2="150" y2="40" stroke="#ffffff" strokeWidth="1" strokeLinecap="round" />
          </>
        )}

        {styleId === 'astrolabe' && (
          <>
            <polygon
              points="148.6,164 149,54 150,32 151,54 151.4,164"
              fill={isLight ? '#451a03' : '#fffbeb'}
            />
            <path
              d="M 146.5,58 A 4.4,4.4 0 1,1 153.5,58 A 3.4,3.4 0 1,0 146.5,58 Z"
              fill={isLight ? '#92400e' : '#fde68a'}
            />
          </>
        )}

        {styleId === 'blackhole' && (
          <>
            <polygon
              points="150,166 147,145 148.4,48 150,32 151.6,48 153,145"
              fill="#020617"
              stroke="#ffffff"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <polygon points="148.8,52 150,33 151.2,52" fill="#fde68a" />
          </>
        )}

        {styleId === 'gears' && (
          <>
            <polygon
              points="150,166 146.6,145 148,50 150,32 152,50 153.4,145"
              fill="rgba(2,6,23,0.45)"
              stroke={darkCavityMin}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <polygon points="148.6,54 150,33 151.4,54" fill="#ffffff" />
          </>
        )}

        {styleId === 'cyberwave' && (
          <>
            <polygon
              points="150,166 147.2,145 148.6,44 150,31 151.4,44 152.8,145"
              fill="#090418"
              stroke="#f472b6"
              strokeWidth="1.9"
              strokeLinejoin="round"
              style={{ filter: 'drop-shadow(0 0 6px #f472b6)' }}
            />
            <line x1="150" y1="138" x2="150" y2="40" stroke="#ffffff" strokeWidth="1.15" strokeLinecap="round" />
          </>
        )}

        {styleId === 'invincible' && (
          <polygon
            points="150,166 146.2,146 147.8,44 150,32 152.2,44 153.8,146"
            fill="#ffe600"
            stroke="#020617"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        )}

        {styleId === 'dune' && (
          <>
            <polygon points="150,165 147.2,146 148.6,44 150,31 151.4,44 152.8,146" fill="#f59e0b" stroke="#451a03" strokeWidth="0.8" />
            <line x1="150" y1="138" x2="150" y2="44" stroke="#38bdf8" strokeWidth="1.35" strokeLinecap="round" />
          </>
        )}

        {styleId === 'doomsday' && (
          <>
            <polygon points="147.4,166 147.4,42 150,31 152.6,42 152.6,166" fill="#f8fafc" stroke="#09090b" strokeWidth="1.2" />
            <polygon points="148.4,54 150,35 151.6,54" fill="#f59e0b" />
          </>
        )}

        {styleId === 'spider_web' && (
          <>
            <polygon points="150,166 146.8,146 148.2,44 150,32 151.8,44 153.2,146" fill="#00f5ff" fillOpacity="0.85" transform="translate(-1.5 -1)" />
            <polygon points="150,166 146.8,146 148.2,44 150,32 151.8,44 153.2,146" fill="#ff2a85" fillOpacity="0.85" transform="translate(1.5 1)" />
            <polygon points="150,166 147.2,146 148.5,44 150,33 151.5,44 152.8,146" fill="#ffffff" />
          </>
        )}

        {styleId === 'evangelion' && (
          <>
            <polygon points="150,166 146.8,145 148.3,44 150,31 151.7,44 153.2,145" fill="#090503" stroke="#ff7b00" strokeWidth="2" strokeLinejoin="round" />
            <line x1="150" y1="138" x2="150" y2="42" stroke="#ff9433" strokeWidth="1.2" strokeLinecap="round" />
          </>
        )}

        {styleId === 'tron_disc' && (
          <>
            <polygon
              points="150,166 147,145 148.5,44 150,31 151.5,44 153,145"
              fill="#020812"
              stroke="#00f2ff"
              strokeWidth="1.9"
              strokeLinejoin="round"
              style={{ filter: 'drop-shadow(0 0 6px #00f2ff)' }}
            />
            <line x1="150" y1="138" x2="150" y2="41" stroke="#ffffff" strokeWidth="1.15" strokeLinecap="round" />
          </>
        )}

        {styleId === 'omnitrix' && (
          <>
            <polygon points="150,166 146.6,145 148.2,44 150,31 151.8,44 153.4,145" fill="#f8fafc" stroke="#09110b" strokeWidth="1.4" strokeLinejoin="round" />
            <line x1="150" y1="138" x2="150" y2="42" stroke="#65ff00" strokeWidth="1.6" strokeLinecap="round" />
          </>
        )}

        {styleId === 'jjk_void' && (
          <>
            <polygon points="150,166 146.8,145 148.3,44 150,31 151.7,44 153.2,145" fill="#070414" stroke="#38bdf8" strokeWidth="1.8" strokeLinejoin="round" />
            <line x1="150" y1="138" x2="150" y2="42" stroke="#f8fafc" strokeWidth="1.2" strokeLinecap="round" />
          </>
        )}

        {styleId === 'nichirin' && (
          <>
            <polygon points="150,166 147.2,145 148.5,42 150,30 151.5,42 152.8,145" fill="#0c0909" stroke="#38bdf8" strokeWidth="1.8" strokeLinejoin="round" />
            <line x1="150" y1="138" x2="150" y2="40" stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round" />
          </>
        )}

        {styleId === 'sharingan' && (
          <>
            <polygon points="150,166 147,145 148.4,48 150,31 151.6,48 153,145" fill="#09090b" stroke="#ff8c00" strokeWidth="1.6" strokeLinejoin="round" />
            <line x1="150" y1="138" x2="150" y2="45" stroke="#fde047" strokeWidth="1.2" strokeLinecap="round" />
          </>
        )}

        {styleId === 'dragon_radar' && (
          <>
            <polygon points="150,166 146.8,145 148.3,44 150,31 151.7,44 153.2,145" fill="#facc15" stroke="#052314" strokeWidth="1.2" strokeLinejoin="round" />
            <line x1="150" y1="138" x2="150" y2="42" stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round" />
          </>
        )}

        {styleId === 'log_pose' && (
          <>
            <polygon points="150,166 146.8,145 148.3,44 150,31 151.7,44 153.2,145" fill="#facc15" stroke="#06192e" strokeWidth="1.2" strokeLinejoin="round" />
            <line x1="150" y1="138" x2="150" y2="42" stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round" />
          </>
        )}

        {styleId === 'scout_wings' && (
          <>
            <polygon points="150,166 147.2,145 148.6,42 150,30 151.4,42 152.8,145" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.2" strokeLinejoin="round" />
            <line x1="150" y1="138" x2="150" y2="42" stroke="#10b981" strokeWidth="1.2" strokeLinecap="round" />
          </>
        )}

        {styleId === 'pokeball_dex' && (
          <>
            <polygon points="150,166 146.8,145 148.4,44 150,31 151.6,44 153.2,145" fill="#facc15" stroke="#09090b" strokeWidth="1.3" strokeLinejoin="round" />
            <line x1="150" y1="138" x2="150" y2="42" stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round" />
          </>
        )}

        {styleId === 'hawkins_83' && (
          <>
            <polygon points="150,166 146.8,145 148.3,44 150,31 151.7,44 153.2,145" fill="#090204" stroke="#fca5a5" strokeWidth="1.7" strokeLinejoin="round" />
            <line x1="150" y1="138" x2="150" y2="42" stroke="#ff1e2d" strokeWidth="1.3" strokeLinecap="round" />
          </>
        )}

        {styleId === 'hexcore' && (
          <>
            <polygon points="150,166 146.8,145 148.3,44 150,31 151.7,44 153.2,145" fill="#fbbf24" stroke="#060d1c" strokeWidth="1.2" strokeLinejoin="round" />
            <line x1="150" y1="138" x2="150" y2="42" stroke="#38bdf8" strokeWidth="1.3" strokeLinecap="round" />
          </>
        )}

        {styleId === 'gallifreyan' && (
          <>
            <polygon points="150,166 146.8,145 148.4,46 150,31 151.6,46 153.2,145" fill="#93c5fd" stroke="#061430" strokeWidth="1.2" strokeLinejoin="round" />
            <circle cx="150" cy="54" r="3" fill="none" stroke="#fbbf24" strokeWidth="1.3" />
          </>
        )}

        {styleId === 'pip_boy' && (
          <>
            <polygon points="147.4,166 147.4,42 150,31 152.6,42 152.6,166" fill="#4ade80" stroke="#041407" strokeWidth="1.2" />
            <line x1="150" y1="138" x2="150" y2="42" stroke="#dcfce7" strokeWidth="1.15" strokeLinecap="round" />
          </>
        )}

        {styleId === 'arc_reactor' && (
          <>
            <polygon points="150,166 146.8,145 148.3,44 150,31 151.7,44 153.2,145" fill="#060d1a" stroke="#7dd3fc" strokeWidth="1.8" strokeLinejoin="round" />
            <line x1="150" y1="138" x2="150" y2="41" stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round" />
          </>
        )}

        {styleId === 'galactic_trench' && (
          <>
            <polygon points="150,166 147.4,145 148.5,42 150,30 151.5,42 152.6,145" fill="#38bdf8" stroke="#0c4a6e" strokeWidth="1.1" style={{ filter: 'drop-shadow(0 0 6px #38bdf8)' }} />
            <line x1="150" y1="138" x2="150" y2="38" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" />
          </>
        )}

        {styleId === 'matrix_code' && (
          <>
            <polygon points="147.5,166 147.5,42 150,31 152.5,42 152.5,166" fill="#020e06" stroke="#00ff66" strokeWidth="1.8" />
            <line x1="150" y1="138" x2="150" y2="42" stroke="#dcfce7" strokeWidth="1.2" strokeLinecap="round" />
          </>
        )}

        {styleId === 'gotham_signal' && (
          <>
            <polygon points="150,166 146.8,145 148.3,44 150,31 151.7,44 153.2,145" fill="#e2e8f0" stroke="#080a0e" strokeWidth="1.4" strokeLinejoin="round" />
            <line x1="150" y1="138" x2="150" y2="42" stroke="#fbbf24" strokeWidth="1.2" strokeLinecap="round" />
          </>
        )}

        {styleId === 'vice_palm' && (
          <>
            <polygon points="150,166 146.8,145 148.3,44 150,31 151.7,44 153.2,145" fill="#fde047" stroke="#1d062d" strokeWidth="1.3" strokeLinejoin="round" />
            <line x1="150" y1="138" x2="150" y2="42" stroke="#ff2e93" strokeWidth="1.3" strokeLinecap="round" />
          </>
        )}

        {styleId === 'creeper_dial' && (
          <>
            <polygon points="147.2,166 147.2,42 150,31 152.8,42 152.8,166" fill="#4ade80" stroke="#052e16" strokeWidth="1.3" />
            <line x1="150" y1="138" x2="150" y2="42" stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round" />
          </>
        )}

        {styleId === 'phantom_mask' && (
          <>
            <polygon points="150,166 146.5,145 148.2,44 150,31 151.8,44 153.5,145" fill="#ffffff" stroke="#050505" strokeWidth="1.5" strokeLinejoin="round" />
            <line x1="150" y1="138" x2="150" y2="42" stroke="#dc2626" strokeWidth="1.3" strokeLinecap="round" />
          </>
        )}

        {styleId === 'golden_order' && (
          <>
            <polygon points="150,166 146.8,145 148.3,44 150,31 151.7,44 153.2,145" fill="#fbbf24" stroke="#0c0904" strokeWidth="1.2" strokeLinejoin="round" />
            <line x1="150" y1="138" x2="150" y2="42" stroke="#fffbeb" strokeWidth="1.2" strokeLinecap="round" />
          </>
        )}

        {styleId === 'leviathan_rune' && (
          <>
            <polygon points="150,166 146.8,145 148.3,44 150,31 151.7,44 153.2,145" fill="#e2e8f0" stroke="#0b1220" strokeWidth="1.3" strokeLinejoin="round" />
            <line x1="150" y1="138" x2="150" y2="42" stroke="#38bdf8" strokeWidth="1.3" strokeLinecap="round" />
          </>
        )}

        {styleId === 'triforce_slate' && (
          <>
            <polygon points="150,166 146.8,145 148.3,44 150,31 151.7,44 153.2,145" fill="#22d3ee" stroke="#071722" strokeWidth="1.2" strokeLinejoin="round" />
            <line x1="150" y1="138" x2="150" y2="42" stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round" />
          </>
        )}

        {styleId === 'mjolnir_visor' && (
          <>
            <polygon points="150,166 146.8,145 148.3,44 150,31 151.7,44 153.2,145" fill="#fbbf24" stroke="#07111c" strokeWidth="1.3" strokeLinejoin="round" />
            <line x1="150" y1="138" x2="150" y2="42" stroke="#38bdf8" strokeWidth="1.2" strokeLinecap="round" />
          </>
        )}

        {styleId === 'arcade_maze' && (
          <>
            <polygon points="150,166 146.8,145 148.3,44 150,31 151.7,44 153.2,145" fill="#38bdf8" stroke="#03071d" strokeWidth="1.3" strokeLinejoin="round" />
            <line x1="150" y1="138" x2="150" y2="42" stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round" />
          </>
        )}
      </g>

      {/* ================= SECOND HAND BY STYLE ================= */}
      {showSeconds && (
        <g transform={`rotate(${secAngle} 150 150)`}>
          {styleId === 'bauhaus' ? (
            <>
              <line x1="150" y1="184" x2="150" y2="164" stroke={secColor} strokeWidth="4.5" strokeLinecap="butt" />
              <line x1="150" y1="164" x2="150" y2="52" stroke={secColor} strokeWidth="2.3" strokeLinecap="round" />
              <circle
                cx="150"
                cy="49"
                r="8.2"
                fill={secColor}
                style={{ filter: `drop-shadow(0 0 6px ${secColor})` }}
              />
              <circle cx="150" cy="49" r="3" fill="#ffffff" fillOpacity="0.4" />
            </>
          ) : styleId === 'diver' ? (
            <>
              <line x1="150" y1="178" x2="150" y2="33" stroke={secColor} strokeWidth="2" strokeLinecap="round" />
              <circle cx="150" cy="52" r="4" fill="#ffffff" stroke={secColor} strokeWidth="1.8" />
              <circle cx="150" cy="173" r="3.4" fill={secColor} />
            </>
          ) : styleId === 'atelier' ? (
            <>
              <line x1="150" y1="166" x2="150" y2="29" stroke={secColor} strokeWidth="1.35" strokeLinecap="round" />
              <circle cx="150" cy="171" r="3.4" fill="none" stroke={secColor} strokeWidth="1.3" />
            </>
          ) : styleId === 'telemetry' ? (
            <>
              <line x1="150" y1="174" x2="150" y2="27" stroke={secColor} strokeWidth="1.6" strokeLinecap="round" />
              <circle
                cx="150"
                cy="33"
                r="2.6"
                fill="#ffffff"
                stroke={secColor}
                strokeWidth="1.5"
                style={{ filter: `drop-shadow(0 0 6px ${secColor})` }}
              />
            </>
          ) : styleId === 'roman' ? (
            <>
              <line x1="150" y1="168" x2="150" y2="31" stroke={secColor} strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="150" cy="172.5" r="3.4" fill="none" stroke={secColor} strokeWidth="1.4" />
            </>
          ) : styleId === 'celestial' ? (
            <>
              <line x1="150" y1="172" x2="150" y2="30" stroke={secColor} strokeWidth="1.4" strokeLinecap="round" />
              <path d="M 150,171 A 4.8,4.8 0 1,0 154,179 A 3.8,3.8 0 1,1 150,171 Z" fill={secColor} />
            </>
          ) : styleId === 'chronograph' ? (
            <>
              <line x1="150" y1="172" x2="150" y2="32" stroke={secColor} strokeWidth="1.6" strokeLinecap="round" />
              <polygon points="150,30 146.8,43 153.2,43" fill={secColor} />
              <circle cx="150" cy="176" r="4" fill="none" stroke={secColor} strokeWidth="1.6" />
            </>
          ) : styleId === 'orbital' ? (
            <>
              <line
                x1="150"
                y1="162"
                x2="150"
                y2="26"
                stroke={secColor}
                strokeWidth="1.4"
                strokeOpacity="0.82"
                strokeLinecap="round"
                style={{ filter: `drop-shadow(0 0 5px ${secColor})` }}
              />
            </>
          ) : styleId === 'kintsugi' ? (
            <>
              <line x1="150" y1="172" x2="150" y2="28" stroke={secColor} strokeWidth="1.4" strokeLinecap="round" />
              <polygon points="150,165 152.5,174 150,183 147.5,174" fill="none" stroke={secColor} strokeWidth="1.2" />
            </>
          ) : styleId === 'orrery' ? (
            <>
              <line x1="150" y1="168" x2="150" y2="26" stroke="#7dd3fc" strokeWidth="1.2" strokeOpacity="0.72" strokeLinecap="round" />
              <circle cx="150" cy="172" r="2.8" fill="none" stroke="#fde68a" strokeWidth="1.1" />
            </>
          ) : styleId === 'galaxy' ? (
            <>
              <line
                x1="150"
                y1="172"
                x2="150"
                y2="28"
                stroke={darkCavitySec}
                strokeWidth="1.4"
                strokeLinecap="round"
                style={{ filter: `drop-shadow(0 0 5px ${darkCavitySec})` }}
              />
              <polygon points="150,168 153,174 150,180 147,174" fill="#ffffff" />
            </>
          ) : styleId === 'astrolabe' ? (
            <>
              <line x1="150" y1="174" x2="150" y2="30" stroke={isLight ? '#b45309' : '#f59e0b'} strokeWidth="1.35" strokeLinecap="round" />
              <circle cx="150" cy="178" r="3.4" fill="none" stroke={isLight ? '#b45309' : '#f59e0b'} strokeWidth="1.2" />
            </>
          ) : styleId === 'blackhole' ? (
            <>
              <line
                x1="150"
                y1="172"
                x2="150"
                y2="28"
                stroke="#fb923c"
                strokeWidth="1.5"
                strokeLinecap="round"
                style={{ filter: 'drop-shadow(0 0 6px #fb923c)' }}
              />
              <circle cx="150" cy="30" r="2.4" fill="#ffffff" />
            </>
          ) : styleId === 'gears' ? (
            <>
              <line
                x1="150"
                y1="176"
                x2="150"
                y2="27"
                stroke={darkCavitySec}
                strokeWidth="1.55"
                strokeLinecap="round"
                style={{ filter: `drop-shadow(0 0 5px ${darkCavitySec})` }}
              />
              <circle cx="150" cy="174" r="3.2" fill="none" stroke={darkCavitySec} strokeWidth="1.4" />
            </>
          ) : styleId === 'cyberwave' ? (
            <>
              <line
                x1="150"
                y1="174"
                x2="150"
                y2="26"
                stroke="#fde047"
                strokeWidth="1.55"
                strokeLinecap="round"
                style={{ filter: 'drop-shadow(0 0 6px #fde047)' }}
              />
              <circle cx="150" cy="31" r="2.4" fill="#ffffff" />
            </>
          ) : styleId === 'invincible' ? (
            <>
              <line x1="150" y1="176" x2="150" y2="27" stroke="#ef4444" strokeWidth="2.4" strokeLinecap="round" />
              <polygon points="150,24 146.2,37 153.8,37" fill="#ef4444" stroke="#020617" strokeWidth="1" />
            </>
          ) : styleId === 'dune' ? (
            <>
              <line
                x1="150"
                y1="174"
                x2="150"
                y2="26"
                stroke="#38bdf8"
                strokeWidth="1.6"
                strokeLinecap="round"
                style={{ filter: 'drop-shadow(0 0 6px #38bdf8)' }}
              />
              <circle cx="150" cy="32" r="2.6" fill="#bae6fd" />
            </>
          ) : styleId === 'doomsday' ? (
            <>
              <line
                x1="150"
                y1="176"
                x2="150"
                y2="25"
                stroke="#ff2a00"
                strokeWidth="1.8"
                strokeLinecap="round"
                style={{ filter: 'drop-shadow(0 0 6px #ff2a00)' }}
              />
              <polygon points="150,25 146.5,38 153.5,38" fill="#ff2a00" />
            </>
          ) : styleId === 'spider_web' ? (
            <>
              <line
                x1="150"
                y1="174"
                x2="150"
                y2="26"
                stroke="#ff2a85"
                strokeWidth="1.7"
                strokeLinecap="round"
                style={{ filter: 'drop-shadow(0 0 6px #ff2a85)' }}
              />
              <circle cx="150" cy="32" r="2.8" fill="#00f5ff" stroke="#ffffff" strokeWidth="0.9" />
            </>
          ) : styleId === 'evangelion' ? (
            <>
              <line
                x1="150"
                y1="176"
                x2="150"
                y2="34"
                stroke="#ff1e27"
                strokeWidth="1.8"
                strokeLinecap="round"
                style={{ filter: 'drop-shadow(0 0 6px #ff1e27)' }}
              />
              <path d="M 147.2 38 L 150 24 L 152.8 38" fill="none" stroke="#ff1e27" strokeWidth="1.7" strokeLinecap="round" />
            </>
          ) : styleId === 'tron_disc' ? (
            <>
              <line
                x1="150"
                y1="174"
                x2="150"
                y2="26"
                stroke="#ff6b00"
                strokeWidth="1.8"
                strokeLinecap="round"
                style={{ filter: 'drop-shadow(0 0 6px #ff6b00)' }}
              />
              <circle cx="150" cy="30" r="2.6" fill="#ffffff" stroke="#ff6b00" strokeWidth="1" />
            </>
          ) : styleId === 'omnitrix' ? (
            <>
              <line x1="150" y1="176" x2="150" y2="25" stroke="#65ff00" strokeWidth="2.1" strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 6px #65ff00)' }} />
              <polygon points="150,24 146,35 154,35" fill="#65ff00" />
            </>
          ) : styleId === 'jjk_void' ? (
            <>
              <line x1="150" y1="176" x2="150" y2="26" stroke="#c084fc" strokeWidth="1.8" strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 6px #a855f7)' }} />
              <circle cx="150" cy="32" r="3.1" fill="#f8fafc" stroke="#c084fc" strokeWidth="1.4" />
            </>
          ) : styleId === 'nichirin' ? (
            <>
              <line x1="150" y1="174" x2="150" y2="25" stroke="#fb923c" strokeWidth="1.8" strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 6px #f97316)' }} />
              <polygon points="150,24 147,36 153,36" fill="#fbbf24" />
            </>
          ) : styleId === 'sharingan' ? (
            <>
              <line x1="150" y1="174" x2="150" y2="26" stroke="#ef4444" strokeWidth="1.8" strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 6px #ef4444)' }} />
              <circle cx="150" cy="32" r="2.8" fill="#fde047" stroke="#dc2626" strokeWidth="1" />
            </>
          ) : styleId === 'dragon_radar' ? (
            <>
              <line x1="150" y1="174" x2="150" y2="25" stroke="#22c55e" strokeWidth="1.8" strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 6px #22c55e)' }} />
              <circle cx="150" cy="31" r="2.8" fill="#facc15" stroke="#052314" strokeWidth="0.9" />
            </>
          ) : styleId === 'log_pose' ? (
            <>
              <line x1="150" y1="174" x2="150" y2="26" stroke="#ef4444" strokeWidth="1.8" strokeLinecap="round" />
              <polygon points="150,24 146.5,36 153.5,36" fill="#ef4444" />
            </>
          ) : styleId === 'scout_wings' ? (
            <>
              <line x1="150" y1="174" x2="150" y2="25" stroke="#facc15" strokeWidth="1.7" strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 5px #facc15)' }} />
              <circle cx="150" cy="32" r="2.4" fill="#ffffff" />
            </>
          ) : styleId === 'pokeball_dex' ? (
            <>
              <line x1="150" y1="174" x2="150" y2="26" stroke="#38bdf8" strokeWidth="1.8" strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 6px #38bdf8)' }} />
              <circle cx="150" cy="31" r="2.6" fill="#ffffff" stroke="#38bdf8" strokeWidth="1.2" />
            </>
          ) : styleId === 'hawkins_83' ? (
            <>
              <line x1="150" y1="176" x2="150" y2="26" stroke="#ff1e2d" strokeWidth="1.8" strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 6px #ff1e2d)' }} />
              <circle cx="150" cy="32" r="2.4" fill="#fecaca" />
            </>
          ) : styleId === 'hexcore' ? (
            <>
              <line x1="150" y1="174" x2="150" y2="26" stroke="#38bdf8" strokeWidth="1.8" strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 6px #38bdf8)' }} />
              <polygon points="150,25 153,32 150,39 147,32" fill="#ec4899" stroke="#ffffff" strokeWidth="0.7" />
            </>
          ) : styleId === 'gallifreyan' ? (
            <>
              <line x1="150" y1="174" x2="150" y2="26" stroke="#fbbf24" strokeWidth="1.7" strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 6px #fbbf24)' }} />
              <circle cx="150" cy="176" r="3.4" fill="none" stroke="#fbbf24" strokeWidth="1.4" />
            </>
          ) : styleId === 'pip_boy' ? (
            <>
              <line x1="150" y1="174" x2="150" y2="26" stroke="#facc15" strokeWidth="1.8" strokeLinecap="round" />
              <circle cx="150" cy="31" r="2.4" fill="#4ade80" />
            </>
          ) : styleId === 'arc_reactor' ? (
            <>
              <line x1="150" y1="174" x2="150" y2="26" stroke="#ef4444" strokeWidth="1.8" strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 6px #ef4444)' }} />
              <circle cx="150" cy="31" r="2.5" fill="#7dd3fc" />
            </>
          ) : styleId === 'galactic_trench' ? (
            <>
              <line x1="150" y1="174" x2="150" y2="24" stroke="#ff1e38" strokeWidth="2.1" strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 6px #ff1e38)' }} />
              <line x1="150" y1="138" x2="150" y2="28" stroke="#ffffff" strokeWidth="0.9" strokeLinecap="round" />
            </>
          ) : styleId === 'matrix_code' ? (
            <>
              <line x1="150" y1="174" x2="150" y2="26" stroke="#ffffff" strokeWidth="1.7" strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 6px #00ff66)' }} />
              <circle cx="150" cy="31" r="2.4" fill="#00ff66" />
            </>
          ) : styleId === 'gotham_signal' ? (
            <>
              <line x1="150" y1="174" x2="150" y2="26" stroke="#fbbf24" strokeWidth="1.8" strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 6px #fbbf24)' }} />
              <polygon points="150,24 146.8,36 153.2,36" fill="#fbbf24" />
            </>
          ) : styleId === 'vice_palm' ? (
            <>
              <line x1="150" y1="174" x2="150" y2="25" stroke="#00f5d4" strokeWidth="1.9" strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 6px #00f5d4)' }} />
              <circle cx="150" cy="31" r="2.8" fill="#ff2e93" stroke="#ffffff" strokeWidth="0.9" />
            </>
          ) : styleId === 'creeper_dial' ? (
            <>
              <line x1="150" y1="174" x2="150" y2="26" stroke="#22d3ee" strokeWidth="2" strokeLinecap="square" style={{ filter: 'drop-shadow(0 0 6px #22d3ee)' }} />
              <rect x="147.6" y="28" width="4.8" height="4.8" fill="#4ade80" stroke="#052e16" strokeWidth="0.9" />
            </>
          ) : styleId === 'phantom_mask' ? (
            <>
              <line x1="150" y1="174" x2="150" y2="25" stroke="#dc2626" strokeWidth="2" strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 6px #dc2626)' }} />
              <polygon points="150,24 153,31 150,37 147,31" fill="#ffffff" stroke="#050505" strokeWidth="0.8" />
            </>
          ) : styleId === 'golden_order' ? (
            <>
              <line x1="150" y1="174" x2="150" y2="26" stroke="#fef08a" strokeWidth="1.7" strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 6px #fbbf24)' }} />
              <circle cx="150" cy="32" r="2.6" fill="#fbbf24" />
            </>
          ) : styleId === 'leviathan_rune' ? (
            <>
              <line x1="150" y1="174" x2="150" y2="26" stroke="#38bdf8" strokeWidth="1.8" strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 6px #38bdf8)' }} />
              <polygon points="150,24 147,35 153,35" fill="#ef4444" />
            </>
          ) : styleId === 'triforce_slate' ? (
            <>
              <line x1="150" y1="174" x2="150" y2="26" stroke="#facc15" strokeWidth="1.8" strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 6px #facc15)' }} />
              <polygon points="150,24 153.2,33 146.8,33" fill="#22d3ee" />
            </>
          ) : styleId === 'mjolnir_visor' ? (
            <>
              <line x1="150" y1="174" x2="150" y2="26" stroke="#38bdf8" strokeWidth="1.8" strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 6px #38bdf8)' }} />
              <circle cx="150" cy="31" r="2.6" fill="#fbbf24" />
            </>
          ) : styleId === 'arcade_maze' ? (
            <>
              <line x1="150" y1="174" x2="150" y2="26" stroke="#facc15" strokeWidth="1.9" strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 6px #facc15)' }} />
              <circle cx="150" cy="31" r="3" fill="#ffffff" />
            </>
          ) : (
            <>
              <line x1="150" y1="150" x2="150" y2="177" stroke={secColor} strokeWidth="2.6" strokeLinecap="round" />
              <polygon points="150,164 153.6,172 150,181 146.4,172" fill={secColor} />
              <line
                x1="150"
                y1="150"
                x2="150"
                y2="30"
                stroke={secColor}
                strokeWidth="1.8"
                strokeLinecap="round"
                style={{ filter: `drop-shadow(0 0 5px ${secColor})` }}
              />
            </>
          )}
        </g>
      )}

      {/* Center Pivot Cap */}
      <circle
        cx="150"
        cy="150"
        r={styleId === 'atelier' || styleId === 'orrery' || styleId === 'blackhole' ? '4.8' : '6.8'}
        fill={
          styleId === 'orrery'
            ? '#fde68a'
            : styleId === 'blackhole'
              ? '#000000'
              : styleId === 'cyberwave' || styleId === 'tron_disc' || styleId === 'vice_palm'
                ? '#00f2ff'
                : styleId === 'invincible' || styleId === 'arcade_maze'
                  ? '#ffe600'
                  : styleId === 'omnitrix' || styleId === 'matrix_code' || styleId === 'creeper_dial'
                    ? '#65ff00'
                    : styleId === 'jjk_void'
                      ? '#c084fc'
                      : styleId === 'nichirin' || styleId === 'hawkins_83'
                        ? '#ff4d5a'
                        : styleId === 'sharingan' || styleId === 'phantom_mask' || styleId === 'leviathan_rune'
                          ? '#dc2626'
                          : styleId === 'dragon_radar' || styleId === 'gallifreyan' || styleId === 'gotham_signal' || styleId === 'golden_order' || styleId === 'mjolnir_visor'
                            ? '#fbbf24'
                            : styleId === 'log_pose' || styleId === 'hexcore' || styleId === 'arc_reactor' || styleId === 'pokeball_dex' || styleId === 'triforce_slate'
                              ? '#38bdf8'
                              : styleId === 'scout_wings'
                                ? '#10b981'
                                : styleId === 'pip_boy'
                                  ? '#4ade80'
                                  : styleId === 'galactic_trench'
                                    ? '#facc15'
                                    : styleId === 'dune'
                                      ? '#38bdf8'
                                      : styleId === 'doomsday' || styleId === 'evangelion'
                                        ? '#ff2a00'
                                        : styleId === 'spider_web'
                                          ? '#ff2a85'
                                          : styleId === 'gears'
                                            ? `url(#${uid}-ruby-jewel)`
                                            : secColor
        }
        stroke={styleId === 'blackhole' ? '#fb923c' : styleId === 'invincible' ? '#020617' : isLight ? '#ffffff' : '#020617'}
        strokeWidth="1.8"
      />
      <circle
        cx="150"
        cy="150"
        r="2.0"
        fill={styleId === 'blackhole' ? '#fffbeb' : isLight ? '#0f172a' : '#ffffff'}
      />

      {/* Subtle Curved Sapphire Crystal Specular Sheen */}
      <circle cx="150" cy="150" r="141" fill={`url(#${uid}-glass-sheen)`} pointerEvents="none" />
    </svg>
  );
};

export const RadialStyleGlyph: React.FC<{ styleId: RadialStyle; className?: string }> = ({
  styleId,
  className = 'w-4 h-4 shrink-0',
}) => {
  switch (styleId) {
    case 'chronograph':
      return (
        <svg viewBox="0 0 20 20" className={className} fill="none">
          <circle cx="10" cy="10" r="8" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1.6" />
          <path d="M 10 2 A 8 8 0 1 1 3.2 14.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M 10 4.8 A 5.2 5.2 0 1 1 5.6 12.8" stroke="currentColor" strokeOpacity="0.72" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="10" cy="10" r="1.4" fill="currentColor" />
        </svg>
      );
    case 'solar_orbit':
      return (
        <svg viewBox="0 0 20 20" className={className} fill="none">
          <circle cx="10" cy="10" r="2.2" fill="#fbbf24" />
          <circle cx="10" cy="10" r="5.4" stroke="#38bdf8" strokeOpacity="0.55" strokeWidth="1" />
          <circle cx="10" cy="10" r="8.2" stroke="#f59e0b" strokeOpacity="0.45" strokeWidth="1" strokeDasharray="2 1.6" />
          <circle cx="14.2" cy="6.6" r="1.35" fill="#38bdf8" />
          <g transform="translate(5.5 14.5) rotate(-25)">
            <ellipse cx="0" cy="0" rx="3.2" ry="1.1" stroke="#fde68a" strokeWidth="0.9" />
            <circle cx="0" cy="0" r="1.4" fill="#f59e0b" />
          </g>
        </svg>
      );
    case 'galaxy_vortex':
      return (
        <svg viewBox="0 0 20 20" className={className} fill="none">
          <circle cx="10" cy="10" r="2.1" fill="#fef08a" />
          <path d="M 10 10 C 13 6, 17 8, 16.5 13" stroke="#38bdf8" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M 10 10 C 7 14, 3 12, 3.5 7" stroke="#c084fc" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="14.5" cy="4.8" r="0.8" fill="#ffffff" />
          <circle cx="5.2" cy="15.2" r="0.8" fill="#7dd3fc" />
        </svg>
      );
    case 'supernova':
      return (
        <svg viewBox="0 0 20 20" className={className} fill="none">
          <circle cx="10" cy="10" r="7.5" stroke="#a855f7" strokeOpacity="0.5" strokeWidth="1.4" strokeDasharray="3 2" />
          <line x1="10" y1="1.8" x2="10" y2="18.2" stroke="#38bdf8" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="2.2" y1="10" x2="17.8" y2="10" stroke="#f472b6" strokeWidth="1.2" strokeLinecap="round" />
          <circle cx="10" cy="10" r="2.6" fill="#ffffff" stroke="#38bdf8" strokeWidth="1" />
        </svg>
      );
    case 'blackhole_lens':
      return (
        <svg viewBox="0 0 20 20" className={className} fill="none">
          <circle cx="10" cy="10" r="4" fill="#020617" stroke="#fb923c" strokeWidth="1.4" />
          <ellipse cx="10" cy="10" rx="8.4" ry="2.6" transform="rotate(-18 10 10)" stroke="#fde68a" strokeWidth="1.4" />
          <path d="M 6.2 8.2 A 4.8 4.4 0 0 1 13.8 8.2" stroke="#f97316" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case 'cyber_hud':
      return (
        <svg viewBox="0 0 20 20" className={className} fill="none">
          <path d="M 3 7 V 3 H 7 M 13 3 H 17 V 7 M 17 13 V 17 H 13 M 7 17 H 3 V 13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="10" cy="10" r="4.6" stroke="currentColor" strokeWidth="1.3" strokeDasharray="4 2" />
          <polygon points="10,4.2 11.4,6.4 8.6,6.4" fill="currentColor" />
        </svg>
      );
    case 'segmented_led':
      return (
        <svg viewBox="0 0 20 20" className={className} fill="none">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, idx) => {
            const rad = ((deg - 90) * Math.PI) / 180;
            const active = idx < 6;
            return (
              <line
                key={deg}
                x1={10 + 5.2 * Math.cos(rad)}
                y1={10 + 5.2 * Math.sin(rad)}
                x2={10 + 8.0 * Math.cos(rad)}
                y2={10 + 8.0 * Math.sin(rad)}
                stroke="currentColor"
                strokeOpacity={active ? 1 : 0.25}
                strokeWidth="2.1"
                strokeLinecap="round"
              />
            );
          })}
        </svg>
      );
    case 'turbine':
      return (
        <svg viewBox="0 0 20 20" className={className} fill="none">
          <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="10" cy="10" r="2.2" fill="currentColor" />
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <path
              key={deg}
              d="M 10 7.8 Q 13 5.5 16.5 5.2"
              transform={`rotate(${deg} 10 10)`}
              stroke="currentColor"
              strokeWidth="1.35"
              strokeLinecap="round"
            />
          ))}
        </svg>
      );
    case 'waveform':
      return (
        <svg viewBox="0 0 20 20" className={className} fill="none">
          <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1" />
          <path
            d="M 2.5 10 Q 5 5.5 7.5 10 T 12.5 10 T 17.5 10"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <circle cx="15.5" cy="7" r="1.4" fill="currentColor" />
        </svg>
      );
    case 'dna_helix':
      return (
        <svg viewBox="0 0 20 20" className={className} fill="none">
          <path d="M 3 5 Q 10 15 17 5" stroke="#22d3ee" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M 3 15 Q 10 5 17 15" stroke="#f472b6" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="6.5" y1="8.2" x2="6.5" y2="11.8" stroke="currentColor" strokeWidth="1.2" />
          <line x1="10" y1="6.8" x2="10" y2="13.2" stroke="currentColor" strokeWidth="1.2" />
          <line x1="13.5" y1="8.2" x2="13.5" y2="11.8" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      );
    case 'synth_prism':
      return (
        <svg viewBox="0 0 20 20" className={className} fill="none">
          <circle cx="10" cy="9.5" r="6.8" fill="#ec4899" fillOpacity="0.22" stroke="#f472b6" strokeWidth="1.4" />
          <line x1="4" y1="11.5" x2="16" y2="11.5" stroke="#fde047" strokeWidth="1.3" />
          <line x1="5" y1="14" x2="15" y2="14" stroke="#22d3ee" strokeWidth="1.3" />
          <polygon points="10,4.5 13.5,10 6.5,10" stroke="#fde047" strokeWidth="1.2" fill="none" />
        </svg>
      );
    case 'invincible_arc':
      return (
        <svg viewBox="0 0 20 20" className={className} fill="none">
          <circle cx="10" cy="10" r="8" fill="#0066eb" stroke="#020617" strokeWidth="1.2" />
          <path d="M 5 7 H 15 L 13.5 9.8 H 6.5 Z" fill="#ffe600" />
          <rect x="8.6" y="10.4" width="2.8" height="4.8" fill="#ffe600" />
        </svg>
      );
    case 'dune_eclipse':
      return (
        <svg viewBox="0 0 20 20" className={className} fill="none">
          <circle cx="10" cy="10" r="7.5" stroke="#f59e0b" strokeOpacity="0.6" strokeWidth="1.5" />
          <circle cx="10" cy="10" r="4.5" stroke="#38bdf8" strokeWidth="1.3" strokeDasharray="3 2" />
          <circle cx="15.2" cy="5.5" r="1.4" fill="#fde68a" />
        </svg>
      );
    case 'doomsday_core':
      return (
        <svg viewBox="0 0 20 20" className={className} fill="none">
          <circle cx="10" cy="10" r="7.8" stroke="#ef4444" strokeWidth="1.5" />
          <path d="M 10 2.2 A 7.8 7.8 0 0 0 2.2 10 L 10 10 Z" fill="#ef4444" fillOpacity="0.55" />
          <circle cx="10" cy="10" r="2.2" fill="#f59e0b" />
        </svg>
      );
    case 'spider_web':
      return (
        <svg viewBox="0 0 20 20" className={className} fill="none">
          <circle cx="10" cy="10" r="7.6" stroke="#00f5ff" strokeWidth="1.2" />
          <circle cx="10" cy="10" r="4.4" stroke="#ff2a85" strokeWidth="1.1" />
          <line x1="10" y1="2.4" x2="10" y2="17.6" stroke="#ff2a85" strokeWidth="0.9" />
          <line x1="2.4" y1="10" x2="17.6" y2="10" stroke="#00f5ff" strokeWidth="0.9" />
        </svg>
      );
    case 'nerv_hex':
      return (
        <svg viewBox="0 0 20 20" className={className} fill="none">
          <polygon points="10,2 17,6 17,14 10,18 3,14 3,6" stroke="#ff6a00" strokeWidth="1.4" />
          <polygon points="10,5.2 14.2,7.6 14.2,12.4 10,14.8 5.8,12.4 5.8,7.6" stroke="#ff1e27" strokeWidth="1.1" />
          <circle cx="10" cy="10" r="1.5" fill="#39ff14" />
        </svg>
      );
    case 'tron_disc':
      return (
        <svg viewBox="0 0 20 20" className={className} fill="none">
          <circle cx="10" cy="10" r="7.8" stroke="#00f2ff" strokeWidth="1.6" />
          <circle cx="10" cy="10" r="4.6" stroke="#00f2ff" strokeOpacity="0.7" strokeWidth="1.2" strokeDasharray="6 3" />
          <circle cx="10" cy="10" r="1.8" fill="#ff6b00" />
        </svg>
      );
    case 'omnitrix_core':
      return (
        <svg viewBox="0 0 20 20" className={className} fill="none">
          <circle cx="10" cy="10" r="7.8" stroke="#65ff00" strokeWidth="1.5" />
          <polygon points="5.5,5.5 14.5,5.5 10,10" fill="#65ff00" />
          <polygon points="5.5,14.5 14.5,14.5 10,10" fill="#65ff00" />
        </svg>
      );
    case 'jjk_domain':
      return (
        <svg viewBox="0 0 20 20" className={className} fill="none">
          <circle cx="7.4" cy="10" r="5" stroke="#00e5ff" strokeWidth="1.2" />
          <circle cx="12.6" cy="10" r="5" stroke="#ff2a55" strokeWidth="1.2" />
          <circle cx="10" cy="10" r="2.2" fill="#c084fc" />
        </svg>
      );
    case 'nichirin_flame':
      return (
        <svg viewBox="0 0 20 20" className={className} fill="none">
          <circle cx="10" cy="10" r="7.6" stroke="#f97316" strokeWidth="1.4" />
          <circle cx="10" cy="10" r="4.6" stroke="#10b981" strokeWidth="1.3" strokeDasharray="3 2" />
          <circle cx="10" cy="10" r="1.6" fill="#38bdf8" />
        </svg>
      );
    case 'chakra_seal':
      return (
        <svg viewBox="0 0 20 20" className={className} fill="none">
          <circle cx="10" cy="10" r="7.6" stroke="#ef4444" strokeWidth="1.4" />
          <circle cx="10" cy="5.5" r="1.2" fill="#fde047" />
          <circle cx="13.9" cy="12.3" r="1.2" fill="#fde047" />
          <circle cx="6.1" cy="12.3" r="1.2" fill="#fde047" />
        </svg>
      );
    case 'ki_aura':
      return (
        <svg viewBox="0 0 20 20" className={className} fill="none">
          <circle cx="10" cy="10" r="7.6" stroke="#22c55e" strokeWidth="1.4" />
          <circle cx="10" cy="10" r="4.2" stroke="#22c55e" strokeOpacity="0.6" strokeWidth="1" />
          <circle cx="12.4" cy="7.4" r="1.5" fill="#facc15" />
          <circle cx="7.4" cy="12" r="1.3" fill="#facc15" />
        </svg>
      );
    case 'grand_line':
      return (
        <svg viewBox="0 0 20 20" className={className} fill="none">
          <circle cx="10" cy="10" r="7.6" stroke="#fbbf24" strokeWidth="1.4" />
          <polygon points="10,4 11.6,10 10,16 8.4,10" fill="#ef4444" />
          <polygon points="4,10 10,8.4 16,10 10,11.6" fill="#38bdf8" />
        </svg>
      );
    case 'odm_telemetry':
      return (
        <svg viewBox="0 0 20 20" className={className} fill="none">
          <circle cx="10" cy="10" r="7.6" stroke="#10b981" strokeWidth="1.5" />
          <path d="M 5 7 L 10 9.6 L 15 7 L 12.6 13.8 L 10 11.6 L 7.4 13.8 Z" stroke="#e2e8f0" strokeWidth="1.1" />
        </svg>
      );
    case 'pokedex_scan':
      return (
        <svg viewBox="0 0 20 20" className={className} fill="none">
          <path d="M 2.4 10 A 7.6 7.6 0 0 1 17.6 10" stroke="#ef4444" strokeWidth="1.6" />
          <path d="M 2.4 10 A 7.6 7.6 0 0 0 17.6 10" stroke="#f8fafc" strokeWidth="1.6" />
          <circle cx="10" cy="10" r="2.2" stroke="#38bdf8" strokeWidth="1.3" />
        </svg>
      );
    case 'upside_down':
      return (
        <svg viewBox="0 0 20 20" className={className} fill="none">
          <circle cx="10" cy="10" r="7.6" stroke="#ff1e2d" strokeWidth="1.4" />
          <line x1="4.5" y1="6.5" x2="15.5" y2="6.5" stroke="#ff1e2d" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="4.5" y1="13.5" x2="15.5" y2="13.5" stroke="#ff1e2d" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'hextech_rune':
      return (
        <svg viewBox="0 0 20 20" className={className} fill="none">
          <polygon points="10,2.5 16.5,6.2 16.5,13.8 10,17.5 3.5,13.8 3.5,6.2" stroke="#fbbf24" strokeWidth="1.3" />
          <circle cx="10" cy="10" r="3.4" stroke="#38bdf8" strokeWidth="1.2" />
        </svg>
      );
    case 'tardis_vortex':
      return (
        <svg viewBox="0 0 20 20" className={className} fill="none">
          <circle cx="10" cy="10" r="7.6" stroke="#3b82f6" strokeWidth="1.4" />
          <circle cx="8" cy="9" r="3.5" stroke="#fbbf24" strokeWidth="1.1" />
          <circle cx="12.2" cy="11.2" r="2.6" stroke="#93c5fd" strokeWidth="1.1" />
        </svg>
      );
    case 'vault_pip':
      return (
        <svg viewBox="0 0 20 20" className={className} fill="none">
          <circle cx="10" cy="10" r="7" stroke="#4ade80" strokeWidth="2.2" strokeDasharray="2.4 1.6" />
          <circle cx="10" cy="10" r="3" stroke="#facc15" strokeWidth="1.2" />
        </svg>
      );
    case 'jarvis_hud':
      return (
        <svg viewBox="0 0 20 20" className={className} fill="none">
          <circle cx="10" cy="10" r="7.6" stroke="#38bdf8" strokeWidth="1.4" />
          <polygon points="6,7.2 14,7.2 10,14.5" stroke="#7dd3fc" strokeWidth="1.2" />
        </svg>
      );
    case 'kyber_core':
      return (
        <svg viewBox="0 0 20 20" className={className} fill="none">
          <circle cx="10" cy="10" r="7.6" stroke="#facc15" strokeWidth="1.3" />
          <line x1="5" y1="15" x2="15" y2="5" stroke="#38bdf8" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="5" y1="5" x2="15" y2="15" stroke="#ff1e38" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'zion_construct':
      return (
        <svg viewBox="0 0 20 20" className={className} fill="none">
          <circle cx="10" cy="10" r="7.6" stroke="#00ff66" strokeWidth="1.4" />
          <line x1="7" y1="5.5" x2="7" y2="13.5" stroke="#00ff66" strokeWidth="1.3" strokeLinecap="round" />
          <line x1="10" y1="4.8" x2="10" y2="15.2" stroke="#bbf7d0" strokeWidth="1.3" strokeLinecap="round" />
          <line x1="13" y1="6.5" x2="13" y2="14" stroke="#00ff66" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case 'batcomputer':
      return (
        <svg viewBox="0 0 20 20" className={className} fill="none">
          <ellipse cx="10" cy="10" rx="7.8" ry="5.8" stroke="#fbbf24" strokeWidth="1.3" />
          <path d="M 4.5 10 Q 7.5 7.4 9 9 L 10 7.2 L 11 9 Q 12.5 7.4 15.5 10 Q 12.5 11 10 13 Q 7.5 11 4.5 10 Z" fill="#94a3b8" />
        </svg>
      );
    case 'vice_city':
      return (
        <svg viewBox="0 0 20 20" className={className} fill="none">
          <circle cx="10" cy="10" r="7.8" stroke="#ff2e93" strokeWidth="1.4" />
          <path d="M 10 16 Q 11 12 10.4 8.2 M 10.4 8.2 Q 7 6.8 5.2 8.8 M 10.4 8.2 Q 14 6.8 15.8 8.8" stroke="#00f5d4" strokeWidth="1.25" strokeLinecap="round" />
        </svg>
      );
    case 'emerald_xp':
      return (
        <svg viewBox="0 0 20 20" className={className} fill="none">
          <circle cx="10" cy="10" r="7.6" stroke="#22c55e" strokeWidth="1.6" strokeDasharray="3 1.5" />
          <polygon points="10,5.5 14,10 10,14.5 6,10" fill="#22d3ee" />
        </svg>
      );
    case 'velvet_rebellion':
      return (
        <svg viewBox="0 0 20 20" className={className} fill="none">
          <circle cx="10" cy="10" r="7.6" stroke="#dc2626" strokeWidth="1.5" />
          <polygon points="10,4.8 11.4,8.2 15.2,8.6 12.4,11 13.2,14.8 10,12.8 6.8,14.8 7.6,11 4.8,8.6 8.6,8.2" fill="#ffffff" />
        </svg>
      );
    case 'erdtree_grace':
      return (
        <svg viewBox="0 0 20 20" className={className} fill="none">
          <circle cx="10" cy="8" r="3.6" stroke="#fbbf24" strokeWidth="1.15" />
          <circle cx="7.6" cy="11.8" r="3.4" stroke="#f59e0b" strokeWidth="1.1" />
          <circle cx="12.4" cy="11.8" r="3.4" stroke="#fef08a" strokeWidth="1.1" />
        </svg>
      );
    case 'omega_frost':
      return (
        <svg viewBox="0 0 20 20" className={className} fill="none">
          <circle cx="10" cy="10" r="7.8" stroke="#38bdf8" strokeWidth="1.3" />
          <path d="M 6.2 13.8 H 8.4 V 12.2 A 3.6 3.6 0 1 1 11.6 12.2 V 13.8 H 13.8" stroke="#ef4444" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'sheikah_orb':
      return (
        <svg viewBox="0 0 20 20" className={className} fill="none">
          <circle cx="10" cy="10" r="7.6" stroke="#06b6d4" strokeWidth="1.3" />
          <polygon points="10,4.8 13,10 7,10" fill="#facc15" />
          <polygon points="7,10 10,14.8 4.2,14.8" fill="#facc15" />
          <polygon points="13,10 15.8,14.8 10,14.8" fill="#facc15" />
        </svg>
      );
    case 'cortana_ring':
      return (
        <svg viewBox="0 0 20 20" className={className} fill="none">
          <circle cx="10" cy="10" r="7.6" stroke="#fbbf24" strokeWidth="1.5" />
          <polygon points="6.2,7.2 13.8,7.2 15,10 12.8,12.8 7.2,12.8 5,10" stroke="#38bdf8" strokeWidth="1.2" />
        </svg>
      );
    case 'maze_chomper':
      return (
        <svg viewBox="0 0 20 20" className={className} fill="none">
          <circle cx="10" cy="10" r="7.6" stroke="#2563eb" strokeWidth="1.5" />
          <path d="M 10 10 L 14 7.2 A 5 5 0 1 0 14 12.8 Z" fill="#facc15" />
        </svg>
      );
    case 'fractal_mandala':
    default:
      return (
        <svg viewBox="0 0 20 20" className={className} fill="none">
          <circle cx="10" cy="10" r="8" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.2" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <ellipse
              key={deg}
              cx="10"
              cy="5.2"
              rx="1.6"
              ry="3.2"
              transform={`rotate(${deg} 10 10)`}
              stroke="currentColor"
              strokeWidth="1.05"
            />
          ))}
        </svg>
      );
  }
};

export interface RadialClockGaugeProps {
  styleId: RadialStyle;
  motionMode: AnalogMotion;
  timezone: string;
  baseTime: Date;
  is24Hour: boolean;
  showSeconds: boolean;
  showDate: boolean;
  fontStyle: FontStyle;
  fontClassName: string;
  animationTextClass: string;
  themeConfig: ThemeStyles;
  isFullscreen: boolean;
}

export const RadialClockGauge: React.FC<RadialClockGaugeProps> = ({
  styleId,
  motionMode,
  timezone,
  baseTime,
  is24Hour,
  showSeconds,
  showDate,
  fontStyle,
  fontClassName,
  animationTextClass,
  themeConfig,
  isFullscreen,
}) => {
  const rUid = useId().replace(/:/g, '');
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPrefersReducedMotion(mq.matches);
    update();
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, []);

  const hasKineticLoop =
    motionMode === 'sweep' &&
    !prefersReducedMotion &&
    (showSeconds || !['chronograph', 'segmented_led'].includes(styleId));

  const [liveSnapshot, setLiveSnapshot] = useState<AnalogTimeSnapshot>(() =>
    getTimezoneSnapshot(Date.now(), timezone)
  );

  useEffect(() => {
    if (!hasKineticLoop) return;
    let rafId = 0;
    const loop = () => {
      setLiveSnapshot(getTimezoneSnapshot(Date.now(), timezone));
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [hasKineticLoop, timezone]);

  const activeSnapshot: AnalogTimeSnapshot = useMemo(() => {
    if (hasKineticLoop) return liveSnapshot;
    return {
      nowMs: baseTime.getTime(),
      hours24: baseTime.getHours(),
      minutes: baseTime.getMinutes(),
      seconds: baseTime.getSeconds(),
      milliseconds: 0,
      dayNum: baseTime.getDate(),
      weekdayShort: baseTime.toLocaleDateString('en-US', { weekday: 'short' }).slice(0, 3).toUpperCase(),
      monthShort: baseTime.toLocaleDateString('en-US', { month: 'short' }).slice(0, 3).toUpperCase(),
    };
  }, [hasKineticLoop, liveSnapshot, baseTime]);

  const isSweeping = motionMode === 'sweep' && !prefersReducedMotion;
  const maxHours = is24Hour ? 24 : 12;
  const secFloat = activeSnapshot.seconds + (isSweeping ? activeSnapshot.milliseconds / 1000 : 0);
  const minFloat = activeSnapshot.minutes + secFloat / 60;
  const hrFloat = (activeSnapshot.hours24 % maxHours) + minFloat / 60;
  const continuousSec = activeSnapshot.nowMs / 1000;

  const hrProgress = Math.min(1, Math.max(0.002, hrFloat / maxHours));
  const minProgress = Math.min(1, Math.max(0.002, minFloat / 60));
  const secProgress = Math.min(
    1,
    Math.max(0.002, isSweeping ? secFloat / 60 : (activeSnapshot.seconds + 1) / 60)
  );

  let dispH = activeSnapshot.hours24;
  let localAmpm = '';
  if (!is24Hour) {
    localAmpm = dispH >= 12 ? 'PM' : 'AM';
    dispH = dispH % 12 || 12;
  }
  const hoursStr = dispH.toString().padStart(2, '0');
  const minutesStr = activeSnapshot.minutes.toString().padStart(2, '0');
  const secondsStr = activeSnapshot.seconds.toString().padStart(2, '0');
  const liveDayProgress = Math.round(
    ((activeSnapshot.hours24 * 3600 + activeSnapshot.minutes * 60 + activeSnapshot.seconds) / 86400) * 100
  );
  const isWideFont = fontStyle === 'digital' || fontStyle === 'minimal';

  // Ring geometry anchored strictly to RADIAL_GAUGE_CONFIG
  const cx = RADIAL_GAUGE_CONFIG.center;
  const cy = RADIAL_GAUGE_CONFIG.center;
  const r1Radius = RADIAL_GAUGE_CONFIG.hoursRadius;
  const r2Radius = RADIAL_GAUGE_CONFIG.minutesRadius;
  const r3Radius = RADIAL_GAUGE_CONFIG.secondsRadius;
  const innerR = RADIAL_GAUGE_CONFIG.innerChamberRadius;

  const r1Circ = 2 * Math.PI * r1Radius;
  const r2Circ = 2 * Math.PI * r2Radius;
  const r3Circ = 2 * Math.PI * r3Radius;

  const r1Offset = r1Circ * (1 - hrProgress);
  const r2Offset = r2Circ * (1 - minProgress);
  const r3Offset = r3Circ * (1 - secProgress);

  const r1TipRad = ((hrProgress * 360 - 90) * Math.PI) / 180;
  const r1TipX = cx + r1Radius * Math.cos(r1TipRad);
  const r1TipY = cy + r1Radius * Math.sin(r1TipRad);
  const r1Deg = hrProgress * 360;

  const r2TipRad = ((minProgress * 360 - 90) * Math.PI) / 180;
  const r2TipX = cx + r2Radius * Math.cos(r2TipRad);
  const r2TipY = cy + r2Radius * Math.sin(r2TipRad);
  const r2Deg = minProgress * 360;

  const r3TipRad = ((secProgress * 360 - 90) * Math.PI) / 180;
  const r3TipX = cx + r3Radius * Math.cos(r3TipRad);
  const r3TipY = cy + r3Radius * Math.sin(r3TipRad);
  const r3Deg = secProgress * 360;

  // Color system with dark cosmic cavity contrast protection
  const isLight = Boolean(themeConfig.isLight);
  const isDarkChamber = RADIAL_DARK_CHAMBER_STYLES.has(styleId);
  const useLightInkOnDark = isLight && isDarkChamber;

  const boostDark = isDarkChamber || !isLight;
  const ringHr = boostDark ? ensureBrightHex(themeConfig.handHr, '#fbbf24') : themeConfig.handHr;
  const ringMin = boostDark ? ensureBrightHex(themeConfig.handMin, '#38bdf8') : themeConfig.handMin;
  const ringSec = boostDark ? ensureBrightHex(themeConfig.handSec, '#f43f5e') : themeConfig.handSec;
  const ringBorder = boostDark ? ensureBrightHex(themeConfig.dialBorder, '#38bdf8') : themeConfig.dialBorder;

  const trackStroke = isDarkChamber
    ? 'rgba(255,255,255,0.11)'
    : isLight
      ? 'rgba(15,23,42,0.10)'
      : 'rgba(255,255,255,0.09)';

  // Kinetic motion angles
  const kineticSec = prefersReducedMotion ? 0 : continuousSec;
  const galaxySpinDeg = (kineticSec * 6.5) % 360;
  const galaxyCounterDeg = (-kineticSec * 2.2) % 360;
  const turbineSpinDeg = (kineticSec * 16) % 360;
  const turbineStatorDeg = (-kineticSec * 6) % 360;
  const hudVernierDeg = (kineticSec * 4) % 360;
  const earthMoonDeg = (kineticSec * 46) % 360;
  const blackholePlasmaDeg = (kineticSec * 36) % 360;
  const mandalaOuterDeg = (kineticSec * 3.5) % 360;
  const mandalaInnerDeg = (-kineticSec * 5.2) % 360;
  const solarLongitudes = styleId === 'solar_orbit' ? computeSolarSystemLongitudes(activeSnapshot.nowMs) : null;

  // Real-time Polar Wave & Toroidal Helix geometries
  const wavePhase = kineticSec * 3.4;
  const waveHr =
    styleId === 'waveform' ? buildPolarHarmonicPath(cx, cy, r1Radius, 2.3, 12, wavePhase, hrProgress, 72) : null;
  const waveMin =
    styleId === 'waveform'
      ? buildPolarHarmonicPath(cx, cy, r2Radius, 2.5, 18, -wavePhase * 1.25, minProgress, 84)
      : null;
  const waveSec =
    styleId === 'waveform' && showSeconds
      ? buildPolarHarmonicPath(cx, cy, r3Radius, 2.5, 24, wavePhase * 1.6, secProgress, 84)
      : null;
  const waveGhostHr =
    styleId === 'waveform' ? buildPolarHarmonicPath(cx, cy, r1Radius, 2.3, 12, wavePhase, 1, 72).d : '';
  const waveGhostMin =
    styleId === 'waveform' ? buildPolarHarmonicPath(cx, cy, r2Radius, 2.5, 18, -wavePhase * 1.25, 1, 84).d : '';
  const waveGhostSec =
    styleId === 'waveform' && showSeconds
      ? buildPolarHarmonicPath(cx, cy, r3Radius, 2.5, 24, wavePhase * 1.6, 1, 84).d
      : '';

  const helixData =
    styleId === 'dna_helix' ? buildToroidalHelixData(cx, cy, r2Radius, 9.2, 12, kineticSec * 1.4, 48) : null;

  // Center text classes
  const clockTextClass = useLightInkOnDark
    ? 'text-white drop-shadow-[0_0_24px_rgba(56,189,248,0.65)]'
    : themeConfig.clockText;
  const accentTextClass = useLightInkOnDark ? 'text-sky-300' : themeConfig.accent;
  const badgeClass = useLightInkOnDark ? 'bg-sky-400/20 text-sky-200 border-sky-400/40' : themeConfig.badgeBg;
  const subTextClass = useLightInkOnDark ? 'text-slate-300' : themeConfig.subText || 'text-slate-400';

  const dateMicroLabel = `${activeSnapshot.weekdayShort} ${activeSnapshot.monthShort} ${activeSnapshot.dayNum}`;

  return (
    <div
      style={
        isFullscreen
          ? ({ '--radial-d': 'clamp(16rem, min(72vh, 84vw), 46rem)' } as React.CSSProperties)
          : undefined
      }
      className={`relative flex items-center justify-center ${
        isFullscreen
          ? 'w-[var(--radial-d)] h-[var(--radial-d)]'
          : 'w-72 h-72 sm:w-80 sm:h-80 md:w-[25rem] md:h-[25rem]'
      }`}
    >
      <svg
        viewBox={`0 0 ${RADIAL_GAUGE_CONFIG.viewBoxSize} ${RADIAL_GAUGE_CONFIG.viewBoxSize}`}
        className="w-full h-full drop-shadow-2xl select-none"
      >
        <defs>
          <radialGradient id={`${rUid}-space-lens`} cx="50%" cy="48%" r="54%">
            <stop offset="0%" stopColor="#0f1b3d" stopOpacity="0.96" />
            <stop offset="56%" stopColor="#060b1c" stopOpacity="0.98" />
            <stop offset="100%" stopColor="#02040a" stopOpacity="1" />
          </radialGradient>

          <radialGradient id={`${rUid}-bh-lens`} cx="50%" cy="50%" r="54%">
            <stop offset="0%" stopColor="#000000" stopOpacity="1" />
            <stop offset="56%" stopColor="#040208" stopOpacity="0.99" />
            <stop offset="100%" stopColor="#0d0512" stopOpacity="1" />
          </radialGradient>

          <radialGradient id={`${rUid}-galaxy-core`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#02040a" stopOpacity="0.95" />
            <stop offset="48%" stopColor="#091028" stopOpacity="0.88" />
            <stop offset="72%" stopColor={ringMin} stopOpacity="0.34" />
            <stop offset="88%" stopColor="#a855f7" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#02040a" stopOpacity="0" />
          </radialGradient>

          <radialGradient id={`${rUid}-solar-corona`} cx="50%" cy="50%" r="50%">
            <stop offset="52%" stopColor="#02040a" stopOpacity="0" />
            <stop offset="68%" stopColor="#f59e0b" stopOpacity="0.34" />
            <stop offset="78%" stopColor="#fef08a" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#ea580c" stopOpacity="0" />
          </radialGradient>

          <linearGradient id={`${rUid}-pulsar-beam`} x1="50%" y1="100%" x2="50%" y2="0%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.82" />
            <stop offset="45%" stopColor={ringSec} stopOpacity="0.48" />
            <stop offset="100%" stopColor={ringMin} stopOpacity="0" />
          </linearGradient>

          <linearGradient id={`${rUid}-pulsar-beam-rev`} x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.82" />
            <stop offset="45%" stopColor={ringSec} stopOpacity="0.48" />
            <stop offset="100%" stopColor={ringMin} stopOpacity="0" />
          </linearGradient>

          <linearGradient id={`${rUid}-bh-accretion`} x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#9a3412" stopOpacity="0.14" />
            <stop offset="22%" stopColor="#f97316" stopOpacity="0.88" />
            <stop offset="48%" stopColor="#fffbeb" stopOpacity="0.98" />
            <stop offset="76%" stopColor="#fbbf24" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#7c2d12" stopOpacity="0.14" />
          </linearGradient>

          <linearGradient id={`${rUid}-radar-wedge`} x1="50%" y1="50%" x2="88%" y2="8%">
            <stop offset="0%" stopColor={ringSec} stopOpacity="0" />
            <stop offset="65%" stopColor={ringSec} stopOpacity="0.08" />
            <stop offset="100%" stopColor={ringSec} stopOpacity="0.32" />
          </linearGradient>

          <linearGradient id={`${rUid}-turbine-blade`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={isLight ? '#cbd5e1' : '#94a3b8'} stopOpacity="0.52" />
            <stop offset="52%" stopColor={isLight ? '#64748b' : '#475569'} stopOpacity="0.28" />
            <stop offset="100%" stopColor={isLight ? '#334155' : '#1e293b'} stopOpacity="0.58" />
          </linearGradient>

          <linearGradient id={`${rUid}-synth-sky`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#060214" />
            <stop offset="52%" stopColor="#1b063d" />
            <stop offset="84%" stopColor="#581c87" />
            <stop offset="100%" stopColor="#db2777" />
          </linearGradient>

          <linearGradient id={`${rUid}-synth-spectrum`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fde047" />
            <stop offset="35%" stopColor="#f43f5e" />
            <stop offset="70%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>

          <filter id={`${rUid}-nebula-blur`} x="-35%" y="-35%" width="170%" height="170%">
            <feGaussianBlur stdDeviation="4.8" />
          </filter>

          <filter id={`${rUid}-soft-glow`} x="-35%" y="-35%" width="170%" height="170%">
            <feGaussianBlur stdDeviation="2.6" />
          </filter>

          <clipPath id={`${rUid}-outer-lens-clip`}>
            <circle cx={cx} cy={cy} r="155.5" />
          </clipPath>

          <clipPath id={`${rUid}-chamber-clip`}>
            <circle cx={cx} cy={cy} r={innerR} />
          </clipPath>

          <path id={`${rUid}-bottom-date-arc`} d="M 78 214 A 98 98 0 0 0 242 214" />
        </defs>

        {/* ================= OUTER LENS & SCENIC BACKDROP (CLIPPED TO r=155.5) ================= */}
        <g clipPath={`url(#${rUid}-outer-lens-clip)`}>
          {isDarkChamber && (
            <circle
              cx={cx}
              cy={cy}
              r="155.5"
              fill={
                styleId === 'blackhole_lens'
                  ? `url(#${rUid}-bh-lens)`
                  : styleId === 'synth_prism'
                    ? `url(#${rUid}-synth-sky)`
                    : `url(#${rUid}-space-lens)`
              }
            />
          )}

          {/* STYLE 2: SOLAR SYSTEM COSMIC PLANETARIUM BACKDROP */}
          {styleId === 'solar_orbit' && (
            <g pointerEvents="none">
              <circle cx={cx} cy={cy} r="154" fill={`url(#${rUid}-solar-corona)`} />
              {RADIAL_COSMIC_STARS.map((st, idx) => (
                <circle key={idx} cx={st.x} cy={st.y} r={st.r} fill="#e2e8f0" fillOpacity={st.op} />
              ))}
              {/* Asteroid Belt & Ephemeris Reference Trails */}
              {RADIAL_ASTEROID_BELT.map((ast, idx) => (
                <circle key={idx} cx={ast.x} cy={ast.y} r={ast.r} fill="#94a3b8" fillOpacity={ast.op} />
              ))}
              <circle cx={cx} cy={cy} r="113" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="0.7" />
              <circle cx={cx} cy={cy} r="141" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="0.7" />
              <circle cx={cx} cy={cy} r="154" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="0.6" strokeDasharray="2 4" />
              {/* Live J2000 Background Ephemeris Micro-Planets */}
              {solarLongitudes &&
                [
                  { deg: solarLongitudes.mercury, r: 113, size: 2.0, col: '#cbd5e1' },
                  { deg: solarLongitudes.venus, r: 127, size: 2.6, col: '#fde68a' },
                  { deg: solarLongitudes.mars, r: 141, size: 2.4, col: '#fb7185' },
                  { deg: solarLongitudes.jupiter, r: 154, size: 3.1, col: '#fdba74' },
                ].map((pl, idx) => {
                  const rad = ((pl.deg - 90) * Math.PI) / 180;
                  const px = cx + pl.r * Math.cos(rad);
                  const py = cy + pl.r * Math.sin(rad);
                  return <circle key={idx} cx={px} cy={py} r={pl.size} fill={pl.col} fillOpacity="0.78" />;
                })}
            </g>
          )}

          {/* STYLE 3: SPIRAL GALAXY ROTATING NEBULA & STAR CLUSTERS */}
          {styleId === 'galaxy_vortex' && (
            <g pointerEvents="none">
              <g transform={`rotate(${galaxyCounterDeg} ${cx} ${cy})`}>
                {RADIAL_COSMIC_STARS.map((st, idx) => (
                  <circle key={idx} cx={st.x} cy={st.y} r={st.r} fill="#cbd5e1" fillOpacity={st.op * 0.7} />
                ))}
              </g>
              <g transform={`rotate(${galaxySpinDeg} ${cx} ${cy})`}>
                <circle cx={cx} cy={cy} r="154" fill={`url(#${rUid}-galaxy-core)`} />
                <g filter={`url(#${rUid}-nebula-blur)`}>
                  {RADIAL_GALAXY_ARMS.map((arm, idx) => {
                    const armCol = arm.tone === 'c1' ? ringSec : arm.tone === 'c2' ? '#a855f7' : '#38bdf8';
                    return (
                      <g key={idx}>
                        <path d={arm.main} fill="none" stroke={armCol} strokeWidth="16" strokeOpacity="0.34" strokeLinecap="round" />
                        <path d={arm.main} fill="none" stroke={armCol} strokeWidth="7.5" strokeOpacity="0.45" strokeLinecap="round" />
                        <path d={arm.sub} fill="none" stroke="#f472b6" strokeWidth="5.5" strokeOpacity="0.3" strokeLinecap="round" />
                      </g>
                    );
                  })}
                </g>
                {RADIAL_GALAXY_STARS.map((st, idx) => {
                  const col =
                    st.hue === 'white'
                      ? '#ffffff'
                      : st.hue === 'gold'
                        ? '#fde68a'
                        : st.hue === 'pink'
                          ? '#f472b6'
                          : st.hue === 'c1'
                            ? ringSec
                            : '#7dd3fc';
                  return <circle key={idx} cx={st.x} cy={st.y} r={st.r} fill={col} fillOpacity={st.op} />;
                })}
              </g>
            </g>
          )}

          {/* STYLE 4: PULSAR NEBULA ROTATING MAGNETAR BEAMS */}
          {styleId === 'supernova' && (
            <g pointerEvents="none">
              {RADIAL_COSMIC_STARS.map((st, idx) => (
                <circle key={idx} cx={st.x} cy={st.y} r={st.r} fill="#f8fafc" fillOpacity={st.op * 0.72} />
              ))}
              <g filter={`url(#${rUid}-nebula-blur)`}>
                <circle cx={cx} cy={cy} r="138" fill="none" stroke={ringMin} strokeWidth="15" strokeOpacity="0.2" />
                <circle cx={cx} cy={cy} r="122" fill="none" stroke="#c084fc" strokeWidth="11" strokeOpacity="0.2" />
              </g>
              {/* Twin Opposing Relativistic Pulsar Beams Sweeping Around the Annulus */}
              <g transform={`rotate(${r3Deg} ${cx} ${cy})`}>
                <path
                  d="M 148 52 L 136 2 L 184 2 L 172 52 Z"
                  fill={`url(#${rUid}-pulsar-beam)`}
                  filter={`url(#${rUid}-soft-glow)`}
                />
                <line x1={cx} y1="52" x2={cx} y2="6" stroke="#ffffff" strokeWidth="1.6" strokeOpacity="0.72" />
                <path
                  d="M 148 268 L 136 318 L 184 318 L 172 268 Z"
                  fill={`url(#${rUid}-pulsar-beam-rev)`}
                  filter={`url(#${rUid}-soft-glow)`}
                />
                <line x1={cx} y1="268" x2={cx} y2="314" stroke="#ffffff" strokeWidth="1.6" strokeOpacity="0.72" />
                <circle cx={cx} cy={cy} r="141" fill="none" stroke="#ffffff" strokeWidth="0.85" strokeOpacity="0.28" strokeDasharray="3 9" />
              </g>
            </g>
          )}

          {/* STYLE 5: SINGULARITY GRAVITATIONAL LENSING PLANE */}
          {styleId === 'blackhole_lens' && (
            <g pointerEvents="none">
              {RADIAL_COSMIC_STARS.filter((_, i) => i % 2 === 0).map((st, idx) => (
                <circle key={idx} cx={st.x} cy={st.y} r={st.r} fill="#e2e8f0" fillOpacity={st.op * 0.65} />
              ))}
              <g transform={`rotate(-14 ${cx} ${cy})`}>
                {/* Upper & Lower Warped Gravitational Lensing Arches */}
                <g filter={`url(#${rUid}-soft-glow)`}>
                  <path d="M 38 158 A 122 118 0 0 1 282 158" fill="none" stroke="#ea580c" strokeWidth="14" strokeOpacity="0.42" />
                  <path d="M 44 158 A 116 112 0 0 1 276 158" fill="none" stroke="#fde68a" strokeWidth="5.5" strokeOpacity="0.68" />
                  <path d="M 42 162 A 118 112 0 0 0 278 162" fill="none" stroke="#f97316" strokeWidth="9" strokeOpacity="0.34" />
                  {/* Asymmetric Relativistic Doppler Equator Wings */}
                  <ellipse cx={cx} cy={cy} rx="154" ry="22" fill="none" stroke={`url(#${rUid}-bh-accretion)`} strokeWidth="13" strokeOpacity="0.78" />
                  <path d="M 6 160 L 54 156 L 54 164 Z" fill="#fffbeb" fillOpacity="0.72" />
                  <path d="M 314 160 L 266 157 L 266 163 Z" fill="#f97316" fillOpacity="0.58" />
                </g>
                {/* Crisp Inner Accretion Highlight Filaments */}
                <ellipse cx={cx} cy={cy} rx="153" ry="18" fill="none" stroke="#fffbeb" strokeWidth="1.4" strokeOpacity="0.62" />
                {/* Live Relativistic Accretion Filaments */}
                {[0, 120, 240].map((offset, idx) => {
                  const deg = (blackholePlasmaDeg + offset) % 360;
                  const rad = (deg * Math.PI) / 180;
                  const rx = 148 - idx * 7;
                  const ry = rx * 0.24;
                  const px = cx + rx * Math.cos(rad);
                  const py = cy + ry * Math.sin(rad);
                  const hiddenBehindCore = Math.hypot(px - cx, py - cy) < innerR - 4;
                  if (hiddenBehindCore) return null;
                  return <ellipse key={idx} cx={px} cy={py} rx="5" ry="1.8" fill="#fffbeb" fillOpacity="0.92" />;
                })}
              </g>
            </g>
          )}

          {/* STYLE 11: SYNTHWAVE OUTRUN LASER HORIZON */}
          {styleId === 'synth_prism' && (
            <g pointerEvents="none">
              {RADIAL_COSMIC_STARS.slice(0, 36).map((st, idx) => (
                <circle key={idx} cx={st.x} cy={st.y} r={st.r} fill="#f0abfc" fillOpacity={st.op * 0.8} />
              ))}
              {/* Perspective Laser Horizon Grid Across Lower Outer Annulus */}
              <g stroke="#22d3ee" strokeOpacity="0.34" strokeWidth="0.9">
                <line x1="6" y1="226" x2="314" y2="226" />
                <line x1="12" y1="244" x2="308" y2="244" />
                <line x1="22" y1="264" x2="298" y2="264" />
                <line x1="40" y1="286" x2="280" y2="286" />
                {[-3, -2, -1, 0, 1, 2, 3].map((k) => (
                  <line key={k} x1={cx + k * 14} y1="160" x2={cx + k * 66} y2="316" stroke="#f472b6" strokeOpacity="0.28" />
                ))}
              </g>
              {/* Top Glowing Outrun Sun Corona Arc */}
              <circle cx={cx} cy="72" r="56" fill="#f97316" fillOpacity="0.16" filter={`url(#${rUid}-nebula-blur)`} />
            </g>
          )}

          {/* STYLE 8: MACH TURBINE ROTATING STATOR & COMPRESSOR BLADES */}
          {styleId === 'turbine' && (
            <g pointerEvents="none">
              <g transform={`rotate(${turbineStatorDeg} ${cx} ${cy})`}>
                {Array.from({ length: 12 }).map((_, idx) => {
                  const deg = idx * 30;
                  return (
                    <line
                      key={idx}
                      x1={cx}
                      y1="52"
                      x2={cx}
                      y2="7"
                      transform={`rotate(${deg} ${cx} ${cy})`}
                      stroke={ringHr}
                      strokeWidth="1.2"
                      strokeOpacity="0.24"
                    />
                  );
                })}
              </g>
              <g transform={`rotate(${turbineSpinDeg} ${cx} ${cy})`}>
                {RADIAL_TURBINE_BLADES.map((d, idx) => (
                  <path
                    key={idx}
                    d={d}
                    fill={`url(#${rUid}-turbine-blade)`}
                    stroke={isLight ? 'rgba(15,23,42,0.22)' : 'rgba(255,255,255,0.16)'}
                    strokeWidth="0.7"
                  />
                ))}
              </g>
              {/* Outer Riveted Aerospace Stator Ring */}
              <circle cx={cx} cy={cy} r="154.2" fill="none" stroke={trackStroke} strokeWidth="2.5" />
              {Array.from({ length: 12 }).map((_, idx) => {
                const rad = (idx * 30 * Math.PI) / 180;
                return (
                  <circle
                    key={idx}
                    cx={cx + 154.2 * Math.cos(rad)}
                    cy={cy + 154.2 * Math.sin(rad)}
                    r="1.75"
                    fill={isLight ? '#475569' : '#94a3b8'}
                    stroke={isLight ? '#0f172a' : '#020617'}
                    strokeWidth="0.6"
                  />
                );
              })}
            </g>
          )}

          {/* STYLE 12: SACRED MANDALA ROTATING FILIGREE */}
          {styleId === 'fractal_mandala' && (
            <g pointerEvents="none">
              <g transform={`rotate(${mandalaOuterDeg} ${cx} ${cy})`}>
                {RADIAL_MANDALA_PETALS.map((d, idx) => (
                  <path
                    key={idx}
                    d={d}
                    fill={ringHr}
                    fillOpacity="0.06"
                    stroke={ringHr}
                    strokeOpacity="0.34"
                    strokeWidth="1.05"
                  />
                ))}
              </g>
              <g transform={`rotate(${mandalaInnerDeg + 15} ${cx} ${cy})`}>
                {RADIAL_MANDALA_PETALS.map((d, idx) => (
                  <path
                    key={idx}
                    d={d}
                    fill="none"
                    stroke={ringMin}
                    strokeOpacity="0.28"
                    strokeWidth="0.85"
                    strokeDasharray="3 2"
                  />
                ))}
              </g>
              <circle cx={cx} cy={cy} r="154" fill="none" stroke={ringBorder} strokeWidth="0.9" strokeOpacity="0.4" />
            </g>
          )}

          {/* STYLE 6: CYBER HUD TARGETING OPTICS & RADAR WEDGE */}
          {styleId === 'cyber_hud' && (
            <g pointerEvents="none">
              <g transform={`rotate(${hudVernierDeg} ${cx} ${cy})`}>
                {Array.from({ length: 36 }).map((_, idx) => {
                  const deg = idx * 10;
                  const major = idx % 3 === 0;
                  const rad = (deg * Math.PI) / 180;
                  return (
                    <line
                      key={idx}
                      x1={cx + (major ? 151.5 : 153) * Math.cos(rad)}
                      y1={cy + (major ? 151.5 : 153) * Math.sin(rad)}
                      x2={cx + 155 * Math.cos(rad)}
                      y2={cy + 155 * Math.sin(rad)}
                      stroke={ringSec}
                      strokeOpacity={major ? 0.65 : 0.25}
                      strokeWidth={major ? 1.4 : 0.8}
                    />
                  );
                })}
              </g>
              {/* 4 Corner Targeting Lock Brackets */}
              {[45, 135, 225, 315].map((deg) => (
                <path
                  key={deg}
                  d="M 150 6 L 160 4 L 170 6"
                  transform={`rotate(${deg} ${cx} ${cy})`}
                  fill="none"
                  stroke={ringMin}
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeOpacity="0.72"
                />
              ))}
              {/* Sweeping Radar Sector Wedge Following Seconds Angle */}
              {showSeconds && (
                <g transform={`rotate(${r3Deg} ${cx} ${cy})`}>
                  <path
                    d="M 160 52 A 108 108 0 0 0 112 63 L 94 25 A 150 150 0 0 1 160 10 Z"
                    fill={`url(#${rUid}-radar-wedge)`}
                  />
                </g>
              )}
            </g>
          )}

          {/* STYLE 1: CHRONOGRAPH CALIBRATED VERNIER BEZEL */}
          {styleId === 'chronograph' && (
            <g pointerEvents="none">
              {Array.from({ length: 60 }).map((_, idx) => {
                const rad = (((idx * 6 - 90) * Math.PI) / 180);
                const major = idx % 5 === 0;
                return (
                  <line
                    key={idx}
                    x1={cx + (major ? 152 : 153.2) * Math.cos(rad)}
                    y1={cy + (major ? 152 : 153.2) * Math.sin(rad)}
                    x2={cx + 155.2 * Math.cos(rad)}
                    y2={cy + 155.2 * Math.sin(rad)}
                    stroke={isLight ? '#0f172a' : '#ffffff'}
                    strokeOpacity={major ? 0.45 : 0.16}
                    strokeWidth={major ? 1.4 : 0.8}
                    strokeLinecap="round"
                  />
                );
              })}
            </g>
          )}

          {/* STYLE 13: INVINCIBLE HERO SHIELD */}
          {styleId === 'invincible_arc' && (
            <g pointerEvents="none">
              <circle cx={cx} cy={cy} r="155" fill="#005ae0" fillOpacity="0.88" />
              <g transform={`rotate(${hudVernierDeg} ${cx} ${cy})`} opacity="0.52">
                {Array.from({ length: 24 }).map((_, idx) => (
                  <line
                    key={idx}
                    x1={cx}
                    y1="52"
                    x2={cx}
                    y2="6"
                    transform={`rotate(${idx * 15} ${cx} ${cy})`}
                    stroke={idx % 2 === 0 ? '#ffe600' : '#020617'}
                    strokeWidth={idx % 4 === 0 ? '2.4' : '1.1'}
                  />
                ))}
              </g>
              <circle cx={cx} cy={cy} r="154" fill="none" stroke="#020617" strokeWidth="3.5" />
              <circle cx={cx} cy={cy} r="151" fill="none" stroke="#ffe600" strokeWidth="1.5" strokeOpacity="0.72" />
              {/* Stylized Graphic Crimson Flecks */}
              <circle cx="242" cy="48" r="3.4" fill="#ef4444" stroke="#020617" strokeWidth="0.8" />
              <circle cx="252" cy="59" r="1.8" fill="#ef4444" />
              <circle cx="62" cy="262" r="3" fill="#ef4444" stroke="#020617" strokeWidth="0.7" />
            </g>
          )}

          {/* STYLE 14: DUNE ARRAKIS DESERT ECLIPSE */}
          {styleId === 'dune_eclipse' && (
            <g pointerEvents="none">
              <circle cx={cx} cy={cy} r="155" fill="#180d06" />
              <circle cx={cx} cy={cy} r="153" fill={`url(#${rUid}-solar-corona)`} />
              <circle cx={cx} cy={cy} r="141" fill="none" stroke="#f59e0b" strokeWidth="0.9" strokeOpacity="0.34" strokeDasharray="4 6" />
              <circle cx={cx} cy={cy} r="113" fill="none" stroke="#38bdf8" strokeWidth="0.95" strokeOpacity="0.42" strokeDasharray="2 5" />
              {/* Twin Orbiting Arrakis Moons */}
              <g transform={`rotate(${galaxySpinDeg} ${cx} ${cy})`}>
                <circle cx={cx + 141} cy={cy} r="4.6" fill="#fde68a" stroke="#b45309" strokeWidth="0.8" />
                <circle cx={cx - 127} cy={cy} r="3.4" fill="#38bdf8" stroke="#bae6fd" strokeWidth="0.7" />
              </g>
              {Array.from({ length: 12 }).map((_, idx) => {
                const rad = (idx * 30 * Math.PI) / 180;
                return (
                  <line
                    key={idx}
                    x1={cx + 150 * Math.cos(rad)}
                    y1={cy + 150 * Math.sin(rad)}
                    x2={cx + 155 * Math.cos(rad)}
                    y2={cy + 155 * Math.sin(rad)}
                    stroke={idx % 3 === 0 ? '#38bdf8' : '#fde68a'}
                    strokeWidth={idx % 3 === 0 ? '2' : '1.1'}
                  />
                );
              })}
            </g>
          )}

          {/* STYLE 15: DOOMSDAY MIDNIGHT VAULT CORE */}
          {styleId === 'doomsday_core' && (
            <g pointerEvents="none">
              <circle cx={cx} cy={cy} r="155" fill="#0c0e12" />
              {/* Blazing 11:45 - 12:00 Crimson Minutes-to-Midnight Danger Sector */}
              <path d="M 160 160 L 6 160 A 154 154 0 0 1 160 6 Z" fill="#dc2626" fillOpacity="0.24" />
              <path d="M 8 160 A 152 152 0 0 1 160 8" fill="none" stroke="#ff2a00" strokeWidth="4.2" strokeOpacity="0.86" />
              <g transform={`rotate(${turbineStatorDeg} ${cx} ${cy})`}>
                {Array.from({ length: 12 }).map((_, idx) => (
                  <line
                    key={idx}
                    x1={cx}
                    y1="52"
                    x2={cx}
                    y2="8"
                    transform={`rotate(${idx * 30} ${cx} ${cy})`}
                    stroke="#f59e0b"
                    strokeOpacity="0.22"
                    strokeWidth="1.2"
                  />
                ))}
              </g>
              {Array.from({ length: 12 }).map((_, idx) => {
                const rad = (idx * 30 * Math.PI) / 180;
                return (
                  <circle
                    key={idx}
                    cx={cx + 153.5 * Math.cos(rad)}
                    cy={cy + 153.5 * Math.sin(rad)}
                    r="2"
                    fill="#71717a"
                    stroke="#09090b"
                    strokeWidth="0.6"
                  />
                );
              })}
            </g>
          )}

          {/* STYLE 16: SPIDER-VERSE MULTIVERSE PORTAL WEB */}
          {styleId === 'spider_web' && (
            <g pointerEvents="none">
              <circle cx={cx} cy={cy} r="155" fill="#0d0524" />
              {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg, idx) => (
                <line
                  key={deg}
                  x1={cx}
                  y1="52"
                  x2={cx}
                  y2="5"
                  transform={`rotate(${deg} ${cx} ${cy})`}
                  stroke={idx % 2 === 0 ? '#00f5ff' : '#ff2a85'}
                  strokeOpacity="0.45"
                  strokeWidth="1.15"
                />
              ))}
              {[116, 134, 151].map((r, idx) => (
                <polygon
                  key={r}
                  points={buildPolygonPoints(cx, cy, 12, r, 0)}
                  fill="none"
                  stroke={idx % 2 === 0 ? '#ff2a85' : '#00f5ff'}
                  strokeWidth="1.1"
                  strokeOpacity="0.52"
                />
              ))}
            </g>
          )}

          {/* STYLE 17: EVANGELION NERV OCTAGONAL AT-FIELD */}
          {styleId === 'nerv_hex' && (
            <g pointerEvents="none">
              <circle cx={cx} cy={cy} r="155" fill="#060302" />
              <g transform={`rotate(${mandalaOuterDeg} ${cx} ${cy})`}>
                <polygon points={buildPolygonPoints(cx, cy, 8, 152, 22.5)} fill="none" stroke="#ff6a00" strokeWidth="2" strokeOpacity="0.72" />
                <polygon points={buildPolygonPoints(cx, cy, 8, 134, 22.5)} fill="none" stroke="#ff1e27" strokeWidth="1.4" strokeOpacity="0.6" />
              </g>
              <g transform={`rotate(${mandalaInnerDeg} ${cx} ${cy})`}>
                <polygon points={buildPolygonPoints(cx, cy, 8, 118, 0)} fill="none" stroke="#39ff14" strokeWidth="1.2" strokeOpacity="0.55" />
              </g>
            </g>
          )}

          {/* STYLE 18: TRON LEGACY IDENTITY DISC */}
          {styleId === 'tron_disc' && (
            <g pointerEvents="none">
              <circle cx={cx} cy={cy} r="155" fill="#020812" />
              <g transform={`rotate(${turbineSpinDeg * 0.4} ${cx} ${cy})`}>
                <circle cx={cx} cy={cy} r="153" fill="none" stroke="#00f2ff" strokeWidth="2.8" strokeOpacity="0.75" strokeDasharray="58 18" />
                <circle cx={cx} cy={cy} r="141" fill="none" stroke="#00f2ff" strokeWidth="1.1" strokeOpacity="0.42" strokeDasharray="24 14" />
              </g>
              <g transform={`rotate(${turbineStatorDeg} ${cx} ${cy})`}>
                <circle cx={cx} cy={cy} r="113" fill="none" stroke="#ff6b00" strokeWidth="1.6" strokeOpacity="0.62" strokeDasharray="20 18" />
              </g>
            </g>
          )}

          {/* STYLE 19: BEN 10 OMNITRIX CORE */}
          {styleId === 'omnitrix_core' && (
            <g pointerEvents="none">
              <circle cx={cx} cy={cy} r="155" fill="#08120a" />
              <path d="M 46 42 H 274 L 160 160 Z" fill="#65ff00" fillOpacity="0.16" stroke="#65ff00" strokeOpacity="0.55" strokeWidth="1.6" />
              <path d="M 46 278 H 274 L 160 160 Z" fill="#65ff00" fillOpacity="0.16" stroke="#65ff00" strokeOpacity="0.55" strokeWidth="1.6" />
              {[45, 135, 225, 315].map((deg) => (
                <rect key={deg} x="150" y="2" width="20" height="10" rx="2.5" fill="#cbd5e1" stroke="#020617" strokeWidth="1" transform={`rotate(${deg} ${cx} ${cy})`} />
              ))}
              <g transform={`rotate(${hudVernierDeg} ${cx} ${cy})`}>
                <circle cx={cx} cy={cy} r="141" fill="none" stroke="#65ff00" strokeWidth="1.4" strokeOpacity="0.48" strokeDasharray="18 10" />
              </g>
            </g>
          )}

          {/* STYLE 20: JUJUTSU KAISEN INFINITE VOID */}
          {styleId === 'jjk_domain' && (
            <g pointerEvents="none">
              <circle cx={cx} cy={cy} r="155" fill="#060312" />
              <g transform={`rotate(${galaxySpinDeg * 0.6} ${cx} ${cy})`}>
                <circle cx={cx - 42} cy={cy} r="96" fill="#00e5ff" fillOpacity="0.12" stroke="#38bdf8" strokeWidth="1.4" strokeOpacity="0.55" />
                <circle cx={cx + 42} cy={cy} r="96" fill="#ff2a55" fillOpacity="0.12" stroke="#ff2a55" strokeWidth="1.4" strokeOpacity="0.55" />
              </g>
              <g transform={`rotate(${mandalaInnerDeg} ${cx} ${cy})`}>
                <circle cx={cx} cy={cy} r="151" fill="none" stroke="#c084fc" strokeWidth="1.5" strokeOpacity="0.58" strokeDasharray="14 8" />
              </g>
            </g>
          )}

          {/* STYLE 21: DEMON SLAYER HINOKAMI ARC */}
          {styleId === 'nichirin_flame' && (
            <g pointerEvents="none">
              <circle cx={cx} cy={cy} r="155" fill="#0b0808" />
              {Array.from({ length: 24 }).map((_, idx) => (
                <rect
                  key={idx}
                  x="154"
                  y="3"
                  width="12"
                  height="8"
                  fill={idx % 2 === 0 ? '#10b981' : '#18181b'}
                  transform={`rotate(${idx * 15} ${cx} ${cy})`}
                />
              ))}
              <g transform={`rotate(${turbineSpinDeg * 0.35} ${cx} ${cy})`}>
                <polygon points={buildPolygonPoints(cx, cy, 8, 141, 22.5)} fill="none" stroke="#f97316" strokeWidth="1.4" strokeOpacity="0.48" />
              </g>
            </g>
          )}

          {/* STYLE 22: NARUTO SHARINGAN SEAL */}
          {styleId === 'chakra_seal' && (
            <g pointerEvents="none">
              <circle cx={cx} cy={cy} r="155" fill="#170506" />
              <g transform={`rotate(${galaxySpinDeg} ${cx} ${cy})`}>
                {[0, 120, 240].map((deg) => (
                  <g key={deg} transform={`rotate(${deg} ${cx} ${cy})`}>
                    <circle cx={cx} cy="20" r="6.5" fill="#09090b" stroke="#ff7a00" strokeWidth="1.2" />
                    <circle cx={cx} cy="20" r="2.5" fill="#fde047" />
                  </g>
                ))}
              </g>
              <circle cx={cx} cy={cy} r="141" fill="none" stroke="#dc2626" strokeWidth="1.5" strokeOpacity="0.52" strokeDasharray="8 6" />
            </g>
          )}

          {/* STYLE 23: DRAGON BALL DRAGON RADAR */}
          {styleId === 'ki_aura' && (
            <g pointerEvents="none">
              <circle cx={cx} cy={cy} r="155" fill="#052113" />
              <line x1="6" y1={cy} x2="314" y2={cy} stroke="#22c55e" strokeOpacity="0.28" strokeWidth="1" />
              <line x1={cx} y1="6" x2={cx} y2="314" stroke="#22c55e" strokeOpacity="0.28" strokeWidth="1" />
              <circle cx={cx} cy={cy} r="141" fill="none" stroke="#22c55e" strokeOpacity="0.34" strokeWidth="1" />
              {[25, 78, 140, 205, 255, 315, 345].map((deg) => {
                const rad = (deg * Math.PI) / 180;
                return <circle key={deg} cx={cx + 141 * Math.cos(rad)} cy={cy + 141 * Math.sin(rad)} r="3.4" fill="#facc15" stroke="#fef08a" strokeWidth="0.7" />;
              })}
            </g>
          )}

          {/* STYLE 24: ONE PIECE NEW WORLD LOG POSE */}
          {styleId === 'grand_line' && (
            <g pointerEvents="none">
              <circle cx={cx} cy={cy} r="155" fill="#06192e" />
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, idx) => (
                <polygon
                  key={deg}
                  points={`${cx},6 ${cx + 3.5},18 ${cx - 3.5},18`}
                  fill={idx % 2 === 0 ? '#fbbf24' : '#38bdf8'}
                  fillOpacity="0.72"
                  transform={`rotate(${deg} ${cx} ${cy})`}
                />
              ))}
              <circle cx={cx} cy={cy} r="141" fill="none" stroke="#fbbf24" strokeOpacity="0.38" strokeWidth="1.2" />
            </g>
          )}

          {/* STYLE 25: ATTACK ON TITAN ODM TELEMETRY */}
          {styleId === 'odm_telemetry' && (
            <g pointerEvents="none">
              <circle cx={cx} cy={cy} r="155" fill="#0b130e" />
              {Array.from({ length: 24 }).map((_, idx) => (
                <line
                  key={idx}
                  x1={cx}
                  y1="8"
                  x2={cx}
                  y2={idx % 2 === 0 ? '20' : '15'}
                  transform={`rotate(${idx * 15} ${cx} ${cy})`}
                  stroke={idx % 6 === 0 ? '#facc15' : '#10b981'}
                  strokeWidth={idx % 2 === 0 ? '2' : '1'}
                  strokeOpacity="0.6"
                />
              ))}
            </g>
          )}

          {/* STYLE 26: POKEMON POKEDEX SCANNER */}
          {styleId === 'pokedex_scan' && (
            <g pointerEvents="none">
              <circle cx={cx} cy={cy} r="155" fill="#140a0e" />
              <path d="M 5 160 A 155 155 0 0 1 315 160 Z" fill="#ef4444" fillOpacity="0.22" />
              <path d="M 5 160 A 155 155 0 0 0 315 160 Z" fill="#f8fafc" fillOpacity="0.08" />
              <line x1="6" y1="160" x2="314" y2="160" stroke="#09090b" strokeWidth="6" />
              <circle cx={cx} cy={cy} r="152" fill="none" stroke="#38bdf8" strokeWidth="1.4" strokeOpacity="0.55" />
            </g>
          )}

          {/* STYLE 27: STRANGER THINGS UPSIDE DOWN */}
          {styleId === 'upside_down' && (
            <g pointerEvents="none">
              <circle cx={cx} cy={cy} r="155" fill="#080204" />
              <line x1="22" y1="42" x2="298" y2="42" stroke="#ff1e2d" strokeWidth="2.2" strokeOpacity="0.72" />
              <line x1="22" y1="278" x2="298" y2="278" stroke="#ff1e2d" strokeWidth="2.2" strokeOpacity="0.72" />
              {RADIAL_COSMIC_STARS.slice(0, 24).map((st, idx) => (
                <circle key={idx} cx={st.x} cy={st.y} r={st.r} fill="#fca5a5" fillOpacity={st.op * 0.55} />
              ))}
            </g>
          )}

          {/* STYLE 28: ARCANE HEXTECH RUNE */}
          {styleId === 'hextech_rune' && (
            <g pointerEvents="none">
              <circle cx={cx} cy={cy} r="155" fill="#060d1c" />
              <g transform={`rotate(${mandalaOuterDeg} ${cx} ${cy})`}>
                <polygon points={buildPolygonPoints(cx, cy, 6, 152, 0)} fill="none" stroke="#fbbf24" strokeWidth="1.8" strokeOpacity="0.68" />
              </g>
              <g transform={`rotate(${mandalaInnerDeg} ${cx} ${cy})`}>
                <polygon points={buildPolygonPoints(cx, cy, 6, 136, 30)} fill="none" stroke="#38bdf8" strokeWidth="1.4" strokeOpacity="0.6" />
              </g>
            </g>
          )}

          {/* STYLE 29: DOCTOR WHO TARDIS VORTEX */}
          {styleId === 'tardis_vortex' && (
            <g pointerEvents="none">
              <circle cx={cx} cy={cy} r="155" fill="#061430" />
              <g transform={`rotate(${galaxySpinDeg} ${cx} ${cy})`}>
                <circle cx={cx - 16} cy={cy - 12} r="134" fill="none" stroke="#fbbf24" strokeWidth="1.4" strokeOpacity="0.52" />
                <circle cx={cx + 22} cy={cy + 14} r="126" fill="none" stroke="#93c5fd" strokeWidth="1.2" strokeOpacity="0.48" />
              </g>
              <circle cx={cx} cy={cy} r="152" fill="none" stroke="#3b82f6" strokeWidth="2" strokeOpacity="0.7" />
            </g>
          )}

          {/* STYLE 30: FALLOUT VAULT-TEC PIP */}
          {styleId === 'vault_pip' && (
            <g pointerEvents="none">
              <circle cx={cx} cy={cy} r="155" fill="#041407" />
              <circle cx={cx} cy={cy} r="152" fill="none" stroke="#facc15" strokeWidth="4.5" strokeDasharray="8 10" strokeOpacity="0.62" />
              <circle cx={cx} cy={cy} r="141" fill="none" stroke="#4ade80" strokeWidth="1" strokeOpacity="0.35" />
            </g>
          )}

          {/* STYLE 31: IRON MAN J.A.R.V.I.S. HUD */}
          {styleId === 'jarvis_hud' && (
            <g pointerEvents="none">
              <circle cx={cx} cy={cy} r="155" fill="#050b16" />
              {Array.from({ length: 10 }).map((_, idx) => (
                <rect
                  key={idx}
                  x="151"
                  y="4"
                  width="18"
                  height="11"
                  rx="2.5"
                  fill="#0c2d48"
                  stroke="#7dd3fc"
                  strokeWidth="1.3"
                  transform={`rotate(${idx * 36} ${cx} ${cy})`}
                />
              ))}
              <g transform={`rotate(${hudVernierDeg} ${cx} ${cy})`}>
                <circle cx={cx} cy={cy} r="141" fill="none" stroke="#fbbf24" strokeWidth="1.2" strokeOpacity="0.45" strokeDasharray="12 10" />
              </g>
            </g>
          )}

          {/* STYLE 32: STAR WARS KYBER DUAL */}
          {styleId === 'kyber_core' && (
            <g pointerEvents="none">
              <circle cx={cx} cy={cy} r="155" fill="#040710" />
              {RADIAL_COSMIC_STARS.slice(0, 32).map((st, idx) => (
                <circle key={idx} cx={st.x} cy={st.y} r={st.r} fill="#ffffff" fillOpacity={st.op * 0.72} />
              ))}
              {[45, 135, 225, 315].map((deg) => (
                <path key={deg} d="M 150 6 L 160 4 L 170 6" transform={`rotate(${deg} ${cx} ${cy})`} fill="none" stroke="#facc15" strokeWidth="1.8" strokeOpacity="0.72" />
              ))}
            </g>
          )}

          {/* STYLE 33: THE MATRIX ZION CONSTRUCT */}
          {styleId === 'zion_construct' && (
            <g pointerEvents="none">
              <circle cx={cx} cy={cy} r="155" fill="#020e06" />
              {Array.from({ length: 36 }).map((_, idx) => (
                <line
                  key={idx}
                  x1={cx}
                  y1="4"
                  x2={cx}
                  y2={idx % 3 === 0 ? '16' : '11'}
                  transform={`rotate(${idx * 10} ${cx} ${cy})`}
                  stroke={idx % 6 === 0 ? '#dcfce7' : '#00ff66'}
                  strokeWidth={idx % 3 === 0 ? '1.8' : '1'}
                  strokeOpacity="0.58"
                />
              ))}
            </g>
          )}

          {/* STYLE 34: BATMAN BATCOMPUTER */}
          {styleId === 'batcomputer' && (
            <g pointerEvents="none">
              <circle cx={cx} cy={cy} r="155" fill="#07090d" />
              <ellipse cx={cx} cy={cy} rx="146" ry="122" fill="#fbbf24" fillOpacity="0.06" stroke="#fbbf24" strokeOpacity="0.35" strokeWidth="1.2" />
              {Array.from({ length: 12 }).map((_, idx) => (
                <line
                  key={idx}
                  x1={cx}
                  y1="6"
                  x2={cx}
                  y2={idx % 3 === 0 ? '18' : '12'}
                  transform={`rotate(${idx * 30} ${cx} ${cy})`}
                  stroke={idx % 3 === 0 ? '#fbbf24' : '#64748b'}
                  strokeWidth={idx % 3 === 0 ? '2' : '1.1'}
                />
              ))}
            </g>
          )}

          {/* STYLE 35: GTA 6 VICE SUNSET */}
          {styleId === 'vice_city' && (
            <g pointerEvents="none">
              <circle cx={cx} cy={cy} r="155" fill="#170526" />
              <circle cx={cx} cy={cy} r="152" fill="none" stroke="#ff2e93" strokeWidth="2.8" strokeOpacity="0.65" />
              {/* Tropical Coconut Palm Fronds Peeking on Left/Right Perimeter */}
              <path d="M 14 218 Q 22 175 34 140 M 34 140 Q 16 128 6 138 M 34 140 Q 26 116 16 110 M 34 140 Q 52 124 62 128" fill="none" stroke="#00f5d4" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.72" />
              <circle cx="32" cy="144" r="3" fill="#fde047" />
              <path d="M 306 218 Q 298 175 286 140 M 286 140 Q 304 128 314 138 M 286 140 Q 294 116 304 110 M 286 140 Q 268 124 258 128" fill="none" stroke="#ff8c42" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.72" />
              <circle cx="288" cy="144" r="3" fill="#ff2e93" />
            </g>
          )}

          {/* STYLE 36: MINECRAFT OVERWORLD XP */}
          {styleId === 'emerald_xp' && (
            <g pointerEvents="none">
              <circle cx={cx} cy={cy} r="155" fill="#09150b" />
              <circle cx={cx} cy={cy} r="152" fill="none" stroke="#22c55e" strokeWidth="4.5" strokeDasharray="10 5" strokeOpacity="0.68" />
              {Array.from({ length: 12 }).map((_, idx) => (
                <rect
                  key={idx}
                  x={cx - 3.5}
                  y="6"
                  width="7"
                  height="9"
                  fill={idx % 3 === 0 ? '#22d3ee' : '#4ade80'}
                  transform={`rotate(${idx * 30} ${cx} ${cy})`}
                />
              ))}
            </g>
          )}

          {/* STYLE 37: PERSONA 5 REBEL CARD */}
          {styleId === 'velvet_rebellion' && (
            <g pointerEvents="none">
              <circle cx={cx} cy={cy} r="155" fill="#070708" />
              <circle cx={cx} cy={cy} r="151" fill="none" stroke="#dc2626" strokeWidth="4" strokeOpacity="0.82" />
              {Array.from({ length: 12 }).map((_, idx) => (
                <polygon
                  key={idx}
                  points="155,4 165,4 161,19 159,19"
                  fill={idx % 2 === 0 ? '#ffffff' : '#dc2626'}
                  transform={`rotate(${idx * 30} ${cx} ${cy})`}
                />
              ))}
            </g>
          )}

          {/* STYLE 38: ELDEN RING ERDTREE GRACE */}
          {styleId === 'erdtree_grace' && (
            <g pointerEvents="none">
              <circle cx={cx} cy={cy} r="155" fill="#090704" />
              <circle cx={cx} cy={cy} r="152" fill="none" stroke="#d97706" strokeWidth="2.4" strokeOpacity="0.72" />
              <g transform={`rotate(${hudVernierDeg * 0.4} ${cx} ${cy})`}>
                <circle cx={cx} cy={cy} r="144" fill="none" stroke="#fef08a" strokeWidth="1" strokeOpacity="0.45" strokeDasharray="14 8" />
              </g>
            </g>
          )}

          {/* STYLE 39: GOD OF WAR OMEGA FROST */}
          {styleId === 'omega_frost' && (
            <g pointerEvents="none">
              <circle cx={cx} cy={cy} r="155" fill="#08101c" />
              <circle cx={cx} cy={cy} r="152" fill="none" stroke="#38bdf8" strokeWidth="2.4" strokeOpacity="0.68" />
              <circle cx={cx} cy={cy} r="144" fill="none" stroke="#ef4444" strokeWidth="1.6" strokeOpacity="0.58" strokeDasharray="18 8" />
            </g>
          )}

          {/* STYLE 40: ZELDA SHEIKAH RUNE */}
          {styleId === 'sheikah_orb' && (
            <g pointerEvents="none">
              <circle cx={cx} cy={cy} r="155" fill="#05131d" />
              <circle cx={cx} cy={cy} r="151" fill="none" stroke="#06b6d4" strokeWidth="2.6" strokeOpacity="0.72" />
              {Array.from({ length: 12 }).map((_, idx) => (
                <circle
                  key={idx}
                  cx={cx}
                  cy="11"
                  r={idx % 3 === 0 ? '4' : '2.2'}
                  fill={idx % 3 === 0 ? '#facc15' : '#22d3ee'}
                  transform={`rotate(${idx * 30} ${cx} ${cy})`}
                />
              ))}
            </g>
          )}

          {/* STYLE 41: HALO ARRAY */}
          {styleId === 'cortana_ring' && (
            <g pointerEvents="none">
              <circle cx={cx} cy={cy} r="155" fill="#07111e" />
              <circle cx={cx} cy={cy} r="151" fill="none" stroke="#fbbf24" strokeWidth="3" strokeOpacity="0.72" />
              <g transform={`rotate(${hudVernierDeg * -0.5} ${cx} ${cy})`}>
                <circle cx={cx} cy={cy} r="143" fill="none" stroke="#38bdf8" strokeWidth="1.4" strokeOpacity="0.6" strokeDasharray="16 8" />
              </g>
            </g>
          )}

          {/* STYLE 42: PAC-MAN ARCADE MAZE */}
          {styleId === 'maze_chomper' && (
            <g pointerEvents="none">
              <circle cx={cx} cy={cy} r="155" fill="#03061a" />
              <circle cx={cx} cy={cy} r="152" fill="none" stroke="#2563eb" strokeWidth="3.5" />
              <circle cx={cx} cy={cy} r="145" fill="none" stroke="#38bdf8" strokeWidth="1.2" strokeOpacity="0.65" />
              {Array.from({ length: 12 }).map((_, idx) => (
                <circle
                  key={idx}
                  cx={cx}
                  cy="11"
                  r={idx % 3 === 0 ? '4.2' : '2'}
                  fill="#fef08a"
                  transform={`rotate(${idx * 30} ${cx} ${cy})`}
                />
              ))}
            </g>
          )}
        </g>

        {/* ================= INNER CHRONOMETER CHAMBER BACKDROP (ALWAYS QUIET & CRISP) ================= */}
        <circle
          cx={cx}
          cy={cy}
          r={innerR}
          fill={
            isDarkChamber
              ? (
                  {
                    blackhole_lens: '#000000',
                    invincible_arc: '#003e9e',
                    dune_eclipse: '#120a04',
                    doomsday_core: '#0a0b0e',
                    nerv_hex: '#070302',
                    tron_disc: '#020710',
                    vice_city: '#150422',
                    emerald_xp: '#071409',
                    velvet_rebellion: '#060607',
                    erdtree_grace: '#0b0803',
                    omega_frost: '#08101c',
                    sheikah_orb: '#05121b',
                    cortana_ring: '#07101c',
                    maze_chomper: '#030619',
                    omnitrix_core: '#070e09',
                    jjk_domain: '#050210',
                    nichirin_flame: '#0a0707',
                    chakra_seal: '#130506',
                    ki_aura: '#04190e',
                    grand_line: '#051426',
                    odm_telemetry: '#08100b',
                    pokedex_scan: '#11080b',
                    upside_down: '#070203',
                    hextech_rune: '#050b17',
                    tardis_vortex: '#051129',
                    vault_pip: '#031106',
                    jarvis_hud: '#040914',
                    kyber_core: '#03050c',
                    zion_construct: '#020c05',
                    batcomputer: '#06080b',
                  } as Partial<Record<RadialStyle, string>>
                )[styleId] || '#050918'
              : themeConfig.dialBg
          }
          fillOpacity={isDarkChamber ? (styleId === 'galaxy_vortex' ? 0.78 : 0.9) : isLight ? 0.68 : 0.5}
          stroke={
            (
              {
                blackhole_lens: '#fb923c',
                solar_orbit: '#ffe600',
                invincible_arc: '#ffe600',
                dune_eclipse: '#f59e0b',
                doomsday_core: '#ef4444',
                spider_web: '#ff2a85',
                nerv_hex: '#ff6a00',
                tron_disc: '#00f2ff',
                cyber_hud: ringSec,
                vice_city: '#ff2e93',
                emerald_xp: '#4ade80',
                velvet_rebellion: '#dc2626',
                erdtree_grace: '#fbbf24',
                omega_frost: '#38bdf8',
                sheikah_orb: '#06b6d4',
                cortana_ring: '#fbbf24',
                maze_chomper: '#2563eb',
                omnitrix_core: '#65ff00',
                jjk_domain: '#a855f7',
                nichirin_flame: '#f97316',
                chakra_seal: '#ef4444',
                ki_aura: '#facc15',
                grand_line: '#fbbf24',
                odm_telemetry: '#10b981',
                pokedex_scan: '#38bdf8',
                upside_down: '#ff1e2d',
                hextech_rune: '#fbbf24',
                tardis_vortex: '#3b82f6',
                vault_pip: '#4ade80',
                jarvis_hud: '#38bdf8',
                kyber_core: '#facc15',
                zion_construct: '#00ff66',
                batcomputer: '#fbbf24',
              } as Partial<Record<RadialStyle, string>>
            )[styleId] ||
            (isDarkChamber
              ? 'rgba(255,255,255,0.22)'
              : isLight
                ? 'rgba(15,23,42,0.1)'
                : 'rgba(255,255,255,0.1)')
          }
          strokeOpacity={isDarkChamber ? 0.85 : 0.45}
          strokeWidth={
            ['blackhole_lens', 'solar_orbit', 'invincible_arc', 'doomsday_core', 'tron_disc', 'omnitrix_core', 'jjk_domain', 'jarvis_hud', 'vice_city', 'velvet_rebellion', 'maze_chomper'].includes(styleId)
              ? 1.8
              : 1.1
          }
        />

        {/* Subtle Inner Chamfer Ring & Optional Curved Bottom Date Engraving */}
        <circle
          cx={cx}
          cy={cy}
          r={innerR - 4}
          fill="none"
          stroke={isDarkChamber ? 'rgba(255,255,255,0.09)' : isLight ? 'rgba(15,23,42,0.06)' : 'rgba(255,255,255,0.06)'}
          strokeWidth="0.7"
          strokeDasharray={styleId === 'cyber_hud' ? '6 4' : undefined}
        />

        {/* Einstein Photon Ring Bloom on Black Hole Rim */}
        {styleId === 'blackhole_lens' && (
          <g pointerEvents="none">
            <circle cx={cx} cy={cy} r={innerR + 0.8} fill="none" stroke="#fffbeb" strokeWidth="1.2" strokeOpacity="0.92" />
            <circle
              cx={cx}
              cy={cy}
              r={innerR + 2.2}
              fill="none"
              stroke="#fb923c"
              strokeWidth="4.2"
              strokeOpacity="0.48"
              filter={`url(#${rUid}-soft-glow)`}
            />
          </g>
        )}

        {/* Style Signature Engraving at Top Rim of Chamber & Curved Date at Bottom Rim in Fullscreen */}
        <text
          x={cx}
          y={cy - innerR + 14}
          textAnchor="middle"
          fontSize="5.6"
          fontWeight="700"
          letterSpacing="1.8"
          fill={isDarkChamber || !isLight ? '#e2e8f0' : '#334155'}
          fillOpacity="0.58"
          style={{ fontFamily: 'ui-monospace, SFMono-Regular, monospace' }}
        >
          {(
            {
              solar_orbit: 'HELIOCENTRIC J2000',
              galaxy_vortex: 'SPIRAL CORE NGC-72',
              supernova: 'PULSAR MAGNETAR',
              blackhole_lens: 'EVENT HORIZON',
              cyber_hud: 'HUD // OPTICS',
              segmented_led: 'VU SPECTRUM',
              turbine: 'MACH COMPRESSOR',
              waveform: 'CYMATIC HARMONIC',
              dna_helix: 'GENOME HELIX',
              synth_prism: 'OUTRUN HORIZON',
              omnitrix_core: 'GALVAN // OMNITRIX',
              jjk_domain: 'UNLIMITED VOID // JJK',
              nichirin_flame: 'HINOKAMI // NICHIRIN',
              chakra_seal: 'KONOHA // SEAL',
              ki_aura: 'CAPSULE // RADAR',
              grand_line: 'NEW WORLD // LOG POSE',
              odm_telemetry: 'SURVEY CORPS // ODM',
              pokedex_scan: 'POKEDEX // SCANNER',
              upside_down: 'HAWKINS // 1983',
              hextech_rune: 'PILTOVER // HEXTECH',
              tardis_vortex: 'GALLIFREY // TARDIS',
              vault_pip: 'VAULT-33 // PIP-BOY',
              jarvis_hud: 'STARK // ARC MK-85',
              kyber_core: 'GALACTIC // KYBER',
              zion_construct: 'ZION // CONSTRUCT',
              batcomputer: 'WAYNE-OS // GOTHAM',
              vice_city: 'VICE CITY // LEONIDA',
              emerald_xp: 'OVERWORLD // XP 30',
              velvet_rebellion: 'PHANTOM // TAKE TIME',
              erdtree_grace: 'ELDEN RING // GRACE',
              omega_frost: 'MIDGARD // OMEGA',
              sheikah_orb: 'SHEIKAH // TRIFORCE',
              cortana_ring: 'UNSC // MJOLNIR',
              maze_chomper: '1UP // PAC-MAN',
              invincible_arc: 'VILTRUM // HERO',
              dune_eclipse: 'ARRAKIS // 10191',
              doomsday_core: 'MINUTES TO MIDNIGHT',
              spider_web: 'EARTH-1610 // WEB',
              nerv_hex: 'NERV // AT-FIELD',
              tron_disc: 'ENCOM // IDENTITY DISC',
              fractal_mandala: 'ASTROLABE ROSETTE',
              chronograph: 'CHRONOGRAPH',
            } as Record<RadialStyle, string>
          )[styleId] || 'CHRONOGRAPH'}
        </text>

        {isFullscreen && showDate && (
          <text
            fontSize="6.5"
            fontWeight="700"
            letterSpacing="1.6"
            fill={isDarkChamber || !isLight ? '#f1f5f9' : '#1e293b'}
            fillOpacity="0.72"
            style={{ fontFamily: 'ui-monospace, SFMono-Regular, monospace' }}
          >
            <textPath href={`#${rUid}-bottom-date-arc`} startOffset="50%" textAnchor="middle">
              {dateMicroLabel}
            </textPath>
          </text>
        )}

        {/* ================= RING PROGRESS LAYERS BY STYLE ================= */}
        {styleId === 'segmented_led' ? (
          /* STYLE 7: VU TURBINE CRYSTAL LED SEGMENTS */
          <g>
            {/* Outer Hours Block Segments */}
            {(() => {
              const hrBlocks = is24Hour ? RADIAL_LED_24 : RADIAL_LED_12;
              const activeHrIdx = Math.min(hrBlocks.length - 1, Math.floor(hrProgress * hrBlocks.length));
              return hrBlocks.map((seg, idx) => {
                const lit = idx <= activeHrIdx;
                const isHead = idx === activeHrIdx;
                return (
                  <line
                    key={`hr-${idx}`}
                    x1={seg.x1}
                    y1={seg.y1}
                    x2={seg.x2}
                    y2={seg.y2}
                    stroke={lit ? ringHr : trackStroke}
                    strokeWidth={is24Hour ? 3.8 : 6.4}
                    strokeLinecap="round"
                    strokeOpacity={lit ? (isHead ? 1 : 0.85) : 0.9}
                    style={lit ? { filter: `drop-shadow(0 0 ${isHead ? 6 : 3}px ${ringHr})` } : undefined}
                  />
                );
              });
            })()}

            {/* Middle Minutes Matrix Bars */}
            {(() => {
              const activeMinIdx = Math.min(59, Math.floor(minProgress * 60));
              return RADIAL_LED_60_MIN.map((seg, idx) => {
                const lit = idx <= activeMinIdx;
                const isHead = idx === activeMinIdx;
                return (
                  <line
                    key={`min-${idx}`}
                    x1={seg.x1}
                    y1={seg.y1}
                    x2={seg.x2}
                    y2={seg.y2}
                    stroke={lit ? ringMin : trackStroke}
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeOpacity={lit ? (isHead ? 1 : 0.84) : 0.85}
                    style={lit ? { filter: `drop-shadow(0 0 ${isHead ? 5 : 2.5}px ${ringMin})` } : undefined}
                  />
                );
              });
            })()}

            {/* Inner Seconds Phosphor Matrix Bars with Smooth Decay Tail */}
            {showSeconds &&
              (() => {
                const liveSecVal = isSweeping ? secFloat : activeSnapshot.seconds;
                const activeSecIdx = Math.min(59, Math.max(0, Math.floor(liveSecVal)));
                return RADIAL_LED_60_SEC.map((seg, idx) => {
                  const lit = idx <= activeSecIdx;
                  const distFromHead = activeSecIdx - idx;
                  const isLead = idx === activeSecIdx;
                  const inTail = distFromHead > 0 && distFromHead <= 4;
                  const op = isLead ? 1 : inTail ? 0.94 - distFromHead * 0.08 : lit ? 0.56 : 0.78;
                  return (
                    <line
                      key={`sec-${idx}`}
                      x1={seg.x1}
                      y1={seg.y1}
                      x2={seg.x2}
                      y2={seg.y2}
                      stroke={lit ? (isLead ? '#ffffff' : ringSec) : trackStroke}
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeOpacity={op}
                      style={
                        lit && (isLead || inTail) ? { filter: `drop-shadow(0 0 ${isLead ? 6 : 3.5}px ${ringSec})` } : undefined
                      }
                    />
                  );
                });
              })()}
          </g>
        ) : styleId === 'waveform' && waveHr && waveMin ? (
          /* STYLE 9: SONIC CYMATIC HARMONIC WAVE RINGS */
          <g>
            {/* Reference Harmonic Wave Tracks */}
            <path d={waveGhostHr} fill="none" stroke={trackStroke} strokeWidth="2.6" />
            <path d={waveGhostMin} fill="none" stroke={trackStroke} strokeWidth="2.4" />
            {showSeconds && waveGhostSec && <path d={waveGhostSec} fill="none" stroke={trackStroke} strokeWidth="2.2" />}

            {/* Active Harmonic Waves */}
            <path
              d={waveHr.d}
              fill="none"
              stroke={ringHr}
              strokeWidth="4.6"
              strokeLinecap="round"
              style={{ filter: `drop-shadow(0 0 5px ${ringHr})` }}
            />
            <path d={waveHr.d} fill="none" stroke="#ffffff" strokeWidth="1.2" strokeOpacity="0.65" strokeLinecap="round" />
            <circle cx={waveHr.tipX} cy={waveHr.tipY} r="5.5" fill="none" stroke={ringHr} strokeWidth="1.1" strokeOpacity="0.48" />
            <circle cx={waveHr.tipX} cy={waveHr.tipY} r="3.4" fill="#ffffff" stroke={ringHr} strokeWidth="1.7" />

            <path
              d={waveMin.d}
              fill="none"
              stroke={ringMin}
              strokeWidth="4.2"
              strokeLinecap="round"
              style={{ filter: `drop-shadow(0 0 5px ${ringMin})` }}
            />
            <path d={waveMin.d} fill="none" stroke="#ffffff" strokeWidth="1.1" strokeOpacity="0.6" strokeLinecap="round" />
            <circle cx={waveMin.tipX} cy={waveMin.tipY} r="5.2" fill="none" stroke={ringMin} strokeWidth="1.1" strokeOpacity="0.48" />
            <circle cx={waveMin.tipX} cy={waveMin.tipY} r="3.2" fill="#ffffff" stroke={ringMin} strokeWidth="1.6" />

            {showSeconds && waveSec && (
              <>
                <path
                  d={waveSec.d}
                  fill="none"
                  stroke={ringSec}
                  strokeWidth="3.8"
                  strokeLinecap="round"
                  style={{ filter: `drop-shadow(0 0 5px ${ringSec})` }}
                />
                <circle cx={waveSec.tipX} cy={waveSec.tipY} r="5.6" fill="none" stroke={ringSec} strokeWidth="1.2" strokeOpacity="0.55" />
                <circle cx={waveSec.tipX} cy={waveSec.tipY} r="3.0" fill="#ffffff" stroke={ringSec} strokeWidth="1.5" />
              </>
            )}
          </g>
        ) : styleId === 'dna_helix' && helixData ? (
          /* STYLE 10: BIO-LUMINESCENT TOROIDAL DOUBLE HELIX */
          <g>
            {/* Outer Hours Genome Rail & Inner Seconds Tracer Rail */}
            <circle cx={cx} cy={cy} r={r1Radius} fill="none" stroke={trackStroke} strokeWidth={RADIAL_GAUGE_CONFIG.hoursStrokeWidth} />
            {showSeconds && (
              <circle
                cx={cx}
                cy={cy}
                r={r3Radius}
                fill="none"
                stroke={trackStroke}
                strokeWidth={RADIAL_GAUGE_CONFIG.secondsStrokeWidth}
              />
            )}

            {/* 48 Double-Helix Base-Pair Rungs Coiled Along the Middle Annulus */}
            {helixData.rungs.map((rung, idx) => {
              const lit = rung.frac <= minProgress;
              return (
                <line
                  key={idx}
                  x1={rung.x1}
                  y1={rung.y1}
                  x2={rung.x2}
                  y2={rung.y2}
                  stroke={lit ? (idx % 2 === 0 ? ringSec : ringMin) : trackStroke}
                  strokeWidth={lit ? 1.85 : 1.0}
                  strokeOpacity={lit ? 0.9 : 0.45}
                  strokeLinecap="round"
                />
              );
            })}

            {/* Twin Coiled Helix Ribbon Strands */}
            <path
              d={helixData.strandA}
              fill="none"
              stroke={ringMin}
              strokeWidth="2.3"
              strokeOpacity="0.86"
              style={{ filter: `drop-shadow(0 0 3px ${ringMin})` }}
            />
            <path
              d={helixData.strandB}
              fill="none"
              stroke={ringSec}
              strokeWidth="2.3"
              strokeOpacity="0.82"
              style={{ filter: `drop-shadow(0 0 3px ${ringSec})` }}
            />

            {/* Outer Hours Arc + Tip Node */}
            <circle
              cx={cx}
              cy={cy}
              r={r1Radius}
              fill="none"
              stroke={ringHr}
              strokeWidth={RADIAL_GAUGE_CONFIG.hoursStrokeWidth}
              strokeLinecap="round"
              strokeDasharray={r1Circ}
              strokeDashoffset={r1Offset}
              transform={`rotate(-90 ${cx} ${cy})`}
              style={{ filter: `drop-shadow(0 0 5px ${ringHr})` }}
            />
            <circle cx={r1TipX} cy={r1TipY} r="3.9" fill="#ffffff" stroke={ringHr} strokeWidth="1.8" />
            <circle cx={r2TipX} cy={r2TipY} r="4.2" fill="#ffffff" stroke={ringMin} strokeWidth="2.0" />

            {showSeconds && (
              <>
                <circle
                  cx={cx}
                  cy={cy}
                  r={r3Radius}
                  fill="none"
                  stroke={ringSec}
                  strokeWidth={RADIAL_GAUGE_CONFIG.secondsStrokeWidth}
                  strokeLinecap="round"
                  strokeDasharray={r3Circ}
                  strokeDashoffset={r3Offset}
                  transform={`rotate(-90 ${cx} ${cy})`}
                  style={{ filter: `drop-shadow(0 0 5px ${ringSec})` }}
                />
                <circle cx={r3TipX} cy={r3TipY} r="3.3" fill="#ffffff" stroke={ringSec} strokeWidth="1.6" />
              </>
            )}
          </g>
        ) : (
          /* STANDARD + COSMIC + TECHNICAL + SYNTHWAVE PRECISION RADIAL ARCS */
          <g>
            {/* Background Guide Tracks */}
            <circle
              cx={cx}
              cy={cy}
              r={r1Radius}
              fill="none"
              stroke={trackStroke}
              strokeWidth={RADIAL_GAUGE_CONFIG.hoursStrokeWidth}
              strokeDasharray={styleId === 'cyber_hud' ? '8 3' : undefined}
            />
            <circle
              cx={cx}
              cy={cy}
              r={r2Radius}
              fill="none"
              stroke={trackStroke}
              strokeWidth={RADIAL_GAUGE_CONFIG.minutesStrokeWidth}
              strokeDasharray={styleId === 'cyber_hud' ? '3 3' : undefined}
            />
            {showSeconds && (
              <circle
                cx={cx}
                cy={cy}
                r={r3Radius}
                fill="none"
                stroke={trackStroke}
                strokeWidth={RADIAL_GAUGE_CONFIG.secondsStrokeWidth}
              />
            )}

            {/* HOURS ARC + SPECULAR FILAMENT */}
            <circle
              cx={cx}
              cy={cy}
              r={r1Radius}
              fill="none"
              stroke={styleId === 'synth_prism' ? `url(#${rUid}-synth-spectrum)` : ringHr}
              strokeWidth={RADIAL_GAUGE_CONFIG.hoursStrokeWidth}
              strokeLinecap="round"
              strokeDasharray={r1Circ}
              strokeDashoffset={r1Offset}
              transform={`rotate(-90 ${cx} ${cy})`}
              style={{ filter: `drop-shadow(0 0 6px ${ringHr})` }}
            />
            <circle
              cx={cx}
              cy={cy}
              r={r1Radius}
              fill="none"
              stroke="#ffffff"
              strokeWidth="1.25"
              strokeOpacity="0.48"
              strokeLinecap="round"
              strokeDasharray={r1Circ}
              strokeDashoffset={r1Offset}
              transform={`rotate(-90 ${cx} ${cy})`}
            />

            {/* MINUTES ARC + SPECULAR FILAMENT */}
            <circle
              cx={cx}
              cy={cy}
              r={r2Radius}
              fill="none"
              stroke={styleId === 'synth_prism' ? `url(#${rUid}-synth-spectrum)` : ringMin}
              strokeWidth={RADIAL_GAUGE_CONFIG.minutesStrokeWidth}
              strokeLinecap="round"
              strokeDasharray={r2Circ}
              strokeDashoffset={r2Offset}
              transform={`rotate(-90 ${cx} ${cy})`}
              style={{ filter: `drop-shadow(0 0 5px ${ringMin})` }}
            />
            <circle
              cx={cx}
              cy={cy}
              r={r2Radius}
              fill="none"
              stroke="#ffffff"
              strokeWidth="1.1"
              strokeOpacity="0.42"
              strokeLinecap="round"
              strokeDasharray={r2Circ}
              strokeDashoffset={r2Offset}
              transform={`rotate(-90 ${cx} ${cy})`}
            />

            {/* SECONDS ARC */}
            {showSeconds && (
              <>
                <circle
                  cx={cx}
                  cy={cy}
                  r={r3Radius}
                  fill="none"
                  stroke={ringSec}
                  strokeWidth={RADIAL_GAUGE_CONFIG.secondsStrokeWidth}
                  strokeLinecap="round"
                  strokeDasharray={r3Circ}
                  strokeDashoffset={r3Offset}
                  transform={`rotate(-90 ${cx} ${cy})`}
                  style={{ filter: `drop-shadow(0 0 6px ${ringSec})` }}
                />
                <circle
                  cx={cx}
                  cy={cy}
                  r={r3Radius}
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="1.0"
                  strokeOpacity="0.45"
                  strokeLinecap="round"
                  strokeDasharray={r3Circ}
                  strokeDashoffset={r3Offset}
                  transform={`rotate(-90 ${cx} ${cy})`}
                />
              </>
            )}

            {/* ================= CUSTOM MOVING TIP NODES BY STYLE ================= */}
            {styleId === 'solar_orbit' ? (
              <>
                {/* Hours Tip: Ringed Gas Giant Saturn */}
                <g transform={`translate(${r1TipX} ${r1TipY}) rotate(-24)`}>
                  <ellipse cx="0" cy="0" rx="8.6" ry="3.1" fill="none" stroke="#fde68a" strokeWidth="1.4" strokeOpacity="0.9" />
                  <circle cx="0" cy="0" r="4.4" fill="#fbbf24" stroke="#78350f" strokeWidth="0.7" />
                  <path d="M -8.6 0 A 8.6 3.1 0 0 0 8.6 0" fill="none" stroke="#fef3c7" strokeWidth="1.3" />
                </g>
                {/* Minutes Tip: Earth + Live Orbiting Moon */}
                <g transform={`translate(${r2TipX} ${r2TipY})`}>
                  <circle cx="0" cy="0" r="6.8" fill="none" stroke="rgba(56,189,248,0.4)" strokeWidth="0.7" strokeDasharray="1.5 1.5" />
                  <circle cx="0" cy="0" r="4.1" fill="#0284c7" stroke="#bae6fd" strokeWidth="0.9" />
                  <circle cx="-1" cy="-0.8" r="1.4" fill="#4ade80" fillOpacity="0.85" />
                  <g transform={`rotate(${earthMoonDeg})`}>
                    <circle cx="6.8" cy="0" r="1.45" fill="#f8fafc" />
                  </g>
                </g>
                {/* Seconds Tip: Blazing Ice Comet + Plasma Tail */}
                {showSeconds && (
                  <g transform={`rotate(${r3Deg} ${cx} ${cy})`}>
                    <path
                      d="M 122.92 45.87 A 120 120 0 0 1 160 40"
                      fill="none"
                      stroke="#7dd3fc"
                      strokeWidth="2.8"
                      strokeOpacity="0.52"
                      strokeLinecap="round"
                    />
                    <circle cx={cx} cy={cy - r3Radius} r="5.5" fill="#38bdf8" fillOpacity="0.38" />
                    <circle cx={cx} cy={cy - r3Radius} r="2.8" fill="#ffffff" />
                  </g>
                )}
              </>
            ) : styleId === 'cyber_hud' ? (
              <>
                <g transform={`translate(${r1TipX} ${r1TipY}) rotate(${r1Deg})`}>
                  <polygon points="0,-5.5 5.2,0 0,5.5 -5.2,0" fill="#020617" stroke={ringHr} strokeWidth="1.8" />
                  <circle cx="0" cy="0" r="1.5" fill="#ffffff" />
                </g>
                <g transform={`translate(${r2TipX} ${r2TipY}) rotate(${r2Deg})`}>
                  <polygon points="0,-5 4.8,0 0,5 -4.8,0" fill="#020617" stroke={ringMin} strokeWidth="1.7" />
                  <circle cx="0" cy="0" r="1.4" fill="#ffffff" />
                </g>
                {showSeconds && (
                  <g transform={`translate(${r3TipX} ${r3TipY}) rotate(${r3Deg})`}>
                    <polygon points="4.5,0 -3.5,-3.8 -3.5,3.8" fill="#ffffff" stroke={ringSec} strokeWidth="1.4" />
                  </g>
                )}
              </>
            ) : styleId === 'supernova' || styleId === 'galaxy_vortex' ? (
              <>
                {[
                  { x: r1TipX, y: r1TipY, c: ringHr, s: 5.5 },
                  { x: r2TipX, y: r2TipY, c: ringMin, s: 5.0 },
                  ...(showSeconds ? [{ x: r3TipX, y: r3TipY, c: ringSec, s: 4.5 }] : []),
                ].map((pt, idx) => (
                  <g key={idx} transform={`translate(${pt.x} ${pt.y})`}>
                    <circle cx="0" cy="0" r={pt.s} fill={pt.c} fillOpacity="0.32" />
                    <path
                      d={`M 0 ${-pt.s * 1.15} Q 0.8 -0.8 ${pt.s * 1.15} 0 Q 0.8 0.8 0 ${pt.s * 1.15} Q -0.8 0.8 ${-pt.s * 1.15} 0 Q -0.8 -0.8 0 ${-pt.s * 1.15} Z`}
                      fill="#ffffff"
                      stroke={pt.c}
                      strokeWidth="0.7"
                    />
                  </g>
                ))}
              </>
            ) : styleId === 'synth_prism' ? (
              <>
                <polygon
                  points={`${r1TipX},${r1TipY - 4.8} ${r1TipX + 4.4},${r1TipY + 3.4} ${r1TipX - 4.4},${r1TipY + 3.4}`}
                  fill="#090218"
                  stroke="#fde047"
                  strokeWidth="1.7"
                />
                <polygon
                  points={`${r2TipX},${r2TipY - 4.5} ${r2TipX + 4.1},${r2TipY + 3.1} ${r2TipX - 4.1},${r2TipY + 3.1}`}
                  fill="#090218"
                  stroke="#f472b6"
                  strokeWidth="1.6"
                />
                {showSeconds && <circle cx={r3TipX} cy={r3TipY} r="3.4" fill="#ffffff" stroke="#22d3ee" strokeWidth="1.6" />}
              </>
            ) : (
              <>
                <circle cx={r1TipX} cy={r1TipY} r="3.9" fill="#ffffff" stroke={ringHr} strokeWidth="1.8" />
                <circle cx={r2TipX} cy={r2TipY} r="3.6" fill="#ffffff" stroke={ringMin} strokeWidth="1.65" />
                {showSeconds && <circle cx={r3TipX} cy={r3TipY} r="3.3" fill="#ffffff" stroke={ringSec} strokeWidth="1.55" />}
              </>
            )}
          </g>
        )}
      </svg>

      {/* Center Digital Display Strictly Bounded Inside Inner Circle */}
      <div
        style={{ inset: `${RADIAL_GAUGE_CONFIG.centerSafeInsetPercent}%` }}
        className="absolute rounded-full flex flex-col items-center justify-center pointer-events-none select-none px-2"
      >
        <div
          className={`leading-none whitespace-nowrap ${fontClassName} ${clockTextClass} ${animationTextClass} ${
            isFullscreen
              ? isWideFont
                ? 'text-[calc(var(--radial-d)*0.088)]'
                : 'text-[calc(var(--radial-d)*0.106)]'
              : isWideFont
                ? 'text-xl sm:text-2xl md:text-[1.75rem]'
                : 'text-2xl sm:text-3xl md:text-4xl'
          }`}
        >
          {hoursStr}:{minutesStr}
        </div>
        <div className={`flex items-center justify-center gap-1.5 ${isFullscreen ? 'mt-2 sm:mt-2.5' : 'mt-1.5'}`}>
          {showSeconds && (
            <span
              className={`font-mono font-bold leading-none ${accentTextClass} ${
                isFullscreen ? 'text-[calc(var(--radial-d)*0.036)]' : 'text-xs sm:text-sm'
              }`}
            >
              :{secondsStr}
            </span>
          )}
          {!is24Hour && (
            <span
              className={`font-extrabold uppercase tracking-wider rounded-md border leading-none ${badgeClass} ${
                isFullscreen
                  ? 'px-2 py-0.5 text-[calc(var(--radial-d)*0.025)]'
                  : 'px-1.5 py-0.5 text-[10px] sm:text-xs'
              }`}
            >
              {localAmpm}
            </span>
          )}
        </div>
        <div
          className={`font-mono font-semibold uppercase tracking-widest opacity-75 leading-none ${subTextClass} ${
            isFullscreen ? 'text-[calc(var(--radial-d)*0.023)] mt-1.5 sm:mt-2' : 'text-[10px] mt-1'
          }`}
        >
          DAY {liveDayProgress}%
        </div>
      </div>
    </div>
  );
};

export const DigitalClock: React.FC = () => {
  const [mode, setMode] = useState<Mode>(() => {
    return (localStorage.getItem('vortexero_clock_mode') as Mode) || 'digital';
  });
  const [theme, setTheme] = useState<ClockTheme>(() => {
    return (localStorage.getItem('vortexero_clock_theme') as ClockTheme) || 'night_city';
  });
  const [fontStyle, setFontStyle] = useState<FontStyle>(() => {
    return (localStorage.getItem('vortexero_clock_font') as FontStyle) || 'mono';
  });
  const [themeCategory, setThemeCategory] = useState<ThemeCategory>('all');
  const [selectedTimezone, setSelectedTimezone] = useState<string>(() => {
    return localStorage.getItem('vortexero_clock_tz') || 'local';
  });
  const [is24Hour, setIs24Hour] = useState<boolean>(() => {
    return localStorage.getItem('vortexero_clock_24h') === 'true';
  });
  const [showSeconds, setShowSeconds] = useState<boolean>(() => {
    return localStorage.getItem('vortexero_clock_seconds') !== 'false';
  });
  const [showDate, setShowDate] = useState<boolean>(() => {
    return localStorage.getItem('vortexero_clock_date') !== 'false';
  });
  const [showProgressBar, setShowProgressBar] = useState<boolean>(() => {
    return localStorage.getItem('vortexero_clock_progressbar') !== 'false';
  });
  const [ambientGlow, setAmbientGlow] = useState<boolean>(() => {
    return localStorage.getItem('vortexero_clock_glow') !== 'false';
  });
  const [customTag, setCustomTag] = useState<string>(() => {
    return localStorage.getItem('vortexero_clock_tag') || 'Deep Work Focus';
  });
  const [isEditingTag, setIsEditingTag] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    return localStorage.getItem('vortexero_clock_sound') === 'true';
  });
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isThemesCollapsed, setIsThemesCollapsed] = useState<boolean>(() => {
    const saved = localStorage.getItem('vortexero_clock_themes_collapsed');
    return saved !== null ? saved === 'true' : true;
  });
  const [keepScreenOn, setKeepScreenOn] = useState<boolean>(() => {
    return localStorage.getItem('vortexero_clock_keep_screen_on') === 'true';
  });
  const [animationFx, setAnimationFx] = useState<AnimationFx>(() => {
    return (localStorage.getItem('vortexero_clock_anim_fx') as AnimationFx) || 'auto';
  });
  const [bgFx, setBgFx] = useState<BackgroundFx>(() => {
    const saved = localStorage.getItem('vortexero_clock_bg_fx');
    return saved && CLOCK_BG_FX_OPTIONS.some((o) => o.id === saved) ? (saved as BackgroundFx) : 'aurora';
  });
  const [analogStyle, setAnalogStyle] = useState<AnalogStyle>(() => {
    const saved = localStorage.getItem('vortexero_clock_analog_style') as AnalogStyle | null;
    return saved && ANALOG_STYLES.some((s) => s.id === saved) ? saved : 'chronometer';
  });
  const [analogMotion, setAnalogMotion] = useState<AnalogMotion>(() => {
    const saved = localStorage.getItem('vortexero_clock_analog_motion');
    return saved === 'tick' ? 'tick' : 'sweep';
  });
  const [showAnalogSubDigital, setShowAnalogSubDigital] = useState<boolean>(() => {
    return localStorage.getItem('vortexero_clock_analog_subdigital') !== 'false';
  });
  const [radialStyle, setRadialStyle] = useState<RadialStyle>(() => {
    const saved = localStorage.getItem('vortexero_clock_radial_style') as RadialStyle | null;
    return saved && RADIAL_STYLES.some((s) => s.id === saved) ? saved : 'chronograph';
  });
  const [radialMotion, setRadialMotion] = useState<AnalogMotion>(() => {
    const saved = localStorage.getItem('vortexero_clock_radial_motion');
    return saved === 'tick' ? 'tick' : 'sweep';
  });
  const [showRadialTelemetry, setShowRadialTelemetry] = useState<boolean>(() => {
    return localStorage.getItem('vortexero_clock_radial_telemetry') !== 'false';
  });
  const [clockEdition, setClockEdition] = useState<ClockEdition>(() => {
    const saved = localStorage.getItem('vortexero_clock_edition') as ClockEdition | null;
    return saved && CLOCK_EDITIONS.some((e) => e.id === saved) ? saved : 'classic';
  });
  const [ambientStyleId, setAmbientStyleId] = useState<AmbientStyleId>(() => {
    const saved = localStorage.getItem('vortexero_clock_ambient_style');
    return isValidAmbientStyleId(saved) ? saved : 'classic_studio';
  });
  const [effectIntensity, setEffectIntensity] = useState<EffectIntensity>(() => {
    const saved = localStorage.getItem('vortexero_clock_effect_intensity');
    if (isValidEffectIntensity(saved)) return saved;
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return 'subtle';
    }
    return 'normal';
  });
  const [effectsEnabled, setEffectsEnabled] = useState<boolean>(() => {
    return localStorage.getItem('vortexero_clock_effects_enabled') !== 'false';
  });
  const [distractionFree, setDistractionFree] = useState<boolean>(() => {
    return localStorage.getItem('vortexero_clock_distraction_free') === 'true';
  });
  const [isStylePickerOpen, setIsStylePickerOpen] = useState<boolean>(false);
  const [stageControlsActive, setStageControlsActive] = useState<boolean>(true);
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [editionCategory, setEditionCategory] = useState<ClockEditionCategory>('all');
  const [analogCategory, setAnalogCategory] = useState<'all' | AnalogStyleMeta['category']>('all');
  const [radialCategory, setRadialCategory] = useState<'all' | RadialStyleMeta['category']>('all');
  const [autoHourlyMix, setAutoHourlyMix] = useState<boolean>(() => {
    return localStorage.getItem('vortexero_clock_auto_mix') === 'true';
  });
  const [autoMixNextAt, setAutoMixNextAt] = useState<number>(() => {
    const raw = Number(localStorage.getItem('vortexero_clock_auto_mix_next_at'));
    return Number.isFinite(raw) && raw > Date.now() ? raw : Date.now() + AUTO_MIX_INTERVAL_MS;
  });
  const performMixRef = useRef<() => void>(() => {});
  const unifiedMixBagRef = useRef<ShuffleBagState<UnifiedMixEntry, UnifiedMixEntry['key']>>(
    createShuffleBag()
  );
  const themeOnlyMixBagRef = useRef<
    ShuffleBagState<(typeof CLOCK_THEMES)[number], ClockTheme>
  >(createShuffleBag());
  const editionMixBagRef = useRef<ShuffleBagState<ClockEditionMeta, ClockEdition>>(
    createShuffleBag()
  );
  const analogMixBagRef = useRef<
    ShuffleBagState<(typeof ANALOG_STYLES)[number], AnalogStyle>
  >(createShuffleBag());
  const radialMixBagRef = useRef<
    ShuffleBagState<(typeof RADIAL_STYLES)[number], RadialStyle>
  >(createShuffleBag());
  const bgMixBagRef = useRef<
    ShuffleBagState<(typeof CLOCK_BG_FX_OPTIONS)[number], BackgroundFx>
  >(createShuffleBag());
  const animMixBagRef = useRef<ShuffleBagState<AnimationFx, AnimationFx>>(
    createShuffleBag()
  );
  const [interactiveBg, setInteractiveBg] = useState<boolean>(() => {
    return localStorage.getItem('vortexero_clock_interactive_bg') !== 'false';
  });
  const [stageBursts, setStageBursts] = useState<{ id: number; x: number; y: number }[]>([]);
  const burstIdRef = useRef(0);
  const burstTimersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const [wakeLockActive, setWakeLockActive] = useState<boolean>(false);
  const wakeLockSentinelRef = useRef<any>(null);
  const fallbackVideoRef = useRef<HTMLVideoElement | null>(null);
  const isWakeLockSupported = typeof navigator !== 'undefined' && 'wakeLock' in navigator;

  // Time state
  const [currentTime, setCurrentTime] = useState(new Date());

  // Pomodoro state
  const [pomoDuration, setPomoDuration] = useState(25 * 60);
  const [pomoTargetDuration, setPomoTargetDuration] = useState(25 * 60);
  const [pomoTimeLeft, setPomoTimeLeft] = useState(25 * 60);
  const [pomoIsRunning, setPomoIsRunning] = useState(false);
  const [pomoMode, setPomoMode] = useState<'work' | 'break'>('work');

  // Stopwatch state
  const [swTime, setSwTime] = useState(0);
  const [swIsRunning, setSwIsRunning] = useState(false);
  const [swLaps, setSwLaps] = useState<LapItem[]>([]);

  // Sandclock (Hourglass) state
  const [sandclockFinish, setSandclockFinish] = useState<SandclockFinish>(() => {
    const saved = localStorage.getItem('vortexero_clock_sandclock_finish');
    return isValidSandclockFinish(saved) ? saved : 'brass';
  });
  const [sandclockRunMode, setSandclockRunMode] = useState<SandclockRunMode>(() => {
    const saved = localStorage.getItem('vortexero_clock_sandclock_mode');
    return saved === 'hour' || saved === 'timer' ? saved : 'minute';
  });
  const [sandclockReadout, setSandclockReadout] = useState<SandclockReadoutMode>(() => {
    const saved = localStorage.getItem('vortexero_clock_sandclock_readout');
    return saved === 'flip' || saved === 'minimal' ? saved : 'digital';
  });
  const [sandclockCompanion, setSandclockCompanion] = useState<boolean>(() => {
    return localStorage.getItem('vortexero_clock_sandclock_companion') === 'true';
  });
  const [sandclockDurationSec, setSandclockDurationSec] = useState<number>(() => {
    const raw = Number(localStorage.getItem('vortexero_clock_sandclock_duration'));
    return Number.isFinite(raw) && raw >= 30 && raw <= 7200 ? raw : 300;
  });
  const [sandclockRemainMs, setSandclockRemainMs] = useState<number>(() => {
    const raw = Number(localStorage.getItem('vortexero_clock_sandclock_duration'));
    const dur = Number.isFinite(raw) && raw >= 30 && raw <= 7200 ? raw : 300;
    return dur * 1000;
  });
  const [sandclockRunning, setSandclockRunning] = useState<boolean>(false);
  const [sandclockFlipCount, setSandclockFlipCount] = useState<number>(0);
  const sandclockEndAtRef = useRef<number>(0);
  const lastSandclockMinuteRef = useRef<number>(Math.floor(Date.now() / 60000));

  const containerRef = useRef<HTMLDivElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Save all preferences to localStorage
  useEffect(() => {
    localStorage.setItem('vortexero_clock_theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('vortexero_clock_mode', mode);
  }, [mode]);

  useEffect(() => {
    localStorage.setItem('vortexero_clock_font', fontStyle);
  }, [fontStyle]);

  useEffect(() => {
    localStorage.setItem('vortexero_clock_progressbar', String(showProgressBar));
  }, [showProgressBar]);

  useEffect(() => {
    localStorage.setItem('vortexero_clock_glow', String(ambientGlow));
  }, [ambientGlow]);

  useEffect(() => {
    localStorage.setItem('vortexero_clock_tz', selectedTimezone);
  }, [selectedTimezone]);

  useEffect(() => {
    localStorage.setItem('vortexero_clock_24h', String(is24Hour));
  }, [is24Hour]);

  useEffect(() => {
    localStorage.setItem('vortexero_clock_seconds', String(showSeconds));
  }, [showSeconds]);

  useEffect(() => {
    localStorage.setItem('vortexero_clock_date', String(showDate));
  }, [showDate]);

  useEffect(() => {
    localStorage.setItem('vortexero_clock_tag', customTag);
  }, [customTag]);

  useEffect(() => {
    localStorage.setItem('vortexero_clock_sound', String(soundEnabled));
  }, [soundEnabled]);

  useEffect(() => {
    localStorage.setItem('vortexero_clock_themes_collapsed', String(isThemesCollapsed));
  }, [isThemesCollapsed]);

  useEffect(() => {
    localStorage.setItem('vortexero_clock_anim_fx', animationFx);
  }, [animationFx]);

  useEffect(() => {
    localStorage.setItem('vortexero_clock_bg_fx', bgFx);
  }, [bgFx]);

  useEffect(() => {
    localStorage.setItem('vortexero_clock_analog_style', analogStyle);
  }, [analogStyle]);

  useEffect(() => {
    localStorage.setItem('vortexero_clock_analog_motion', analogMotion);
  }, [analogMotion]);

  useEffect(() => {
    localStorage.setItem('vortexero_clock_analog_subdigital', String(showAnalogSubDigital));
  }, [showAnalogSubDigital]);

  useEffect(() => {
    localStorage.setItem('vortexero_clock_radial_style', radialStyle);
  }, [radialStyle]);

  useEffect(() => {
    localStorage.setItem('vortexero_clock_radial_motion', radialMotion);
  }, [radialMotion]);

  useEffect(() => {
    localStorage.setItem('vortexero_clock_radial_telemetry', String(showRadialTelemetry));
  }, [showRadialTelemetry]);

  useEffect(() => {
    localStorage.setItem('vortexero_clock_edition', clockEdition);
  }, [clockEdition]);

  useEffect(() => {
    localStorage.setItem('vortexero_clock_ambient_style', ambientStyleId);
  }, [ambientStyleId]);

  useEffect(() => {
    localStorage.setItem('vortexero_clock_effect_intensity', effectIntensity);
  }, [effectIntensity]);

  useEffect(() => {
    localStorage.setItem('vortexero_clock_effects_enabled', String(effectsEnabled));
  }, [effectsEnabled]);

  useEffect(() => {
    localStorage.setItem('vortexero_clock_distraction_free', String(distractionFree));
  }, [distractionFree]);

  useEffect(() => {
    localStorage.setItem('vortexero_clock_sandclock_finish', sandclockFinish);
  }, [sandclockFinish]);

  useEffect(() => {
    localStorage.setItem('vortexero_clock_sandclock_mode', sandclockRunMode);
  }, [sandclockRunMode]);

  useEffect(() => {
    localStorage.setItem('vortexero_clock_sandclock_readout', sandclockReadout);
  }, [sandclockReadout]);

  useEffect(() => {
    localStorage.setItem('vortexero_clock_sandclock_companion', String(sandclockCompanion));
  }, [sandclockCompanion]);

  useEffect(() => {
    localStorage.setItem('vortexero_clock_sandclock_duration', String(sandclockDurationSec));
  }, [sandclockDurationSec]);

  useEffect(() => {
    if (sandclockRunMode !== 'timer' || !sandclockRunning) return;
    const id = setInterval(() => {
      const remain = Math.max(0, sandclockEndAtRef.current - Date.now());
      setSandclockRemainMs(remain);
      if (remain <= 0) {
        setSandclockRunning(false);
        playChimeSound(784, 0.9);
      }
    }, 200);
    return () => clearInterval(id);
  }, [sandclockRunMode, sandclockRunning, soundEnabled]);

  const scheduleControlsAutoDim = useCallback(() => {
    if (idleTimerRef.current) {
      clearTimeout(idleTimerRef.current);
      idleTimerRef.current = null;
    }
    if (isStylePickerOpen || isEditingTag) {
      setStageControlsActive(true);
      return;
    }
    const timeoutMs = distractionFree ? 2600 : 3800;
    idleTimerRef.current = setTimeout(() => {
      setStageControlsActive(false);
    }, timeoutMs);
  }, [distractionFree, isStylePickerOpen, isEditingTag]);

  const wakeStageControls = useCallback(() => {
    setStageControlsActive(true);
    scheduleControlsAutoDim();
  }, [scheduleControlsAutoDim]);

  useEffect(() => {
    scheduleControlsAutoDim();
    return () => {
      if (idleTimerRef.current) {
        clearTimeout(idleTimerRef.current);
        idleTimerRef.current = null;
      }
    };
  }, [scheduleControlsAutoDim]);

  useEffect(() => {
    if (!distractionFree || isStylePickerOpen) return;
    const handleEscapeFocus = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDistractionFree(false);
      }
    };
    window.addEventListener('keydown', handleEscapeFocus);
    return () => window.removeEventListener('keydown', handleEscapeFocus);
  }, [distractionFree, isStylePickerOpen]);

  useEffect(() => {
    localStorage.setItem('vortexero_clock_auto_mix', String(autoHourlyMix));
  }, [autoHourlyMix]);

  useEffect(() => {
    localStorage.setItem('vortexero_clock_auto_mix_next_at', String(autoMixNextAt));
  }, [autoMixNextAt]);

  useEffect(() => {
    localStorage.setItem('vortexero_clock_interactive_bg', String(interactiveBg));
    if (!interactiveBg) {
      setStageBursts([]);
      if (containerRef.current) {
        containerRef.current.style.setProperty('--clock-hover', '0');
        containerRef.current.style.setProperty('--clock-px', '0');
        containerRef.current.style.setProperty('--clock-py', '0');
      }
    }
  }, [interactiveBg]);

  useEffect(() => {
    return () => {
      burstTimersRef.current.forEach(clearTimeout);
      burstTimersRef.current = [];
    };
  }, []);

  // Screen Wake Lock API implementation with graceful fallback
  const requestWakeLock = async () => {
    if (isWakeLockSupported) {
      try {
        const sentinel = await (navigator as any).wakeLock.request('screen');
        wakeLockSentinelRef.current = sentinel;
        setWakeLockActive(true);
        sentinel.addEventListener('release', () => {
          setWakeLockActive(false);
          wakeLockSentinelRef.current = null;
        });
        return;
      } catch {
        setWakeLockActive(false);
      }
    }

    // Graceful fallback: silent 0.1s video loop
    try {
      if (!fallbackVideoRef.current && typeof document !== 'undefined') {
        const vid = document.createElement('video');
        vid.setAttribute('playsinline', '');
        vid.setAttribute('muted', '');
        vid.setAttribute('loop', '');
        vid.muted = true;
        vid.playsInline = true;
        vid.loop = true;
        vid.style.position = 'fixed';
        vid.style.top = '-9999px';
        vid.style.opacity = '0';
        vid.style.pointerEvents = 'none';
        vid.style.width = '1px';
        vid.style.height = '1px';
        vid.src = 'data:video/mp4;base64,AAAAHGZ0eXBpc29tAAAAAGlzb21tcDQyAAAACHZyZWVhAAACgm1kYXQAAAAAAA==';
        document.body.appendChild(vid);
        fallbackVideoRef.current = vid;
      }
      if (fallbackVideoRef.current) {
        await fallbackVideoRef.current.play();
        setWakeLockActive(true);
      }
    } catch {
      setWakeLockActive(false);
    }
  };

  const releaseWakeLock = async () => {
    if (wakeLockSentinelRef.current) {
      try {
        await wakeLockSentinelRef.current.release();
      } catch {
        // ignore
      }
      wakeLockSentinelRef.current = null;
    }
    if (fallbackVideoRef.current) {
      try {
        fallbackVideoRef.current.pause();
        fallbackVideoRef.current.remove();
      } catch {
        // ignore
      }
      fallbackVideoRef.current = null;
    }
    setWakeLockActive(false);
  };

  useEffect(() => {
    localStorage.setItem('vortexero_clock_keep_screen_on', String(keepScreenOn));
    if (keepScreenOn) {
      requestWakeLock();
    } else {
      releaseWakeLock();
    }
    return () => {
      releaseWakeLock();
    };
  }, [keepScreenOn]);

  useEffect(() => {
    const handleStateChange = () => {
      if (document.visibilityState === 'visible' && keepScreenOn) {
        requestWakeLock();
      }
    };
    document.addEventListener('visibilitychange', handleStateChange);
    document.addEventListener('fullscreenchange', handleStateChange);
    return () => {
      document.removeEventListener('visibilitychange', handleStateChange);
      document.removeEventListener('fullscreenchange', handleStateChange);
    };
  }, [keepScreenOn]);

  // Audio Context for Chimes & Ticks
  const getAudioContext = () => {
    if (!audioCtxRef.current) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      audioCtxRef.current = new AudioCtx();
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }
    return audioCtxRef.current;
  };

  const playChimeSound = (freq = 880, duration = 0.8) => {
    if (!soundEnabled) return;
    try {
      const ctx = getAudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq / 2, ctx.currentTime + duration);

      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch {
      // Audio not permitted or supported
    }
  };

  const playTickSound = () => {
    if (!soundEnabled) return;
    try {
      const ctx = getAudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(1200, ctx.currentTime);

      gain.gain.setValueAtTime(0.02, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.04);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.04);
    } catch {
      // Ignore
    }
  };

  const playFlipSound = () => {
    if (!soundEnabled) return;
    try {
      const ctx = getAudioContext();
      const now = ctx.currentTime;

      // Soft mechanical card release thud
      const bodyOsc = ctx.createOscillator();
      const bodyGain = ctx.createGain();
      bodyOsc.type = 'triangle';
      bodyOsc.frequency.setValueAtTime(220, now);
      bodyOsc.frequency.exponentialRampToValueAtTime(75, now + 0.045);
      bodyGain.gain.setValueAtTime(0.035, now);
      bodyGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
      bodyOsc.connect(bodyGain);
      bodyGain.connect(ctx.destination);
      bodyOsc.start(now);
      bodyOsc.stop(now + 0.05);

      // Delayed snap matching lower flap landing
      const snapOsc = ctx.createOscillator();
      const snapGain = ctx.createGain();
      snapOsc.type = 'triangle';
      snapOsc.frequency.setValueAtTime(520, now + 0.26);
      snapOsc.frequency.exponentialRampToValueAtTime(140, now + 0.295);
      snapGain.gain.setValueAtTime(0.03, now + 0.26);
      snapGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);
      snapOsc.connect(snapGain);
      snapGain.connect(ctx.destination);
      snapOsc.start(now + 0.26);
      snapOsc.stop(now + 0.3);
    } catch {
      // Ignore
    }
  };

  // Wall-clock-aligned Clock Ticker (prevents second-boundary drift or skipped seconds)
  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;
    const scheduleNextTick = () => {
      const msUntilNextSecond = 1000 - (Date.now() % 1000) + 8;
      timeoutId = setTimeout(() => {
        setCurrentTime(new Date());
        if (soundEnabled && (mode === 'analog' || (mode === 'radial' && radialMotion === 'tick'))) {
          playTickSound();
        }
        scheduleNextTick();
      }, msUntilNextSecond);
    };
    scheduleNextTick();
    return () => clearTimeout(timeoutId);
  }, [soundEnabled, mode, radialMotion]);

  // Pomodoro Ticker
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (pomoIsRunning && pomoTimeLeft > 0) {
      interval = setInterval(() => {
        setPomoTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (pomoTimeLeft === 0 && pomoIsRunning) {
      playChimeSound(660, 1.2);
      setPomoIsRunning(false);
      if (pomoMode === 'work') {
        setPomoMode('break');
        setPomoTimeLeft(5 * 60);
      } else {
        setPomoMode('work');
        setPomoTimeLeft(pomoDuration);
      }
    }
    return () => clearInterval(interval);
  }, [pomoIsRunning, pomoTimeLeft, pomoMode, pomoDuration, soundEnabled]);

  // Stopwatch Ticker (10ms)
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (swIsRunning) {
      interval = setInterval(() => {
        setSwTime(prev => prev + 10);
      }, 10);
    }
    return () => clearInterval(interval);
  }, [swIsRunning]);

  // Fullscreen Handler
  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        if (containerRef.current?.requestFullscreen) {
          await containerRef.current.requestFullscreen();
        }
        setIsFullscreen(true);
      } else {
        if (document.exitFullscreen) {
          await document.exitFullscreen();
        }
        setIsFullscreen(false);
      }
    } catch {
      // CSS fullscreen fallback for environments without Fullscreen API (e.g. iOS Safari)
      setIsFullscreen(prev => !prev);
    }
  };

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  // Timezone-adjusted time
  const getAdjustedDate = () => {
    if (selectedTimezone === 'local') return currentTime;
    try {
      const dateStr = currentTime.toLocaleString('en-US', { timeZone: selectedTimezone });
      return new Date(dateStr);
    } catch {
      return currentTime;
    }
  };

  const displayTime = getAdjustedDate();

  // Format Clock Digits
  let hours = displayTime.getHours();
  let ampm = '';
  if (!is24Hour) {
    ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12;
  }
  const hoursStr = hours.toString().padStart(2, '0');
  const minutesStr = displayTime.getMinutes().toString().padStart(2, '0');
  const secondsStr = displayTime.getSeconds().toString().padStart(2, '0');

  const prevFlipAudioRef = useRef({
    mode,
    sandclockReadout,
    hoursStr,
    minutesStr,
    secondsStr,
    showSeconds,
  });

  useEffect(() => {
    const prev = prevFlipAudioRef.current;
    prevFlipAudioRef.current = {
      mode,
      sandclockReadout,
      hoursStr,
      minutesStr,
      secondsStr,
      showSeconds,
    };
    const isFlipActive = mode === 'flip' || (mode === 'sandclock' && sandclockReadout === 'flip');
    const wasFlipActive =
      prev.mode === 'flip' || (prev.mode === 'sandclock' && prev.sandclockReadout === 'flip');
    const digitChanged =
      prev.hoursStr !== hoursStr ||
      prev.minutesStr !== minutesStr ||
      (showSeconds && prev.secondsStr !== secondsStr);
    if (
      isFlipActive &&
      wasFlipActive &&
      prev.showSeconds === showSeconds &&
      digitChanged &&
      soundEnabled
    ) {
      playFlipSound();
    }
  }, [mode, sandclockReadout, hoursStr, minutesStr, secondsStr, showSeconds, soundEnabled]);

  // Format Date
  const dateStr = displayTime.toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  // Pomodoro Digits
  const pomoMinutes = Math.floor(pomoTimeLeft / 60).toString().padStart(2, '0');
  const pomoSeconds = (pomoTimeLeft % 60).toString().padStart(2, '0');

  // Stopwatch Digits
  const swMinutes = Math.floor(swTime / 60000).toString().padStart(2, '0');
  const swSeconds = Math.floor((swTime % 60000) / 1000).toString().padStart(2, '0');
  const swMs = Math.floor((swTime % 1000) / 10).toString().padStart(2, '0');

  // Base Seconds / Minutes values used by Radial Gauge & Dial progress
  const secValue = displayTime.getSeconds();
  const minValue = displayTime.getMinutes();

  // Sandclock automatic turnover on minute / hour rollovers
  useEffect(() => {
    const bucket = Math.floor(currentTime.getTime() / 60000);
    if (bucket !== lastSandclockMinuteRef.current) {
      lastSandclockMinuteRef.current = bucket;
      const isSandclockVisible =
        mode === 'sandclock' || (sandclockCompanion && (mode === 'digital' || mode === 'flip'));
      const effectiveCycle = mode === 'sandclock' ? sandclockRunMode : 'minute';
      if (
        isSandclockVisible &&
        (effectiveCycle === 'minute' || (effectiveCycle === 'hour' && minValue === 0))
      ) {
        setSandclockFlipCount((c) => c + 1);
      }
    }
  }, [currentTime, mode, sandclockCompanion, sandclockRunMode, minValue]);

  const handleSelectSandclockDuration = (sec: number) => {
    setSandclockRunMode('timer');
    setSandclockDurationSec(sec);
    setSandclockRemainMs(sec * 1000);
    sandclockEndAtRef.current = 0;
    setSandclockRunning(false);
    setSandclockFlipCount((c) => c + 1);
  };

  const handleToggleSandclockTimer = () => {
    if (sandclockRunMode !== 'timer') {
      setSandclockRunMode('timer');
      const totalMs = sandclockDurationSec * 1000;
      setSandclockRemainMs(totalMs);
      sandclockEndAtRef.current = Date.now() + totalMs;
      setSandclockRunning(true);
      setSandclockFlipCount((c) => c + 1);
      return;
    }
    if (sandclockRunning) {
      const rem = Math.max(0, sandclockEndAtRef.current - Date.now());
      setSandclockRemainMs(rem);
      setSandclockRunning(false);
    } else {
      const startFrom = sandclockRemainMs <= 150 ? sandclockDurationSec * 1000 : sandclockRemainMs;
      setSandclockRemainMs(startFrom);
      sandclockEndAtRef.current = Date.now() + startFrom;
      setSandclockRunning(true);
      if (sandclockRemainMs <= 150) {
        setSandclockFlipCount((c) => c + 1);
      }
    }
  };

  const handleResetSandclockTimer = () => {
    setSandclockRunning(false);
    sandclockEndAtRef.current = 0;
    setSandclockRemainMs(sandclockDurationSec * 1000);
    setSandclockFlipCount((c) => c + 1);
  };

  const handleFlipSandclock = () => {
    setSandclockFlipCount((c) => c + 1);
    if (soundEnabled) playTickSound();
    if (mode === 'sandclock' && sandclockRunMode === 'timer') {
      const totalMs = sandclockDurationSec * 1000;
      const currentRem = sandclockRunning
        ? Math.max(0, sandclockEndAtRef.current - Date.now())
        : sandclockRemainMs;
      const flippedRem = currentRem <= 150 ? totalMs : Math.max(1000, totalMs - currentRem);
      setSandclockRemainMs(flippedRem);
      sandclockEndAtRef.current = Date.now() + flippedRem;
      if (!sandclockRunning) {
        setSandclockRunning(true);
      }
    }
  };

  const effectiveSandRunMode: SandclockRunMode = mode === 'sandclock' ? sandclockRunMode : 'minute';
  const sandclockStaticProgress =
    effectiveSandRunMode === 'minute'
      ? (secValue + 0.5) / 60
      : effectiveSandRunMode === 'hour'
        ? (minValue * 60 + secValue) / 3600
        : sandclockDurationSec > 0
          ? Math.max(0, Math.min(1, 1 - sandclockRemainMs / (sandclockDurationSec * 1000)))
          : 0;

  const getSandclockLiveProgress = useMemo<(() => number) | undefined>(() => {
    if (effectiveSandRunMode === 'minute') {
      return () => (Date.now() % 60000) / 60000;
    }
    if (effectiveSandRunMode === 'hour') {
      const baseMs = (minValue * 60 + secValue) * 1000;
      const snapshotNow = currentTime.getTime();
      return () => {
        const subMs = Math.max(0, Math.min(999, Date.now() - snapshotNow));
        return Math.min(1, (baseMs + subMs) / 3600000);
      };
    }
    if (sandclockRunning) {
      const totalMs = Math.max(1000, sandclockDurationSec * 1000);
      return () => {
        const rem = Math.max(0, sandclockEndAtRef.current - Date.now());
        return Math.max(0, Math.min(1, 1 - rem / totalMs));
      };
    }
    return undefined;
  }, [effectiveSandRunMode, minValue, secValue, currentTime, sandclockRunning, sandclockDurationSec]);

  const sandclockIsFlowing =
    effectiveSandRunMode !== 'timer' || (sandclockRunning && sandclockRemainMs > 0);
  const sandRemainTotalSec = Math.max(0, Math.ceil(sandclockRemainMs / 1000));
  const sandRemainMinStr = Math.floor(sandRemainTotalSec / 60).toString().padStart(2, '0');
  const sandRemainSecStr = (sandRemainTotalSec % 60).toString().padStart(2, '0');

  // Font styling class helper (returns non-conflicting family, weight, and tracking classes)
  const getFontFamilyClass = (compact = false) => {
    switch (fontStyle) {
      case 'sans':
        return 'font-sans font-black tracking-tight';
      case 'condensed':
        return 'font-sans font-black tracking-tighter uppercase inline-block';
      case 'minimal':
        return compact
          ? 'font-sans font-light tracking-[0.06em] uppercase'
          : 'font-sans font-light tracking-[0.12em] uppercase';
      case 'serif':
        return 'font-serif font-bold tracking-normal';
      case 'digital':
        return compact
          ? 'font-orbitron font-bold tracking-normal uppercase'
          : 'font-orbitron font-bold tracking-wide uppercase';
      case 'mono':
      default:
        return 'font-mono font-bold tracking-tight';
    }
  };

  const baseThemeConfig = getClockThemeStyles(theme);
  const studioThemeConfig: ThemeStyles =
    clockEdition === 'classic'
      ? baseThemeConfig
      : {
          ...baseThemeConfig,
          ...getEditionThemeStyles(clockEdition),
        };
  const isAmbientPresetActive = ambientStyleId !== 'classic_studio';
  const activeAmbientStyle = useMemo(
    () => getAmbientStyleConfig(ambientStyleId),
    [ambientStyleId]
  );
  const themeConfig: ThemeStyles = isAmbientPresetActive
    ? activeAmbientStyle.themeStyles
    : studioThemeConfig;

  const activeEditionMeta =
    CLOCK_EDITIONS.find((e) => e.id === clockEdition) || CLOCK_EDITIONS[0];

  const selectableEditions = CLOCK_EDITIONS.filter((e) => e.id !== 'classic');
  const filteredEditions =
    editionCategory === 'all'
      ? selectableEditions
      : selectableEditions.filter((e) => e.category === editionCategory);

  const handleSelectAmbientStyle = (nextId: AmbientStyleId) => {
    setAmbientStyleId(nextId);
    if (nextId !== 'classic_studio' && clockEdition !== 'classic') {
      setClockEdition('classic');
    }
    wakeStageControls();
  };

  const handleChangeEffectIntensity = (nextIntensity: EffectIntensity) => {
    setEffectIntensity(nextIntensity);
    if (!effectsEnabled) {
      setEffectsEnabled(true);
    }
    wakeStageControls();
  };

  const handleSelectBgFx = (nextBg: BackgroundFx) => {
    setAmbientStyleId('classic_studio');
    setBgFx(nextBg);
    if (nextBg !== 'none' && !effectsEnabled) {
      setEffectsEnabled(true);
    }
  };

  const handleSelectEdition = (edId: ClockEdition) => {
    setAmbientStyleId('classic_studio');
    setClockEdition(edId);
    const meta = CLOCK_EDITIONS.find((e) => e.id === edId);
    if (!meta || edId === 'classic') return;
    if (meta.recommendedBg && CLOCK_BG_FX_OPTIONS.some((b) => b.id === meta.recommendedBg)) {
      setBgFx(meta.recommendedBg as BackgroundFx);
    }
    if (meta.recommendedAnalog && ANALOG_STYLES.some((s) => s.id === meta.recommendedAnalog)) {
      setAnalogStyle(meta.recommendedAnalog as AnalogStyle);
    }
    if (meta.recommendedRadial && RADIAL_STYLES.some((s) => s.id === meta.recommendedRadial)) {
      setRadialStyle(meta.recommendedRadial as RadialStyle);
    }
  };

  const handleEditionDailyMix = () => {
    const basePool = filteredEditions.length > 1 ? filteredEditions : selectableEditions;
    const next = drawFromShuffleBag(
      editionMixBagRef.current,
      basePool,
      (e) => e.id,
      clockEdition
    );
    if (next) {
      handleSelectEdition(next.id);
    }
  };

  const handleEditionOff = () => {
    // Clear the background scene only if it was auto-applied by the active edition
    if (clockEdition !== 'classic' && bgFx === activeEditionMeta.recommendedBg) {
      setBgFx('none');
    }
    setClockEdition('classic');
  };

  const effectiveAnimation: AnimationFx =
    animationFx === 'auto'
      ? (themeConfig.defaultAnimation || 'auto')
      : animationFx;

  const getAnimationGlowClass = () => {
    if (effectiveAnimation === 'none') return '';
    if (effectiveAnimation === 'heartbeat') return 'animate-clock-heartbeat';
    if (effectiveAnimation === 'sunrise') return 'animate-clock-sunrise-glow';
    if (effectiveAnimation === 'sunset') return 'animate-clock-sunset-glow';
    if (effectiveAnimation === 'aurora') return 'animate-clock-aurora';
    if (effectiveAnimation === 'breathe') return 'animate-clock-breathe';
    if (effectiveAnimation === 'ocean') return 'animate-clock-ocean-tide';
    if (effectiveAnimation === 'fire') return 'animate-clock-fire-ember';
    if (effectiveAnimation === 'supernova') return 'animate-clock-supernova';
    // auto with no theme specific animation:
    return ambientGlow ? 'animate-pulse-slow' : '';
  };

  const getAnimationTextClass = () => {
    if (effectiveAnimation === 'none') return '';
    if (effectiveAnimation === 'heartbeat') return 'animate-clock-heartbeat-subtle';
    if (effectiveAnimation === 'breathe') return 'animate-clock-breathe-subtle';
    if (effectiveAnimation === 'ocean') return 'animate-clock-ocean-subtle';
    if (effectiveAnimation === 'fire') return 'animate-clock-fire-subtle';
    if (effectiveAnimation === 'supernova') return 'animate-clock-supernova-subtle';
    if (effectiveAnimation === 'sunrise' || effectiveAnimation === 'sunset' || effectiveAnimation === 'aurora') {
      return 'animate-clock-gradient-shift';
    }
    return '';
  };

  const themes = CLOCK_THEMES;

  const activeAnalogMeta =
    ANALOG_STYLES.find((s) => s.id === analogStyle) || ANALOG_STYLES[0];

  const filteredAnalogStyles =
    analogCategory === 'all'
      ? ANALOG_STYLES
      : ANALOG_STYLES.filter((s) => s.category === analogCategory);

  const handleDailyMix = () => {
    setAmbientStyleId('classic_studio');
    if (clockEdition !== 'classic') {
      setClockEdition('classic');
    }
    const basePool = filteredAnalogStyles.length > 1 ? filteredAnalogStyles : ANALOG_STYLES;
    const nextStyle = drawFromShuffleBag(
      analogMixBagRef.current,
      basePool,
      (s) => s.id,
      analogStyle
    );
    if (nextStyle) {
      setAnalogStyle(nextStyle.id);
    }
    const nextTheme = drawFromShuffleBag(
      themeOnlyMixBagRef.current,
      themes,
      (t) => t.id,
      theme
    );
    if (nextTheme) {
      setTheme(nextTheme.id);
    }
    const bgPool = CLOCK_BG_FX_OPTIONS.filter((b) => b.id !== 'none');
    if (bgFx !== 'none' && bgPool.length > 0) {
      const nextBg = drawFromShuffleBag(bgMixBagRef.current, bgPool, (b) => b.id, bgFx);
      if (nextBg) {
        setBgFx(nextBg.id);
      }
    }
  };

  const activeRadialMeta =
    RADIAL_STYLES.find((s) => s.id === radialStyle) || RADIAL_STYLES[0];

  const filteredRadialStyles =
    radialCategory === 'all'
      ? RADIAL_STYLES
      : RADIAL_STYLES.filter((s) => s.category === radialCategory);

  const handleRadialDailyMix = () => {
    setAmbientStyleId('classic_studio');
    if (clockEdition !== 'classic') {
      setClockEdition('classic');
    }
    const basePool = filteredRadialStyles.length > 1 ? filteredRadialStyles : RADIAL_STYLES;
    const nextStyle = drawFromShuffleBag(
      radialMixBagRef.current,
      basePool,
      (s) => s.id,
      radialStyle
    );
    if (nextStyle) {
      setRadialStyle(nextStyle.id);
    }
    const nextTheme = drawFromShuffleBag(
      themeOnlyMixBagRef.current,
      themes,
      (t) => t.id,
      theme
    );
    if (nextTheme) {
      setTheme(nextTheme.id);
    }
    const bgPool = CLOCK_BG_FX_OPTIONS.filter((b) => b.id !== 'none');
    if (bgFx !== 'none' && bgPool.length > 0) {
      const nextBg = drawFromShuffleBag(bgMixBagRef.current, bgPool, (b) => b.id, bgFx);
      if (nextBg) {
        setBgFx(nextBg.id);
      }
    }
  };

  const performCoolRandomMix = (preferThemeOnly = false) => {
    const animPool: AnimationFx[] = [
      'auto',
      'aurora',
      'breathe',
      'ocean',
      'fire',
      'supernova',
      'heartbeat',
      'sunrise',
      'sunset',
    ];
    const activeBgPool = CLOCK_BG_FX_OPTIONS.filter((b) => b.id !== 'none');

    if (!preferThemeOnly) {
      const currentUnifiedKey = getActiveUnifiedMixKey(theme, clockEdition, ambientStyleId);
      const picked = drawFromShuffleBag(
        unifiedMixBagRef.current,
        UNIFIED_MIX_CATALOG,
        (entry) => entry.key,
        currentUnifiedKey
      );
      if (picked) {
        if (picked.kind === 'ambient') {
          const nextAnalog = drawFromShuffleBag(
            analogMixBagRef.current,
            ANALOG_STYLES,
            (s) => s.id,
            analogStyle
          );
          if (nextAnalog) setAnalogStyle(nextAnalog.id);
          const nextRadial = drawFromShuffleBag(
            radialMixBagRef.current,
            RADIAL_STYLES,
            (s) => s.id,
            radialStyle
          );
          if (nextRadial) setRadialStyle(nextRadial.id);
          handleSelectAmbientStyle(picked.id);
          return;
        }
        if (picked.kind === 'edition') {
          handleSelectEdition(picked.id);
          const nextAnim = drawFromShuffleBag(
            animMixBagRef.current,
            animPool,
            (a) => a,
            animationFx
          );
          if (nextAnim) setAnimationFx(nextAnim);
          return;
        }
        // picked.kind === 'theme'
        setAmbientStyleId('classic_studio');
        setClockEdition('classic');
        setTheme(picked.id);
        const nextBg = drawFromShuffleBag(
          bgMixBagRef.current,
          activeBgPool,
          (b) => b.id,
          bgFx
        );
        if (nextBg) setBgFx(nextBg.id);
        const nextAnalog = drawFromShuffleBag(
          analogMixBagRef.current,
          ANALOG_STYLES,
          (s) => s.id,
          analogStyle
        );
        if (nextAnalog) setAnalogStyle(nextAnalog.id);
        const nextRadial = drawFromShuffleBag(
          radialMixBagRef.current,
          RADIAL_STYLES,
          (s) => s.id,
          radialStyle
        );
        if (nextRadial) setRadialStyle(nextRadial.id);
        const nextAnim = drawFromShuffleBag(
          animMixBagRef.current,
          animPool,
          (a) => a,
          animationFx
        );
        if (nextAnim) setAnimationFx(nextAnim);
        return;
      }
    }

    setAmbientStyleId('classic_studio');
    setClockEdition('classic');
    const nextTheme = drawFromShuffleBag(
      themeOnlyMixBagRef.current,
      themes,
      (t) => t.id,
      theme
    );
    if (nextTheme) {
      setTheme(nextTheme.id);
    }
    const nextBg = drawFromShuffleBag(bgMixBagRef.current, activeBgPool, (b) => b.id, bgFx);
    if (nextBg) {
      setBgFx(nextBg.id);
    }
    const nextAnalog = drawFromShuffleBag(
      analogMixBagRef.current,
      ANALOG_STYLES,
      (s) => s.id,
      analogStyle
    );
    if (nextAnalog) {
      setAnalogStyle(nextAnalog.id);
    }
    const nextRadial = drawFromShuffleBag(
      radialMixBagRef.current,
      RADIAL_STYLES,
      (s) => s.id,
      radialStyle
    );
    if (nextRadial) {
      setRadialStyle(nextRadial.id);
    }
    const nextAnim = drawFromShuffleBag(
      animMixBagRef.current,
      animPool,
      (a) => a,
      animationFx
    );
    if (nextAnim) {
      setAnimationFx(nextAnim);
    }
  };

  performMixRef.current = () => performCoolRandomMix(false);

  const handleCoolMixNow = (preferThemeOnly = false) => {
    performCoolRandomMix(preferThemeOnly);
    if (autoHourlyMix) {
      setAutoMixNextAt(Date.now() + AUTO_MIX_INTERVAL_MS);
    }
  };

  const handleToggleAutoHourlyMix = () => {
    if (autoHourlyMix) {
      setAutoHourlyMix(false);
    } else {
      setAutoHourlyMix(true);
      setAutoMixNextAt(Date.now() + AUTO_MIX_INTERVAL_MS);
      performCoolRandomMix(false);
    }
  };

  useEffect(() => {
    if (!autoHourlyMix) return;
    if (currentTime.getTime() >= autoMixNextAt) {
      performMixRef.current();
      setAutoMixNextAt(Date.now() + AUTO_MIX_INTERVAL_MS);
    }
  }, [autoHourlyMix, autoMixNextAt, currentTime]);

  const autoMixCountdownLabel = formatAutoMixCountdown(autoMixNextAt - currentTime.getTime());

  const handleSelectTheme = (themeId: ClockTheme) => {
    setAmbientStyleId('classic_studio');
    setTheme(themeId);
    if (INTERACTIVE_THEMES.has(themeId)) {
      setInteractiveBg(true);
      setBgFx(themeId === 'magnetic_aurora' ? 'touch_ripples' : 'interactive_nodes');
      if (clockEdition !== 'classic') {
        setClockEdition('classic');
      }
    }
  };

  const spawnInteractiveBurst = (clientX: number, clientY: number) => {
    const el = containerRef.current;
    if (!el || !interactiveBg) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((clientY - rect.top) / rect.height) * 100));
    const id = ++burstIdRef.current;
    setStageBursts(prev => [...prev.slice(-7), { id, x, y }]);
    if (soundEnabled) playTickSound();
    const timer = setTimeout(() => {
      setStageBursts(prev => prev.filter(b => b.id !== id));
      burstTimersRef.current = burstTimersRef.current.filter(t => t !== timer);
    }, 900);
    burstTimersRef.current.push(timer);
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    wakeStageControls();
    const el = containerRef.current;
    if (!el || !interactiveBg) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    el.style.setProperty('--clock-mx', `${(nx * 100).toFixed(2)}%`);
    el.style.setProperty('--clock-my', `${(ny * 100).toFixed(2)}%`);
    el.style.setProperty('--clock-px', `${((nx - 0.5) * 2).toFixed(3)}`);
    el.style.setProperty('--clock-py', `${((ny - 0.5) * 2).toFixed(3)}`);
    el.style.setProperty('--clock-hover', '1');
  };

  const handleStagePointerLeave = () => {
    const el = containerRef.current;
    if (!el) return;
    el.style.setProperty('--clock-hover', '0');
    el.style.setProperty('--clock-px', '0');
    el.style.setProperty('--clock-py', '0');
  };

  const handleStageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    wakeStageControls();
    if (!interactiveBg) return;
    const target = e.target as HTMLElement | null;
    if (target?.closest('button, a, input, select, [data-interactive-ignore]')) return;
    spawnInteractiveBurst(e.clientX, e.clientY);
  };

  const filteredThemes = themeCategory === 'all'
    ? themes
    : themes.filter(t => t.category === themeCategory);

  // Word Clock Helper
  const getWordTime = () => {
    const h24 = displayTime.getHours();
    const m = displayTime.getMinutes();
    const hourNames = [
      'TWELVE', 'ONE', 'TWO', 'THREE', 'FOUR', 'FIVE',
      'SIX', 'SEVEN', 'EIGHT', 'NINE', 'TEN', 'ELEVEN', 'TWELVE'
    ];
    const currentH = h24 % 12;
    const nextH = (currentH + 1) % 12;

    let phrase = "EXACTLY";
    let targetHour = hourNames[currentH];

    if (m >= 1 && m <= 4) {
      phrase = "JUST PAST";
    } else if (m >= 5 && m <= 9) {
      phrase = "FIVE PAST";
    } else if (m >= 10 && m <= 14) {
      phrase = "TEN PAST";
    } else if (m >= 15 && m <= 19) {
      phrase = "A QUARTER PAST";
    } else if (m >= 20 && m <= 24) {
      phrase = "TWENTY PAST";
    } else if (m >= 25 && m <= 29) {
      phrase = "TWENTY-FIVE PAST";
    } else if (m >= 30 && m <= 34) {
      phrase = "HALF PAST";
    } else if (m >= 35 && m <= 39) {
      phrase = "TWENTY-FIVE TO";
      targetHour = hourNames[nextH];
    } else if (m >= 40 && m <= 44) {
      phrase = "TWENTY TO";
      targetHour = hourNames[nextH];
    } else if (m >= 45 && m <= 49) {
      phrase = "A QUARTER TO";
      targetHour = hourNames[nextH];
    } else if (m >= 50 && m <= 54) {
      phrase = "TEN TO";
      targetHour = hourNames[nextH];
    } else if (m >= 55 && m <= 59) {
      phrase = "FIVE TO";
      targetHour = hourNames[nextH];
    }

    const period = h24 < 12
      ? 'IN THE MORNING'
      : h24 < 17
        ? 'IN THE AFTERNOON'
        : h24 < 21
          ? 'IN THE EVENING'
          : 'AT NIGHT';

    return { phrase, targetHour, period, isOclock: m === 0 };
  };

  const wordClockData = getWordTime();

  // Calendar / Desk Station Helpers
  const calYear = displayTime.getFullYear();
  const calMonth = displayTime.getMonth();
  const calDate = displayTime.getDate();
  const calDaysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
  const calFirstDayOfWeek = new Date(calYear, calMonth, 1).getDay();
  const prevMonthTotalDays = new Date(calYear, calMonth, 0).getDate();

  const monthName = displayTime.toLocaleDateString(undefined, { month: 'long' });

  // Year Progress calculation
  const startOfYear = new Date(calYear, 0, 1);
  const dayOfYear = Math.floor((displayTime.getTime() - startOfYear.getTime()) / (1000 * 60 * 60 * 24)) + 1;
  const isLeap = (calYear % 4 === 0 && calYear % 100 !== 0) || calYear % 400 === 0;
  const totalYearDays = isLeap ? 366 : 365;
  const yearProgressPercent = ((dayOfYear / totalYearDays) * 100).toFixed(1);

  // Week number calculation
  const weekTarget = new Date(displayTime.valueOf());
  const dayOffset = (displayTime.getDay() + 6) % 7;
  weekTarget.setDate(weekTarget.getDate() - dayOffset + 3);
  const firstThu = weekTarget.valueOf();
  weekTarget.setMonth(0, 1);
  if (weekTarget.getDay() !== 4) {
    weekTarget.setMonth(0, 1 + ((4 - weekTarget.getDay()) + 7) % 7);
  }
  const weekNumber = 1 + Math.ceil((firstThu - weekTarget.valueOf()) / 604800000);

  // Calendar cells
  const calCells: { day: number; isCurrent: boolean; isToday: boolean }[] = [];
  for (let i = calFirstDayOfWeek - 1; i >= 0; i--) {
    calCells.push({ day: prevMonthTotalDays - i, isCurrent: false, isToday: false });
  }
  for (let d = 1; d <= calDaysInMonth; d++) {
    calCells.push({ day: d, isCurrent: true, isToday: d === calDate });
  }
  while (calCells.length % 7 !== 0 || calCells.length < 35) {
    calCells.push({
      day: calCells.length - (calFirstDayOfWeek + calDaysInMonth) + 1,
      isCurrent: false,
      isToday: false,
    });
  }

  // Radial Chronometer Gauge Progress Calculations
  const maxHours = is24Hour ? 24 : 12;
  const hrProgress = ((displayTime.getHours() % maxHours) + minValue / 60) / maxHours;
  const minProgress = (minValue + secValue / 60) / 60;
  const secProgress = (secValue + 1) / 60;
  const dayProgress = Math.round(((displayTime.getHours() * 3600 + minValue * 60 + secValue) / 86400) * 100);
  const isWideFont = fontStyle === 'digital' || fontStyle === 'minimal';

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {distractionFree ? (
        <div
          data-testid="distraction-free-header"
          className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-2xl bg-white/75 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800/80 backdrop-blur-xl shadow-xs"
        >
          <div className="flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-300">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Distraction-Free Focus</span>
            <span className="hidden sm:inline text-slate-400 font-medium">
              Move pointer over clock for styles &amp; settings, or press Esc
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              data-testid="top-ambient-styles-btn"
              data-ambient-picker-external-trigger="true"
              onClick={() => setIsStylePickerOpen((prev) => !prev)}
              className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <SlidersHorizontal size={13} />
              <span>{activeAmbientStyle.name}</span>
            </button>
            <button
              type="button"
              onClick={() => setDistractionFree(false)}
              className="px-3 py-1.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <Eye size={13} />
              <span>Show Controls</span>
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Top Controls Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
            {/* Mode Selector */}
            <div
              data-testid="clock-mode-selector"
              className="flex flex-nowrap sm:flex-wrap items-center p-1 rounded-2xl bg-slate-100 dark:bg-slate-800 text-[11px] font-bold overflow-x-auto sm:overflow-visible no-scrollbar gap-0.5 max-w-full"
            >
              <button
                onClick={() => setMode('digital')}
                className={`px-2 py-1.5 rounded-xl transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  mode === 'digital' ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Digital
              </button>
              <button
                onClick={() => setMode('flip')}
                className={`px-2 py-1.5 rounded-xl transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  mode === 'flip' ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Flip Clock
              </button>
              <button
                onClick={() => setMode('sandclock')}
                data-testid="mode-sandclock-btn"
                className={`px-2 py-1.5 rounded-xl transition-all cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1 ${
                  mode === 'sandclock' ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-600 dark:text-slate-400'
                }`}
                title="Realistic 3D Animated Hourglass Sandclock with paired Digital & Flip Clock readout"
              >
                <Hourglass size={12} />
                <span>Sandclock</span>
              </button>
              <button
                onClick={() => setMode('stacked')}
                className={`px-2 py-1.5 rounded-xl transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  mode === 'stacked' ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-600 dark:text-slate-400'
                }`}
                title="Vertical StandBy Stacked layout inspired by smart displays"
              >
                StandBy Stacked
              </button>
              <button
                onClick={() => setMode('radial')}
                className={`px-2 py-1.5 rounded-xl transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  mode === 'radial' ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-600 dark:text-slate-400'
                }`}
                title="Chronograph Radial Gauge with concentric circular tracks"
              >
                Radial Gauge
              </button>
              <button
                onClick={() => setMode('words')}
                className={`px-2 py-1.5 rounded-xl transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  mode === 'words' ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-600 dark:text-slate-400'
                }`}
                title="Typographic Word Clock (QLOCKTWO style natural English readout)"
              >
                Word Clock
              </button>
              <button
                onClick={() => setMode('calendar')}
                className={`px-2 py-1.5 rounded-xl transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  mode === 'calendar' ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-600 dark:text-slate-400'
                }`}
                title="Executive Desk Station with calendar month grid & year progress"
              >
                Desk Station
              </button>
              <button
                onClick={() => setMode('analog')}
                className={`px-2 py-1.5 rounded-xl transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  mode === 'analog' ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Analog
              </button>
              <button
                onClick={() => setMode('pomodoro')}
                className={`px-2 py-1.5 rounded-xl transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  mode === 'pomodoro' ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Pomodoro Focus
              </button>
              <button
                onClick={() => setMode('stopwatch')}
                className={`px-2 py-1.5 rounded-xl transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  mode === 'stopwatch' ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Stopwatch
              </button>
            </div>

            {/* Action Controls & Toggles */}
            <div className="flex flex-wrap items-center gap-2">
              {/* Audio Chime / Tick Toggle */}
              <button
                onClick={() => {
                  setSoundEnabled(!soundEnabled);
                  if (!soundEnabled) {
                    playChimeSound(880, 0.4);
                  }
                }}
                className={`p-2 rounded-xl border transition-all cursor-pointer ${
                  soundEnabled
                    ? 'bg-amber-500/15 border-amber-500/40 text-amber-500'
                    : 'border-slate-200 dark:border-slate-800 text-slate-400'
                }`}
                title={soundEnabled ? 'Mute Sounds & Chimes' : 'Enable Audio Chimes & Ticks'}
              >
                {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
              </button>

              {/* Timezone Selector */}
              <div className="relative">
                <select
                  value={selectedTimezone}
                  onChange={(e) => setSelectedTimezone(e.target.value)}
                  className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 focus:outline-none cursor-pointer"
                >
                  {TIMEZONES.map(tz => (
                    <option key={tz.id} value={tz.id}>
                      {tz.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Typography Font Switcher */}
              <div className="flex p-0.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px] font-bold">
                <button
                  onClick={() => setFontStyle('mono')}
                  className={`px-2 py-1 rounded-lg transition-colors cursor-pointer ${
                    fontStyle === 'mono' ? 'bg-white dark:bg-slate-700 shadow-xs text-brand-600 dark:text-brand-300' : 'text-slate-500'
                  }`}
                  title="Monospace Font"
                >
                  Mono
                </button>
                <button
                  onClick={() => setFontStyle('sans')}
                  className={`px-2 py-1 rounded-lg transition-colors cursor-pointer ${
                    fontStyle === 'sans' ? 'bg-white dark:bg-slate-700 shadow-xs text-brand-600 dark:text-brand-300' : 'text-slate-500'
                  }`}
                  title="Modern Sans Font"
                >
                  Sans
                </button>
                <button
                  onClick={() => setFontStyle('condensed')}
                  className={`px-2 py-1 rounded-lg transition-colors cursor-pointer ${
                    fontStyle === 'condensed' ? 'bg-white dark:bg-slate-700 shadow-xs text-brand-600 dark:text-brand-300' : 'text-slate-500'
                  }`}
                  title="Architectural Bold Font"
                >
                  Bold
                </button>
                <button
                  onClick={() => setFontStyle('minimal')}
                  className={`px-2 py-1 rounded-lg transition-colors cursor-pointer ${
                    fontStyle === 'minimal' ? 'bg-white dark:bg-slate-700 shadow-xs text-brand-600 dark:text-brand-300' : 'text-slate-500'
                  }`}
                  title="Clean Minimalist Light Font"
                >
                  Thin
                </button>
                <button
                  onClick={() => setFontStyle('digital')}
                  className={`px-2 py-1 rounded-lg transition-colors cursor-pointer ${
                    fontStyle === 'digital' ? 'bg-white dark:bg-slate-700 shadow-xs text-brand-600 dark:text-brand-300' : 'text-slate-500'
                  }`}
                  title="Digital Segment Font"
                >
                  LCD
                </button>
                <button
                  onClick={() => setFontStyle('serif')}
                  className={`px-2 py-1 rounded-lg transition-colors cursor-pointer ${
                    fontStyle === 'serif' ? 'bg-white dark:bg-slate-700 shadow-xs text-brand-600 dark:text-brand-300' : 'text-slate-500'
                  }`}
                  title="Luxury Serif Font"
                >
                  Serif
                </button>
              </div>

              {/* Ambient & Seasonal Effect Styles Quick Trigger */}
              <button
                type="button"
                data-testid="top-ambient-styles-btn"
                data-ambient-picker-external-trigger="true"
                onClick={() => {
                  setIsStylePickerOpen((prev) => !prev);
                  wakeStageControls();
                }}
                className={`px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer active:scale-95 ${
                  isAmbientPresetActive
                    ? 'bg-sky-500/15 border-sky-400/50 text-sky-700 dark:text-sky-200 shadow-xs'
                    : 'border-slate-200 dark:border-slate-700 bg-slate-100/80 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200'
                }`}
                title="Choose Classic, Seasons, or Cozy & Ambient clock effect styles"
              >
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0 border border-white/30"
                  style={{ background: activeAmbientStyle.swatchGradient }}
                />
                <span>{isAmbientPresetActive ? activeAmbientStyle.name : 'Seasons & Ambient'}</span>
              </button>

              {/* Cool Random Mix Now Button */}
              <button
                onClick={() => handleCoolMixNow(false)}
                data-testid="mix-now-btn"
                className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer active:scale-95"
                title="Shuffle a cool random Edition or Aesthetic Theme + Animated Background combo right now"
              >
                <Shuffle size={13} className="text-brand-500" />
                <span>Mix</span>
              </button>

              {/* Auto 1-Hour Random Theme Rotation Toggle */}
              <button
                onClick={handleToggleAutoHourlyMix}
                data-testid="auto-hourly-mix-btn"
                aria-pressed={autoHourlyMix}
                className={`px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer active:scale-95 ${
                  autoHourlyMix
                    ? 'bg-emerald-500/15 border-emerald-500/55 text-emerald-600 dark:text-emerald-400 shadow-xs'
                    : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
                title={
                  autoHourlyMix
                    ? `Auto 1h Mix Active: switching randomly every hour (next mix in ${autoMixCountdownLabel}). Click to stop.`
                    : 'Auto 1h Mix: automatically switch to a random cool Edition or Theme + Background combo every 1 hour'
                }
              >
                <Timer size={14} className={autoHourlyMix ? 'animate-spin [animation-duration:12s] text-emerald-500' : ''} />
                <span>{autoHourlyMix ? `Auto 1h (${autoMixCountdownLabel})` : 'Auto 1h Mix'}</span>
                {autoHourlyMix && (
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                )}
              </button>

              {/* Interactive Touch & Hover FX Toggle */}
              <button
                data-testid="interactive-bg-btn"
                onClick={() => setInteractiveBg(!interactiveBg)}
                title={interactiveBg ? 'Disable hover parallax and click ripples on the clock stage' : 'Enable hover parallax and click ripples on the clock stage'}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all border cursor-pointer ${
                  interactiveBg
                    ? 'bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-400/50 shadow-xs'
                    : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
                }`}
              >
                <MousePointerClick size={14} className={interactiveBg ? 'text-sky-500' : ''} />
                <span>Touch FX</span>
                {interactiveBg && (
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-pulse" />
                )}
              </button>

              {/* Keep Screen On Toggle */}
              <button
                onClick={() => setKeepScreenOn(!keepScreenOn)}
                className={`px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                  keepScreenOn
                    ? 'bg-amber-500/15 border-amber-500/50 text-amber-500 dark:text-amber-400 shadow-xs'
                    : 'border-slate-200 dark:border-slate-800 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
                title={
                  keepScreenOn
                    ? wakeLockActive
                      ? 'Keep Screen On: Active (Display will stay awake)'
                      : 'Keep Screen On: Active (Sleep prevention active)'
                    : isWakeLockSupported
                      ? 'Keep Screen On: Inactive (Click to prevent display sleep)'
                      : 'Keep Screen On: Inactive (Click to activate fallback keep awake)'
                }
              >
                <Sun size={14} className={keepScreenOn ? 'animate-pulse text-amber-500' : ''} />
                <span className="hidden sm:inline">Keep Awake</span>
                {keepScreenOn && (
                  <span className={`w-1.5 h-1.5 rounded-full ${wakeLockActive ? 'bg-amber-500' : 'bg-amber-400/80'}`} />
                )}
              </button>

              {/* Fullscreen Button */}
              <button
                onClick={toggleFullscreen}
                className="px-3.5 py-1.5 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-sm"
              >
                {isFullscreen ? <Minimize size={14} /> : <Maximize size={14} />}
                <span>{isFullscreen ? 'Exit' : 'Fullscreen'}</span>
              </button>
            </div>
          </div>

          {/* Mode Specific Options Bar */}
          {['digital', 'flip', 'sandclock', 'stacked', 'radial', 'words', 'calendar', 'analog'].includes(mode) ? (
            <div className="flex flex-wrap items-center justify-between gap-3 px-2">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
                <button
                  onClick={() => setIs24Hour(!is24Hour)}
                  className={`px-3 py-1.5 rounded-xl border transition-colors cursor-pointer ${
                    is24Hour
                      ? 'bg-brand-50 dark:bg-brand-950/60 border-brand-500 text-brand-600 dark:text-brand-300'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                  }`}
                >
                  24-Hour
                </button>

                <button
                  onClick={() => setShowSeconds(!showSeconds)}
                  className={`px-3 py-1.5 rounded-xl border transition-colors cursor-pointer ${
                    showSeconds
                      ? 'bg-brand-50 dark:bg-brand-950/60 border-brand-500 text-brand-600 dark:text-brand-300'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                  }`}
                >
                  Seconds
                </button>

                <button
                  onClick={() => setShowDate(!showDate)}
                  className={`px-3 py-1.5 rounded-xl border transition-colors cursor-pointer ${
                    showDate
                      ? 'bg-brand-50 dark:bg-brand-950/60 border-brand-500 text-brand-600 dark:text-brand-300'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                  }`}
                >
                  Date
                </button>

                <button
                  onClick={() => setShowProgressBar(!showProgressBar)}
                  className={`px-3 py-1.5 rounded-xl border transition-colors cursor-pointer ${
                    showProgressBar
                      ? 'bg-brand-50 dark:bg-brand-950/60 border-brand-500 text-brand-600 dark:text-brand-300'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                  }`}
                  title="Toggle animated 60-second progress line"
                >
                  60s Bar
                </button>

                <button
                  onClick={() => setAmbientGlow(!ambientGlow)}
                  className={`px-3 py-1.5 rounded-xl border transition-colors cursor-pointer ${
                    ambientGlow
                      ? 'bg-brand-50 dark:bg-brand-950/60 border-brand-500 text-brand-600 dark:text-brand-300'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                  }`}
                  title="Toggle ambient breathing aura glow"
                >
                  Aura Glow
                </button>

                {(mode === 'digital' || mode === 'flip') && (
                  <button
                    type="button"
                    data-testid="sandclock-companion-btn"
                    onClick={() => setSandclockCompanion((prev) => !prev)}
                    aria-pressed={sandclockCompanion}
                    className={`px-3 py-1.5 rounded-xl border transition-colors cursor-pointer flex items-center gap-1.5 ${
                      sandclockCompanion
                        ? 'bg-amber-500/15 border-amber-500/60 text-amber-600 dark:text-amber-300 shadow-xs'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                    }`}
                    title="Show or hide an animated realistic sandclock beside the clock"
                  >
                    <Hourglass size={13} />
                    <span>+ Sandclock</span>
                  </button>
                )}

                {/* Dynamic Animation FX Selector */}
                <div className="flex flex-wrap items-center gap-1.5 max-w-full">
                  <select
                    value={animationFx}
                    onChange={(e) => setAnimationFx(e.target.value as AnimationFx)}
                    className="px-2.5 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300 focus:outline-none cursor-pointer max-w-full"
                    title="Dynamic background & glow animation style"
                  >
                    {CLOCK_ANIMATION_FX_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>

                  <select
                    data-testid="bg-fx-select"
                    value={bgFx}
                    onChange={(e) => handleSelectBgFx(e.target.value as BackgroundFx)}
                    className="px-2.5 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300 focus:outline-none cursor-pointer max-w-full"
                    title="Animated background scene behind the clock canvas"
                  >
                {CLOCK_BG_FX_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Editable Work Tag Badge */}
          <div className="flex items-center gap-1.5">
            {isEditingTag ? (
              <div className="flex items-center gap-1">
                <input
                  type="text"
                  value={customTag}
                  onChange={(e) => setCustomTag(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && setIsEditingTag(false)}
                  autoFocus
                  className="px-3 py-1 text-xs rounded-xl bg-white dark:bg-slate-900 border border-brand-500 text-slate-900 dark:text-white focus:outline-none"
                />
                <button
                  onClick={() => setIsEditingTag(false)}
                  className="p-1 rounded-lg bg-brand-600 text-white hover:bg-brand-700 cursor-pointer"
                >
                  <Check size={14} />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setIsEditingTag(true)}
                className="px-3 py-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:border-brand-500/50 transition-colors cursor-pointer flex items-center gap-1.5"
                title="Click to edit focus status label"
              >
                <span>{customTag}</span>
                <Edit2 size={11} className="text-slate-400" />
              </button>
            )}
          </div>
        </div>
      ) : mode === 'pomodoro' ? (
        <div className="flex items-center gap-2 px-2">
          <button
            onClick={() => {
              setPomoDuration(25 * 60);
              setPomoTargetDuration(25 * 60);
              setPomoTimeLeft(25 * 60);
              setPomoMode('work');
              setPomoIsRunning(false);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              pomoDuration === 25 * 60 && pomoMode === 'work'
                ? 'bg-brand-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
            }`}
          >
            25m Standard Focus
          </button>
          <button
            onClick={() => {
              setPomoDuration(50 * 60);
              setPomoTargetDuration(50 * 60);
              setPomoTimeLeft(50 * 60);
              setPomoMode('work');
              setPomoIsRunning(false);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              pomoDuration === 50 * 60 && pomoMode === 'work'
                ? 'bg-brand-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
            }`}
          >
            50m Deep Work
          </button>
          <button
            onClick={() => {
              setPomoMode('break');
              setPomoTargetDuration(5 * 60);
              setPomoTimeLeft(5 * 60);
              setPomoIsRunning(false);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              pomoMode === 'break' && pomoTargetDuration === 5 * 60
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
            }`}
          >
            5m Short Break
          </button>
          <button
            onClick={() => {
              setPomoMode('break');
              setPomoTargetDuration(15 * 60);
              setPomoTimeLeft(15 * 60);
              setPomoIsRunning(false);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              pomoMode === 'break' && pomoTargetDuration === 15 * 60
                ? 'bg-teal-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
            }`}
          >
            15m Long Break
          </button>
        </div>
      ) : null}

      {/* Games, Cinema, TV & Anime Edition Studio Bar (Available across ALL 9 clock modes) */}
      <div
        data-testid="cinema-edition-bar"
        className="p-3 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800/80 backdrop-blur-xl shadow-xs flex flex-col gap-2.5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5 shrink-0">
              <Film size={13} className="text-brand-500" />
              Games, Cinema, TV &amp; Anime Edition
            </span>
            <span className="hidden md:inline-block text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate border-l border-slate-200 dark:border-slate-700 pl-2">
              {activeEditionMeta.tagline}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0 ml-auto">
            {clockEdition !== 'classic' && (
              <span className="px-2 py-0.5 rounded-lg text-[10px] font-mono font-extrabold uppercase tracking-wider bg-brand-500/15 text-brand-600 dark:text-brand-300 border border-brand-500/30">
                {activeEditionMeta.shortTag}
              </span>
            )}
            <button
              onClick={handleEditionDailyMix}
              className="px-2.5 py-1.5 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 border border-slate-700/60 text-white text-[11px] font-bold flex items-center gap-1.5 transition-all cursor-pointer active:scale-95 whitespace-nowrap shadow-xs"
              title="Shuffle a game, TV show, movie, or anime edition across all 9 clock modes"
            >
              <Shuffle size={12} />
              <span>Cinema Mix</span>
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          data-testid="cinema-edition-categories"
          className="flex items-center gap-1.5 overflow-x-auto sm:overflow-visible sm:flex-wrap no-scrollbar"
        >
          {(
            [
              { id: 'all', label: 'All', count: selectableEditions.length },
              { id: 'games', label: 'Games', count: selectableEditions.filter((e) => e.category === 'games').length },
              { id: 'anime', label: 'Anime', count: selectableEditions.filter((e) => e.category === 'anime').length },
              { id: 'tv', label: 'TV & Animation', count: selectableEditions.filter((e) => e.category === 'tv').length },
              { id: 'movies', label: 'Movies', count: selectableEditions.filter((e) => e.category === 'movies').length },
            ] as { id: ClockEditionCategory; label: string; count: number }[]
          ).map((cat) => {
            const active = editionCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setEditionCategory(cat.id)}
                data-edition-category={cat.id}
                className={`px-2 py-0.5 rounded-lg text-[10px] font-extrabold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap shrink-0 border ${
                  active
                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-slate-900 dark:border-white shadow-xs'
                    : 'bg-slate-100/70 dark:bg-slate-800/70 border-slate-200/70 dark:border-slate-700/70 text-slate-600 dark:text-slate-400 hover:bg-slate-200/70 dark:hover:bg-slate-700'
                }`}
              >
                {cat.label} ({cat.count})
              </button>
            );
          })}
        </div>

        {/* OFF + Selectable TV, Movie & Anime Editions */}
        <div className="flex items-center gap-1.5 overflow-x-auto sm:overflow-visible sm:flex-wrap no-scrollbar pb-0.5 sm:pb-0">
          <button
            onClick={handleEditionOff}
            title="Turn off Cinema, TV & Anime Edition and return to your plain color theme"
            data-testid="cinema-edition-off"
            aria-pressed={clockEdition === 'classic'}
            className={`px-2.5 py-1.5 rounded-xl text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap shrink-0 border ${
              clockEdition === 'classic'
                ? 'bg-rose-600 text-white border-rose-500 shadow-sm shadow-rose-500/25'
                : 'bg-slate-100/90 dark:bg-slate-800/90 border-slate-200/80 dark:border-slate-700/80 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 hover:border-rose-400/60'
            }`}
          >
            <Power size={13} />
            <span>Off</span>
          </button>
          <span className="w-px h-5 bg-slate-200 dark:bg-slate-700 shrink-0 mx-0.5" />
          {filteredEditions.map((ed) => {
            const isActive = clockEdition === ed.id;
            return (
              <button
                key={ed.id}
                onClick={() => handleSelectEdition(ed.id)}
                title={`${ed.label} - ${ed.tagline}`}
                data-clock-edition={ed.id}
                className={`px-2.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap shrink-0 border ${
                  isActive
                    ? 'bg-brand-600 text-white border-brand-500 shadow-sm shadow-brand-500/25'
                    : 'bg-slate-100/90 dark:bg-slate-800/90 border-slate-200/80 dark:border-slate-700/80 text-slate-700 dark:text-slate-300 hover:bg-slate-200/80 dark:hover:bg-slate-700'
                }`}
              >
                <CinemaEditionGlyph edition={ed.id} />
                <span>{ed.label}</span>
              </button>
            );
          })}
        </div>

        {/* Quick Animated Background Strip for Digital, Stacked, Word, Desk, Flip, Pomodoro & Stopwatch modes */}
        {mode !== 'analog' && mode !== 'radial' && (
          <div className="flex items-center gap-1.5 pt-2 border-t border-slate-200/70 dark:border-slate-800/70 overflow-x-auto sm:overflow-visible sm:flex-wrap no-scrollbar pb-0.5 sm:pb-0">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500 mr-1 shrink-0">
              Animated Bg
            </span>
            {CLOCK_BG_FX_OPTIONS.map((bg) => {
              const isActive = bgFx === bg.id;
              return (
                <button
                  key={bg.id}
                  onClick={() => handleSelectBgFx(bg.id)}
                  title={bg.tagline}
                  data-bg-fx={bg.id}
                  className={`px-2 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 border ${
                    isActive
                      ? 'bg-brand-600 text-white border-brand-500 shadow-xs'
                      : 'bg-slate-100/80 dark:bg-slate-800/80 border-slate-200/70 dark:border-slate-700/70 text-slate-600 dark:text-slate-300 hover:bg-slate-200/80 dark:hover:bg-slate-700'
                  }`}
                >
                  {bg.shortLabel}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Radial Gauge Studio Bar (shown only when mode === 'radial') */}
      {mode === 'radial' && (
        <div
          data-testid="radial-style-bar"
          className="p-3 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800/80 backdrop-blur-xl shadow-xs flex flex-col gap-2.5"
        >
          {/* Header Row: Title & Active Radial Style Tagline + Sweep/Tick, Ring Stats & Mix Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5 shrink-0">
                <Compass size={13} className="text-brand-500" />
                Radial Style
              </span>
              <span className="hidden md:inline-block text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate border-l border-slate-200 dark:border-slate-700 pl-2">
                {activeRadialMeta.tagline}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0 ml-auto">
              <div
                className="flex p-0.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px] font-bold"
                title="Ring & kinetic motion: smooth 60fps fluid sweep or 1Hz quartz tick"
              >
                <button
                  onClick={() => setRadialMotion('sweep')}
                  className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                    radialMotion === 'sweep'
                      ? 'bg-white dark:bg-slate-700 shadow-xs text-brand-600 dark:text-brand-300'
                      : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
                  }`}
                >
                  Sweep
                </button>
                <button
                  onClick={() => setRadialMotion('tick')}
                  className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                    radialMotion === 'tick'
                      ? 'bg-white dark:bg-slate-700 shadow-xs text-brand-600 dark:text-brand-300'
                      : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
                  }`}
                >
                  Tick
                </button>
              </div>

              <button
                onClick={() => setShowRadialTelemetry(!showRadialTelemetry)}
                className={`px-2.5 py-1.5 rounded-xl border text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  showRadialTelemetry
                    ? 'bg-brand-50 dark:bg-brand-950/60 border-brand-500 text-brand-600 dark:text-brand-300'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                }`}
                title="Show or hide Hour/Min/Sec ring progress telemetry badges below the gauge"
              >
                Ring Stats
              </button>

              <button
                onClick={handleRadialDailyMix}
                className="px-2.5 py-1.5 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 border border-slate-700/60 text-white text-[11px] font-bold flex items-center gap-1.5 transition-all cursor-pointer active:scale-95 whitespace-nowrap shadow-xs"
                title="Shuffle a fresh radial style, color theme, and animated background combo"
              >
                <Shuffle size={12} />
                <span>Daily Mix</span>
              </button>
            </div>
          </div>

          {/* Radial Gauge Category Filter Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto sm:overflow-visible sm:flex-wrap no-scrollbar">
            {(
              [
                { id: 'all', label: 'All', count: RADIAL_STYLES.length },
                { id: 'Cinema', label: 'Cinema & Anime', count: RADIAL_STYLES.filter((s) => s.category === 'Cinema').length },
                { id: 'Cosmic', label: 'Cosmic', count: RADIAL_STYLES.filter((s) => s.category === 'Cosmic').length },
                { id: 'Technical', label: 'Technical', count: RADIAL_STYLES.filter((s) => s.category === 'Technical').length },
                { id: 'Modern', label: 'Modern', count: RADIAL_STYLES.filter((s) => s.category === 'Modern').length },
                { id: 'Classic', label: 'Classic', count: RADIAL_STYLES.filter((s) => s.category === 'Classic').length },
              ] as { id: 'all' | RadialStyleMeta['category']; label: string; count: number }[]
            ).map((cat) => {
              const active = radialCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setRadialCategory(cat.id)}
                  data-radial-category={cat.id}
                  className={`px-2 py-0.5 rounded-lg text-[10px] font-extrabold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap shrink-0 border ${
                    active
                      ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-slate-900 dark:border-white shadow-xs'
                      : 'bg-slate-100/70 dark:bg-slate-800/70 border-slate-200/70 dark:border-slate-700/70 text-slate-600 dark:text-slate-400 hover:bg-slate-200/70 dark:hover:bg-slate-700'
                  }`}
                >
                  {cat.label} ({cat.count})
                </button>
              );
            })}
          </div>

          {/* Selectable Radial Gauge Styles */}
          <div className="flex items-center gap-1.5 overflow-x-auto sm:overflow-visible sm:flex-wrap no-scrollbar pb-0.5 sm:pb-0">
            {filteredRadialStyles.map((st) => {
              const isActive = radialStyle === st.id;
              return (
                <button
                  key={st.id}
                  onClick={() => setRadialStyle(st.id)}
                  title={`${st.label} - ${st.tagline}`}
                  data-radial-style={st.id}
                  className={`px-2.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap shrink-0 border ${
                    isActive
                      ? 'bg-brand-600 text-white border-brand-500 shadow-sm shadow-brand-500/25'
                      : 'bg-slate-100/90 dark:bg-slate-800/90 border-slate-200/80 dark:border-slate-700/80 text-slate-700 dark:text-slate-300 hover:bg-slate-200/80 dark:hover:bg-slate-700'
                  }`}
                >
                  <RadialStyleGlyph styleId={st.id} />
                  <span>{st.label}</span>
                </button>
              );
            })}
          </div>

          {/* Animated Canvas Background Presets */}
          <div className="flex items-center gap-1.5 pt-2 border-t border-slate-200/70 dark:border-slate-800/70 overflow-x-auto sm:overflow-visible sm:flex-wrap no-scrollbar pb-0.5 sm:pb-0">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500 mr-1 shrink-0">
              Animated Bg
            </span>
            {CLOCK_BG_FX_OPTIONS.map((bg) => {
              const isActive = bgFx === bg.id;
              return (
                <button
                  key={bg.id}
                  onClick={() => handleSelectBgFx(bg.id)}
                  title={bg.tagline}
                  data-bg-fx={bg.id}
                  className={`px-2 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 border ${
                    isActive
                      ? 'bg-brand-600 text-white border-brand-500 shadow-xs'
                      : 'bg-slate-100/80 dark:bg-slate-800/80 border-slate-200/70 dark:border-slate-700/70 text-slate-600 dark:text-slate-300 hover:bg-slate-200/80 dark:hover:bg-slate-700'
                  }`}
                >
                  {bg.shortLabel}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Sandclock Studio Bar (shown when mode === 'sandclock') */}
      {mode === 'sandclock' && (
        <div
          data-testid="sandclock-studio-bar"
          className="p-3 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800/80 backdrop-blur-xl shadow-xs flex flex-col gap-2.5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5 shrink-0">
                <Hourglass size={13} className="text-amber-500" />
                Sandclock Studio
              </span>
              <span className="hidden lg:inline-block text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate border-l border-slate-200 dark:border-slate-700 pl-2">
                {SANDCLOCK_FINISHES.find((f) => f.id === sandclockFinish)?.tagline}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 ml-auto">
              {/* Paired Readout Mode Beside Sandclock */}
              <div
                className="flex p-0.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px] font-bold"
                title="Clock readout displayed beside the realistic hourglass"
              >
                <button
                  type="button"
                  data-testid="sandclock-readout-digital"
                  onClick={() => setSandclockReadout('digital')}
                  className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                    sandclockReadout === 'digital'
                      ? 'bg-white dark:bg-slate-700 shadow-xs text-brand-600 dark:text-brand-300'
                      : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
                  }`}
                >
                  Digital
                </button>
                <button
                  type="button"
                  data-testid="sandclock-readout-flip"
                  onClick={() => setSandclockReadout('flip')}
                  className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                    sandclockReadout === 'flip'
                      ? 'bg-white dark:bg-slate-700 shadow-xs text-brand-600 dark:text-brand-300'
                      : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
                  }`}
                >
                  Flip Clock
                </button>
                <button
                  type="button"
                  data-testid="sandclock-readout-minimal"
                  onClick={() => setSandclockReadout('minimal')}
                  className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                    sandclockReadout === 'minimal'
                      ? 'bg-white dark:bg-slate-700 shadow-xs text-brand-600 dark:text-brand-300'
                      : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
                  }`}
                >
                  Glass Only
                </button>
              </div>

              {/* Cycle Timing Mode */}
              <div
                className="flex p-0.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px] font-bold"
                title="Choose real-time clock sync or standalone hourglass countdown"
              >
                <button
                  type="button"
                  data-testid="sandclock-mode-minute"
                  onClick={() => {
                    setSandclockRunMode('minute');
                    setSandclockRunning(false);
                  }}
                  className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                    sandclockRunMode === 'minute'
                      ? 'bg-white dark:bg-slate-700 shadow-xs text-amber-600 dark:text-amber-300'
                      : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
                  }`}
                >
                  1m Clock
                </button>
                <button
                  type="button"
                  data-testid="sandclock-mode-hour"
                  onClick={() => {
                    setSandclockRunMode('hour');
                    setSandclockRunning(false);
                  }}
                  className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                    sandclockRunMode === 'hour'
                      ? 'bg-white dark:bg-slate-700 shadow-xs text-amber-600 dark:text-amber-300'
                      : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
                  }`}
                >
                  1h Cycle
                </button>
                <button
                  type="button"
                  data-testid="sandclock-mode-timer"
                  onClick={() => setSandclockRunMode('timer')}
                  className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                    sandclockRunMode === 'timer'
                      ? 'bg-white dark:bg-slate-700 shadow-xs text-amber-600 dark:text-amber-300'
                      : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
                  }`}
                >
                  Sand Timer
                </button>
              </div>

              <button
                type="button"
                data-testid="sandclock-flip-btn"
                onClick={handleFlipSandclock}
                className="px-2.5 py-1.5 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 border border-slate-700/60 text-white text-[11px] font-bold flex items-center gap-1.5 transition-all cursor-pointer active:scale-95 whitespace-nowrap shadow-xs"
                title="Physically invert the hourglass 180 degrees"
              >
                <RotateCw size={12} />
                <span>Turn Over</span>
              </button>
            </div>
          </div>

          {/* Finishes + Timer Durations */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-slate-200/70 dark:border-slate-800/70">
            <div className="flex items-center gap-1.5 overflow-x-auto sm:overflow-visible sm:flex-wrap no-scrollbar pb-0.5 sm:pb-0">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500 mr-1 shrink-0">
                Finish
              </span>
              {SANDCLOCK_FINISHES.map((fin) => {
                const isActive = sandclockFinish === fin.id;
                return (
                  <button
                    key={fin.id}
                    type="button"
                    data-sandclock-finish-btn={fin.id}
                    onClick={() => setSandclockFinish(fin.id)}
                    title={fin.tagline}
                    className={`px-2.5 py-1 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap shrink-0 border ${
                      isActive
                        ? 'bg-brand-600 text-white border-brand-500 shadow-sm shadow-brand-500/25'
                        : 'bg-slate-100/90 dark:bg-slate-800/90 border-slate-200/80 dark:border-slate-700/80 text-slate-700 dark:text-slate-300 hover:bg-slate-200/80 dark:hover:bg-slate-700'
                    }`}
                  >
                    <span className={`w-2.5 h-2.5 rounded-full shrink-0 border border-white/40 ${fin.swatchClass}`} />
                    <span>{fin.name}</span>
                  </button>
                );
              })}
            </div>

            {sandclockRunMode === 'timer' && (
              <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500 mr-1 shrink-0">
                  Duration
                </span>
                {[
                  { label: '1m', sec: 60 },
                  { label: '3m', sec: 180 },
                  { label: '5m', sec: 300 },
                  { label: '10m', sec: 600 },
                  { label: '15m', sec: 900 },
                  { label: '25m', sec: 1500 },
                  { label: '60m', sec: 3600 },
                ].map((preset) => (
                  <button
                    key={preset.sec}
                    type="button"
                    onClick={() => handleSelectSandclockDuration(preset.sec)}
                    className={`px-2 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 border ${
                      sandclockDurationSec === preset.sec
                        ? 'bg-amber-500 text-white border-amber-400 shadow-xs'
                        : 'bg-slate-100/80 dark:bg-slate-800/80 border-slate-200/70 dark:border-slate-700/70 text-slate-600 dark:text-slate-300 hover:bg-slate-200/80 dark:hover:bg-slate-700'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Analog Dial Style Studio Bar (shown only when mode === 'analog') */}
      {mode === 'analog' && (
        <div
          data-testid="analog-style-bar"
          className="p-3 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800/80 backdrop-blur-xl shadow-xs flex flex-col gap-2.5"
        >
          {/* Header Row: Title & Active Horological Tagline + Movement & Mix Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5 shrink-0">
                <Watch size={13} className="text-brand-500" />
                Dial Style
              </span>
              <span className="hidden md:inline-block text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate border-l border-slate-200 dark:border-slate-700 pl-2">
                {activeAnalogMeta.tagline}
              </span>
            </div>

            {/* Movement Mode, Sub-Readout & Daily Shuffle */}
            <div className="flex flex-wrap items-center gap-2 shrink-0 ml-auto">
              <div
                className="flex p-0.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px] font-bold"
                title="Second hand movement: smooth 60fps mechanical sweep or 1Hz quartz tick"
              >
                <button
                  onClick={() => setAnalogMotion('sweep')}
                  className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                    analogMotion === 'sweep'
                      ? 'bg-white dark:bg-slate-700 shadow-xs text-brand-600 dark:text-brand-300'
                      : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
                  }`}
                >
                  Sweep
                </button>
                <button
                  onClick={() => setAnalogMotion('tick')}
                  className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                    analogMotion === 'tick'
                      ? 'bg-white dark:bg-slate-700 shadow-xs text-brand-600 dark:text-brand-300'
                      : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
                  }`}
                >
                  Tick
                </button>
              </div>

              <button
                onClick={() => setShowAnalogSubDigital(!showAnalogSubDigital)}
                className={`px-2.5 py-1.5 rounded-xl border text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  showAnalogSubDigital
                    ? 'bg-brand-50 dark:bg-brand-950/60 border-brand-500 text-brand-600 dark:text-brand-300'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                }`}
                title="Show or hide digital readout underneath the analog dial"
              >
                Sub-Digital
              </button>

              <button
                onClick={handleDailyMix}
                className="px-2.5 py-1.5 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 border border-slate-700/60 text-white text-[11px] font-bold flex items-center gap-1.5 transition-all cursor-pointer active:scale-95 whitespace-nowrap shadow-xs"
                title="Shuffle a fresh analog dial style and color theme combo"
              >
                <Shuffle size={12} />
                <span>Daily Mix</span>
              </button>
            </div>
          </div>

          {/* Analog Dial Category Filter Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto sm:overflow-visible sm:flex-wrap no-scrollbar">
            {(
              [
                { id: 'all', label: 'All', count: ANALOG_STYLES.length },
                { id: 'Cinema', label: 'Cinema & Anime', count: ANALOG_STYLES.filter((s) => s.category === 'Cinema').length },
                { id: 'Classic', label: 'Classic', count: ANALOG_STYLES.filter((s) => s.category === 'Classic').length },
                { id: 'Modern', label: 'Modern', count: ANALOG_STYLES.filter((s) => s.category === 'Modern').length },
                { id: 'Sport', label: 'Sport', count: ANALOG_STYLES.filter((s) => s.category === 'Sport').length },
                { id: 'Technical', label: 'Technical', count: ANALOG_STYLES.filter((s) => s.category === 'Technical').length },
              ] as { id: 'all' | AnalogStyleMeta['category']; label: string; count: number }[]
            ).map((cat) => {
              const active = analogCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setAnalogCategory(cat.id)}
                  data-analog-category={cat.id}
                  className={`px-2 py-0.5 rounded-lg text-[10px] font-extrabold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap shrink-0 border ${
                    active
                      ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-slate-900 dark:border-white shadow-xs'
                      : 'bg-slate-100/70 dark:bg-slate-800/70 border-slate-200/70 dark:border-slate-700/70 text-slate-600 dark:text-slate-400 hover:bg-slate-200/70 dark:hover:bg-slate-700'
                  }`}
                >
                  {cat.label} ({cat.count})
                </button>
              );
            })}
          </div>

          {/* Selectable Analog Watch Faces */}
          <div className="flex items-center gap-1.5 overflow-x-auto sm:overflow-visible sm:flex-wrap no-scrollbar pb-0.5 sm:pb-0">
            {filteredAnalogStyles.map((st) => {
              const isActive = analogStyle === st.id;
              return (
                <button
                  key={st.id}
                  onClick={() => setAnalogStyle(st.id)}
                  title={`${st.label} - ${st.tagline}`}
                  data-analog-style={st.id}
                  className={`px-2.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap shrink-0 border ${
                    isActive
                      ? 'bg-brand-600 text-white border-brand-500 shadow-sm shadow-brand-500/25'
                      : 'bg-slate-100/90 dark:bg-slate-800/90 border-slate-200/80 dark:border-slate-700/80 text-slate-700 dark:text-slate-300 hover:bg-slate-200/80 dark:hover:bg-slate-700'
                  }`}
                >
                  <AnalogStyleGlyph styleId={st.id} />
                  <span>{st.label}</span>
                </button>
              );
            })}
          </div>

          {/* Animated Canvas Background Presets */}
          <div className="flex items-center gap-1.5 pt-2 border-t border-slate-200/70 dark:border-slate-800/70 overflow-x-auto sm:overflow-visible sm:flex-wrap no-scrollbar pb-0.5 sm:pb-0">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500 mr-1 shrink-0">
              Animated Bg
            </span>
            {CLOCK_BG_FX_OPTIONS.map((bg) => {
              const isActive = bgFx === bg.id;
              return (
                <button
                  key={bg.id}
                  onClick={() => handleSelectBgFx(bg.id)}
                  title={bg.tagline}
                  data-bg-fx={bg.id}
                  className={`px-2 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 border ${
                    isActive
                      ? 'bg-brand-600 text-white border-brand-500 shadow-xs'
                      : 'bg-slate-100/80 dark:bg-slate-800/80 border-slate-200/70 dark:border-slate-700/70 text-slate-600 dark:text-slate-300 hover:bg-slate-200/80 dark:hover:bg-slate-700'
                  }`}
                >
                  {bg.shortLabel}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Aesthetic Theme Swatches (Collapsible Section) */}
      <div className="p-4 rounded-3xl bg-white/70 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800/80 backdrop-blur-xl transition-all duration-300">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <button
            onClick={() => setIsThemesCollapsed(!isThemesCollapsed)}
            className="flex items-center gap-2 group text-left cursor-pointer"
            title={isThemesCollapsed ? 'Click to expand themes gallery' : 'Click to collapse themes'}
          >
            <div className="p-1.5 rounded-xl bg-amber-500/10 text-amber-500 group-hover:bg-amber-500/20 transition-colors">
              <Sparkles size={14} />
            </div>
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                Style Themes ({themes.length} Aesthetics)
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium hidden sm:inline">
                {isThemesCollapsed ? 'Click to expand styles & animations' : 'Curated aesthetics & dynamic animations'}
              </span>
            </div>
          </button>

          <div className="flex items-center gap-2">
            {/* Random Theme + Background Mix Button */}
            <button
              onClick={() => handleCoolMixNow(true)}
              data-testid="theme-random-mix-btn"
              className="px-2.5 py-1 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 border border-slate-700/60 text-white text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer active:scale-95 shadow-xs"
              title="Pick a random Aesthetic Theme, Animated Background, and Dynamic Animation combo"
            >
              <Shuffle size={12} />
              <span>Mix Theme</span>
            </button>

            {/* Active Theme Summary Pill */}
            {(() => {
              const activeObj = themes.find(t => t.id === theme) || themes[0];
              return (
                <button
                  onClick={() => setIsThemesCollapsed(!isThemesCollapsed)}
                  className="flex items-center gap-2 px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 transition-colors cursor-pointer"
                  title={isThemesCollapsed ? 'Click to open theme gallery' : 'Click to collapse theme gallery'}
                >
                  <span className={`w-2.5 h-2.5 rounded-full shrink-0 shadow-xs ${activeObj.color}`} />
                  <span className="font-mono text-[11px] truncate max-w-[130px] sm:max-w-[190px]">
                    {activeObj.label}
                  </span>
                </button>
              );
            })()}

            {/* Collapse / Expand Toggle Button */}
            <button
              onClick={() => setIsThemesCollapsed(!isThemesCollapsed)}
              className="px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1 transition-colors cursor-pointer"
              title={isThemesCollapsed ? 'Expand themes gallery' : 'Collapse themes gallery'}
            >
              <span>{isThemesCollapsed ? 'Expand' : 'Collapse'}</span>
              {isThemesCollapsed ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
            </button>
          </div>
        </div>

        {/* Expandable Content Body */}
        {!isThemesCollapsed && (
          <div className="mt-4 pt-3 border-t border-slate-200/60 dark:border-slate-800/60 space-y-3">
            {/* Category Filter Tabs */}
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex p-0.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold overflow-x-auto no-scrollbar">
                {[
                  { id: 'all' as ThemeCategory, label: 'All' },
                  { id: 'animated' as ThemeCategory, label: 'Dynamic & Animated' },
                  { id: 'interactive' as ThemeCategory, label: 'Interactive Touch' },
                  { id: 'cyber' as ThemeCategory, label: 'Neon & Cyber' },
                  { id: 'space' as ThemeCategory, label: 'Aurora & Space' },
                  { id: 'warm' as ThemeCategory, label: 'Warm & Sunset' },
                  { id: 'minimal' as ThemeCategory, label: 'Minimal & Studio' },
                ].map(cat => {
                  const count = cat.id === 'all' ? themes.length : themes.filter(t => t.category === cat.id).length;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setThemeCategory(cat.id)}
                      className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer whitespace-nowrap text-xs ${
                        themeCategory === cat.id
                          ? 'bg-white dark:bg-slate-700 text-brand-600 dark:text-brand-300 shadow-xs font-bold'
                          : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
                      }`}
                    >
                      {cat.label} ({count})
                    </button>
                  );
                })}
              </div>

              <span className="text-[11px] font-mono text-slate-500 hidden md:inline">
                Showing {filteredThemes.length} of {themes.length} styles
              </span>
            </div>

            {/* Swatches Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-2 max-h-[380px] overflow-y-auto pr-1">
              {filteredThemes.map(t => (
                <button
                  key={t.id}
                  onClick={() => handleSelectTheme(t.id)}
                  className={`px-3 py-2 rounded-2xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer truncate ${
                    theme === t.id
                      ? 'bg-brand-600 text-white shadow-md shadow-brand-500/25 scale-[1.02] ring-2 ring-brand-400/40'
                      : 'bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
                  }`}
                >
                  <span className={`w-3 h-3 rounded-full shrink-0 shadow-xs ${t.color}`} />
                  <span className="truncate">{t.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
        </>
      )}

      {/* Main Clock Canvas Display */}
      <div
        ref={containerRef}
        data-testid="clock-stage"
        data-interactive-bg={interactiveBg ? 'true' : 'false'}
        data-ambient-style={ambientStyleId}
        data-distraction-free={distractionFree ? 'true' : 'false'}
        onPointerMove={handleStagePointerMove}
        onPointerDown={wakeStageControls}
        onPointerLeave={handleStagePointerLeave}
        onFocusCapture={wakeStageControls}
        onClick={handleStageClick}
        className={`${themeConfig.bg} ${themeConfig.border} border flex flex-col items-center justify-center text-center shadow-2xl transition-[background-color,border-color,box-shadow,color] duration-[650ms] ease-out select-none ${
          isFullscreen
            ? 'fixed inset-0 z-[100] !mt-0 rounded-none h-screen h-[100dvh] min-h-0 w-screen w-full border-none px-4 sm:px-8 md:px-12 pt-16 sm:pt-20 pb-6 sm:pb-10 overflow-y-auto overflow-x-hidden no-scrollbar'
            : 'relative rounded-3xl pt-16 pb-10 px-5 sm:px-14 sm:py-16 min-h-[480px] overflow-hidden'
        }`}
      >
        {isAmbientPresetActive ? (
          <>
            <AmbientBackdropLayer
              styleConfig={activeAmbientStyle}
              effectsEnabled={effectsEnabled}
            />
            <AmbientCanvasLayer
              styleConfig={activeAmbientStyle}
              intensity={effectIntensity}
              effectsEnabled={effectsEnabled}
            />
          </>
        ) : (
          <>
            {/* Glow backdrop layer with dynamic animations */}
            <div
              className={`absolute inset-0 ${themeConfig.glow} ${getAnimationGlowClass()} pointer-events-none transition-all duration-700`}
            />

            {/* Animated Ambient Background Layer */}
            <ClockBackgroundLayer
              bgFx={effectsEnabled ? bgFx : 'none'}
              themeConfig={themeConfig}
              interactive={interactiveBg}
            />
          </>
        )}

        {/* Interactive Cursor Spotlight & Magnetic Dot Grid Overlay */}
        {interactiveBg && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden z-[2]">
            <div
              className="absolute inset-0 transition-opacity duration-300"
              style={{
                opacity: 'calc(var(--clock-hover, 0) * 0.85)',
                background: `radial-gradient(360px circle at var(--clock-mx, 50%) var(--clock-my, 50%), ${themeConfig.handSec}33 0%, ${themeConfig.handMin}18 35%, transparent 72%)`,
              }}
            />
            <div
              className="absolute inset-0 clock-reactive-dotgrid transition-opacity duration-300"
              style={{
                opacity: 'var(--clock-hover, 0)',
                filter: themeConfig.isLight ? 'invert(1)' : undefined,
              }}
            />
          </div>
        )}

        {/* Click / Tap Kinetic Ripple & Radial Spark Burst Overlay */}
        {interactiveBg && stageBursts.length > 0 && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden z-[6]">
            {stageBursts.map(burst => (
              <div
                key={burst.id}
                data-testid="clock-touch-burst"
                className="absolute inset-0 pointer-events-none"
              >
                <div
                  className="clock-touch-ripple absolute rounded-full border-2"
                  style={{
                    left: `${burst.x}%`,
                    top: `${burst.y}%`,
                    width: '180px',
                    height: '180px',
                    borderColor: themeConfig.handSec,
                    boxShadow: `0 0 24px ${themeConfig.handSec}66, inset 0 0 18px ${themeConfig.handSec}33`,
                  }}
                />
                <div
                  className="clock-touch-ripple absolute rounded-full border"
                  style={{
                    left: `${burst.x}%`,
                    top: `${burst.y}%`,
                    width: '124px',
                    height: '124px',
                    borderColor: themeConfig.handMin,
                    animationDelay: '80ms',
                  }}
                />
                {[0, 1, 2, 3, 4, 5, 6, 7].map(sparkIdx => {
                  const angle = (sparkIdx * Math.PI * 2) / 8;
                  const dist = sparkIdx % 2 === 0 ? 78 : 54;
                  const dx = Math.round(Math.cos(angle) * dist);
                  const dy = Math.round(Math.sin(angle) * dist);
                  const sparkColor =
                    sparkIdx % 3 === 0
                      ? themeConfig.handSec
                      : sparkIdx % 3 === 1
                        ? themeConfig.handMin
                        : themeConfig.handHr;
                  return (
                    <span
                      key={sparkIdx}
                      className="clock-touch-spark absolute rounded-full"
                      style={
                        {
                          left: `${burst.x}%`,
                          top: `${burst.y}%`,
                          width: sparkIdx % 2 === 0 ? '7px' : '5px',
                          height: sparkIdx % 2 === 0 ? '7px' : '5px',
                          backgroundColor: sparkColor,
                          boxShadow: `0 0 10px ${sparkColor}`,
                          '--spark-x': `${dx}px`,
                          '--spark-y': `${dy}px`,
                        } as React.CSSProperties
                      }
                    />
                  );
                })}
              </div>
            ))}
          </div>
        )}

        {/* Cinema & Anime Edition Stage Frame Overlay */}
        <ClockEditionOverlay edition={clockEdition} isFullscreen={isFullscreen} />

        {/* Live 60-Second Animated Progress Bar */}
        {showProgressBar && (
          <div className="absolute top-0 inset-x-0 h-1.5 bg-black/15 dark:bg-white/5 overflow-hidden z-20">
            <div
              className={`h-full transition-all duration-300 ${themeConfig.progressBar}`}
              style={{ width: `${((displayTime.getSeconds() + 1) / 60) * 100}%` }}
            />
          </div>
        )}

        {/* Top Floating Info & Sleek Glassmorphic Style Controls in Fullscreen & Normal */}
        <div
          className={`absolute top-5 left-5 right-5 sm:top-6 sm:left-6 sm:right-6 flex items-center justify-between gap-2 z-30 transition-opacity duration-500 ${
            isStylePickerOpen || stageControlsActive
              ? 'opacity-100 pointer-events-auto'
              : distractionFree
                ? 'opacity-0 pointer-events-none'
                : 'opacity-40 hover:opacity-100 focus-within:opacity-100 pointer-events-auto'
          }`}
        >
          <div className="flex items-center gap-2 min-w-0">
            <span className={`px-3 sm:px-3.5 py-1 rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-wider border backdrop-blur-md truncate max-w-[115px] sm:max-w-[200px] md:max-w-none transition-colors duration-[600ms] ${themeConfig.badgeBg}`}>
              {customTag}
            </span>
            {clockEdition !== 'classic' && (
              <span className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-extrabold uppercase tracking-widest border backdrop-blur-md ${themeConfig.badgeBg}`}>
                <CinemaEditionGlyph edition={clockEdition} className="w-3 h-3" />
                <span>{activeEditionMeta.shortTag}</span>
              </span>
            )}
            {keepScreenOn && (
              <span className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-500/20 text-amber-400 border border-amber-500/30 backdrop-blur-md" title="Display sleep prevented">
                <Sun size={11} className="animate-pulse text-amber-400" />
                <span>Always On</span>
              </span>
            )}
            {autoHourlyMix && (
              <span
                data-testid="auto-hourly-stage-badge"
                className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/35 backdrop-blur-md"
                title={`Next automatic random mix in ${autoMixCountdownLabel}`}
              >
                <Timer size={11} className="text-emerald-400" />
                <span>AUTO 1H {autoMixCountdownLabel}</span>
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <AmbientStylePicker
              activeStyleId={ambientStyleId}
              activeStyleConfig={activeAmbientStyle}
              intensity={effectIntensity}
              effectsEnabled={effectsEnabled}
              distractionFree={distractionFree}
              isFullscreen={isFullscreen}
              isOpen={isStylePickerOpen}
              onToggleOpen={() => {
                setIsStylePickerOpen((prev) => !prev);
                wakeStageControls();
              }}
              onClose={() => setIsStylePickerOpen(false)}
              onSelectStyle={handleSelectAmbientStyle}
              onChangeIntensity={handleChangeEffectIntensity}
              onToggleEffects={() => {
                setEffectsEnabled((prev) => !prev);
                wakeStageControls();
              }}
              onToggleDistractionFree={() => {
                setDistractionFree((prev) => !prev);
                wakeStageControls();
              }}
              isLightStage={Boolean(themeConfig.isLight)}
              studioSwatchClass={
                clockEdition !== 'classic'
                  ? activeEditionMeta.swatchClass
                  : themes.find((t) => t.id === theme)?.color
              }
            />

            {isFullscreen && (
              <>
                <button
                  onClick={() => handleCoolMixNow(false)}
                  data-testid="fullscreen-mix-btn"
                  className={`p-2 rounded-2xl backdrop-blur-md transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-bold ${
                    themeConfig.isLight
                      ? 'bg-black/10 hover:bg-black/20 text-slate-800'
                      : 'bg-white/10 hover:bg-white/20 text-white'
                  }`}
                  title="Shuffle a cool random Edition or Theme + Background mix now"
                >
                  <Shuffle size={15} />
                  <span className="hidden md:inline">Mix</span>
                </button>
                <button
                  onClick={handleToggleAutoHourlyMix}
                  data-testid="fullscreen-auto-mix-btn"
                  className={`p-2 rounded-2xl backdrop-blur-md transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-bold ${
                    autoHourlyMix
                      ? 'bg-emerald-500/25 border border-emerald-500/50 text-emerald-300'
                      : themeConfig.isLight
                        ? 'bg-black/10 hover:bg-black/20 text-slate-800'
                        : 'bg-white/10 hover:bg-white/20 text-white'
                  }`}
                  title={
                    autoHourlyMix
                      ? `Auto 1h Mix Active (next change in ${autoMixCountdownLabel})`
                      : 'Enable automatic random mix every 1 hour'
                  }
                >
                  <Timer size={15} />
                  <span className="hidden md:inline">{autoHourlyMix ? autoMixCountdownLabel : 'Auto 1h'}</span>
                </button>
                <button
                  onClick={() => setInteractiveBg(!interactiveBg)}
                  data-testid="fullscreen-interactive-btn"
                  className={`p-2 rounded-2xl backdrop-blur-md transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-bold ${
                    interactiveBg
                      ? 'bg-sky-500/25 border border-sky-400/50 text-sky-300'
                      : themeConfig.isLight
                        ? 'bg-black/10 hover:bg-black/20 text-slate-800'
                        : 'bg-white/10 hover:bg-white/20 text-white'
                  }`}
                  title={interactiveBg ? 'Disable hover parallax & click ripples' : 'Enable hover parallax & click ripples'}
                >
                  <MousePointerClick size={15} />
                  <span className="hidden md:inline">Touch FX</span>
                </button>
                <button
                  onClick={() => setKeepScreenOn(!keepScreenOn)}
                  className={`p-2 rounded-2xl backdrop-blur-md transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-bold ${
                    keepScreenOn
                      ? 'bg-amber-500/25 border border-amber-500/50 text-amber-300'
                      : themeConfig.isLight
                        ? 'bg-black/10 hover:bg-black/20 text-slate-800'
                        : 'bg-white/10 hover:bg-white/20 text-white'
                  }`}
                  title={keepScreenOn ? 'Keep Screen On: Active (Click to disable)' : 'Keep Screen On: Inactive (Click to enable)'}
                >
                  <Sun size={16} className={keepScreenOn ? 'animate-pulse text-amber-400' : ''} />
                  <span className="hidden md:inline">{keepScreenOn ? 'Awake' : 'Sleep Allowed'}</span>
                </button>
                <button
                  onClick={toggleFullscreen}
                  className={`p-2 rounded-2xl ${
                    themeConfig.isLight
                      ? 'bg-black/10 hover:bg-black/20 text-slate-800'
                      : 'bg-white/10 hover:bg-white/20 text-white'
                  } backdrop-blur-md transition-colors cursor-pointer`}
                  title="Exit Fullscreen"
                >
                  <Minimize size={16} />
                </button>
              </>
            )}
          </div>
        </div>

        {/* Mode 1: Digital Display Mode (Horizontal) */}
        {mode === 'digital' && (
          <div
            className={`relative z-10 my-auto max-w-full px-2 flex ${
              sandclockCompanion
                ? 'flex-col md:flex-row items-center justify-center gap-6 sm:gap-10 md:gap-12'
                : 'flex-col items-center'
            }`}
          >
            <div className={`flex flex-col items-center max-w-full ${isFullscreen ? 'space-y-6 sm:space-y-8' : 'space-y-4'}`}>
              {clockEdition !== 'classic' && activeEditionMeta.digitalEyebrow && (
                <span className={`px-3.5 py-1 rounded-full text-[10px] sm:text-xs font-mono font-extrabold uppercase tracking-[0.22em] border ${themeConfig.badgeBg}`}>
                  {activeEditionMeta.digitalEyebrow}
                </span>
              )}
              <div className={`flex flex-wrap items-baseline justify-center gap-1 sm:gap-3 max-w-full ${getEditionDigitFrameClass(clockEdition, isFullscreen)}`}>
                <span
                  className={`leading-none ${getFontFamilyClass(false)} ${themeConfig.clockText} ${getAnimationTextClass()} ${
                    clockEdition === 'invincible' ? 'italic' : ''
                  } ${
                    sandclockCompanion
                      ? isFullscreen
                        ? showSeconds
                          ? isWideFont
                            ? 'text-[clamp(2rem,min(7.8vw,17vh),10rem)]'
                            : 'text-[clamp(2.4rem,min(9.5vw,19vh),12.5rem)]'
                          : isWideFont
                            ? 'text-[clamp(2.4rem,min(10vw,21vh),12.5rem)]'
                            : 'text-[clamp(2.8rem,min(12vw,24vh),15rem)]'
                        : isWideFont
                          ? 'text-4xl sm:text-5xl md:text-6xl lg:text-7xl'
                          : 'text-5xl sm:text-6xl md:text-7xl lg:text-8xl'
                      : isFullscreen
                        ? showSeconds
                          ? isWideFont
                            ? 'text-[clamp(2.2rem,min(10.5vw,22vh),13.5rem)]'
                            : 'text-[clamp(2.8rem,min(13.5vw,25vh),17rem)]'
                          : isWideFont
                            ? 'text-[clamp(3rem,min(15vw,30vh),18rem)]'
                            : 'text-[clamp(3.8rem,min(19vw,34vh),22rem)]'
                        : isWideFont
                          ? 'text-4xl sm:text-6xl md:text-7xl lg:text-8xl'
                          : 'text-5xl sm:text-7xl md:text-8xl lg:text-9xl'
                  }`}
                >
                  {hoursStr}
                  <span className="animate-pulse opacity-90 mx-0.5 sm:mx-1">:</span>
                  {minutesStr}
                  {showSeconds && (
                    <>
                      <span className="animate-pulse opacity-90 mx-0.5 sm:mx-1">:</span>
                      <span className={`opacity-90 ${
                        sandclockCompanion
                          ? isFullscreen
                            ? isWideFont
                              ? 'text-[clamp(1.25rem,min(4.6vw,10vh),5.8rem)]'
                              : 'text-[clamp(1.5rem,min(5.8vw,12vh),7.5rem)]'
                            : isWideFont
                              ? 'text-2xl sm:text-3xl md:text-4xl'
                              : 'text-3xl sm:text-4xl md:text-5xl'
                          : isFullscreen
                            ? isWideFont
                              ? 'text-[clamp(1.4rem,min(6vw,13vh),7.5rem)]'
                              : 'text-[clamp(1.8rem,min(8vw,15vh),10rem)]'
                            : isWideFont
                              ? 'text-2xl sm:text-4xl md:text-5xl'
                              : 'text-3xl sm:text-5xl md:text-6xl'
                      }`}>
                        {secondsStr}
                      </span>
                    </>
                  )}
                </span>

                {!is24Hour && (
                  <span className={`font-extrabold uppercase transition-colors duration-[600ms] ${themeConfig.accent} ${
                    isFullscreen
                      ? 'text-[clamp(1.1rem,min(3.2vw,5.5vh),3.5rem)] ml-2 sm:ml-4'
                      : 'text-lg sm:text-2xl md:text-3xl ml-1.5 sm:ml-2'
                  }`}>
                    {ampm}
                  </span>
                )}
              </div>

              {clockEdition !== 'classic' && (
                <ClockEditionPowerMeter edition={clockEdition} progress={secProgress} isFullscreen={isFullscreen} />
              )}

              {showDate && (
                <p className={`font-medium tracking-wide transition-colors duration-[600ms] ${themeConfig.subText || 'text-slate-400'} ${
                  isFullscreen ? 'text-[clamp(1rem,min(2.5vw,3.8vh),2.25rem)] pt-2' : 'text-base sm:text-xl'
                }`}>
                  {dateStr}
                </p>
              )}
            </div>

            {sandclockCompanion && (
              <div className="flex flex-col items-center gap-2 shrink-0">
                <RealisticSandclock
                  size="companion"
                  progress={sandclockStaticProgress}
                  getLiveProgress={getSandclockLiveProgress}
                  isFlowing={sandclockIsFlowing}
                  flipCount={sandclockFlipCount}
                  finish={sandclockFinish}
                  themeAccentHex={themeConfig.handSec}
                  themeSecondaryHex={themeConfig.handMin}
                  isLightStage={Boolean(themeConfig.isLight)}
                  isFullscreen={isFullscreen}
                  onFlipClick={handleFlipSandclock}
                  title="Live 60-second realistic sandclock — click to turn over"
                />
                <span className={`text-[10px] font-mono uppercase tracking-[0.2em] ${
                  themeConfig.isLight ? 'text-slate-600' : 'text-white/65'
                }`}>
                  {secondsStr}s / 60s
                </span>
              </div>
            )}
          </div>
        )}

        {/* Mode 2: Modern StandBy Stacked Mode (Vertical Large Digits) */}
        {mode === 'stacked' && (
          <div className={`relative z-10 flex flex-col items-center justify-center my-auto max-w-full ${isFullscreen ? 'space-y-3 py-2 sm:py-4' : 'space-y-2.5 py-4'}`}>
            {clockEdition !== 'classic' && activeEditionMeta.stackedEyebrow && (
              <span className={`px-3 py-0.5 rounded-full text-[10px] sm:text-xs font-mono font-extrabold uppercase tracking-[0.22em] border ${themeConfig.badgeBg}`}>
                {activeEditionMeta.stackedEyebrow}
              </span>
            )}
            <div className={`flex flex-col items-center select-none ${getEditionDigitFrameClass(clockEdition, isFullscreen)}`}>
              <span
                className={`${getFontFamilyClass(false)} ${themeConfig.clockText} ${getAnimationTextClass()} ${
                  clockEdition === 'invincible' ? 'italic' : ''
                } ${
                  isFullscreen
                    ? 'text-[clamp(3.8rem,min(24vw,29vh),19rem)] leading-[0.82]'
                    : 'text-7xl sm:text-9xl md:text-[10rem] lg:text-[11rem] leading-[0.85]'
                }`}
              >
                {hoursStr}
              </span>
              <span
                className={`${getFontFamilyClass(false)} ${themeConfig.clockText} ${getAnimationTextClass()} ${
                  clockEdition === 'invincible' ? 'italic' : ''
                } ${
                  isFullscreen
                    ? 'text-[clamp(3.8rem,min(24vw,29vh),19rem)] leading-[0.82]'
                    : 'text-7xl sm:text-9xl md:text-[10rem] lg:text-[11rem] leading-[0.85]'
                }`}
              >
                {minutesStr}
              </span>
            </div>

            {(!is24Hour || showSeconds || showDate) && (
              <div
                data-testid="stacked-telemetry-row"
                className={`flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 ${
                  isFullscreen ? 'pt-4 sm:pt-6' : 'pt-3.5'
                }`}
              >
                {!is24Hour && (
                  <span
                    className={`rounded-full font-extrabold uppercase tracking-[0.18em] border backdrop-blur-md ${themeConfig.badgeBg} ${
                      isFullscreen ? 'px-4 py-1.5 text-sm sm:text-lg' : 'px-3 py-1 text-[11px] sm:text-xs'
                    }`}
                  >
                    {ampm}
                  </span>
                )}

                {showSeconds && (
                  <div
                    data-testid="stacked-seconds-pill"
                    className={`inline-flex items-center rounded-full border backdrop-blur-md shadow-xs transition-colors duration-[600ms] ${themeConfig.badgeBg} ${
                      isFullscreen ? 'gap-2.5 px-4 py-1.5' : 'gap-2 px-3 py-1'
                    }`}
                  >
                    <svg
                      viewBox="0 0 20 20"
                      className={isFullscreen ? 'w-5 h-5 sm:w-6 sm:h-6 -rotate-90 shrink-0' : 'w-4 h-4 -rotate-90 shrink-0'}
                      aria-hidden="true"
                    >
                      <circle
                        cx="10"
                        cy="10"
                        r="7"
                        fill="none"
                        stroke="currentColor"
                        strokeOpacity="0.22"
                        strokeWidth="2.2"
                      />
                      <circle
                        cx="10"
                        cy="10"
                        r="7"
                        fill="none"
                        stroke={themeConfig.handSec}
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeDasharray="43.982"
                        strokeDashoffset={(43.982 * (1 - secProgress)).toFixed(2)}
                        className="transition-[stroke-dashoffset] duration-300 ease-out motion-reduce:transition-none"
                      />
                    </svg>
                    <span
                      className={`${getFontFamilyClass(true)} tabular-nums leading-none tracking-[0.06em] transition-colors duration-[600ms] ${themeConfig.accent} ${
                        isFullscreen ? 'text-base sm:text-xl md:text-2xl' : 'text-xs sm:text-sm'
                      }`}
                    >
                      {secondsStr}
                    </span>
                    <span
                      className={`font-mono font-bold uppercase tracking-[0.2em] opacity-60 ${
                        isFullscreen ? 'text-[10px] sm:text-xs' : 'text-[9px]'
                      }`}
                    >
                      SEC
                    </span>
                  </div>
                )}

                {showDate && (
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    {(!is24Hour || showSeconds) && (
                      <span
                        aria-hidden="true"
                        className={`hidden sm:inline-block w-px ${
                          isFullscreen ? 'h-5' : 'h-3.5'
                        } ${themeConfig.isLight ? 'bg-slate-400/60' : 'bg-white/20'}`}
                      />
                    )}
                    <span
                      className={`font-medium tracking-wide transition-colors duration-[600ms] ${themeConfig.subText || 'text-slate-400'} ${
                        isFullscreen ? 'text-base sm:text-xl md:text-2xl' : 'text-xs sm:text-sm'
                      }`}
                    >
                      {dateStr}
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Mode: 18-Style Radial Gauge Studio */}
        {mode === 'radial' && (
          <div className="relative z-10 flex flex-col items-center space-y-2.5 sm:space-y-3.5 my-auto max-w-full">
            <RadialClockGauge
              styleId={radialStyle}
              motionMode={radialMotion}
              timezone={selectedTimezone}
              baseTime={displayTime}
              is24Hour={is24Hour}
              showSeconds={showSeconds}
              showDate={showDate}
              fontStyle={fontStyle}
              fontClassName={getFontFamilyClass(true)}
              animationTextClass={getAnimationTextClass()}
              themeConfig={themeConfig}
              isFullscreen={isFullscreen}
            />

            {/* Radial Legend Badges (toggleable in standard view; hidden in fullscreen to showcase only the big gauge) */}
            {!isFullscreen && showRadialTelemetry && (
              <div className="flex flex-wrap items-center justify-center font-semibold text-xs gap-3 pt-0.5">
                {(() => {
                  const syncCosmicDots = !themeConfig.isLight;
                  const dotHr = syncCosmicDots ? ensureBrightHex(themeConfig.handHr, '#fbbf24') : themeConfig.handHr;
                  const dotMin = syncCosmicDots ? ensureBrightHex(themeConfig.handMin, '#38bdf8') : themeConfig.handMin;
                  const dotSec = syncCosmicDots ? ensureBrightHex(themeConfig.handSec, '#f43f5e') : themeConfig.handSec;
                  return (
                    <>
                      <span className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: dotHr }} />
                        <span className={themeConfig.subText || 'text-slate-400'}>Hour ({Math.round(hrProgress * 100)}%)</span>
                      </span>
                      <span className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: dotMin }} />
                        <span className={themeConfig.subText || 'text-slate-400'}>Min ({Math.round(minProgress * 100)}%)</span>
                      </span>
                      {showSeconds && (
                        <span className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: dotSec }} />
                          <span className={themeConfig.subText || 'text-slate-400'}>Sec ({Math.round(secProgress * 100)}%)</span>
                        </span>
                      )}
                    </>
                  );
                })()}
              </div>
            )}

            {!isFullscreen && showDate && (
              <p className={`font-medium tracking-wide ${themeConfig.subText || 'text-slate-400'} text-xs sm:text-sm`}>
                {dateStr}
              </p>
            )}
          </div>
        )}

        {/* Mode: Typographic Word Clock */}
        {mode === 'words' && (
          <div className={`relative z-10 flex flex-col items-center justify-center my-auto select-none w-full ${
            isFullscreen ? 'max-w-7xl px-4 sm:px-8 py-4 sm:py-6 space-y-4 sm:space-y-6' : 'max-w-3xl px-4 py-6 space-y-4'
          }`}>
            <span className={`font-bold uppercase tracking-widest border ${themeConfig.badgeBg} ${
              isFullscreen ? 'px-5 py-2 text-sm sm:text-base rounded-full' : 'px-3 py-1 text-xs rounded-full'
            }`}>
              {activeEditionMeta.wordEyebrow || 'It Is'}
            </span>

            {/* Conversational Phrase */}
            <h3 className={`font-black uppercase tracking-tight transition-colors duration-[600ms] ${themeConfig.accent} ${
              isFullscreen ? 'text-[clamp(1.6rem,min(5vw,7vh),4.25rem)]' : 'text-2xl sm:text-4xl md:text-5xl'
            }`}>
              {wordClockData.phrase}
            </h3>

            {/* Hero Target Hour */}
            <div className={getEditionDigitFrameClass(clockEdition, isFullscreen)}>
              <h1
                className={`leading-none flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1 max-w-full ${getFontFamilyClass(false)} ${themeConfig.clockText} ${getAnimationTextClass()} ${
                  clockEdition === 'invincible' ? 'italic' : ''
                } ${
                  isFullscreen
                    ? isWideFont
                      ? 'text-[clamp(2.5rem,min(8.5vw,14vh),8.5rem)]'
                      : 'text-[clamp(3.2rem,min(11vw,16vh),10.5rem)]'
                    : isWideFont
                      ? 'text-4xl sm:text-6xl md:text-7xl'
                      : 'text-5xl sm:text-7xl md:text-8xl'
                }`}
              >
                <span>{wordClockData.targetHour}</span>
                {wordClockData.isOclock && (
                  <span className={`opacity-80 ${isFullscreen ? 'text-[clamp(1.8rem,min(5.5vw,9vh),5.5rem)]' : 'text-2xl sm:text-4xl md:text-5xl'}`}>
                    O&apos;CLOCK
                  </span>
                )}
              </h1>
            </div>

            {/* Natural Period */}
            <p className={`font-bold uppercase tracking-widest transition-colors duration-[600ms] ${themeConfig.subText || 'text-slate-400'} ${
              isFullscreen ? 'text-[clamp(1rem,min(3vw,4.5vh),2.75rem)]' : 'text-base sm:text-2xl'
            }`}>
              {wordClockData.period}
            </p>

            {/* Bottom Digital Verification Pill */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              <span className={`rounded-xl font-mono font-bold border ${themeConfig.border} ${
                themeConfig.isLight ? 'bg-slate-200/80 text-slate-800' : 'bg-white/10 text-slate-200'
              } ${isFullscreen ? 'px-4 py-2 text-sm sm:text-lg' : 'px-3 py-1 text-xs sm:text-sm'}`}>
                {hoursStr}:{minutesStr}{showSeconds ? `:${secondsStr}` : ''} {!is24Hour && ampm}
              </span>
              {showDate && (
                <span className={`${themeConfig.subText || 'text-slate-400'} ${
                  isFullscreen ? 'text-sm sm:text-lg' : 'text-xs sm:text-sm'
                }`}>
                  • {dateStr}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Mode: Executive Desk Station Calendar Dashboard */}
        {mode === 'calendar' && (
          <div className={`relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center justify-center my-auto w-full select-none ${
            isFullscreen ? 'max-w-7xl px-4 sm:px-6 py-4 sm:py-6 gap-6 lg:gap-12' : 'max-w-4xl px-2 py-4 gap-8'
          }`}>
            {/* Left / Main Section: Big Time & Day Focus */}
            <div className="lg:col-span-7 min-w-0 flex flex-col items-center lg:items-start text-center lg:text-left space-y-4">
              {clockEdition !== 'classic' && (
                <span className={`px-3 py-0.5 rounded-full text-[10px] font-mono font-extrabold uppercase tracking-[0.22em] border ${themeConfig.badgeBg}`}>
                  {activeEditionMeta.deskHeader}
                </span>
              )}
              <div className={`flex flex-wrap items-baseline justify-center lg:justify-start gap-x-2 gap-y-1 max-w-full ${getEditionDigitFrameClass(clockEdition, false)}`}>
                <span className={`leading-none ${getFontFamilyClass(true)} ${themeConfig.clockText} ${getAnimationTextClass()} ${
                  clockEdition === 'invincible' ? 'italic' : ''
                } ${
                  isFullscreen
                    ? isWideFont
                      ? 'text-[clamp(2.4rem,min(5.2vw,10vh),4.75rem)]'
                      : 'text-[clamp(2.8rem,min(6.8vw,12vh),6.5rem)]'
                    : isWideFont
                      ? 'text-3xl sm:text-5xl md:text-6xl'
                      : 'text-4xl sm:text-6xl md:text-7xl'
                }`}>
                  {hoursStr}:{minutesStr}
                </span>
                {showSeconds && (
                  <span className={`font-mono font-bold opacity-80 ${themeConfig.accent} ${
                    isFullscreen ? 'text-[clamp(1.2rem,min(2.5vw,4.8vh),2.6rem)]' : 'text-xl sm:text-2xl md:text-3xl'
                  }`}>
                    :{secondsStr}
                  </span>
                )}
                {!is24Hour && (
                  <span className={`font-black uppercase ml-1 ${themeConfig.accent} ${
                    isFullscreen ? 'text-[clamp(0.95rem,min(1.8vw,3.4vh),1.75rem)]' : 'text-sm sm:text-lg'
                  }`}>
                    {ampm}
                  </span>
                )}
              </div>

              {/* Date & Week */}
              <div className="space-y-1">
                <p className={`font-bold ${themeConfig.subText || 'text-slate-300'} ${
                  isFullscreen ? 'text-lg sm:text-2xl' : 'text-base sm:text-lg'
                }`}>
                  {dateStr}
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-1 justify-center lg:justify-start">
                  <span className={`rounded-lg font-semibold border ${themeConfig.border} ${
                    themeConfig.isLight ? 'bg-slate-200/60 text-slate-800' : 'bg-white/10 text-slate-300'
                  } ${isFullscreen ? 'px-3 py-1 text-xs sm:text-base' : 'px-2.5 py-0.5 text-xs'}`}>
                    Week {weekNumber}
                  </span>
                  <span className={`rounded-lg font-semibold border ${themeConfig.border} ${
                    themeConfig.isLight ? 'bg-slate-200/60 text-slate-800' : 'bg-white/10 text-slate-300'
                  } ${isFullscreen ? 'px-3 py-1 text-xs sm:text-base' : 'px-2.5 py-0.5 text-xs'}`}>
                    Day {dayOfYear} of {totalYearDays}
                  </span>
                </div>
              </div>

              {/* Year Progress Bar */}
              <div className={`w-full pt-2 space-y-1.5 ${isFullscreen ? 'max-w-md' : 'max-w-sm'}`}>
                <div className={`flex justify-between font-semibold ${isFullscreen ? 'text-sm' : 'text-xs'}`}>
                  <span className={themeConfig.subText || 'text-slate-400'}>{calYear} Year Progress</span>
                  <span className={`font-mono font-bold ${themeConfig.accent}`}>{yearProgressPercent}%</span>
                </div>
                <div className={`rounded-full overflow-hidden ${
                  isFullscreen ? 'h-3' : 'h-2'
                } ${themeConfig.isLight ? 'bg-slate-300/80' : 'bg-white/10'}`}>
                  <div
                    className={`h-full transition-all duration-500 ${themeConfig.progressBar}`}
                    style={{ width: `${yearProgressPercent}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Right Section: Mini Calendar Matrix */}
            <div className={`lg:col-span-5 min-w-0 w-full max-w-sm lg:max-w-none mx-auto border backdrop-blur-xl ${
              isFullscreen ? 'p-5 sm:p-7 rounded-[2.25rem]' : 'p-5 rounded-3xl'
            } ${getEditionCalendarPanelClass(clockEdition, themeConfig.isLight)}`}>
              <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-3">
                <span className={`font-extrabold uppercase tracking-wider flex items-center gap-1.5 ${
                  isFullscreen ? 'text-sm sm:text-base' : 'text-xs'
                }`}>
                  <CalendarIcon size={isFullscreen ? 16 : 13} className={themeConfig.accent} />
                  {monthName} {calYear}
                </span>
                <span className={`font-mono px-2 py-0.5 rounded-md ${themeConfig.badgeBg} ${
                  isFullscreen ? 'text-xs sm:text-sm' : 'text-[11px]'
                }`}>
                  Today: {calDate}
                </span>
              </div>

              {/* Day of Week Headers */}
              <div className={`grid grid-cols-7 gap-1 text-center font-bold opacity-60 mb-1 ${
                isFullscreen ? 'text-xs sm:text-sm' : 'text-[11px]'
              }`}>
                {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, idx) => (
                  <span key={idx}>{day}</span>
                ))}
              </div>

              {/* Calendar Date Cells */}
              <div className={`grid grid-cols-7 gap-1 text-center font-semibold ${
                isFullscreen ? 'text-xs sm:text-base' : 'text-xs'
              }`}>
                {calCells.map((cell, idx) => (
                  <div
                    key={idx}
                    className={`aspect-square flex items-center justify-center rounded-xl transition-colors ${
                      cell.isToday
                        ? `${themeConfig.badgeBg} font-black shadow-sm ring-1 ring-white/20`
                        : cell.isCurrent
                          ? themeConfig.isLight ? 'hover:bg-slate-200 text-slate-800' : 'hover:bg-white/10 text-slate-200'
                          : 'opacity-25'
                    }`}
                  >
                    {cell.day}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Mode 3: Flip Card Clock Mode */}
        {mode === 'flip' && (
          <div
            className={`relative z-10 my-auto max-w-full px-2 flex ${
              sandclockCompanion
                ? 'flex-col lg:flex-row items-center justify-center gap-6 sm:gap-10 lg:gap-12'
                : 'flex-col items-center'
            }`}
          >
            <div className="space-y-6 max-w-full">
              <div className={`flex flex-wrap items-center justify-center ${
                sandclockCompanion ? 'gap-1.5 sm:gap-3.5' : isFullscreen ? 'gap-2 sm:gap-5' : 'gap-2 sm:gap-5'
              }`}>
                {/* Hours Card */}
                <FlipClockCard
                  value={hoursStr}
                  label="Hours"
                  isFullscreen={isFullscreen}
                  isWideFont={isWideFont}
                  variant="primary"
                  compact={sandclockCompanion}
                  themeConfig={themeConfig}
                  fontClassName={getFontFamilyClass(true)}
                  animationTextClass={getAnimationTextClass()}
                  edition={clockEdition}
                />

                <div className={`font-black animate-pulse ${themeConfig.accent} ${
                  sandclockCompanion
                    ? isFullscreen
                      ? 'text-[clamp(1.4rem,min(5vw,7.5vh),4.5rem)]'
                      : 'text-2xl sm:text-4xl'
                    : isFullscreen
                      ? 'text-[clamp(1.8rem,min(7vw,10vh),6.5rem)]'
                      : 'text-3xl sm:text-6xl'
                }`}>:</div>

                {/* Minutes Card */}
                <FlipClockCard
                  value={minutesStr}
                  label="Minutes"
                  isFullscreen={isFullscreen}
                  isWideFont={isWideFont}
                  variant="primary"
                  compact={sandclockCompanion}
                  themeConfig={themeConfig}
                  fontClassName={getFontFamilyClass(true)}
                  animationTextClass={getAnimationTextClass()}
                  edition={clockEdition}
                />

                {showSeconds && (
                  <>
                    <div className={`font-black animate-pulse ${themeConfig.accent} ${
                      sandclockCompanion
                        ? isFullscreen
                          ? 'text-[clamp(1.4rem,min(5vw,7.5vh),4.5rem)]'
                          : 'text-2xl sm:text-4xl'
                        : isFullscreen
                          ? 'text-[clamp(1.8rem,min(7vw,10vh),6.5rem)]'
                          : 'text-3xl sm:text-6xl'
                    }`}>:</div>
                    {/* Seconds Card */}
                    <FlipClockCard
                      value={secondsStr}
                      label="Seconds"
                      isFullscreen={isFullscreen}
                      isWideFont={isWideFont}
                      variant="secondary"
                      compact={sandclockCompanion}
                      themeConfig={themeConfig}
                      fontClassName={getFontFamilyClass(true)}
                      animationTextClass={getAnimationTextClass()}
                      edition={clockEdition}
                    />
                  </>
                )}

                {!is24Hour && (
                  <div className="flex flex-col justify-center self-center pl-1 sm:pl-2">
                    <span className={`font-extrabold uppercase ${themeConfig.accent} ${
                      sandclockCompanion
                        ? isFullscreen ? 'text-base sm:text-2xl lg:text-3xl' : 'text-sm sm:text-xl'
                        : isFullscreen ? 'text-lg sm:text-3xl lg:text-5xl' : 'text-base sm:text-2xl'
                    }`}>
                      {ampm}
                    </span>
                  </div>
                )}
              </div>

              {showDate && (
                <p className={`font-medium tracking-wide ${themeConfig.subText || 'text-slate-400'} ${
                  isFullscreen ? 'text-lg sm:text-2xl pt-2' : 'text-sm sm:text-lg'
                }`}>
                  {dateStr}
                </p>
              )}
            </div>

            {sandclockCompanion && (
              <div className="flex flex-col items-center gap-2 shrink-0">
                <RealisticSandclock
                  size="companion"
                  progress={sandclockStaticProgress}
                  getLiveProgress={getSandclockLiveProgress}
                  isFlowing={sandclockIsFlowing}
                  flipCount={sandclockFlipCount}
                  finish={sandclockFinish}
                  themeAccentHex={themeConfig.handSec}
                  themeSecondaryHex={themeConfig.handMin}
                  isLightStage={Boolean(themeConfig.isLight)}
                  isFullscreen={isFullscreen}
                  onFlipClick={handleFlipSandclock}
                  title="Live 60-second realistic sandclock — click to turn over"
                />
                <span className={`text-[10px] font-mono uppercase tracking-[0.2em] ${
                  themeConfig.isLight ? 'text-slate-600' : 'text-white/65'
                }`}>
                  {secondsStr}s / 60s
                </span>
              </div>
            )}
          </div>
        )}

        {/* Mode: Realistic 3D Hourglass Sandclock Mode */}
        {mode === 'sandclock' && (
          <div
            data-testid="sandclock-stage-view"
            className={`relative z-10 my-auto max-w-full px-2 flex ${
              sandclockReadout === 'minimal'
                ? 'flex-col items-center justify-center gap-5'
                : 'flex-col md:flex-row items-center justify-center gap-7 sm:gap-10 md:gap-14'
            }`}
          >
            {/* Left / Center Realistic Hourglass Vessel + Controls */}
            <div className="flex flex-col items-center gap-4 shrink-0">
              <RealisticSandclock
                size="hero"
                progress={sandclockStaticProgress}
                getLiveProgress={getSandclockLiveProgress}
                isFlowing={sandclockIsFlowing}
                flipCount={sandclockFlipCount}
                finish={sandclockFinish}
                themeAccentHex={themeConfig.handSec}
                themeSecondaryHex={themeConfig.handMin}
                isLightStage={Boolean(themeConfig.isLight)}
                isFullscreen={isFullscreen}
                onFlipClick={handleFlipSandclock}
                title="Click hourglass to physically turn over 180 degrees"
              />

              {/* Hourglass Status & Tactile Actions */}
              <div className="flex flex-wrap items-center justify-center gap-2">
                {sandclockRunMode === 'timer' ? (
                  <>
                    <div
                      data-testid="sandclock-timer-readout"
                      className={`px-3 py-1.5 rounded-xl border font-mono text-xs font-extrabold tabular-nums backdrop-blur-md ${
                        themeConfig.isLight
                          ? 'bg-slate-900/10 border-slate-900/15 text-slate-800'
                          : 'bg-white/10 border-white/15 text-white'
                      }`}
                    >
                      {sandRemainMinStr}:{sandRemainSecStr}
                    </div>
                    <button
                      type="button"
                      data-testid="sandclock-timer-toggle-btn"
                      onClick={handleToggleSandclockTimer}
                      className={`px-3.5 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 shadow-md transition-all cursor-pointer active:scale-95 ${getEditionPrimaryBtnClass(clockEdition, themeConfig.isLight)}`}
                    >
                      {sandclockRunning ? <Pause size={13} /> : <Play size={13} />}
                      <span>{sandclockRunning ? 'Pause' : sandclockRemainMs <= 150 ? 'Restart' : 'Start'}</span>
                    </button>
                    <button
                      type="button"
                      data-testid="sandclock-stage-flip-btn"
                      onClick={handleFlipSandclock}
                      className={`px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer active:scale-95 ${
                        themeConfig.isLight
                          ? 'bg-slate-900/10 hover:bg-slate-900/15 border-slate-900/15 text-slate-800'
                          : 'bg-white/10 hover:bg-white/20 border-white/15 text-white'
                      }`}
                      title="Invert hourglass 180 degrees"
                    >
                      <RotateCw size={13} />
                      <span>Flip</span>
                    </button>
                    <button
                      type="button"
                      data-testid="sandclock-timer-reset-btn"
                      onClick={handleResetSandclockTimer}
                      className={`p-1.5 rounded-xl border transition-colors cursor-pointer ${
                        themeConfig.isLight
                          ? 'bg-slate-900/10 hover:bg-slate-900/15 border-slate-900/15 text-slate-700'
                          : 'bg-white/10 hover:bg-white/20 border-white/15 text-white'
                      }`}
                      title="Reset sand timer"
                    >
                      <RotateCcw size={13} />
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    data-testid="sandclock-stage-flip-btn"
                    onClick={handleFlipSandclock}
                    className={`px-3.5 py-1.5 rounded-full border text-[11px] font-mono font-bold uppercase tracking-[0.18em] flex items-center gap-2 transition-all cursor-pointer active:scale-95 backdrop-blur-md ${
                      themeConfig.isLight
                        ? 'bg-slate-900/10 hover:bg-slate-900/15 border-slate-900/15 text-slate-800'
                        : 'bg-white/10 hover:bg-white/15 border-white/15 text-white/90'
                    }`}
                    title="Click to turn hourglass 180 degrees"
                  >
                    <RotateCw size={12} />
                    <span>
                      {sandclockRunMode === 'minute'
                        ? `1m Turn · ${secondsStr}s / 60s`
                        : `1h Cycle · ${minutesStr}m / 60m`}
                    </span>
                  </button>
                )}
              </div>
            </div>

            {/* Right / Paired Time Readout Beside Sandclock (Digital or Flip Clock) */}
            {sandclockReadout === 'digital' && (
              <div
                data-testid="sandclock-paired-digital"
                className={`flex flex-col items-center md:items-start max-w-full ${
                  isFullscreen ? 'space-y-5 sm:space-y-6' : 'space-y-3.5'
                }`}
              >
                {clockEdition !== 'classic' && activeEditionMeta.digitalEyebrow && (
                  <span className={`px-3.5 py-1 rounded-full text-[10px] sm:text-xs font-mono font-extrabold uppercase tracking-[0.22em] border ${themeConfig.badgeBg}`}>
                    {activeEditionMeta.digitalEyebrow}
                  </span>
                )}

                <div className={`flex flex-wrap items-baseline justify-center md:justify-start gap-1 sm:gap-2.5 max-w-full ${getEditionDigitFrameClass(clockEdition, isFullscreen)}`}>
                  <span
                    className={`leading-none ${getFontFamilyClass(false)} ${themeConfig.clockText} ${getAnimationTextClass()} ${
                      clockEdition === 'invincible' ? 'italic' : ''
                    } ${
                      isFullscreen
                        ? showSeconds
                          ? isWideFont
                            ? 'text-[clamp(2rem,min(7.5vw,16vh),9.5rem)]'
                            : 'text-[clamp(2.4rem,min(9.5vw,19vh),12rem)]'
                          : isWideFont
                            ? 'text-[clamp(2.4rem,min(9.5vw,19vh),11.5rem)]'
                            : 'text-[clamp(2.8rem,min(11.5vw,22vh),14rem)]'
                        : isWideFont
                          ? 'text-4xl sm:text-5xl md:text-6xl'
                          : 'text-5xl sm:text-6xl md:text-7xl'
                    }`}
                  >
                    {hoursStr}
                    <span className="animate-pulse opacity-90 mx-0.5 sm:mx-1">:</span>
                    {minutesStr}
                    {showSeconds && (
                      <>
                        <span className="animate-pulse opacity-90 mx-0.5 sm:mx-1">:</span>
                        <span className={`opacity-90 ${
                          isFullscreen
                            ? isWideFont
                              ? 'text-[clamp(1.25rem,min(4.5vw,9.5vh),5.5rem)]'
                              : 'text-[clamp(1.5rem,min(5.8vw,11.5vh),7rem)]'
                            : isWideFont
                              ? 'text-2xl sm:text-3xl md:text-4xl'
                              : 'text-3xl sm:text-4xl md:text-5xl'
                        }`}>
                          {secondsStr}
                        </span>
                      </>
                    )}
                  </span>

                  {!is24Hour && (
                    <span className={`font-extrabold uppercase transition-colors duration-[600ms] ${themeConfig.accent} ${
                      isFullscreen
                        ? 'text-[clamp(1rem,min(2.6vw,4.5vh),2.8rem)] ml-1.5 sm:ml-3'
                        : 'text-base sm:text-xl md:text-2xl ml-1.5'
                    }`}>
                      {ampm}
                    </span>
                  )}
                </div>

                {clockEdition !== 'classic' && (
                  <ClockEditionPowerMeter edition={clockEdition} progress={secProgress} isFullscreen={isFullscreen} />
                )}

                {showDate && (
                  <p className={`font-medium tracking-wide transition-colors duration-[600ms] ${themeConfig.subText || 'text-slate-400'} ${
                    isFullscreen ? 'text-[clamp(0.95rem,min(2.1vw,3.4vh),2rem)] pt-1' : 'text-sm sm:text-lg'
                  }`}>
                    {dateStr}
                  </p>
                )}
              </div>
            )}

            {sandclockReadout === 'flip' && (
              <div
                data-testid="sandclock-paired-flip"
                className="flex flex-col items-center md:items-start space-y-5 max-w-full"
              >
                <div className={`flex flex-wrap items-center justify-center md:justify-start ${
                  isFullscreen ? 'gap-2 sm:gap-4' : 'gap-1.5 sm:gap-3'
                }`}>
                  <FlipClockCard
                    value={hoursStr}
                    label="Hours"
                    isFullscreen={isFullscreen}
                    isWideFont={isWideFont}
                    variant="primary"
                    compact={true}
                    themeConfig={themeConfig}
                    fontClassName={getFontFamilyClass(true)}
                    animationTextClass={getAnimationTextClass()}
                    edition={clockEdition}
                  />

                  <div className={`font-black animate-pulse ${themeConfig.accent} ${
                    isFullscreen ? 'text-[clamp(1.4rem,min(5vw,7.5vh),4.5rem)]' : 'text-2xl sm:text-4xl'
                  }`}>:</div>

                  <FlipClockCard
                    value={minutesStr}
                    label="Minutes"
                    isFullscreen={isFullscreen}
                    isWideFont={isWideFont}
                    variant="primary"
                    compact={true}
                    themeConfig={themeConfig}
                    fontClassName={getFontFamilyClass(true)}
                    animationTextClass={getAnimationTextClass()}
                    edition={clockEdition}
                  />

                  {showSeconds && (
                    <>
                      <div className={`font-black animate-pulse ${themeConfig.accent} ${
                        isFullscreen ? 'text-[clamp(1.4rem,min(5vw,7.5vh),4.5rem)]' : 'text-2xl sm:text-4xl'
                      }`}>:</div>
                      <FlipClockCard
                        value={secondsStr}
                        label="Seconds"
                        isFullscreen={isFullscreen}
                        isWideFont={isWideFont}
                        variant="secondary"
                        compact={true}
                        themeConfig={themeConfig}
                        fontClassName={getFontFamilyClass(true)}
                        animationTextClass={getAnimationTextClass()}
                        edition={clockEdition}
                      />
                    </>
                  )}

                  {!is24Hour && (
                    <div className="flex flex-col justify-center self-center pl-1 sm:pl-2">
                      <span className={`font-extrabold uppercase ${themeConfig.accent} ${
                        isFullscreen ? 'text-base sm:text-2xl lg:text-3xl' : 'text-sm sm:text-xl'
                      }`}>
                        {ampm}
                      </span>
                    </div>
                  )}
                </div>

                {showDate && (
                  <p className={`font-medium tracking-wide ${themeConfig.subText || 'text-slate-400'} ${
                    isFullscreen ? 'text-lg sm:text-2xl pt-1' : 'text-sm sm:text-lg'
                  }`}>
                    {dateStr}
                  </p>
                )}
              </div>
            )}
          </div>
        )}

        {/* Mode 4: Razor-Sharp Multi-Style SVG Analog Horology Studio */}
        {mode === 'analog' && (
          <div className="relative z-10 flex flex-col items-center space-y-3 sm:space-y-4 my-auto max-w-full">
            <div className={`relative flex items-center justify-center ${
              isFullscreen
                ? 'w-[clamp(16rem,min(74vh,84vw),46rem)] h-[clamp(16rem,min(74vh,84vw),46rem)]'
                : 'w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96'
            }`}>
              <AnalogClockDial
                styleId={analogStyle}
                motionMode={analogMotion}
                timezone={selectedTimezone}
                baseTime={displayTime}
                is24Hour={is24Hour}
                showSeconds={showSeconds}
                showDate={showDate}
                fontStyle={fontStyle}
                themeConfig={themeConfig}
                dayProgress={dayProgress}
                ampm={ampm}
              />
            </div>

            {/* Sub Digital Readout (toggleable in standard view; hidden in fullscreen to showcase only the big clock) */}
            {!isFullscreen && showAnalogSubDigital && (
              <div className={`flex items-center gap-2 ${getFontFamilyClass(true)} ${
                themeConfig.isLight ? 'text-slate-800' : 'text-slate-200'
              } text-xl`}>
                <span>{hoursStr}:{minutesStr}{showSeconds ? `:${secondsStr}` : ''}</span>
                {!is24Hour && (
                  <span className={`uppercase ${themeConfig.accent} text-xs`}>
                    {ampm}
                  </span>
                )}
              </div>
            )}

            {!isFullscreen && showDate && (
              <p className={`${themeConfig.subText || 'text-slate-400'} text-xs`}>
                {dateStr}
              </p>
            )}
          </div>
        )}

        {/* Mode 5: Pomodoro Focus Timer Mode */}
        {mode === 'pomodoro' && (
          <div className="relative z-10 space-y-6 my-auto max-w-full px-2 flex flex-col items-center">
            <span className={`rounded-full font-bold uppercase tracking-widest border backdrop-blur-md ${themeConfig.badgeBg} ${
              isFullscreen ? 'px-6 py-2 text-sm sm:text-base' : 'px-4 py-1.5 text-xs'
            }`}>
              {pomoMode === 'work' ? activeEditionMeta.pomoWorkLabel : activeEditionMeta.pomoBreakLabel}
            </span>

            <div className={getEditionDigitFrameClass(clockEdition, isFullscreen)}>
              <div className={`leading-none ${getFontFamilyClass(false)} ${themeConfig.clockText} ${getAnimationTextClass()} ${
                clockEdition === 'invincible' ? 'italic' : ''
              } ${
                isFullscreen
                  ? isWideFont
                    ? 'text-[clamp(3.2rem,min(14vw,26vh),15rem)]'
                    : 'text-[clamp(4.2rem,min(18vw,30vh),20rem)]'
                  : isWideFont
                    ? 'text-5xl sm:text-7xl md:text-8xl'
                    : 'text-7xl sm:text-9xl'
              }`}>
                {pomoMinutes}:{pomoSeconds}
              </div>
            </div>

            <ClockEditionPowerMeter
              edition={clockEdition}
              progress={pomoTargetDuration > 0 ? pomoTimeLeft / pomoTargetDuration : 1}
              isFullscreen={isFullscreen}
            />

            <div className={`flex items-center justify-center ${isFullscreen ? 'gap-5 pt-2' : 'gap-3 pt-1'}`}>
              <button
                onClick={() => setPomoIsRunning(!pomoIsRunning)}
                className={`rounded-2xl ${getEditionPrimaryBtnClass(clockEdition, themeConfig.isLight)} font-extrabold flex items-center gap-2 backdrop-blur-xl active:scale-95 transition-all cursor-pointer shadow-lg ${
                  isFullscreen ? 'px-10 py-5 text-lg' : 'px-7 py-3.5 text-sm'
                }`}
              >
                {pomoIsRunning ? <Pause size={isFullscreen ? 24 : 18} /> : <Play size={isFullscreen ? 24 : 18} />}
                <span>{pomoIsRunning ? 'Pause Session' : activeEditionMeta.pomoStartLabel}</span>
              </button>

              <button
                onClick={() => {
                  setPomoIsRunning(false);
                  setPomoTimeLeft(pomoTargetDuration);
                }}
                className={`rounded-2xl ${
                  themeConfig.isLight
                    ? 'bg-slate-200 hover:bg-slate-300 text-slate-800'
                    : 'bg-white/10 hover:bg-white/20 text-white'
                } transition-colors cursor-pointer ${isFullscreen ? 'p-5' : 'p-3.5'}`}
                title="Reset timer"
              >
                <RotateCcw size={isFullscreen ? 24 : 18} />
              </button>
            </div>
          </div>
        )}

        {/* Mode 6: Stopwatch & Lap Counter Mode */}
        {mode === 'stopwatch' && (
          <div className={`relative z-10 space-y-6 my-auto w-full px-2 flex flex-col items-center ${isFullscreen ? 'max-w-6xl' : 'max-w-3xl'}`}>
            {clockEdition !== 'classic' && activeEditionMeta.stopwatchEyebrow && (
              <span className={`px-3.5 py-1 rounded-full text-[10px] sm:text-xs font-mono font-extrabold uppercase tracking-[0.22em] border ${themeConfig.badgeBg}`}>
                {activeEditionMeta.stopwatchEyebrow}
              </span>
            )}
            <div className={getEditionDigitFrameClass(clockEdition, isFullscreen)}>
              <div className={`leading-none ${getFontFamilyClass(false)} ${themeConfig.clockText} ${getAnimationTextClass()} ${
                clockEdition === 'invincible' ? 'italic' : ''
              } ${
                isFullscreen
                  ? isWideFont
                    ? 'text-[clamp(2.8rem,min(11vw,22vh),12rem)]'
                    : 'text-[clamp(3.5rem,min(14.5vw,25vh),16rem)]'
                  : isWideFont
                    ? 'text-4xl sm:text-6xl md:text-7xl'
                    : 'text-5xl sm:text-7xl md:text-8xl'
              }`}>
                {swMinutes}:{swSeconds}
                <span className={`opacity-80 ${
                  isFullscreen
                    ? isWideFont
                      ? 'text-[clamp(1.6rem,min(6.5vw,13vh),7rem)]'
                      : 'text-[clamp(2rem,min(8.5vw,15vh),9.5rem)]'
                    : isWideFont
                      ? 'text-2xl sm:text-3xl md:text-4xl'
                      : 'text-3xl sm:text-4xl md:text-5xl'
                }`}>
                  .{swMs}
                </span>
              </div>
            </div>

            <ClockEditionPowerMeter
              edition={clockEdition}
              progress={((swTime % 10000) / 10000) || 0.25}
              isFullscreen={isFullscreen}
            />

            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() => setSwIsRunning(!swIsRunning)}
                className={`rounded-2xl ${getEditionPrimaryBtnClass(clockEdition, themeConfig.isLight)} font-extrabold flex items-center gap-2 backdrop-blur-xl active:scale-95 transition-all cursor-pointer shadow-lg ${
                  isFullscreen ? 'px-8 py-4 text-base' : 'px-6 py-3 text-sm'
                }`}
              >
                {swIsRunning ? <Pause size={isFullscreen ? 20 : 16} /> : <Play size={isFullscreen ? 20 : 16} />}
                <span>{swIsRunning ? 'Stop' : 'Start'}</span>
              </button>

              <button
                onClick={() => {
                  if (swIsRunning) {
                    const lastLapTime = swLaps.length > 0 ? swLaps[0].time : 0;
                    setSwLaps([
                      {
                        id: swLaps.length + 1,
                        time: swTime,
                        lapDuration: swTime - lastLapTime,
                      },
                      ...swLaps,
                    ]);
                  } else {
                    setSwTime(0);
                    setSwLaps([]);
                  }
                }}
                className={`rounded-2xl ${
                  themeConfig.isLight
                    ? 'bg-slate-200 hover:bg-slate-300 text-slate-800'
                    : 'bg-white/10 hover:bg-white/20 text-white'
                } font-semibold transition-colors cursor-pointer flex items-center gap-1.5 ${
                  isFullscreen ? 'px-7 py-4 text-base' : 'px-5 py-3 text-sm'
                }`}
              >
                {swIsRunning ? (
                  <>
                    <Flag size={isFullscreen ? 18 : 14} />
                    <span>Lap</span>
                  </>
                ) : (
                  <>
                    <RotateCcw size={isFullscreen ? 18 : 14} />
                    <span>Reset</span>
                  </>
                )}
              </button>
            </div>

            {/* Lap list */}
            {swLaps.length > 0 && (
              <div
                className={`max-h-36 max-w-md mx-auto overflow-y-auto space-y-1 p-2 rounded-2xl ${
                  themeConfig.isLight
                    ? 'bg-slate-100 border border-slate-300 text-slate-800'
                    : 'bg-black/30 border border-white/10 text-slate-300'
                } text-xs`}
              >
                {swLaps.map(lap => (
                  <div key={lap.id} className="flex items-center justify-between px-3 py-1.5">
                    <span className="font-bold">Lap {lap.id}</span>
                    <span className="font-mono">
                      +{(lap.lapDuration / 1000).toFixed(2)}s ({Math.floor(lap.time / 1000)}s)
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
