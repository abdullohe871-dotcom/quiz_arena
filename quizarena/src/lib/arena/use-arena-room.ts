"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { ArenaQuestion } from "@/lib/arena/questions";

export type ArenaRoomPhase = "lobby" | "playing" | "finished";

export interface ArenaRoomPlayer {
  id: string;
  name: string;
  isHost: boolean;
  score: number;
  correct: number;
  answered: number;
  finished: boolean;
}

interface ProgressPayload {
  userId: string;
  name: string;
  score: number;
  correct: number;
  answered: number;
  finished: boolean;
}

interface GameStartPayload {
  questions: ArenaQuestion[];
  subject: string;
  startedBy: string;
}

interface UseArenaRoomOptions {
  roomCode: string | null;
  userId: string;
  userName: string;
  isHost: boolean;
}

export function useArenaRoom({
  roomCode,
  userId,
  userName,
  isHost,
}: UseArenaRoomOptions) {
  const [connected, setConnected] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [phase, setPhase] = useState<ArenaRoomPhase>("lobby");
  const [players, setPlayers] = useState<ArenaRoomPlayer[]>([]);
  const [questions, setQuestions] = useState<ArenaQuestion[]>([]);
  const [matchSubject, setMatchSubject] = useState<string>("Mixed");

  const progressMapRef = useRef<Record<string, Omit<ProgressPayload, "userId" | "name">>>({});
  const channelRef = useRef<ReturnType<ReturnType<typeof createClient>["channel"]> | null>(null);
  const supabaseRef = useRef<ReturnType<typeof createClient> | null>(null);

  const rebuildPlayers = useCallback(
    (channel: ReturnType<ReturnType<typeof createClient>["channel"]>) => {
      const state = channel.presenceState<{
        id: string;
        name: string;
        isHost: boolean;
      }>();

      const seen = new Set<string>();
      const nextPlayers: ArenaRoomPlayer[] = [];

      Object.values(state)
        .flat()
        .forEach((entry) => {
          if (!entry?.id || seen.has(entry.id)) return;
          seen.add(entry.id);
          const progress = progressMapRef.current[entry.id];
          nextPlayers.push({
            id: entry.id,
            name: entry.name || "O'yinchi",
            isHost: Boolean(entry.isHost),
            score: progress?.score ?? 0,
            correct: progress?.correct ?? 0,
            answered: progress?.answered ?? 0,
            finished: progress?.finished ?? false,
          });
        });

      nextPlayers.sort((a, b) => Number(b.isHost) - Number(a.isHost));
      setPlayers(nextPlayers);
    },
    []
  );

  useEffect(() => {
    if (!roomCode) {
      setConnected(false);
      setError(null);
      setPhase("lobby");
      setPlayers([]);
      setQuestions([]);
      progressMapRef.current = {};
      return;
    }

    let active = true;
    const normalized = roomCode.trim().toUpperCase();
    const supabase = createClient();
    supabaseRef.current = supabase;

    const channel = supabase.channel(`arena-room:${normalized}`, {
      config: {
        broadcast: { self: true },
        presence: { key: userId },
      },
    });

    channel.on("presence", { event: "sync" }, () => {
      if (!active) return;
      rebuildPlayers(channel);
    });

    channel.on("broadcast", { event: "game_start" }, ({ payload }) => {
      if (!active) return;
      const data = payload as GameStartPayload;
      if (!data || !Array.isArray(data.questions) || data.questions.length === 0) {
        return;
      }
      progressMapRef.current = {};
      setQuestions(data.questions);
      setMatchSubject(data.subject || "Mixed");
      setPhase("playing");
      setPlayers((prev) =>
        prev.map((p) => ({
          ...p,
          score: 0,
          correct: 0,
          answered: 0,
          finished: false,
        }))
      );
    });

    channel.on("broadcast", { event: "score_update" }, ({ payload }) => {
      if (!active) return;
      const data = payload as ProgressPayload;
      if (!data?.userId) return;

      progressMapRef.current[data.userId] = {
        score: data.score,
        correct: data.correct,
        answered: data.answered,
        finished: data.finished,
      };

      setPlayers((prev) => {
        const exists = prev.some((p) => p.id === data.userId);
        if (!exists) {
          return [
            ...prev,
            {
              id: data.userId,
              name: data.name || "O'yinchi",
              isHost: false,
              score: data.score,
              correct: data.correct,
              answered: data.answered,
              finished: data.finished,
            },
          ];
        }
        return prev.map((p) =>
          p.id === data.userId
            ? {
                ...p,
                score: data.score,
                correct: data.correct,
                answered: data.answered,
                finished: data.finished,
              }
            : p
        );
      });
    });

    channel.subscribe(async (status) => {
      if (!active) return;
      if (status === "SUBSCRIBED") {
        setConnected(true);
        setError(null);
        await channel.track({
          id: userId,
          name: userName,
          isHost,
        });
      } else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
        setConnected(false);
        setError("Xonaga ulanib bo'lmadi. Internetni tekshirib qayta urining.");
      }
    });

    channelRef.current = channel;

    return () => {
      active = false;
      channelRef.current = null;
      supabase.removeChannel(channel);
    };
  }, [roomCode, userId, userName, isHost, rebuildPlayers]);

  const startMatch = useCallback(
    async (matchQuestions: ArenaQuestion[], subject: string) => {
      const channel = channelRef.current;
      if (!channel) return;
      await channel.send({
        type: "broadcast",
        event: "game_start",
        payload: {
          questions: matchQuestions,
          subject,
          startedBy: userId,
        } satisfies GameStartPayload,
      });
    },
    [userId]
  );

  const sendProgress = useCallback(
    async (progress: {
      score: number;
      correct: number;
      answered: number;
      finished: boolean;
    }) => {
      progressMapRef.current[userId] = progress;
      setPlayers((prev) =>
        prev.map((p) => (p.id === userId ? { ...p, ...progress } : p))
      );

      if (progress.finished) {
        setPhase("finished");
      }

      const channel = channelRef.current;
      if (!channel) return;
      await channel.send({
        type: "broadcast",
        event: "score_update",
        payload: {
          userId,
          name: userName,
          ...progress,
        } satisfies ProgressPayload,
      });
    },
    [userId, userName]
  );

  return {
    connected,
    error,
    phase,
    players,
    questions,
    matchSubject,
    startMatch,
    sendProgress,
  };
}