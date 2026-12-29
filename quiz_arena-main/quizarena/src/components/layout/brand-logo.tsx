import { siteConfig } from "@/config/site";

interface BrandLogoProps {
  inverted?: boolean;
  compact?: boolean;
  size?: "sm" | "md" | "lg";
}

export function BrandLogo({
  inverted = false,
  compact = false,
  size = "md",
}: BrandLogoProps) {
  const iconBoxSize =
    size === "sm"
      ? "h-8 w-8 rounded-lg"
      : size === "lg"
      ? "h-11 w-11 rounded-2xl"
      : "h-9 w-9 rounded-xl";

  const svgSize =
    size === "sm" ? "h-5 w-5" : size === "lg" ? "h-7 w-7" : "h-6 w-6";

  const textSize =
    size === "sm" ? "text-base" : size === "lg" ? "text-2xl" : "text-lg";

  const dotSize =
    size === "sm"
      ? "h-1.5 w-1.5"
      : size === "lg"
      ? "h-2.5 w-2.5"
      : "h-2 w-2";

  const displayName = siteConfig.name || "QuizArena";
  const isQuizArena = displayName.toLowerCase() === "quizarena";

  // Dark/Light avtomatik moslashadi; inverted={true} bo‘lsa doim dark/volt ko‘rinishda chiqadi
  const boxClass = inverted
    ? "bg-[#090B10] ring-1 ring-white/15"
    : "bg-qa-surface ring-1 ring-qa-border shadow-sm";

  const primaryArcClass = inverted ? "fill-[#F5F7FC]" : "fill-[var(--qa-text)]";
  const accentArcClass = inverted ? "fill-[#C9FF2E]" : "fill-[var(--qa-accent)]";

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`relative flex items-center justify-center shrink-0 ${boxClass} ${iconBoxSize}`}
      >
        <svg
          viewBox="0 0 128 128"
          className={svgSize}
          fill="none"
          aria-hidden="true"
        >
          {/* Opponent α (Upper-Left Arc) */}
          <path
            d="M 28.45 93.19 A 46 46 0 0 1 93.19 28.45 L 78.21 43.43 A 25 25 0 0 0 43.43 78.21 Z"
            className={primaryArcClass}
          />
          {/* Opponent β (Lower-Right Arc) */}
          <path
            d="M 99.55 34.81 A 46 46 0 0 1 34.81 99.55 L 49.79 84.57 A 25 25 0 0 0 84.57 49.79 Z"
            className={accentArcClass}
          />
          {/* Breakthrough Q-Strike Vector */}
          <path
            d="M 67.18 80.62 L 80.62 67.18 L 113.14 99.70 L 99.70 113.14 Z"
            className={accentArcClass}
          />
        </svg>
      </div>

      {!compact && (
        <span
          className={`inline-flex items-baseline font-display tracking-[-0.045em] leading-none ${textSize}`}
        >
          {isQuizArena ? (
            <>
              <span
                className={
                  inverted
                    ? "font-bold text-[#F5F7FC]"
                    : "font-bold text-foreground"
                }
              >
                Quiz
              </span>
              <span
                className={
                  inverted
                    ? "font-normal text-[#D3D5DA]"
                    : "font-normal text-[var(--qa-text-secondary)]"
                }
              >
                Arena
              </span>
              <span
                aria-hidden="true"
                className={`ml-1.5 inline-block rotate-45 rounded-[2px] ${dotSize} ${
                  inverted ? "bg-[#C9FF2E]" : "bg-[var(--qa-accent)]"
                }`}
              />
            </>
          ) : (
            <span
              className={
                inverted
                  ? "font-bold text-[#F5F7FC]"
                  : "font-bold text-foreground"
              }
            >
              {displayName}
            </span>
          )}
        </span>
      )}
    </div>
  );
}