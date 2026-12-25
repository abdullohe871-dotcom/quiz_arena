export type BackgroundThemeId =
  | "minimal-white"
  | "soft-lavender"
  | "midnight-dark"
  | "ocean-blue"
  | "sunset-gradient"
  | "aurora"
  | "soft-pastel"
  | "abstract-shapes"
  | "geometric-pattern"
  | "mesh-gradient"
  | "dark-purple"
  | "forest-green"
  | "warm-beige"
  | "cyber-neon"
  | "space-stars";

export type AnimationEffectId =
  | "fade-in"
  | "slide-up"
  | "slide-left"
  | "slide-right"
  | "zoom-in"
  | "smooth-scale"
  | "flip-card"
  | "soft-bounce"
  | "blur-reveal"
  | "rotate-in"
  | "elastic-entrance"
  | "gradient-reveal"
  | "floating-elements"
  | "smooth-morph"
  | "minimal-motion";

export interface BackgroundThemeDef {
  id: BackgroundThemeId;
  name: string;
  description: string;
  isDark: boolean;
  previewStyle: string; // inline CSS background for thumbnail & player canvas
  cardClass: string;
  textClass: string;
  mutedClass: string;
  optionClass: string;
  optionSelectedClass: string;
  accentBarClass: string;
}

export interface AnimationEffectDef {
  id: AnimationEffectId;
  name: string;
  description: string;
  cssClass: string;
}

export const DEFAULT_BACKGROUND_THEME: BackgroundThemeId = "minimal-white";
export const DEFAULT_ANIMATION_EFFECT: AnimationEffectId = "fade-in";

