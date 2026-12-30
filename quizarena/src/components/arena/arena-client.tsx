"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Award,
  BarChart3,
  Check,
  Copy,
  Crown,
  Flame,
  Gem,
  KeyRound,
  LayoutDashboard,
  Lock,
  Plus,
  Radar,
  Share2,
  ShieldCheck,
  Sparkles,
  Swords,
  Trophy,
  UserPlus,
  Users,
  X,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { LeagueBadge } from "@/components/arena/league-badge";
import { ArenaQuizRunner } from "@/components/arena/arena-quiz-runner";
import { ArenaLiveMatch } from "@/components/arena/arena-live-match";
import { useArenaRoom } from "@/lib/arena/use-arena-room";
import type { ArenaQuestion, ArenaSubject } from "@/lib/arena/questions";
import { createClient } from "@/lib/supabase/client";
import {
  ARENA_ACHIEVEMENTS,
  ARENA_LEAGUES,
  ARENA_QUESTION_COUNTS,
  getLeagueProgress,
} from "@/lib/arena/rating";
import { cn } from "@/lib/utils";
import type {
  ArenaGroupRecord,
  ArenaInitialData,
  ArenaInvitationRecord,
  ArenaLeaderboardRow,
  ArenaTab,
} from "@/types/arena";

const TAB_ITEMS: { id: ArenaTab; label: string; icon: typeof Swords }[] = [
  { id: "home", label: "Arena Home", icon: LayoutDashboard },
  { id: "duel", label: "1v1 Duel", icon: Swords },
  { id: "groups", label: "Groups & Tournaments", icon: Users },
  { id: "invite", label: "Invite a Friend", icon: UserPlus },
  { id: "achievements", label: "Achievements", icon: Award },
  { id: "stats", label: "My Arena Statistics", icon: BarChart3 },
  { id: "leaderboard", label: "Leaderboard", icon: Trophy },
];

const ACH_ICONS = {
  trophy: Trophy,
  flame: Flame,
  zap: Zap,
  "shield-check": ShieldCheck,
  sparkles: Sparkles,
  crown: Crown,
  gem: Gem,
} as const;

