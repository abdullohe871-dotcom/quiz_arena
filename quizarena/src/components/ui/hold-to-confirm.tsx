"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface HoldToConfirmProps {
  onConfirm: () => void | Promise<void>;
  label?: string;
  holdingLabel?: string;
  confirmedLabel?: string;
  durationMs?: number;
  disabled?: boolean;
  className?: string;
  size?: "sm" | "default";
}

/**
 * Accessible "Hold to Confirm" control for irreversible actions
 * (delete quiz, delete question, leave live game, reset progress, etc.).
 * Supports mouse, touch (pointer events), and keyboard (Space/Enter).
 */
export function HoldToConfirm({
  onConfirm,
  label = "Hold to delete",
  holdingLabel = "Keep holding...",
  confirmedLabel = "Confirmed",
  durationMs = 1600,
  disabled = false,
  className,
  size = "sm",
}: HoldToConfirmProps) {
  const [progress, setProgress] = useState(0);
  const [holding, setHolding] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number>(0);
  const triggeredRef = useRef(false);

  const stopTimer = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const reset = useCallback(() => {
    stopTimer();
    setHolding(false);
    if (!triggeredRef.current) {
      setProgress(0);
    }
  }, [stopTimer]);

  const finish = useCallback(async () => {
    if (triggeredRef.current) return;
    triggeredRef.current = true;
    stopTimer();
    setHolding(false);
    setProgress(100);
    setConfirmed(true);
    try {
      await onConfirm();
    } finally {
      setTimeout(() => {
        triggeredRef.current = false;
        setConfirmed(false);
        setProgress(0);
      }, 900);
    }
  }, [onConfirm, stopTimer]);

  const startHold = useCallback(() => {
    if (disabled || triggeredRef.current) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      void finish();
      return;
    }

    stopTimer();
    setHolding(true);
    startRef.current = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startRef.current;
      const pct = Math.min((elapsed / durationMs) * 100, 100);
      setProgress(pct);
      if (pct >= 100) {
        void finish();
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [disabled, durationMs, finish, stopTimer]);

  useEffect(() => stopTimer, [stopTimer]);

  const radius = 8;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (progress / 100) * circumference;

  return (
    <button
      type="button"
      disabled={disabled}
      onPointerDown={startHold}
      onPointerUp={reset}
      onPointerLeave={reset}
      onPointerCancel={reset}
      onKeyDown={(e) => {
        if ((e.key === " " || e.key === "Enter") && !e.repeat) {
          e.preventDefault();
          startHold();
        }
      }}
      onKeyUp={(e) => {
        if (e.key === " " || e.key === "Enter") {
          e.preventDefault();
          reset();
        }
      }}
      aria-label={label}
      className={cn(
        "relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full border font-medium select-none touch-none transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50 disabled:pointer-events-none",
        size === "sm" ? "h-8 px-3 text-xs" : "h-10 px-4 text-sm",
        confirmed
          ? "border-emerald-400 bg-emerald-600 text-white"
          : holding
          ? "border-primary text-white shadow-qf scale-[0.98]"
          : "border-destructive/30 bg-card text-destructive hover:bg-destructive/5",
        className
      )}
    >
      {/* Expanding cobalt gradient fill */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 bg-qf-primary transition-[width] duration-75"
        style={{ width: confirmed ? "100%" : `${progress}%`, opacity: confirmed ? 0 : 0.95 }}
      />

      {/* Circular progress indicator */}
      <span className="relative z-10 flex items-center gap-1.5">
        {confirmed ? (
          <Check className="h-3.5 w-3.5" />
        ) : (
          <svg className="h-4 w-4 -rotate-90" viewBox="0 0 20 20" aria-hidden="true">
            <circle
              cx="10"
              cy="10"
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.25"
              strokeWidth="2.2"
            />
            <circle
              cx="10"
              cy="10"
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              strokeLinecap="round"
            />
          </svg>
        )}
        <span>{confirmed ? confirmedLabel : holding ? holdingLabel : label}</span>
      </span>
    </button>
  );
}