export const BACKGROUND_THEMES: BackgroundThemeDef[] = [
  {
    id: "minimal-white",
    name: "Minimal White",
    description: "Clean, crisp studio white",
    isDark: false,
    previewStyle: "linear-gradient(135deg, #FFFFFF 0%, #F8FAFC 100%)",
    cardClass: "bg-white/95 border-slate-200 text-slate-900 shadow-md",
    textClass: "text-slate-900",
    mutedClass: "text-slate-500",
    optionClass: "bg-white border-slate-200 text-slate-800 hover:border-violet-400",
    optionSelectedClass: "bg-violet-50 border-violet-600 text-violet-900",
    accentBarClass: "bg-violet-600",
  },
  {
    id: "soft-lavender",
    name: "Soft Lavender",
    description: "Calm QuizArena lavender tint",
    isDark: false,
    previewStyle: "linear-gradient(135deg, #F5F3FF 0%, #EDE9FE 55%, #E0E7FF 100%)",
    cardClass: "bg-white/90 border-violet-200/80 text-slate-900 shadow-md backdrop-blur-sm",
    textClass: "text-violet-950",
    mutedClass: "text-violet-700/75",
    optionClass: "bg-white/90 border-violet-200 text-slate-800 hover:border-violet-500",
    optionSelectedClass: "bg-violet-100 border-violet-600 text-violet-950",
    accentBarClass: "bg-violet-600",
  },
  {
    id: "midnight-dark",
    name: "Midnight Dark",
    description: "Deep slate focus mode",
    isDark: true,
    previewStyle: "linear-gradient(135deg, #0F172A 0%, #1E293B 100%)",
    cardClass: "bg-slate-900/90 border-slate-700 text-slate-100 shadow-xl backdrop-blur-sm",
    textClass: "text-slate-50",
    mutedClass: "text-slate-300",
    optionClass: "bg-slate-800/90 border-slate-700 text-slate-100 hover:border-sky-400",
    optionSelectedClass: "bg-sky-500/20 border-sky-400 text-sky-100",
    accentBarClass: "bg-sky-400",
  },
  {
    id: "ocean-blue",
    name: "Ocean Blue",
    description: "Fresh coastal blue gradient",
    isDark: true,
    previewStyle: "linear-gradient(135deg, #0C4A6E 0%, #0284C7 55%, #06B6D4 100%)",
    cardClass: "bg-slate-950/55 border-white/25 text-white shadow-xl backdrop-blur-md",
    textClass: "text-white",
    mutedClass: "text-sky-100/85",
    optionClass: "bg-white/10 border-white/25 text-white hover:bg-white/20",
    optionSelectedClass: "bg-white/25 border-white text-white",
    accentBarClass: "bg-cyan-300",
  },
  {
    id: "sunset-gradient",
    name: "Sunset Gradient",
    description: "Warm coral and golden dusk",
    isDark: false,
    previewStyle: "linear-gradient(135deg, #FFF1F2 0%, #FED7AA 50%, #FDBA74 100%)",
    cardClass: "bg-white/90 border-orange-200 text-slate-900 shadow-lg backdrop-blur-sm",
    textClass: "text-orange-950",
    mutedClass: "text-orange-800/75",
    optionClass: "bg-white/90 border-orange-200 text-slate-800 hover:border-orange-500",
    optionSelectedClass: "bg-orange-100 border-orange-600 text-orange-950",
    accentBarClass: "bg-orange-500",
  },
  {
    id: "aurora",
    name: "Aurora",
    description: "Emerald, teal & violet glow",
    isDark: true,
    previewStyle:
      "radial-gradient(circle at 20% 20%, rgba(52,211,153,0.45), transparent 50%), radial-gradient(circle at 80% 30%, rgba(167,139,250,0.45), transparent 50%), linear-gradient(135deg, #064E3B 0%, #0F172A 60%, #312E81 100%)",
    cardClass: "bg-slate-950/65 border-emerald-300/25 text-white shadow-xl backdrop-blur-md",
    textClass: "text-white",
    mutedClass: "text-emerald-100/80",
    optionClass: "bg-white/10 border-white/20 text-white hover:border-emerald-300",
    optionSelectedClass: "bg-emerald-500/25 border-emerald-300 text-white",
    accentBarClass: "bg-emerald-400",
  },
  {
    id: "soft-pastel",
    name: "Soft Pastel",
    description: "Airy mint, blush & sky",
    isDark: false,
    previewStyle: "linear-gradient(135deg, #FDF2F8 0%, #ECFEFF 50%, #F0FDF4 100%)",
    cardClass: "bg-white/90 border-pink-200/80 text-slate-900 shadow-md backdrop-blur-sm",
    textClass: "text-slate-900",
    mutedClass: "text-slate-600",
    optionClass: "bg-white/95 border-slate-200 text-slate-800 hover:border-pink-400",
    optionSelectedClass: "bg-pink-50 border-pink-500 text-pink-950",
    accentBarClass: "bg-pink-500",
  },
  {
    id: "abstract-shapes",
    name: "Abstract Shapes",
    description: "Soft layered orb silhouettes",
    isDark: false,
    previewStyle:
      "radial-gradient(circle at 12% 18%, rgba(168,85,247,0.22) 0 18%, transparent 19%), radial-gradient(circle at 86% 78%, rgba(59,130,246,0.22) 0 22%, transparent 23%), radial-gradient(circle at 75% 15%, rgba(236,72,153,0.16) 0 12%, transparent 13%), linear-gradient(135deg, #FAF5FF 0%, #EFF6FF 100%)",
    cardClass: "bg-white/92 border-purple-200 text-slate-900 shadow-lg backdrop-blur-sm",
    textClass: "text-slate-900",
    mutedClass: "text-slate-600",
    optionClass: "bg-white border-purple-200 text-slate-800 hover:border-purple-500",
    optionSelectedClass: "bg-purple-100 border-purple-600 text-purple-950",
    accentBarClass: "bg-purple-600",
  },
  {
    id: "geometric-pattern",
    name: "Geometric Pattern",
    description: "Subtle architectural dot grid",
    isDark: false,
    previewStyle:
      "radial-gradient(#C4B5FD 1.25px, transparent 1.25px) 0 0 / 20px 20px, linear-gradient(135deg, #F8FAFC 0%, #F5F3FF 100%)",
    cardClass: "bg-white/95 border-indigo-200 text-slate-900 shadow-md",
    textClass: "text-slate-900",
    mutedClass: "text-slate-600",
    optionClass: "bg-white border-indigo-200 text-slate-800 hover:border-indigo-500",
    optionSelectedClass: "bg-indigo-50 border-indigo-600 text-indigo-950",
    accentBarClass: "bg-indigo-600",
  },
  {
    id: "mesh-gradient",
    name: "Mesh Gradient",
    description: "Modern blended color mesh",
    isDark: false,
    previewStyle:
      "radial-gradient(at 0% 0%, #DDD6FE 0px, transparent 55%), radial-gradient(at 100% 0%, #BAE6FD 0px, transparent 50%), radial-gradient(at 100% 100%, #FBCFE8 0px, transparent 50%), radial-gradient(at 0% 100%, #FEF3C7 0px, transparent 55%), #FFFFFF",
    cardClass: "bg-white/88 border-white text-slate-900 shadow-lg backdrop-blur-md",
    textClass: "text-slate-900",
    mutedClass: "text-slate-600",
    optionClass: "bg-white/90 border-slate-200 text-slate-800 hover:border-violet-500",
    optionSelectedClass: "bg-violet-100 border-violet-600 text-violet-950",
    accentBarClass: "bg-gradient-to-r from-violet-500 via-sky-500 to-pink-500",
  },
  {
    id: "dark-purple",
    name: "Dark Purple",
    description: "Rich royal QuizArena night",
    isDark: true,
    previewStyle: "linear-gradient(135deg, #2E1065 0%, #4C1D95 55%, #1E1B4B 100%)",
    cardClass: "bg-[#1A0B2E]/85 border-purple-400/25 text-purple-50 shadow-2xl backdrop-blur-md",
    textClass: "text-white",
    mutedClass: "text-purple-200/80",
    optionClass: "bg-white/10 border-purple-300/25 text-purple-50 hover:border-purple-300",
    optionSelectedClass: "bg-purple-500/35 border-purple-300 text-white",
    accentBarClass: "bg-purple-400",
  },
  {
    id: "forest-green",
    name: "Forest Green",
    description: "Grounded botanical dark green",
    isDark: true,
    previewStyle: "linear-gradient(135deg, #052E16 0%, #14532D 55%, #065F46 100%)",
    cardClass: "bg-[#062314]/85 border-emerald-400/25 text-emerald-50 shadow-xl backdrop-blur-md",
    textClass: "text-white",
    mutedClass: "text-emerald-100/80",
    optionClass: "bg-white/10 border-emerald-300/25 text-emerald-50 hover:border-emerald-300",
    optionSelectedClass: "bg-emerald-500/30 border-emerald-300 text-white",
    accentBarClass: "bg-emerald-400",
  },
  {
    id: "warm-beige",
    name: "Warm Beige",
    description: "Soft paper reading comfort",
    isDark: false,
    previewStyle: "linear-gradient(135deg, #FAF7F2 0%, #F5EFE6 100%)",
    cardClass: "bg-[#FFFDF9] border-amber-200/70 text-stone-900 shadow-md",
    textClass: "text-stone-900",
    mutedClass: "text-stone-600",
    optionClass: "bg-white border-stone-200 text-stone-800 hover:border-amber-500",
    optionSelectedClass: "bg-amber-100 border-amber-600 text-stone-950",
    accentBarClass: "bg-amber-600",
  },
  {
    id: "cyber-neon",
    name: "Cyber Neon",
    description: "Vibrant cyan & magenta dark",
    isDark: true,
    previewStyle:
      "radial-gradient(circle at 15% 85%, rgba(236,72,153,0.35), transparent 45%), radial-gradient(circle at 85% 15%, rgba(34,211,238,0.35), transparent 45%), linear-gradient(135deg, #09090B 0%, #18181B 100%)",
    cardClass: "bg-zinc-950/85 border-cyan-400/35 text-zinc-100 shadow-2xl backdrop-blur-md",
    textClass: "text-white",
    mutedClass: "text-cyan-200/80",
    optionClass: "bg-zinc-900/90 border-cyan-500/30 text-zinc-100 hover:border-fuchsia-400",
    optionSelectedClass: "bg-cyan-500/20 border-cyan-300 text-cyan-50",
    accentBarClass: "bg-gradient-to-r from-cyan-400 to-fuchsia-500",
  },
  {
    id: "space-stars",
    name: "Space & Stars",
    description: "Deep cosmic starfield sky",
    isDark: true,
    previewStyle:
      "radial-gradient(white 1px, transparent 1px) 0 0 / 34px 34px, radial-gradient(rgba(196,181,253,0.9) 1px, transparent 1px) 17px 17px / 48px 48px, linear-gradient(135deg, #030712 0%, #1E1B4B 60%, #0F172A 100%)",
    cardClass: "bg-slate-950/80 border-indigo-400/25 text-slate-100 shadow-2xl backdrop-blur-md",
    textClass: "text-white",
    mutedClass: "text-indigo-200/80",
    optionClass: "bg-white/10 border-indigo-300/25 text-slate-100 hover:border-indigo-300",
    optionSelectedClass: "bg-indigo-500/30 border-indigo-300 text-white",
    accentBarClass: "bg-indigo-400",
  },
];

