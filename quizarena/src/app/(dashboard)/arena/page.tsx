import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { ArenaClient } from "@/components/arena/arena-client";
import type {
  ArenaGroupRecord,
  ArenaInitialData,
  ArenaInvitationRecord,
  ArenaLeaderboardRow,
  ArenaProfileRecord,
  ArenaRatingHistoryPoint,
  ArenaTab,
} from "@/types/arena";
import { ARENA_STARTING_RATING } from "@/lib/arena/rating";

export const dynamic = "force-dynamic";

const VALID_TABS: ArenaTab[] = [
  "home",
  "duel",
  "groups",
  "invite",
  "achievements",
  "stats",
  "leaderboard",
];

function sanitizeUsername(raw: string, fallbackId: string): string {
  const cleaned = raw.trim().replace(/[^a-zA-Z0-9_\s-]/g, "").replace(/\s+/g, "_");
  return cleaned.length >= 2 ? cleaned.slice(0, 32) : `player_${fallbackId.slice(0, 6)}`;
}

function buildFallbackProfile(userId: string, username: string): ArenaProfileRecord {
  return {
    user_id: userId,
    username,
    avatar_url: null,
    rating: ARENA_STARTING_RATING,
    peak_rating: ARENA_STARTING_RATING,
    league: "bronze",
    wins: 0,
    losses: 0,
    draws: 0,
    current_streak: 0,
    best_streak: 0,
    perfect_matches: 0,
    tournament_wins: 0,
    total_answered: 0,
    total_correct: 0,
    total_response_ms: 0,
  };
}