export function ArenaClient({
  initialData,
  initialTab,
}: {
  initialData: ArenaInitialData;
  initialTab: ArenaTab;
}) {
  const [tab, setTab] = useState<ArenaTab>(initialTab);
  const [profile] = useState(initialData.profile);
  const [globalRank] = useState(initialData.globalRank);
  const [leaderboard] = useState<ArenaLeaderboardRow[]>(initialData.leaderboard);
  const [groups, setGroups] = useState<ArenaGroupRecord[]>(initialData.groups);
  const [invitations, setInvitations] = useState<ArenaInvitationRecord[]>(initialData.invitations);
  const [unlockedIds] = useState<string[]>(initialData.unlockedAchievementIds);
  const [toast, setToast] = useState<{ msg: string; tone: "ok" | "err" } | null>(null);

  // Duel matchmaking state
  const [duelQuestions, setDuelQuestions] = useState<15 | 20 | 25>(15);
  const [duelSubject, setDuelSubject] = useState("Mixed");
  const [searching, setSearching] = useState(false);
  const [searchRange, setSearchRange] = useState(100);
  const [activeQuestions, setActiveQuestions] = useState<ArenaQuestion[] | null>(null);
  const [loadingMatch, setLoadingMatch] = useState(false);
  const [autoStartPending, setAutoStartPending] = useState(false);

  // Jonli 1v1 xona (Supabase Realtime)
  const [liveRoomCode, setLiveRoomCode] = useState<string | null>(null);
  const [joinRoomInput, setJoinRoomInput] = useState("");
  const [isLiveHost, setIsLiveHost] = useState(false);
  const [startingLive, setStartingLive] = useState(false);

  const liveRoom = useArenaRoom({
    roomCode: liveRoomCode,
    userId: profile.user_id,
    userName: profile.username || "O'yinchi",
    isHost: isLiveHost,
  });

  // Group creation / join modal state
  const [showCreateGroup, setShowCreateGroup] = useState(false);
  const [showJoinPrivate, setShowJoinPrivate] = useState(false);
  const [groupName, setGroupName] = useState("");
  const [groupVisibility, setGroupVisibility] = useState<"public" | "private">("public");
  const [groupRatingMode, setGroupRatingMode] = useState<"with_points" | "without_points">("with_points");
  const [groupFormat, setGroupFormat] = useState<"single_elimination" | "round_robin">("single_elimination");
  const [groupMax, setGroupMax] = useState(8);
  const [groupQCount, setGroupQCount] = useState<15 | 20 | 25>(15);
  const [privateCode, setPrivateCode] = useState("");
  const [busy, setBusy] = useState(false);

  // Invite friend state
  const [inviteUsername, setInviteUsername] = useState("");
  const [inviteQCount, setInviteQCount] = useState<15 | 20 | 25>(15);

  // Selected leaderboard profile modal
  const [selectedPlayer, setSelectedPlayer] = useState<ArenaLeaderboardRow | null>(null);

  const showToast = (msg: string, tone: "ok" | "err" = "ok") => {
    setToast({ msg, tone });
    setTimeout(() => setToast(null), 3200);
  };

  // Realtime subscription for incoming invitations
  useEffect(() => {
    const supabase = createClient();
    const channel = supabase
      .channel(`arena-user-${profile.user_id}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "arena_invitations",
          filter: `recipient_id=eq.${profile.user_id}`,
        },
        () => {
          showToast("You received a new 1v1 duel invitation!");
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [profile.user_id]);

  // Helper: transition matched user straight into the live room
  const enterMatchedRoom = (row: {
    room_code: string;
    opponent_name?: string | null;
    is_host?: boolean;
  }) => {
    setSearching(false);
    setTab("duel");
    const hostFlag = Boolean(row.is_host);
    setIsLiveHost(hostFlag);
    setLiveRoomCode(row.room_code);
    if (hostFlag) {
      setAutoStartPending(true);
    }
    showToast(
      row.opponent_name
        ? `Raqib topildi: ${row.opponent_name}! O'yin boshlanmoqda...`
        : "Raqib topildi! O'yin boshlanmoqda..."
    );
  };

  // Realtime subscription for automatic matchmaking (arena_queue)
  useEffect(() => {
    if (!searching) return;

    const supabase = createClient();
    const channel = supabase
      .channel(`arena-queue-${profile.user_id}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "arena_queue",
          filter: `user_id=eq.${profile.user_id}`,
        },
        (payload) => {
          const row = payload.new as {
            status?: string;
            room_code?: string | null;
            opponent_name?: string | null;
            is_host?: boolean;
          };
          if (row?.status === "matched" && row.room_code) {
            enterMatchedRoom({
              room_code: row.room_code,
              opponent_name: row.opponent_name,
              is_host: row.is_host,
            });
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searching, profile.user_id]);

  // Expand rating range every 4s & re-check server queue
  useEffect(() => {
    if (!searching) return;
    let nextRange = 100;
    setSearchRange(100);

    const id = setInterval(async () => {
      nextRange = Math.min(500, nextRange + 50);
      setSearchRange(nextRange);

      try {
        const res = await fetch("/api/arena/matchmaking", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            username: profile.username || "O'yinchi",
            subject: duelSubject,
            questionCount: duelQuestions,
            rating: profile.rating,
            ratingRange: nextRange,
          }),
        });
        const json = await res.json();
        if (res.ok && json?.status === "matched" && json.room_code) {
          enterMatchedRoom(json);
        }
      } catch {
        // Ignore transient poll errors; Realtime listener remains active
      }
    }, 4000);

    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searching, duelSubject, duelQuestions, profile.rating, profile.username]);

  // Host auto-starts the match once connected to the matched live room
  useEffect(() => {
    if (!autoStartPending || !isLiveHost || !liveRoomCode || !liveRoom.connected) {
      return;
    }
    setAutoStartPending(false);
    void handleStartLiveMatch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoStartPending, isLiveHost, liveRoomCode, liveRoom.connected]);

  const progress = useMemo(() => getLeagueProgress(profile.rating), [profile.rating]);
  const totalMatches = profile.wins + profile.losses + profile.draws;
  const winRate = totalMatches > 0 ? Math.round((profile.wins / totalMatches) * 100) : 0;
  const accuracy =
    profile.total_answered > 0
      ? Math.round((profile.total_correct / profile.total_answered) * 100)
      : 0;
  const avgSpeed =
    profile.total_answered > 0
      ? `${(profile.total_response_ms / profile.total_answered / 1000).toFixed(1)}s`
      : "—";

  const handleFindOpponent = async () => {
    setLoadingMatch(true);
    setTab("duel");
    try {
      const res = await fetch("/api/arena/matchmaking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: profile.username || "O'yinchi",
          subject: duelSubject,
          questionCount: duelQuestions,
          rating: profile.rating,
          ratingRange: 100,
        }),
      });
      const json = await res.json();
      if (!res.ok || json.error) {
        return showToast(json.error || "Matchmaking xatosi", "err");
      }
      if (json.status === "matched" && json.room_code) {
        enterMatchedRoom(json);
      } else {
        setSearching(true);
      }
    } catch {
      showToast("Server bilan aloqa xatosi", "err");
    } finally {
      setLoadingMatch(false);
    }
  };

  const handleCancelSearch = async () => {
    setSearching(false);
    try {
      await fetch("/api/arena/matchmaking", { method: "DELETE" });
    } catch {
      // Ignore cleanup error
    }
  };

  const handleCreateGroup = async () => {
    if (!groupName.trim()) return showToast("Enter a group name", "err");
    setBusy(true);
    try {
      const res = await fetch("/api/arena/groups", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: groupName.trim(),
          visibility: groupVisibility,
          ratingMode: groupRatingMode,
          tournamentFormat: groupFormat,
          maxParticipants: groupMax,
          questionCount: groupQCount,
        }),
      });
      const json = await res.json();
      if (!res.ok) return showToast(json.error || "Failed to create group", "err");
      setGroups((prev) => [json.group as ArenaGroupRecord, ...prev]);
      setGroupName("");
      setShowCreateGroup(false);
      showToast(`Group created! Code: ${json.group.invite_code}`);
    } finally {
      setBusy(false);
    }
  };

  const handleJoinGroup = async (payload: { groupId?: string; inviteCode?: string }) => {
    setBusy(true);
    try {
      const res = await fetch("/api/arena/groups/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) return showToast(json.error || "Could not join group", "err");
      setGroups((prev) => {
        const exists = prev.some((g) => g.id === json.group.id);
        return exists
          ? prev.map((g) => (g.id === json.group.id ? (json.group as ArenaGroupRecord) : g))
          : [json.group as ArenaGroupRecord, ...prev];
      });
      setPrivateCode("");
      setShowJoinPrivate(false);
      showToast(`Joined "${json.group.name}"`);
    } finally {
      setBusy(false);
    }
  };

  const handleSendInvite = async () => {
    if (!inviteUsername.trim()) return showToast("Enter a username", "err");
    setBusy(true);
    try {
      const res = await fetch("/api/arena/groups/invitations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: inviteUsername.trim(), questionCount: inviteQCount }),
      });
      const json = await res.json();
      if (!res.ok) return showToast(json.error || "Failed to send invite", "err");
      setInvitations((prev) => [
        {
          id: json.invitation.id,
          sender_id: profile.user_id,
          recipient_id: json.invitation.recipient_id,
          sender_name: profile.username,
          recipient_name: json.recipient_name,
          question_count: json.invitation.question_count,
          status: json.invitation.status,
          created_at: json.invitation.created_at,
          direction: "outgoing",
        },
        ...prev,
      ]);
      setInviteUsername("");
      showToast(`Invitation sent to ${json.recipient_name}`);
    } finally {
      setBusy(false);
    }
  };

  const handleRespondInvite = async (
    invitationId: string,
    action: "accepted" | "declined" | "cancelled"
  ) => {
    const res = await fetch("/api/arena/groups/invitations", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ invitationId, action }),
    });
    const json = await res.json();
    if (!res.ok) return showToast(json.error || "Action failed", "err");
    setInvitations((prev) =>
      prev.map((i) => (i.id === invitationId ? { ...i, status: action } : i))
    );
    showToast(`Invitation ${action}`);
  };

  const handleStartArenaMatch = async () => {
    setLoadingMatch(true);
    try {
      const res = await fetch(
        `/api/arena/questions?subject=${encodeURIComponent(duelSubject)}&count=${duelQuestions}`
      );
      const json = await res.json();
      if (!res.ok || !Array.isArray(json.questions) || json.questions.length === 0) {
        return showToast(json.error || "Savollarni yuklab bo'lmadi", "err");
      }
      setSearching(false);
      setActiveQuestions(json.questions as ArenaQuestion[]);
    } catch {
      showToast("Server bilan aloqa xatosi", "err");
    } finally {
      setLoadingMatch(false);
    }
  };

  const generateRoomCode = () => {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let code = "";
    for (let i = 0; i < 6; i++) {
      code += chars[Math.floor(Math.random() * chars.length)];
    }
    return code;
  };

  const handleCreateLiveRoom = () => {
    const code = generateRoomCode();
    setIsLiveHost(true);
    setLiveRoomCode(code);
    showToast(`Xona yaratildi: ${code}`);
  };

  const handleJoinLiveRoom = () => {
    const clean = joinRoomInput.trim().toUpperCase();
    if (clean.length < 4) return showToast("Xona kodini to'liq kiriting", "err");
    setIsLiveHost(false);
    setLiveRoomCode(clean);
    setJoinRoomInput("");
  };

  const handleStartLiveMatch = async () => {
    if (!liveRoomCode) return;
    setStartingLive(true);
    try {
      const res = await fetch(
        `/api/arena/questions?subject=${encodeURIComponent(duelSubject)}&count=${duelQuestions}`
      );
      const json = await res.json();
      if (!res.ok || !Array.isArray(json.questions) || json.questions.length === 0) {
        return showToast(json.error || "Savollarni yuklab bo'lmadi", "err");
      }
      await liveRoom.startMatch(json.questions as ArenaQuestion[], duelSubject);
    } catch {
      showToast("Server bilan aloqa xatosi", "err");
    } finally {
      setStartingLive(false);
    }
  };

  const handleExitLiveRoom = () => {
    setLiveRoomCode(null);
    setIsLiveHost(false);
    setAutoStartPending(false);
  };

  const shareLiveRoomInvite = (code: string) => {
    const text = `QuizArena'da men bilan jonli 1v1 bellash! Arena'ga kirib, ushbu kodni kirit: ${code}`;
    const url = typeof window !== "undefined" ? `${window.location.origin}/arena` : "";
    window.open(
      `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const copyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      showToast(`Copied ${code}`);
    } catch {
      showToast(code);
    }
  };

  return (
    <div className="space-y-6 qf-reveal-in">
      {/* Toast */}
      {toast && (
        <div
          className={cn(
            "fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-xl border text-sm font-semibold shadow-lg",
            toast.tone === "ok"
              ? "bg-card border-primary/40 text-foreground"
              : "bg-destructive text-destructive-foreground border-destructive"
          )}
        >
          {toast.msg}
        </div>
      )}

      {/* Arena Sub-navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 pb-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {TAB_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={cn(
                  "inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all border",
                  active
                    ? "bg-primary text-primary-foreground border-primary shadow-qf"
                    : "bg-card text-muted-foreground border-border hover:text-foreground hover:bg-secondary"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setTab("leaderboard")}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-amber-500/35 bg-amber-500/10 text-amber-600 dark:text-amber-300 text-xs font-bold tracking-wide hover:bg-amber-500/20 transition"
        >
          <Trophy className="h-3.5 w-3.5" />
          <span>YOUR POSITION: #{globalRank}</span>
        </button>
      </div>

      {/* SECTION 1: ARENA HOME */}
      {tab === "home" && (
        <div className="space-y-6">
          <Card className="overflow-hidden relative">
            <CardContent className="p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-4 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2.5">
                  <LeagueBadge rating={profile.rating} size="lg" showRating />
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full border border-border bg-secondary text-foreground tabular-nums">
                    Global Rank #{globalRank}
                  </span>
                </div>
                <div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
                    QuizArena — {profile.username}
                  </h1>
                  <p className="text-sm text-muted-foreground mt-1">
                    Compete against real online players, earn Arena Rating, join tournaments, and climb through six leagues.
                  </p>
                </div>
                <div className="max-w-md space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="tabular-nums text-foreground">{profile.rating} RP</span>
                    <span className="text-muted-foreground">
                      {progress.nextLeague
                        ? `${progress.pointsNeeded} RP to ${progress.nextLeague.icon} ${progress.nextLeague.name}`
                        : "Max League Reached"}
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-secondary overflow-hidden border border-border">
                    <div
                      className={cn("h-full rounded-full transition-all duration-500", progress.league.barClass)}
                      style={{ width: `${progress.percent}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2.5 shrink-0 sm:w-64">
                <Button size="lg" onClick={() => setTab("duel")} className="w-full text-sm font-extrabold">
                  <Swords className="h-4 w-4" />
                  Play 1v1
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  disabled={loadingMatch}
                  onClick={handleFindOpponent}
                  className="w-full"
                >
                  <Radar className="h-4 w-4" />
                  Find Opponent
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* 6 Primary Arena Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { label: "Current League", value: `${progress.league.icon} ${progress.league.name}` },
              { label: "Arena Rating", value: `${profile.rating} RP` },
              { label: "Total Wins", value: String(profile.wins) },
              { label: "Total Losses", value: String(profile.losses) },
              { label: "Win Rate", value: `${winRate}%` },
              { label: "Best Win Streak", value: `${profile.best_streak}W` },
            ].map((stat) => (
              <Card key={stat.label}>
                <CardContent className="p-4">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {stat.label}
                  </div>
                  <div className="text-lg font-extrabold text-foreground mt-1 tabular-nums">
                    {stat.value}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <Card
              className="cursor-pointer hover:border-primary/50"
              onClick={() => {
                setTab("groups");
                setShowCreateGroup(true);
              }}
            >
              <CardContent className="p-4 flex items-center gap-3">
                <Plus className="h-5 w-5 text-primary" />
                <div>
                  <div className="text-sm font-bold">Create Group</div>
                  <div className="text-xs text-muted-foreground">Public or private</div>
                </div>
              </CardContent>
            </Card>
            <Card
              className="cursor-pointer hover:border-primary/50"
              onClick={() => {
                setTab("groups");
                setShowJoinPrivate(true);
              }}
            >
              <CardContent className="p-4 flex items-center gap-3">
                <KeyRound className="h-5 w-5 text-primary" />
                <div>
                  <div className="text-sm font-bold">Join Group</div>
                  <div className="text-xs text-muted-foreground">Enter ARENA code</div>
                </div>
              </CardContent>
            </Card>
            <Card className="cursor-pointer hover:border-primary/50" onClick={() => setTab("invite")}>
              <CardContent className="p-4 flex items-center gap-3">
                <UserPlus className="h-5 w-5 text-primary" />
                <div>
                  <div className="text-sm font-bold">Invite a Friend</div>
                  <div className="text-xs text-muted-foreground">Challenge by username</div>
                </div>
              </CardContent>
            </Card>
            <Card className="cursor-pointer hover:border-primary/50" onClick={() => setTab("stats")}>
              <CardContent className="p-4 flex items-center gap-3">
                <BarChart3 className="h-5 w-5 text-primary" />
                <div>
                  <div className="text-sm font-bold">My Statistics</div>
                  <div className="text-xs text-muted-foreground">Rating & accuracy</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* SECTION 2: 1V1 DUEL */}
      {tab === "duel" && activeQuestions && (
        <div className="max-w-3xl mx-auto">
          <ArenaQuizRunner
            subject={duelSubject as ArenaSubject}
            questions={activeQuestions}
            onExit={() => setActiveQuestions(null)}
            onPlayAgain={handleStartArenaMatch}
          />
        </div>
      )}

      {tab === "duel" && liveRoomCode && liveRoom.phase !== "lobby" && liveRoom.questions.length > 0 && (
        <ArenaLiveMatch
          roomCode={liveRoomCode}
          subject={liveRoom.matchSubject}
          questions={liveRoom.questions}
          currentUserId={profile.user_id}
          players={liveRoom.players}
          onProgress={liveRoom.sendProgress}
          onExit={handleExitLiveRoom}
        />
      )}

      {tab === "duel" && liveRoomCode && liveRoom.phase === "lobby" && (
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <CardTitle className="flex items-center gap-2 text-xl">
                  <Users className="h-5 w-5 text-primary" />
                  Jonli 1v1 xona: <span className="text-primary tracking-wider">{liveRoomCode}</span>
                </CardTitle>
                <CardDescription>
                  {liveRoom.connected
                    ? "Realtime ulangan. Do'stingiz shu kod bilan kirganda darhol ko'rinadi."
                    : "Xonaga ulanilmoqda..."}
                </CardDescription>
              </div>
              <Button variant="ghost" size="sm" onClick={handleExitLiveRoom}>
                <X className="h-4 w-4" />
                Chiqish
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-5">
            {liveRoom.error && (
              <div className="rounded-xl border border-destructive/40 bg-destructive/10 p-3 text-xs text-destructive">
                {liveRoom.error}
              </div>
            )}

            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm" onClick={() => copyCode(liveRoomCode)}>
                <Copy className="h-4 w-4" />
                Kodni nusxalash
              </Button>
              <Button variant="outline" size="sm" onClick={() => shareLiveRoomInvite(liveRoomCode)}>
                <Share2 className="h-4 w-4" />
                Telegram&apos;da chaqirish
              </Button>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Xonadagi o&apos;yinchilar ({liveRoom.players.length})
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {liveRoom.players.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between rounded-xl border border-primary/30 bg-primary/5 px-4 py-3"
                  >
                    <span className="font-semibold text-sm">
                      {p.name} {p.id === profile.user_id ? "(Siz)" : ""}
                    </span>
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-primary/15 text-primary">
                      {p.isHost ? "Host" : "Tayyor"}
                    </span>
                  </div>
                ))}
                {liveRoom.players.length < 2 && (
                  <div className="flex items-center justify-center rounded-xl border border-dashed border-border px-4 py-3 text-xs text-muted-foreground animate-pulse">
                    Raqib kutilmoqda...
                  </div>
                )}
              </div>
            </div>

            {isLiveHost ? (
              <Button
                size="lg"
                className="w-full"
                disabled={startingLive || !liveRoom.connected}
                onClick={handleStartLiveMatch}
              >
                <Swords className="h-4 w-4" />
                {startingLive
                  ? "Savollar yuklanmoqda..."
                  : `O'yinni boshlash (${duelQuestions} savol • ${duelSubject})`}
              </Button>
            ) : (
              <div className="rounded-xl border border-border bg-secondary/40 p-4 text-center text-sm text-muted-foreground">
                Host o&apos;yinni boshlashini kuting...
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {tab === "duel" && !activeQuestions && !liveRoomCode && (
        <Card className="max-w-3xl mx-auto">
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <CardTitle className="flex items-center gap-2 text-xl">
                  <Swords className="h-5 w-5 text-primary" />
                  1v1 Ranked Duel
                </CardTitle>
                <CardDescription>
                  15-second timer per question, speed bonus for fast answers, and a 3-question tiebreaker if tied.
                </CardDescription>
              </div>
              <LeagueBadge rating={profile.rating} showRating />
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {!searching ? (
              <>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Question Count
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {ARENA_QUESTION_COUNTS.map((count) => (
                      <button
                        key={count}
                        type="button"
                        onClick={() => setDuelQuestions(count)}
                        className={cn(
                          "rounded-xl border p-4 text-center transition-all",
                          duelQuestions === count
                            ? "border-primary bg-primary/10 text-foreground"
                            : "border-border bg-secondary/50 text-muted-foreground hover:text-foreground"
                        )}
                      >
                        <div className="text-2xl font-black tabular-nums">{count}</div>
                        <div className="text-xs font-medium">Questions</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Subject Category
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {["Mixed", "Mathematics", "English", "Physics", "Biology", "History"].map((subject) => (
                      <button
                        key={subject}
                        type="button"
                        onClick={() => setDuelSubject(subject)}
                        className={cn(
                          "px-3.5 py-2 rounded-xl border text-xs font-semibold transition",
                          duelSubject === subject
                            ? "bg-primary text-primary-foreground border-primary"
                            : "bg-card border-border text-muted-foreground hover:text-foreground"
                        )}
                      >
                        {subject}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-border bg-secondary/40 p-4 text-xs text-muted-foreground grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <span>Initial win: <strong className="text-foreground">up to +250</strong></span>
                  <span>Initial loss: <strong className="text-foreground">up to −200</strong></span>
                  <span>Min rated loss: <strong className="text-foreground">−25 RP</strong></span>
                  <span>Timer: <strong className="text-foreground">15s / question</strong></span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <Button
                    size="lg"
                    className="w-full"
                    disabled={loadingMatch}
                    onClick={handleFindOpponent}
                  >
                    <Radar className="h-4 w-4" />
                    {loadingMatch ? "Qidirilmoqda..." : "Onlayn raqib topish (Auto 1v1)"}
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full"
                    disabled={loadingMatch}
                    onClick={handleStartArenaMatch}
                  >
                    <Swords className="h-4 w-4" />
                    Yakka mashq
                  </Button>
                </div>

                <div className="rounded-xl border border-primary/30 bg-primary/5 p-4 space-y-3">
                  <div>
                    <h4 className="text-sm font-extrabold flex items-center gap-2">
                      <Users className="h-4 w-4 text-primary" />
                      Do&apos;st bilan jonli 1v1 (Kod bilan)
                    </h4>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Xona yarating va kodni do&apos;stingizga yuboring — ikkalangizga bir xil savollar va jonli ball chiqadi.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <Button variant="default" onClick={handleCreateLiveRoom}>
                      <Plus className="h-4 w-4" />
                      Xona yaratish
                    </Button>
                    <div className="flex gap-2">
                      <Input
                        value={joinRoomInput}
                        onChange={(e) => setJoinRoomInput(e.target.value.toUpperCase())}
                        placeholder="Kod (masalan: K7M4P2)"
                        maxLength={8}
                        className="uppercase"
                      />
                      <Button variant="outline" onClick={handleJoinLiveRoom}>
                        Kirish
                      </Button>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="py-10 text-center space-y-4">
                <div className="mx-auto h-16 w-16 rounded-full border-2 border-primary bg-primary/10 flex items-center justify-center animate-pulse">
                  <Swords className="h-7 w-7 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold">Onlayn raqib qidirilmoqda…</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Reyting oralig&apos;i:{" "}
                    <strong className="text-foreground tabular-nums">±{searchRange} RP</strong>{" "}
                    ({profile.rating} RP atrofida • {duelQuestions} savol • {duelSubject})
                  </p>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <Button variant="outline" onClick={handleCancelSearch}>
                    Bekor qilish
                  </Button>
                  <Button variant="ghost" onClick={handleStartArenaMatch}>
                    Yakka boshlash
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* SECTION 3: GROUPS & TOURNAMENTS */}
      {tab === "groups" && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-extrabold">Groups & Tournaments</h2>
              <p className="text-sm text-muted-foreground">
                Public and private groups with Single Elimination or Round Robin brackets.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" onClick={() => setShowJoinPrivate(true)}>
                <KeyRound className="h-4 w-4" />
                Join with Code
              </Button>
              <Button onClick={() => setShowCreateGroup(true)}>
                <Plus className="h-4 w-4" />
                Create Group
              </Button>
            </div>
          </div>

          {groups.length === 0 ? (
            <Card>
              <CardContent className="p-10 text-center text-sm text-muted-foreground">
                No groups yet. Create the first public or private tournament group.
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {groups.map((g) => (
                <Card key={g.id} className="flex flex-col justify-between">
                  <CardHeader>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full border border-border bg-secondary">
                        {g.visibility}
                      </span>
                      <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-primary/15 text-primary">
                        {g.rating_mode === "with_points" ? "With Points" : "Unranked"}
                      </span>
                    </div>
                    <CardTitle className="mt-2">{g.name}</CardTitle>
                    <CardDescription>
                      {g.tournament_format === "single_elimination" ? "Single Elimination" : "Round Robin"} • {g.question_count}Q • Max {g.max_participants}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex items-center justify-between gap-2 pt-0">
                    {g.joined ? (
                      <button
                        type="button"
                        onClick={() => copyCode(g.invite_code)}
                        className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-primary hover:underline"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        {g.invite_code}
                      </button>
                    ) : (
                      <span className="text-xs text-muted-foreground">Public Group</span>
                    )}
                    {g.joined ? (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-500">
                        <Check className="h-3.5 w-3.5" /> Joined
                      </span>
                    ) : (
                      <Button size="sm" disabled={busy} onClick={() => handleJoinGroup({ groupId: g.id })}>
                        Join
                      </Button>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}

      {/* SECTION 4: INVITE A FRIEND */}
      {tab === "invite" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Invite a Friend</CardTitle>
              <CardDescription>Send a real-time 1v1 duel invitation by username.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <Input
                  placeholder="Enter opponent username…"
                  value={inviteUsername}
                  onChange={(e) => setInviteUsername(e.target.value)}
                />
                <select
                  value={inviteQCount}
                  onChange={(e) => setInviteQCount(Number(e.target.value) as 15 | 20 | 25)}
                  className="h-10 rounded-xl border border-input bg-card px-3 text-sm"
                >
                  <option value={15}>15 Questions</option>
                  <option value={20}>20 Questions</option>
                  <option value={25}>25 Questions</option>
                </select>
                <Button disabled={busy} onClick={handleSendInvite}>
                  Send Invite
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Invitations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2.5">
              {invitations.length === 0 ? (
                <p className="text-xs text-muted-foreground">No invitations yet.</p>
              ) : (
                invitations.map((inv) => (
                  <div key={inv.id} className="rounded-xl border border-border bg-secondary/40 p-3 space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs font-bold">
                      <span>{inv.direction === "incoming" ? `From ${inv.sender_name}` : `To ${inv.recipient_name}`}</span>
                      <span className="uppercase text-[10px] px-2 py-0.5 rounded-full border border-border bg-card">
                        {inv.status}
                      </span>
                    </div>
                    <div className="text-[11px] text-muted-foreground">{inv.question_count} Questions</div>
                    {inv.status === "pending" && inv.direction === "incoming" && (
                      <div className="flex gap-2">
                        <Button size="sm" className="flex-1" onClick={() => handleRespondInvite(inv.id, "accepted")}>
                          Accept
                        </Button>
                        <Button size="sm" variant="outline" className="flex-1" onClick={() => handleRespondInvite(inv.id, "declined")}>
                          Decline
                        </Button>
                      </div>
                    )}
                    {inv.status === "pending" && inv.direction === "outgoing" && (
                      <Button size="sm" variant="outline" className="w-full" onClick={() => handleRespondInvite(inv.id, "cancelled")}>
                        Cancel
                      </Button>
                    )}
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {/* SECTION 5: ACHIEVEMENTS */}
      {tab === "achievements" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-extrabold">Achievements</h2>
              <p className="text-sm text-muted-foreground">
                {unlockedIds.length} of {ARENA_ACHIEVEMENTS.length} unlocked
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ARENA_ACHIEVEMENTS.map((a) => {
              const Icon = ACH_ICONS[a.icon];
              const unlocked = unlockedIds.includes(a.id);
              const current = Math.min(a.target, Number(profile[a.metric] ?? 0));
              const pct = Math.round((current / a.target) * 100);
              return (
                <Card key={a.id} className={cn(!unlocked && "opacity-75")}>
                  <CardContent className="p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className={cn("h-10 w-10 rounded-xl flex items-center justify-center border", unlocked ? "bg-primary/15 border-primary/40 text-primary" : "bg-secondary border-border text-muted-foreground")}>
                        {unlocked ? <Icon className="h-5 w-5" /> : <Lock className="h-4 w-4" />}
                      </div>
                      <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border border-border">
                        {unlocked ? "Unlocked" : "Locked"}
                      </span>
                    </div>
                    <div>
                      <div className="font-bold text-sm">{a.name}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">{a.description}</div>
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between text-[11px] font-semibold tabular-nums">
                        <span className="text-muted-foreground">Progress</span>
                        <span>{current} / {a.target}</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                        <div className="h-full bg-primary rounded-full" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* SECTION 6: MY ARENA STATISTICS */}
      {tab === "stats" && (
        <div className="space-y-5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: "Total Matches", value: String(totalMatches) },
              { label: "Victories / Defeats", value: `${profile.wins} / ${profile.losses}` },
              { label: "Draws", value: String(profile.draws) },
              { label: "Win Rate", value: `${winRate}%` },
              { label: "Current Streak", value: `${profile.current_streak}W` },
              { label: "Best Streak", value: `${profile.best_streak}W` },
              { label: "Peak Rating", value: `${profile.peak_rating} RP` },
              { label: "Accuracy / Speed", value: `${accuracy}% • ${avgSpeed}` },
            ].map((s) => (
              <Card key={s.label}>
                <CardContent className="p-4">
                  <div className="text-[11px] uppercase font-semibold text-muted-foreground">{s.label}</div>
                  <div className="text-xl font-extrabold mt-1 tabular-nums">{s.value}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">League Tiers</CardTitle>
              <CardDescription>Automatic league progression based on Arena Rating.</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
              {ARENA_LEAGUES.map((l) => (
                <div
                  key={l.id}
                  className={cn(
                    "rounded-xl border p-3 text-center",
                    profile.league === l.id ? "border-primary bg-primary/10" : "border-border bg-secondary/30"
                  )}
                >
                  <div className="text-2xl">{l.icon}</div>
                  <div className="text-xs font-bold mt-1">{l.name}</div>
                  <div className="text-[11px] text-muted-foreground tabular-nums">
                    {l.id === "master" ? "3000+" : `${l.min}–${l.max}`}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      )}

      {/* SECTION 7: GLOBAL TOP 50 LEADERBOARD */}
      {tab === "leaderboard" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-extrabold flex items-center gap-2">
                <Trophy className="h-5 w-5 text-amber-500" />
                Top 50 Global Leaderboard
              </h2>
              <p className="text-sm text-muted-foreground">
                Public rankings show strictly the Top 50 players.
              </p>
            </div>
            <div className="px-4 py-2 rounded-xl border border-primary/40 bg-primary/10 text-sm font-extrabold tabular-nums">
              YOUR POSITION: #{globalRank}
            </div>
          </div>

          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="border-b border-border bg-secondary/50 text-xs uppercase text-muted-foreground">
                  <tr>
                    <th className="py-3 px-4">Rank</th>
                    <th className="py-3 px-4">Player</th>
                    <th className="py-3 px-4">League</th>
                    <th className="py-3 px-4 text-right">Rating</th>
                    <th className="py-3 px-4 text-right">Wins</th>
                    <th className="py-3 px-4 text-right">Win Rate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {leaderboard.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-10 text-center text-muted-foreground">
                        No ranked players yet. Complete your first match to appear on the leaderboard.
                      </td>
                    </tr>
                  ) : (
                    leaderboard.map((row) => {
                      const rank = Number(row.rank_position);
                      return (
                        <tr
                          key={row.user_id}
                          onClick={() => setSelectedPlayer(row)}
                          className={cn(
                            "cursor-pointer transition-colors hover:bg-secondary/50",
                            rank === 1 && "bg-amber-500/10",
                            rank === 2 && "bg-slate-400/10",
                            rank === 3 && "bg-amber-700/10"
                          )}
                        >
                          <td className="py-3 px-4 font-extrabold tabular-nums">
                            {rank === 1 ? "🥇 #1" : rank === 2 ? "🥈 #2" : rank === 3 ? "🥉 #3" : `#${rank}`}
                          </td>
                          <td className="py-3 px-4 font-bold">{row.username}</td>
                          <td className="py-3 px-4">
                            <LeagueBadge rating={row.rating} size="sm" />
                          </td>
                          <td className="py-3 px-4 text-right font-extrabold tabular-nums">{row.rating} RP</td>
                          <td className="py-3 px-4 text-right tabular-nums text-emerald-500 font-semibold">{row.wins}</td>
                          <td className="py-3 px-4 text-right tabular-nums text-muted-foreground">{row.win_rate}%</td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      )}

      {/* Create Group Modal */}
      {showCreateGroup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <Card className="w-full max-w-md">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Create Competitive Group</CardTitle>
              <button type="button" onClick={() => setShowCreateGroup(false)}>
                <X className="h-5 w-5 text-muted-foreground" />
              </button>
            </CardHeader>
            <CardContent className="space-y-3">
              <Input
                placeholder="Group Name"
                value={groupName}
                onChange={(e) => setGroupName(e.target.value)}
              />
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={groupVisibility}
                  onChange={(e) => setGroupVisibility(e.target.value as "public" | "private")}
                  className="h-10 rounded-xl border border-input bg-card px-3 text-sm"
                >
                  <option value="public">Public</option>
                  <option value="private">Private</option>
                </select>
                <select
                  value={groupRatingMode}
                  onChange={(e) => setGroupRatingMode(e.target.value as "with_points" | "without_points")}
                  className="h-10 rounded-xl border border-input bg-card px-3 text-sm"
                >
                  <option value="with_points">With Points</option>
                  <option value="without_points">Without Points</option>
                </select>
                <select
                  value={groupFormat}
                  onChange={(e) => setGroupFormat(e.target.value as "single_elimination" | "round_robin")}
                  className="h-10 rounded-xl border border-input bg-card px-3 text-sm"
                >
                  <option value="single_elimination">Single Elimination</option>
                  <option value="round_robin">Round Robin</option>
                </select>
                <select
                  value={groupMax}
                  onChange={(e) => setGroupMax(Number(e.target.value))}
                  className="h-10 rounded-xl border border-input bg-card px-3 text-sm"
                >
                  <option value={4}>Max 4</option>
                  <option value={8}>Max 8</option>
                  <option value={16}>Max 16</option>
                </select>
              </div>
              <select
                value={groupQCount}
                onChange={(e) => setGroupQCount(Number(e.target.value) as 15 | 20 | 25)}
                className="w-full h-10 rounded-xl border border-input bg-card px-3 text-sm"
              >
                <option value={15}>15 Questions</option>
                <option value={20}>20 Questions</option>
                <option value={25}>25 Questions</option>
              </select>
              <Button className="w-full" disabled={busy} onClick={handleCreateGroup}>
                Create & Generate Invite Code
              </Button>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Join Private Group Modal */}
      {showJoinPrivate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <Card className="w-full max-w-sm">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Join Private Group</CardTitle>
              <button type="button" onClick={() => setShowJoinPrivate(false)}>
                <X className="h-5 w-5 text-muted-foreground" />
              </button>
            </CardHeader>
            <CardContent className="space-y-3">
              <Input
                placeholder="ARENA-XXXXX"
                value={privateCode}
                onChange={(e) => setPrivateCode(e.target.value.toUpperCase())}
                className="font-mono uppercase"
              />
              <Button className="w-full" disabled={busy} onClick={() => handleJoinGroup({ inviteCode: privateCode })}>
                Join Group
              </Button>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Public Player Profile Modal */}
      {selectedPlayer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <Card className="w-full max-w-sm">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>{selectedPlayer.username}</CardTitle>
                <CardDescription>Public Arena Profile</CardDescription>
              </div>
              <button type="button" onClick={() => setSelectedPlayer(null)}>
                <X className="h-5 w-5 text-muted-foreground" />
              </button>
            </CardHeader>
            <CardContent className="space-y-4">
              <LeagueBadge rating={selectedPlayer.rating} size="lg" showRating />
              <div className="grid grid-cols-2 gap-2.5 text-sm">
                <div className="rounded-xl border border-border p-3">
                  <div className="text-[11px] text-muted-foreground">Wins / Losses</div>
                  <div className="font-bold tabular-nums">{selectedPlayer.wins} / {selectedPlayer.losses}</div>
                </div>
                <div className="rounded-xl border border-border p-3">
                  <div className="text-[11px] text-muted-foreground">Win Rate</div>
                  <div className="font-bold tabular-nums">{selectedPlayer.win_rate}%</div>
                </div>
                <div className="rounded-xl border border-border p-3">
                  <div className="text-[11px] text-muted-foreground">Best Streak</div>
                  <div className="font-bold tabular-nums">{selectedPlayer.best_streak}W</div>
                </div>
                <div className="rounded-xl border border-border p-3">
                  <div className="text-[11px] text-muted-foreground">Total Matches</div>
                  <div className="font-bold tabular-nums">
                    {selectedPlayer.wins + selectedPlayer.losses + selectedPlayer.draws}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}