export const ANIMATION_EFFECTS: AnimationEffectDef[] = [
  { id: "fade-in", name: "Fade In", description: "Smooth opacity entrance", cssClass: "qf-anim-fade-in" },
  { id: "slide-up", name: "Slide Up", description: "Rises gently into view", cssClass: "qf-anim-slide-up" },
  { id: "slide-left", name: "Slide Left", description: "Slides in from the right", cssClass: "qf-anim-slide-left" },
  { id: "slide-right", name: "Slide Right", description: "Slides in from the left", cssClass: "qf-anim-slide-right" },
  { id: "zoom-in", name: "Zoom In", description: "Subtle zoom focus", cssClass: "qf-anim-zoom-in" },
  { id: "smooth-scale", name: "Smooth Scale", description: "Balanced scale easing", cssClass: "qf-anim-smooth-scale" },
  { id: "flip-card", name: "Flip Card", description: "3D perspective card flip", cssClass: "qf-anim-flip-card" },
  { id: "soft-bounce", name: "Soft Bounce", description: "Playful gentle settle", cssClass: "qf-anim-soft-bounce" },
  { id: "blur-reveal", name: "Blur Reveal", description: "Sharpens softly from blur", cssClass: "qf-anim-blur-reveal" },
  { id: "rotate-in", name: "Rotate In", description: "Light tilted entrance", cssClass: "qf-anim-rotate-in" },
  { id: "elastic-entrance", name: "Elastic Entrance", description: "Springy dynamic snap", cssClass: "qf-anim-elastic-entrance" },
  { id: "gradient-reveal", name: "Gradient Reveal", description: "Sweeps smoothly into view", cssClass: "qf-anim-gradient-reveal" },
  { id: "floating-elements", name: "Floating Elements", description: "Weightless subtle float", cssClass: "qf-anim-floating-elements" },
  { id: "smooth-morph", name: "Smooth Morph", description: "Fluid stretch & settle", cssClass: "qf-anim-smooth-morph" },
  { id: "minimal-motion", name: "Minimal Motion", description: "Ultra-subtle accessibility mode", cssClass: "qf-anim-minimal-motion" },
];

export const BACKGROUND_THEME_IDS = BACKGROUND_THEMES.map((t) => t.id);
export const ANIMATION_EFFECT_IDS = ANIMATION_EFFECTS.map((a) => a.id);

export function getBackgroundTheme(id?: string | null): BackgroundThemeDef {
  return BACKGROUND_THEMES.find((t) => t.id === id) ?? BACKGROUND_THEMES[0];
}

export function getAnimationEffect(id?: string | null): AnimationEffectDef {
  return ANIMATION_EFFECTS.find((a) => a.id === id) ?? ANIMATION_EFFECTS[0];
}
