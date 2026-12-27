"use client";

import { getLeagueForRating } from "@/lib/arena/rating";
import { cn } from "@/lib/utils";

interface LeagueBadgeProps {
  rating: number;
  size?: "sm" | "md" | "lg";
  showRating?: boolean;
  className?: string;
}

export function LeagueBadge({
  rating,
  size = "md",
  showRating = false,
  className,
}: LeagueBadgeProps) {
  const league = getLeagueForRating(rating);
  const sizes = {
    sm: "text-xs px-2 py-0.5 gap-1",
    md: "text-xs font-bold px-2.5 py-1 gap-1.5",
    lg: "text-sm font-extrabold px-3.5 py-1.5 gap-2",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border font-semibold whitespace-nowrap",
        league.bgClass,
        league.borderClass,
        league.colorClass,
        sizes[size],
        className
      )}
    >
      <span aria-hidden="true">{league.icon}</span>
      <span>{league.name}</span>
      {showRating && <span className="tabular-nums opacity-85">• {rating} RP</span>}
    </span>
  );
}
