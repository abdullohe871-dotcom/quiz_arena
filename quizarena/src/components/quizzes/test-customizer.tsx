"use client";

import { useState } from "react";
import { ArrowLeft, Check, Clock, Palette, Play, RotateCcw, Sparkles } from "lucide-react";
import {
  ANIMATION_EFFECTS,
  BACKGROUND_THEMES,
  DEFAULT_ANIMATION_EFFECT,
  DEFAULT_BACKGROUND_THEME,
  getAnimationEffect,
  getBackgroundTheme,
  type AnimationEffectId,
  type BackgroundThemeId,
} from "@/config/test-themes";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const SAMPLE_OPTIONS = [
  { id: "A", label: "Paris" },
  { id: "B", label: "London" },
  { id: "C", label: "Tashkent" },
  { id: "D", label: "Madrid" },
];

export function TestCustomizer({
  initialBackground,
  initialAnimation,
  quizTitle,
  onApply,
  onBack,
}: {
  initialBackground: BackgroundThemeId;
  initialAnimation: AnimationEffectId;
  quizTitle?: string;
  onApply: (background: BackgroundThemeId, animation: AnimationEffectId) => void;
  onBack: () => void;
}) {
  const [selectedBg, setSelectedBg] = useState<BackgroundThemeId>(initialBackground);
  const [selectedAnim, setSelectedAnim] = useState<AnimationEffectId>(initialAnimation);
  const [previewKey, setPreviewKey] = useState(0);
  const [sampleSelected, setSampleSelected] = useState<string>("C");

  const theme = getBackgroundTheme(selectedBg);
  const anim = getAnimationEffect(selectedAnim);

  const replayAnimation = (animId?: AnimationEffectId) => {
    if (animId) setSelectedAnim(animId);
    setPreviewKey((k) => k + 1);
  };

  const resetDefaults = () => {
    setSelectedBg(DEFAULT_BACKGROUND_THEME);
    setSelectedAnim(DEFAULT_ANIMATION_EFFECT);
    setPreviewKey((k) => k + 1);
  };

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Test Editor
          </button>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight">Customize Your Test</h1>
            <Badge variant="pro">15 Themes • 15 Animations</Badge>
          </div>
          <p className="text-sm text-muted-foreground">
            {quizTitle
              ? `Personalize the appearance of "${quizTitle}" before saving or publishing.`
              : "Choose a background theme and question transition animation for your test."}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={resetDefaults} className="gap-1.5">
            <RotateCcw className="h-4 w-4" />
            Reset to Default
          </Button>
          <Button
            onClick={() => onApply(selectedBg, selectedAnim)}
            className="gap-1.5"
          >
            <Check className="h-4 w-4" />
            Apply Customization
          </Button>
        </div>
      </div>

      {/* Live Preview (Top on mobile, sticky side/top panel on desktop) */}
      <Card className="overflow-hidden border-primary/25 shadow-qf-card">
        <CardHeader className="pb-3 flex flex-row items-center justify-between gap-2">
          <CardTitle className="text-base flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" />
            Live Preview
          </CardTitle>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-xs">
              {theme.name}
            </Badge>
            <Badge variant="secondary" className="text-xs">
              {anim.name}
            </Badge>
            <Button
              size="sm"
              variant="outline"
              onClick={() => replayAnimation()}
              className="h-8 gap-1 text-xs"
            >
              <Play className="h-3.5 w-3.5" />
              Replay
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div
            className="p-5 sm:p-8 transition-all duration-300"
            style={{ background: theme.previewStyle }}
          >
            <div className="max-w-xl mx-auto space-y-4">
              {/* Simulated Header: Progress + Timer */}
              <div className="flex items-center justify-between gap-3">
                <span className={`text-xs font-semibold ${theme.textClass}`}>
                  Question 2 of 10
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold border ${
                    theme.isDark
                      ? "bg-white/10 border-white/20 text-white"
                      : "bg-white/90 border-slate-200 text-slate-800"
                  }`}
                >
                  <Clock className="h-3.5 w-3.5" />
                  00:24
                </span>
              </div>

              <div
                className={`h-2 rounded-full overflow-hidden ${
                  theme.isDark ? "bg-white/15" : "bg-black/10"
                }`}
              >
                <div
                  className={`h-full w-2/5 rounded-full transition-all ${theme.accentBarClass}`}
                />
              </div>

              {/* Animated Question Card */}
              <div
                key={`${selectedBg}-${selectedAnim}-${previewKey}`}
                className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${theme.cardClass} ${anim.cssClass}`}
              >
                <div className="space-y-1">
                  <div className={`text-[11px] font-bold uppercase tracking-wider ${theme.mutedClass}`}>
                    {quizTitle || "Sample Test Question"}
                  </div>
                  <h3 className={`text-base sm:text-lg font-bold leading-snug ${theme.textClass}`}>
                    Which city is the capital of Uzbekistan?
                  </h3>
                </div>

                <div className="grid sm:grid-cols-2 gap-2.5">
                  {SAMPLE_OPTIONS.map((opt) => {
                    const isActive = sampleSelected === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSampleSelected(opt.id)}
                        className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium transition-all ${
                          isActive ? theme.optionSelectedClass : theme.optionClass
                        }`}
                      >
                        <span className="h-6 w-6 rounded-md bg-black/10 flex items-center justify-center text-xs font-bold shrink-0">
                          {opt.id}
                        </span>
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Section 1: 15 Background Themes */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Palette className="h-4 w-4 text-primary" />
            Backgrounds (15 Themes)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {BACKGROUND_THEMES.map((item) => {
              const active = selectedBg === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedBg(item.id)}
                  className={`group relative text-left rounded-xl border overflow-hidden transition-all ${
                    active
                      ? "border-primary ring-2 ring-primary/30 shadow-md scale-[1.02]"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <div
                    className="h-20 w-full relative"
                    style={{ background: item.previewStyle }}
                  >
                    {active && (
                      <span className="absolute top-2 right-2 h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                    )}
                  </div>
                  <div className="p-2.5 bg-card">
                    <div className="text-xs font-bold truncate">{item.name}</div>
                    <div className="text-[11px] text-muted-foreground truncate">
                      {item.description}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Section 2: 15 Animation Effects */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" />
            Animations (15 Effects)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {ANIMATION_EFFECTS.map((effect) => {
              const active = selectedAnim === effect.id;
              return (
                <div
                  key={effect.id}
                  onClick={() => replayAnimation(effect.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      replayAnimation(effect.id);
                    }
                  }}
                  className={`flex items-center justify-between gap-3 rounded-xl border p-3.5 cursor-pointer transition-all ${
                    active
                      ? "border-primary bg-qf-soft/50 ring-2 ring-primary/20"
                      : "border-border hover:border-primary/40 hover:bg-muted/30"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-bold truncate">{effect.name}</span>
                      {active && <Check className="h-3.5 w-3.5 text-primary shrink-0" />}
                    </div>
                    <p className="text-xs text-muted-foreground truncate">
                      {effect.description}
                    </p>
                  </div>
                  <Button
                    type="button"
                    size="sm"
                    variant={active ? "default" : "outline"}
                    onClick={(e) => {
                      e.stopPropagation();
                      replayAnimation(effect.id);
                    }}
                    className="h-8 px-2.5 text-xs gap-1 shrink-0"
                  >
                    <Play className="h-3 w-3" />
                    Preview
                  </Button>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Bottom Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <Button variant="ghost" onClick={onBack} className="gap-1.5">
          <ArrowLeft className="h-4 w-4" />
          Back to Test Editor
        </Button>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={resetDefaults} className="gap-1.5">
            <RotateCcw className="h-4 w-4" />
            Reset to Default
          </Button>
          <Button
            onClick={() => onApply(selectedBg, selectedAnim)}
            className="gap-1.5"
          >
            <Check className="h-4 w-4" />
            Apply Customization
          </Button>
        </div>
      </div>
    </div>
  );
}
