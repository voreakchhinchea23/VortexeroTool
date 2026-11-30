import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  Eye,
  EyeOff,
  Flame,
  Flower2,
  Leaf,
  MoonStar,
  Palette,
  SlidersHorizontal,
  Snowflake,
  Sparkles,
  Sun,
  CloudRain,
  X,
} from 'lucide-react';
import {
  AMBIENT_STYLE_CATEGORIES,
  AMBIENT_STYLES,
  EFFECT_INTENSITY_OPTIONS,
} from './stylesRegistry';
import {
  AmbientStyleCategory,
  AmbientStyleConfig,
  AmbientStyleId,
  EffectIntensity,
} from './types';

interface AmbientStylePickerProps {
  activeStyleId: AmbientStyleId;
  activeStyleConfig: AmbientStyleConfig;
  intensity: EffectIntensity;
  effectsEnabled: boolean;
  distractionFree: boolean;
  isFullscreen?: boolean;
  isOpen: boolean;
  onToggleOpen: () => void;
  onClose: () => void;
  onSelectStyle: (id: AmbientStyleId) => void;
  onChangeIntensity: (intensity: EffectIntensity) => void;
  onToggleEffects: () => void;
  onToggleDistractionFree: () => void;
  isLightStage?: boolean;
  studioSwatchClass?: string;
}

