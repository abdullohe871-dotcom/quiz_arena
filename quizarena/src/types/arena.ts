export type ArenaLeagueId =
  | "bronze"
  | "silver"
  | "gold"
  | "platinum"
  | "diamond"
  | "master";

export type ArenaTab =
  | "home"
  | "duel"
  | "groups"
  | "invite"
  | "achievements"
  | "stats"
  | "leaderboard";

export type ArenaInvitationStatus =
  | "pending"
  | "accepted"
  | "declined"
  | "expired"
  | "cancelled";

export interface ArenaLeagueMeta {
  id: ArenaLeagueId;
  name: string;
  icon: string;
  min: number;
  max: number;
  colorClass: string;
  bgClass: string;
  borderClass: string;
  barClass: string;
}

export interface ArenaProfileRecord {
  user_id: string;
  username: string;
  avatar_url: string | null;
  rating: number;
  peak_rating: number;
  league: ArenaLeagueId;
  wins: number;
  losses: number;
  draws: number;
  current_streak: number;
  best_streak: number;
  perfect_matches: number;
  tournament_wins: number;
  total_answered: number;
  total_correct: number;
  total_response_ms: number;
}

export interface ArenaLeaderboardRow {
  rank_position: number;
  user_id: string;
  username: string;
  avatar_url: string | null;
  league: ArenaLeagueId;
  rating: number;
  wins: number;
  losses: number;
  draws: number;
  best_streak: number;
  win_rate: number;
}

export interface ArenaGroupRecord {
  id: string;
  name: string;
  owner_id: string;
  visibility: "public" | "private";
  rating_mode: "with_points" | "without_points";
  tournament_format: "single_elimination" | "round_robin";
  max_participants: number;
  question_count: 15 | 20 | 25;
  invite_code: string;
  member_count: number;
  joined: boolean;
  created_at: string;
}

export interface ArenaInvitationRecord {
  id: string;
  sender_id: string;
  recipient_id: string;
  sender_name: string;
  recipient_name: string;
  question_count: 15 | 20 | 25;
  status: ArenaInvitationStatus;
  created_at: string;
  direction: "incoming" | "outgoing";
}

export interface ArenaRatingHistoryPoint {
  rating_after: number;
  delta: number;
  created_at: string;
}

export interface ArenaMatchSummary {
  id: string;
  opponent_name: string;
  opponent_rating: number;
  user_score: number;
  opponent_score: number;
  outcome: "win" | "loss" | "draw";
  delta: number;
  subject: string;
  question_count: number;
  is_tiebreaker: boolean;
  created_at: string;
}

export interface ArenaAchievementDef {
  id: string;
  name: string;
  description: string;
  icon: "trophy" | "flame" | "zap" | "shield-check" | "sparkles" | "crown" | "gem";
  target: number;
  metric: keyof Pick<
    ArenaProfileRecord,
    "wins" | "best_streak" | "perfect_matches" | "tournament_wins" | "peak_rating"
  >;
}

export interface ArenaInitialData {
  profile: ArenaProfileRecord;
  globalRank: number;
  leaderboard: ArenaLeaderboardRow[];
  groups: ArenaGroupRecord[];
  invitations: ArenaInvitationRecord[];
  unlockedAchievementIds: string[];
  ratingHistory: ArenaRatingHistoryPoint[];
  recentMatches: ArenaMatchSummary[];
}