export default async function ArenaPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const params = await searchParams;
  const initialTab: ArenaTab = VALID_TABS.includes(params.tab as ArenaTab)
    ? (params.tab as ArenaTab)
    : "home";

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/auth/login");

  // Safely fall back to user-scoped client if SUPABASE_SERVICE_ROLE_KEY is missing in Vercel
  let db = supabase;
  try {
    db = createAdminClient();
  } catch (err) {
    console.warn("[ArenaPage] createAdminClient unavailable, using session client:", err);
  }

  const fallbackUsername = sanitizeUsername(user.email?.split("@")[0] || "player", user.id);
  let arenaProfile: ArenaProfileRecord = buildFallbackProfile(user.id, fallbackUsername);

  try {
    const { data: existingProfile } = await db
      .from("arena_profiles")
      .select("*")
      .eq("user_id", user.id)
      .maybeSingle();

    if (existingProfile) {
      arenaProfile = existingProfile as ArenaProfileRecord;
    } else {
      const { data: baseProfile } = await db
        .from("profiles")
        .select("full_name, avatar_url")
        .eq("id", user.id)
        .maybeSingle();

      const usernameBase = sanitizeUsername(
        baseProfile?.full_name || user.email?.split("@")[0] || "player",
        user.id
      );

      arenaProfile = buildFallbackProfile(user.id, usernameBase);

      for (let attempt = 0; attempt < 3; attempt++) {
        const candidate =
          attempt === 0 ? usernameBase : `${usernameBase}_${Math.floor(100 + Math.random() * 899)}`;
        const { data, error } = await db
          .from("arena_profiles")
          .insert({
            user_id: user.id,
            username: candidate,
            avatar_url: baseProfile?.avatar_url ?? null,
            rating: ARENA_STARTING_RATING,
            peak_rating: ARENA_STARTING_RATING,
            league: "bronze",
          })
          .select("*")
          .single();
        if (!error && data) {
          arenaProfile = data as ArenaProfileRecord;
          break;
        }
      }
    }
  } catch (err) {
    console.error("[ArenaPage] Profile load/create error:", err);
  }

  let globalRank = 1;
  let leaderboard: ArenaLeaderboardRow[] = [];
  let groupRecords: ArenaGroupRecord[] = [];
  let invitations: ArenaInvitationRecord[] = [];
  let unlockedAchievementIds: string[] = [];
  let ratingHistory: ArenaRatingHistoryPoint[] = [];

  try {
    const [lbRes, rankRes, groupsRes, myMembershipsRes, achRes, histRes, invRes] =
      await Promise.all([
        db.rpc("get_top_50_leaderboard"),
        db.rpc("get_my_arena_rank", { p_user_id: user.id }),
        db
          .from("arena_groups")
          .select("*")
          .eq("visibility", "public")
          .order("created_at", { ascending: false })
          .limit(30),
        db.from("arena_group_members").select("group_id").eq("user_id", user.id),
        db.from("arena_user_achievements").select("achievement_id").eq("user_id", user.id),
        db
          .from("arena_rating_history")
          .select("rating_after, delta, created_at")
          .eq("user_id", user.id)
          .order("created_at", { ascending: true })
          .limit(30),
        db
          .from("arena_invitations")
          .select("*")
          .or(`sender_id.eq.${user.id},recipient_id.eq.${user.id}`)
          .order("created_at", { ascending: false })
          .limit(20),
      ]);

    if (!lbRes.error && Array.isArray(lbRes.data)) {
      leaderboard = lbRes.data as ArenaLeaderboardRow[];
    }
    if (!rankRes.error && rankRes.data != null) {
      globalRank = Number(rankRes.data) || 1;
    }

    const joinedSet = new Set<string>(
      !myMembershipsRes.error && Array.isArray(myMembershipsRes.data)
        ? myMembershipsRes.data.map((m) => m.group_id)
        : []
    );

    let allGroups =
      !groupsRes.error && Array.isArray(groupsRes.data) ? groupsRes.data : [];

    const missingJoinedIds = [...joinedSet].filter(
      (id) => !allGroups.some((g) => g.id === id)
    );
    if (missingJoinedIds.length > 0) {
      const { data: privGroups } = await db
        .from("arena_groups")
        .select("*")
        .in("id", missingJoinedIds);
      if (privGroups) allGroups = [...privGroups, ...allGroups];
    }

    groupRecords = allGroups.map((g) => ({
      id: g.id,
      name: g.name,
      owner_id: g.owner_id,
      visibility: g.visibility,
      rating_mode: g.rating_mode,
      tournament_format: g.tournament_format,
      max_participants: g.max_participants,
      question_count: g.question_count,
      invite_code: g.invite_code,
      member_count: 1,
      joined: joinedSet.has(g.id),
      created_at: g.created_at,
    }));

    if (!achRes.error && Array.isArray(achRes.data)) {
      unlockedAchievementIds = achRes.data.map((a) => a.achievement_id);
    }

    if (!histRes.error && Array.isArray(histRes.data)) {
      ratingHistory = histRes.data as ArenaRatingHistoryPoint[];
    }

    const rawInvites = !invRes.error && Array.isArray(invRes.data) ? invRes.data : [];
    const userIdsForNames = [
      ...new Set(rawInvites.flatMap((i) => [i.sender_id, i.recipient_id])),
    ];
    const nameMap = new Map<string, string>();
    if (userIdsForNames.length > 0) {
      const { data: profs } = await db
        .from("arena_profiles")
        .select("user_id, username")
        .in("user_id", userIdsForNames);
      (profs ?? []).forEach((p) => nameMap.set(p.user_id, p.username));
    }

    invitations = rawInvites.map((inv) => ({
      id: inv.id,
      sender_id: inv.sender_id,
      recipient_id: inv.recipient_id,
      sender_name: nameMap.get(inv.sender_id) ?? "Player",
      recipient_name: nameMap.get(inv.recipient_id) ?? "Player",
      question_count: inv.question_count,
      status: inv.status,
      created_at: inv.created_at,
      direction: inv.recipient_id === user.id ? "incoming" : "outgoing",
    }));
  } catch (err) {
    console.error("[ArenaPage] Data fetch error:", err);
  }

  const initialData: ArenaInitialData = {
    profile: arenaProfile,
    globalRank,
    leaderboard,
    groups: groupRecords,
    invitations,
    unlockedAchievementIds,
    ratingHistory,
    recentMatches: [],
  };

  return <ArenaClient initialData={initialData} initialTab={initialTab} />;
}