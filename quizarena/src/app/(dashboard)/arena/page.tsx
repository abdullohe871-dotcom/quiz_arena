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

  const admin = createAdminClient();

  // Ensure user has an Arena profile starting at 600 RP (Bronze League)
  let { data: arenaProfile } = await admin
    .from("arena_profiles")
    .select("*")
    .eq("user_id", user.id)
    .maybeSingle();

  if (!arenaProfile) {
    const { data: baseProfile } = await admin
      .from("profiles")
      .select("full_name, avatar_url")
      .eq("id", user.id)
      .maybeSingle();

    const usernameBase = sanitizeUsername(
      baseProfile?.full_name || user.email?.split("@")[0] || "player",
      user.id
    );

    let inserted = null;
    for (let attempt = 0; attempt < 3; attempt++) {
      const candidate =
        attempt === 0 ? usernameBase : `${usernameBase}_${Math.floor(100 + Math.random() * 899)}`;
      const { data, error } = await admin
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
        inserted = data;
        break;
      }
    }
    arenaProfile = inserted ?? {
      user_id: user.id,
      username: usernameBase,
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

  // Parallel server fetches (strictly real DB rows)
  const [lbRes, rankRes, groupsRes, myMembershipsRes, achRes, histRes, invRes] = await Promise.all([
    admin.rpc("get_top_50_leaderboard"),
    admin.rpc("get_my_arena_rank", { p_user_id: user.id }),
    admin
      .from("arena_groups")
      .select("*")
      .eq("visibility", "public")
      .order("created_at", { ascending: false })
      .limit(30),
    admin.from("arena_group_members").select("group_id").eq("user_id", user.id),
    admin.from("arena_user_achievements").select("achievement_id").eq("user_id", user.id),
    admin
      .from("arena_rating_history")
      .select("rating_after, delta, created_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: true })
      .limit(30),
    admin
      .from("arena_invitations")
      .select("*")
      .or(`sender_id.eq.${user.id},recipient_id.eq.${user.id}`)
      .order("created_at", { ascending: false })
      .limit(20),
  ]);

  const joinedSet = new Set<string>((myMembershipsRes.data ?? []).map((m) => m.group_id));

  // Fetch any private groups the user belongs to
  let allGroups = groupsRes.data ?? [];
  const missingJoinedIds = [...joinedSet].filter((id) => !allGroups.some((g) => g.id === id));
  if (missingJoinedIds.length > 0) {
    const { data: privGroups } = await admin
      .from("arena_groups")
      .select("*")
      .in("id", missingJoinedIds);
    if (privGroups) allGroups = [...privGroups, ...allGroups];
  }

  const groupRecords: ArenaGroupRecord[] = allGroups.map((g) => ({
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

  const rawInvites = invRes.data ?? [];
  const userIdsForNames = [
    ...new Set(rawInvites.flatMap((i) => [i.sender_id, i.recipient_id])),
  ];
  const nameMap = new Map<string, string>();
  if (userIdsForNames.length > 0) {
    const { data: profs } = await admin
      .from("arena_profiles")
      .select("user_id, username")
      .in("user_id", userIdsForNames);
    (profs ?? []).forEach((p) => nameMap.set(p.user_id, p.username));
  }

  const invitations: ArenaInvitationRecord[] = rawInvites.map((inv) => ({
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

  const initialData: ArenaInitialData = {
    profile: arenaProfile as ArenaProfileRecord,
    globalRank: Number(rankRes.data ?? 1),
    leaderboard: (lbRes.data ?? []) as ArenaLeaderboardRow[],
    groups: groupRecords,
    invitations,
    unlockedAchievementIds: (achRes.data ?? []).map((a) => a.achievement_id),
    ratingHistory: (histRes.data ?? []) as ArenaRatingHistoryPoint[],
    recentMatches: [],
  };

  return <ArenaClient initialData={initialData} initialTab={initialTab} />;
}
