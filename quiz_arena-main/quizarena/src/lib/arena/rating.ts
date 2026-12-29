import type { ArenaAchievementDef, ArenaLeagueId, ArenaLeagueMeta } from "@/types/arena";

export const ARENA_STARTING_RATING = 600;
export const ARENA_QUESTION_COUNTS = [15, 20, 25] as const;
export const ARENA_QUESTION_TIME_SECONDS = 15;
export const ARENA_TIEBREAKER_QUESTIONS = 3;

export const ARENA_LEAGUES: ArenaLeagueMeta[] = [
  {
    id: "bronze",
    name: "Bronze",
    icon: "🥉",
    min: 0,
    max: 999,
    colorClass: "text-amber-600 dark:text-amber-400",
    bgClass: "bg-amber-500/10",
    borderClass: "border-amber-500/30",
    barClass: "bg-amber-500",
  },
  {
    id: "silver",
    name: "Silver",
    icon: "🥈",
    min: 1000,
    max: 1499,
    colorClass: "text-slate-600 dark:text-slate-300",
    bgClass: "bg-slate-400/15",
    borderClass: "border-slate-400/35",
    barClass: "bg-slate-400",
  },
  {
    id: "gold",
    name: "Gold",
    icon: "🥇",
    min: 1500,
    max: 1999,
    colorClass: "text-yellow-600 dark:text-yellow-400",
    bgClass: "bg-yellow-500/15",
    borderClass: "border-yellow-500/35",
    barClass: "bg-yellow-400",
  },
  {
    id: "platinum",
    name: "Platinum",
    icon: "💠",
    min: 2000,
    max: 2499,
    colorClass: "text-cyan-600 dark:text-cyan-300",
    bgClass: "bg-cyan-500/15",
    borderClass: "border-cyan-500/35",
    barClass: "bg-cyan-400",
  },
  {
    id: "diamond",
    name: "Diamond",
    icon: "💎",
    min: 2500,
    max: 2999,
    colorClass: "text-indigo-600 dark:text-indigo-300",
    bgClass: "bg-indigo-500/15",
    borderClass: "border-indigo-500/35",
    barClass: "bg-indigo-400",
  },
  {
    id: "master",
    name: "Master",
    icon: "👑",
    min: 3000,
    max: 99999,
    colorClass: "text-rose-600 dark:text-rose-300",
    bgClass: "bg-rose-500/15",
    borderClass: "border-rose-500/35",
    barClass: "bg-rose-400",
  },
];

export const ARENA_ACHIEVEMENTS: ArenaAchievementDef[] = [
  {
    id: "first_victory",
    name: "First Victory",
    description: "Win your first Arena match.",
    icon: "trophy",
    target: 1,
    metric: "wins",
  },
  {
    id: "rising_challenger",
    name: "Rising Challenger",
    description: "Win 10 Arena matches.",
    icon: "flame",
    target: 10,
    metric: "wins",
  },
  {
    id: "winning_machine",
    name: "Winning Machine",
    description: "Win 25 Arena matches.",
    icon: "zap",
    target: 25,
    metric: "wins",
  },
  {
    id: "unstoppable",
    name: "Unstoppable",
    description: "Achieve 5 consecutive victories.",
    icon: "shield-check",
    target: 5,
    metric: "best_streak",
  },
  {
    id: "perfect_performance",
    name: "Perfect Performance",
    description: "Complete a match without an incorrect answer.",
    icon: "sparkles",
    target: 1,
    metric: "perfect_matches",
  },
  {
    id: "group_champion",
    name: "Group Champion",
    description: "Win a group tournament.",
    icon: "crown",
    target: 1,
    metric: "tournament_wins",
  },
  {
    id: "master_league",
    name: "Master League",
    description: "Reach 3000 Arena Rating.",
    icon: "gem",
    target: 3000,
    metric: "peak_rating",
  },
];

export function getLeagueById(id: ArenaLeagueId): ArenaLeagueMeta {
  return ARENA_LEAGUES.find((l) => l.id === id) ?? ARENA_LEAGUES[0];
}

export function getLeagueForRating(rating: number): ArenaLeagueMeta {
  for (let i = ARENA_LEAGUES.length - 1; i >= 0; i--) {
    if (rating >= ARENA_LEAGUES[i].min) return ARENA_LEAGUES[i];
  }
  return ARENA_LEAGUES[0];
}

export function getLeagueProgress(rating: number): {
  league: ArenaLeagueMeta;
  nextLeague: ArenaLeagueMeta | null;
  percent: number;
  pointsNeeded: number;
} {
  const league = getLeagueForRating(rating);
  const idx = ARENA_LEAGUES.findIndex((l) => l.id === league.id);
  const nextLeague = idx >= 0 && idx < ARENA_LEAGUES.length - 1 ? ARENA_LEAGUES[idx + 1] : null;
  if (!nextLeague) {
    return { league, nextLeague: null, percent: 100, pointsNeeded: 0 };
  }
  const span = nextLeague.min - league.min;
  const percent = Math.max(0, Math.min(100, Math.round(((rating - league.min) / span) * 100)));
  return { league, nextLeague, percent, pointsNeeded: Math.max(0, nextLeague.min - rating) };
}

/**
 * Mirrors the server-side SQL function `public.arena_calculate_delta`.
 * Used strictly for client UI previews — authoritative calculation happens on the server.
 */
export function previewRatingDelta(
  playerRating: number,
  opponentRating: number,
  outcome: "win" | "loss" | "draw",
  matchesPlayed: number
): number {
  if (outcome === "draw") return 0;
  const expected = 1 / (1 + Math.pow(10, (opponentRating - playerRating) / 400));

  if (outcome === "win") {
    if (matchesPlayed < 3) {
      const delta =
        250 - matchesPlayed * 25 + Math.round((1 - expected) * 45) - Math.round(expected * 20);
      return Math.max(120, Math.min(250, delta));
    }
    const k = Math.max(36, Math.round(180 * Math.exp(-Math.max(0, playerRating - 600) / 1700)));
    return Math.max(20, Math.min(250, Math.round(k * (1 - expected) + 18)));
  }

  if (matchesPlayed < 3) {
    const delta = 200 - matchesPlayed * 25 - (25 - Math.round(expected * 25));
    return -Math.max(25, Math.min(200, delta));
  }
  const scale = Math.min(1, Math.max(0.22, (playerRating - 300) / 2200));
  return -Math.max(25, Math.min(200, Math.round(140 * scale * (0.45 + expected))));
}

export function generateGroupInviteCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "ARENA-";
  for (let i = 0; i < 5; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}
