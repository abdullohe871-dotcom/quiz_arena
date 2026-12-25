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
  const iconSize =
    size === "sm" ? "h-8 w-8 rounded-lg" : size === "lg" ? "h-11 w-11 rounded-2xl" : "h-9 w-9 rounded-xl";
  const textSize =
    size === "sm" ? "text-base" : size === "lg" ? "text-2xl" : "text-lg";

  const displayName = siteConfig.name || "QuizArena";
  const isQuizArena = displayName.toLowerCase() === "quizarena";

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`relative flex items-center justify-center shrink-0 bg-gradient-to-br from-blue-700 via-blue-600 to-sky-500 shadow-sm ring-1 ring-white/15 ${iconSize}`}
      >
        <svg
          viewBox="0 0 64 64"
          className={size === "sm" ? "h-5 w-5" : size === "lg" ? "h-7 w-7" : "h-6 w-6"}
          fill="none"
          aria-hidden="true"
        >
          <circle cx="30" cy="32" r="14.5" stroke="#FFFFFF" strokeWidth="5.5" />
          <path
            d="M38.5 40.5L48 50"
            stroke="#FFFFFF"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          <path
            d="M23.5 32.2L28.2 36.8L37 27.5"
            stroke="#FFFFFF"
            strokeWidth="4.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="49" cy="15" r="5.5" fill="#34D399" />
        </svg>
      </div>
      {!compact && (
        <span className={`font-bold tracking-tight leading-none ${textSize}`}>
          {isQuizArena ? (
            <>
              <span className={inverted ? "text-white" : "text-foreground"}>Quiz</span>
              <span className={inverted ? "text-blue-300" : "text-primary"}>Arena</span>
            </>
          ) : (
            <span className={inverted ? "text-white" : "text-foreground"}>{displayName}</span>
          )}
        </span>
      )}
    </div>
  );
}