const SwatchMotif: React.FC<{ styleId: AmbientStyleId; accent: string }> = ({
  styleId,
  accent,
}) => {
  const uid = React.useId().replace(/:/g, '');
  switch (styleId) {
    case 'summer_glow':
      return (
        <svg viewBox="0 0 120 64" className="absolute inset-0 w-full h-full opacity-90" aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-sun`} cx="85%" cy="15%" r="55%">
              <stop offset="0%" stopColor="#fff7d6" stopOpacity="0.85" />
              <stop offset="45%" stopColor="#fbbf24" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="120" height="64" fill={`url(#${uid}-sun)`} />
          <polygon points="108,-4 120,-4 65,64 42,64" fill="#fef3c7" fillOpacity="0.14" />
          <polygon points="94,-4 104,-4 32,64 16,64" fill="#fde68a" fillOpacity="0.1" />
          <circle cx="24" cy="42" r="6" fill="#fde68a" fillOpacity="0.22" />
          <circle cx="88" cy="48" r="4" fill="#fff7d6" fillOpacity="0.28" />
          <circle cx="44" cy="18" r="2.2" fill="#fffbeb" fillOpacity="0.45" />
        </svg>
      );
    case 'rainy_day':
      return (
        <svg viewBox="0 0 120 64" className="absolute inset-0 w-full h-full opacity-90" aria-hidden="true">
          <g stroke="#bae6fd" strokeLinecap="round">
            <line x1="22" y1="6" x2="15" y2="26" strokeWidth="1" strokeOpacity="0.55" />
            <line x1="42" y1="14" x2="34" y2="38" strokeWidth="1.2" strokeOpacity="0.48" />
            <line x1="68" y1="4" x2="60" y2="26" strokeWidth="0.9" strokeOpacity="0.42" />
            <line x1="92" y1="12" x2="82" y2="42" strokeWidth="1.3" strokeOpacity="0.6" />
            <line x1="106" y1="22" x2="98" y2="48" strokeWidth="1" strokeOpacity="0.45" />
            <line x1="32" y1="36" x2="25" y2="58" strokeWidth="1.1" strokeOpacity="0.5" />
          </g>
          <ellipse cx="74" cy="55" rx="9" ry="2.2" fill="none" stroke="#93c5fd" strokeOpacity="0.45" strokeWidth="0.8" />
          <circle cx="18" cy="44" r="1.8" fill="#e0f2fe" fillOpacity="0.4" />
        </svg>
      );
    case 'autumn_breeze':
      return (
        <svg viewBox="0 0 120 64" className="absolute inset-0 w-full h-full opacity-95" aria-hidden="true">
          <g transform="translate(22 18) rotate(-25)">
            <ellipse cx="0" cy="0" rx="3.2" ry="6" fill="#f59e0b" fillOpacity="0.85" />
          </g>
          <g transform="translate(96 20) rotate(32)">
            <ellipse cx="0" cy="0" rx="2.8" ry="5.5" fill="#ea580c" fillOpacity="0.85" />
          </g>
          <g transform="translate(82 48) rotate(-42)">
            <ellipse cx="0" cy="0" rx="3" ry="5" fill="#dc2626" fillOpacity="0.78" />
          </g>
          <g transform="translate(36 49) rotate(48)">
            <ellipse cx="0" cy="0" rx="2.2" ry="4.2" fill="#fbbf24" fillOpacity="0.75" />
          </g>
        </svg>
      );
    case 'winter_snowfall':
      return (
        <svg viewBox="0 0 120 64" className="absolute inset-0 w-full h-full opacity-95" aria-hidden="true">
          <rect
            width="120"
            height="64"
            fill="none"
            stroke="#bae6fd"
            strokeWidth="4"
            strokeOpacity="0.22"
          />
          <circle cx="18" cy="14" r="3.4" fill="#e0f2fe" fillOpacity="0.4" />
          <circle cx="96" cy="18" r="4" fill="#f0f9ff" fillOpacity="0.35" />
          <circle cx="28" cy="48" r="1.8" fill="#ffffff" fillOpacity="0.78" />
          <circle cx="76" cy="12" r="1.4" fill="#ffffff" fillOpacity="0.72" />
          <circle cx="102" cy="46" r="2" fill="#bae6fd" fillOpacity="0.8" />
          <circle cx="52" cy="14" r="1.2" fill="#ffffff" fillOpacity="0.65" />
          <circle cx="44" cy="52" r="1.5" fill="#ffffff" fillOpacity="0.7" />
        </svg>
      );
    case 'spring_blossom':
      return (
        <svg viewBox="0 0 120 64" className="absolute inset-0 w-full h-full opacity-95" aria-hidden="true">
          <g transform="translate(22 18) rotate(24)" fill="#fbcfe8" fillOpacity="0.85">
            <ellipse cx="0" cy="0" rx="3" ry="5.2" />
          </g>
          <g transform="translate(94 16) rotate(-20)" fill="#f9a8d4" fillOpacity="0.88">
            <ellipse cx="0" cy="0" rx="2.8" ry="4.8" />
          </g>
          <g transform="translate(84 48) rotate(42)" fill="#fce7f3" fillOpacity="0.82">
            <ellipse cx="0" cy="0" rx="2.4" ry="4.4" />
          </g>
          <g transform="translate(32 48) rotate(-36)" fill="#f9a8d4" fillOpacity="0.75">
            <ellipse cx="0" cy="0" rx="2.2" ry="4" />
          </g>
        </svg>
      );
    case 'campfire':
      return (
        <svg viewBox="0 0 120 64" className="absolute inset-0 w-full h-full opacity-95" aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-fire`} cx="50%" cy="100%" r="65%">
              <stop offset="0%" stopColor="#fef08a" stopOpacity="0.75" />
              <stop offset="45%" stopColor="#fb923c" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#dc2626" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="120" height="64" fill={`url(#${uid}-fire)`} />
          <circle cx="44" cy="42" r="1.6" fill="#fef08a" fillOpacity="0.9" />
          <circle cx="72" cy="36" r="1.4" fill="#fb923c" fillOpacity="0.88" />
          <circle cx="58" cy="18" r="1.1" fill="#fdba74" fillOpacity="0.72" />
          <circle cx="84" cy="24" r="1.3" fill="#fef08a" fillOpacity="0.78" />
        </svg>
      );
    case 'ambient_aurora':
      return (
        <svg viewBox="0 0 120 64" className="absolute inset-0 w-full h-full opacity-95" aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-aur`} x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#34d399" stopOpacity="0.65" />
              <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.55" />
            </linearGradient>
          </defs>
          <path d="M0,28 Q30,10 60,22 T120,16 L120,0 L0,0 Z" fill={`url(#${uid}-aur)`} fillOpacity="0.55" />
          <circle cx="20" cy="14" r="0.9" fill="#ffffff" fillOpacity="0.8" />
          <circle cx="96" cy="12" r="1.1" fill="#ffffff" fillOpacity="0.85" />
          <circle cx="64" cy="9" r="0.8" fill="#ffffff" fillOpacity="0.7" />
        </svg>
      );
    case 'starry_night':
      return (
        <svg viewBox="0 0 120 64" className="absolute inset-0 w-full h-full opacity-95" aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-meteor`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.95" />
            </linearGradient>
          </defs>
          <line x1="74" y1="10" x2="98" y2="23" stroke={`url(#${uid}-meteor)`} strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="98" cy="23" r="1.6" fill="#ffffff" />
          <circle cx="18" cy="16" r="1.1" fill="#e0e7ff" fillOpacity="0.9" />
          <circle cx="34" cy="46" r="0.9" fill="#ffffff" fillOpacity="0.75" />
          <circle cx="92" cy="48" r="1.2" fill="#bfdbfe" fillOpacity="0.85" />
          <circle cx="52" cy="12" r="0.8" fill="#fef3c7" fillOpacity="0.8" />
          <circle cx="106" cy="34" r="0.9" fill="#ffffff" fillOpacity="0.7" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 120 64" className="absolute inset-0 w-full h-full opacity-75" aria-hidden="true">
          <circle cx="98" cy="16" r="16" fill={accent} fillOpacity="0.16" />
          <circle cx="24" cy="48" r="12" fill={accent} fillOpacity="0.1" />
        </svg>
      );
  }
};

const getStyleIcon = (styleId: AmbientStyleId) => {
  switch (styleId) {
    case 'summer_glow':
      return <Sun size={12} />;
    case 'rainy_day':
      return <CloudRain size={12} />;
    case 'autumn_breeze':
      return <Leaf size={12} />;
    case 'winter_snowfall':
      return <Snowflake size={12} />;
    case 'spring_blossom':
      return <Flower2 size={12} />;
    case 'campfire':
      return <Flame size={12} />;
    case 'ambient_aurora':
      return <Sparkles size={12} />;
    case 'starry_night':
      return <MoonStar size={12} />;
    default:
      return <Palette size={12} />;
  }
};

export const AmbientStylePicker: React.FC<AmbientStylePickerProps> = ({
  activeStyleId,
  activeStyleConfig,
  intensity,
  effectsEnabled,
  distractionFree,
  isFullscreen = false,
  isOpen,
  onToggleOpen,
  onClose,
  onSelectStyle,
  onChangeIntensity,
  onToggleEffects,
  onToggleDistractionFree,
  isLightStage = false,
  studioSwatchClass,
}) => {
  const [activeCategory, setActiveCategory] = useState<AmbientStyleCategory>(
    activeStyleConfig.category
  );
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  // Sync category tab when active style changes externally
  useEffect(() => {
    setActiveCategory(activeStyleConfig.category);
  }, [activeStyleConfig.category]);

  // Escape & outside-click close handling
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };

    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node | null;
      if (!target) return;
      if (drawerRef.current?.contains(target)) return;
      if (triggerRef.current?.contains(target)) return;
      if ((target as Element | null)?.closest?.('[data-ambient-picker-external-trigger]')) return;
      onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
    };
  }, [isOpen, onClose]);

  const categoryStyles = AMBIENT_STYLES.filter((s) => s.category === activeCategory);

  const triggerSurfaceClass = isLightStage
    ? 'bg-white/75 hover:bg-white/95 text-slate-800 border-slate-300/80 shadow-sm'
    : 'bg-white/10 hover:bg-white/20 text-white border-white/15 shadow-lg shadow-black/25';

  return (
    <div className="relative flex items-center gap-1.5" data-interactive-ignore="true">
      {/* Distraction-Free Focus Toggle Pill */}
      <button
        type="button"
        data-testid="distraction-free-btn"
        onClick={onToggleDistractionFree}
        aria-pressed={distractionFree}
        title={
          distractionFree
            ? 'Exit Distraction-Free Mode (Restore all toolbars & persistent badges)'
            : 'Distraction-Free Mode (Tuck away toolbars & auto-hide controls when idle)'
        }
        className={`px-2.5 py-1.5 rounded-2xl border backdrop-blur-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
          distractionFree
            ? isLightStage
              ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
              : 'bg-white/25 text-white border-white/35 shadow-sm'
            : triggerSurfaceClass
        }`}
      >
        {distractionFree ? <EyeOff size={13} /> : <Eye size={13} />}
        <span className="hidden sm:inline">{distractionFree ? 'Pure Focus' : 'Focus'}</span>
      </button>

      {/* Glassmorphic Style Switcher Trigger */}
      <button
        ref={triggerRef}
        type="button"
        data-testid="ambient-style-picker-trigger"
        onClick={onToggleOpen}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        title="Open Ambient & Seasonal Effect Styles picker"
        className={`px-2.5 sm:px-3 py-1.5 rounded-2xl border backdrop-blur-xl text-xs font-bold flex items-center gap-1.5 sm:gap-2 transition-all cursor-pointer ${triggerSurfaceClass} ${
          isOpen ? 'ring-2 ring-sky-400/50' : ''
        }`}
      >
        <span
          className={`w-3.5 h-3.5 rounded-full shrink-0 border border-white/40 shadow-xs ${
            activeStyleId === 'classic_studio' && studioSwatchClass ? studioSwatchClass : ''
          }`}
          style={
            activeStyleId === 'classic_studio' && studioSwatchClass
              ? undefined
              : { background: activeStyleConfig.swatchGradient }
          }
        />
        <span className="max-w-[96px] sm:max-w-[160px] truncate">
          {activeStyleConfig.name}
        </span>
        <span
          className={`hidden md:inline-flex items-center px-1.5 py-0.5 rounded-md text-[10px] font-mono uppercase tracking-wider ${
            isLightStage
              ? 'bg-slate-900/10 text-slate-700'
              : 'bg-white/15 text-white/85'
          }`}
        >
          {effectsEnabled ? intensity : 'off'}
        </span>
        <SlidersHorizontal size={12} className="opacity-75 shrink-0" />
      </button>

      {/* Glassmorphic Popover / Slide-Over Style Drawer */}
      {isOpen && (
        <div
          ref={drawerRef}
          role="dialog"
          aria-label="Ambient and Seasonal Effect Styles"
          data-testid="ambient-style-picker-drawer"
          data-interactive-ignore="true"
          className={`fixed sm:absolute inset-x-3 bottom-3 sm:inset-x-auto sm:bottom-auto sm:top-11 sm:right-0 z-[120] sm:w-[384px] md:w-[416px] max-h-[min(78vh,430px)] flex flex-col rounded-3xl border border-white/20 bg-slate-950/82 text-slate-100 backdrop-blur-2xl shadow-[0_24px_64px_-12px_rgba(0,0,0,0.75)] overflow-hidden text-left ${
            isFullscreen ? 'sm:max-h-[min(78vh,480px)]' : 'sm:max-h-[378px]'
          }`}
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between gap-2 px-4 pt-3.5 pb-2.5 border-b border-white/10">
            <div className="flex items-center gap-2 min-w-0">
              <div className="p-1.5 rounded-xl bg-white/10 text-sky-300 shrink-0">
                <Sparkles size={14} />
              </div>
              <div className="min-w-0">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-white truncate">
                  Ambient &amp; Seasonal Styles
                </h3>
                <p className="text-[11px] text-slate-300/75 truncate">
                  Backdrop, particles &amp; room-legible typography
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close style picker"
              className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200 transition-colors cursor-pointer shrink-0"
            >
              <X size={14} />
            </button>
          </div>

          {/* Category Tabs (Classic / Seasons / Cozy & Ambient) */}
          <div className="px-4 pt-2.5 pb-2 flex items-center gap-1.5 border-b border-white/10">
            {AMBIENT_STYLE_CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              const count = AMBIENT_STYLES.filter((s) => s.category === cat.id).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  data-ambient-category={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex-1 px-2.5 py-1.5 rounded-xl text-[11px] font-bold transition-all cursor-pointer whitespace-nowrap flex items-center justify-center gap-1.5 border ${
                    active
                      ? 'bg-white text-slate-950 border-white shadow-sm'
                      : 'bg-white/5 hover:bg-white/15 text-slate-200 border-white/10'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`text-[10px] font-mono ${
                      active ? 'text-slate-600' : 'text-slate-400'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Miniature Visual Preview Swatches Grid */}
          <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2.5">
            <div className="grid grid-cols-2 gap-2.5">
              {categoryStyles.map((st) => {
                const isSelected = activeStyleId === st.id;
                return (
                  <button
                    key={st.id}
                    type="button"
                    data-ambient-style-option={st.id}
                    onClick={() => onSelectStyle(st.id)}
                    title={st.tagline}
                    className={`group relative flex flex-col rounded-2xl border p-1.5 transition-all cursor-pointer text-left ${
                      isSelected
                        ? 'bg-white/15 border-sky-300/80 ring-2 ring-sky-400/35 shadow-lg'
                        : 'bg-white/5 hover:bg-white/10 border-white/10 hover:border-white/25'
                    }`}
                  >
                    {/* Miniature Scene Preview Swatch */}
                    <div
                      className="relative w-full h-14 rounded-xl overflow-hidden flex items-center justify-center border border-white/10"
                      style={{ background: st.swatchGradient }}
                    >
                      <SwatchMotif styleId={st.id} accent={st.swatchAccentColor} />
                      {/* Mini Clock Legibility Preview */}
                      <span
                        className="relative z-10 font-mono text-sm font-bold tracking-tight"
                        style={{
                          color: st.swatchTextColor,
                          textShadow: st.themeStyles.isLight
                            ? '0 1px 4px rgba(0,0,0,0.08)'
                            : '0 1px 8px rgba(0,0,0,0.75)',
                        }}
                      >
                        10:42
                      </span>

                      {isSelected && (
                        <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-sky-400 text-slate-950 flex items-center justify-center shadow-xs z-20">
                          <Check size={10} strokeWidth={3} />
                        </span>
                      )}
                    </div>

                    {/* Style Label & Micro-Icon */}
                    <div className="px-1 pt-1.5 pb-0.5 flex items-center justify-between gap-1">
                      <span className="text-xs font-bold text-white truncate flex items-center gap-1.5">
                        <span style={{ color: st.swatchAccentColor }} className="shrink-0">
                          {getStyleIcon(st.id)}
                        </span>
                        <span className="truncate">{st.name}</span>
                      </span>
                    </div>
                    <span className="px-1 pb-0.5 text-[10px] text-slate-300/75 line-clamp-1">
                      {st.tagline}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Footer: Effect Intensity Control (Subtle / Normal / Vivid) + Effects On/Off */}
          <div className="px-4 py-2.5 border-t border-white/10 bg-black/25 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                data-testid="ambient-effects-toggle"
                onClick={onToggleEffects}
                aria-pressed={effectsEnabled}
                title={
                  effectsEnabled
                    ? 'Turn animated effects off while keeping theme colors'
                    : 'Turn animated effects back on'
                }
                className={`px-2.5 py-1 rounded-xl text-[11px] font-bold border transition-all cursor-pointer ${
                  effectsEnabled
                    ? 'bg-emerald-500/20 text-emerald-200 border-emerald-400/40'
                    : 'bg-white/5 text-slate-300 border-white/15 hover:bg-white/15'
                }`}
              >
                FX: {effectsEnabled ? 'On' : 'Off'}
              </button>
            </div>

            <div
              role="group"
              aria-label="Effect Intensity"
              className="flex p-0.5 rounded-xl bg-white/10 border border-white/10 text-[11px] font-bold"
            >
              {EFFECT_INTENSITY_OPTIONS.map((opt) => {
                const active = effectsEnabled && intensity === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    data-effect-intensity={opt.id}
                    onClick={() => onChangeIntensity(opt.id)}
                    title={opt.description}
                    className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                      active
                        ? 'bg-white text-slate-950 shadow-xs'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
