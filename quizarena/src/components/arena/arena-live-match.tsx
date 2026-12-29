"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, Clock, Share2, Swords, Trophy, Users, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ArenaQuestion } from "@/lib/arena/questions";
import type { ArenaRoomPlayer } from "@/lib/arena/use-arena-room";
import { cn } from "@/lib/utils";

const QUESTION_TIME_SEC = 15;

interface ArenaLiveMatchProps {
  roomCode: string;
  subject: string;
  questions: ArenaQuestion[];
  currentUserId: string;
  players: ArenaRoomPlayer[];
  onProgress: (progress: {
    score: number;
    correct: number;
    answered: number;
    finished: boolean;
  }) => Promise<void> | void;
  onExit: () => void;
}

export function ArenaLiveMatch({
  roomCode,
  subject,
  questions,
  currentUserId,
  players,
  onProgress,
  onExit,
}: ArenaLiveMatchProps) {
  const [index, setIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME_SEC);
  const [selected, setSelected] = useState<number | null>(null);
  const [locked, setLocked] = useState(false);
  const [myScore, setMyScore] = useState(0);
  const [myCorrect, setMyCorrect] = useState(0);
  const [finished, setFinished] = useState(false);

  const currentQuestion = questions[index];

  const sortedPlayers = useMemo(() => {
    return [...players].sort((a, b) => b.score - a.score || b.correct - a.correct);
  }, [players]);

  const opponent = useMemo(
    () => players.find((p) => p.id !== currentUserId) ?? null,
    [players, currentUserId]
  );

  // Savol taymeri
  useEffect(() => {
    if (finished || locked || !currentQuestion) return;
    if (timeLeft <= 0) {
      handleSelect(-1);
      return;
    }
    const timer = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft, locked, finished, index]);

  const handleSelect = (optionIdx: number) => {
    if (locked || !currentQuestion) return;
    setSelected(optionIdx);
    setLocked(true);

    const isCorrect = optionIdx === currentQuestion.correctIndex;
    const speedBonus = isCorrect
      ? Math.round((timeLeft / QUESTION_TIME_SEC) * 50)
      : 0;
    const nextScore = myScore + (isCorrect ? 100 + speedBonus : 0);
    const nextCorrect = myCorrect + (isCorrect ? 1 : 0);
    const nextAnswered = index + 1;
    const isLast = nextAnswered >= questions.length;

    setMyScore(nextScore);
    setMyCorrect(nextCorrect);

    void onProgress({
      score: nextScore,
      correct: nextCorrect,
      answered: nextAnswered,
      finished: isLast,
    });
  };

  const handleNext = () => {
    if (index + 1 >= questions.length) {
      setFinished(true);
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
    setLocked(false);
    setTimeLeft(QUESTION_TIME_SEC);
  };

  const shareResult = () => {
    const text = `QuizArena jonli 1v1 (${subject}): men ${myScore} ball (${myCorrect}/${questions.length}) to'pladim! Xona kodi: ${roomCode}. Meni yenga olasanmi?`;
    const url =
      typeof window !== "undefined" ? `${window.location.origin}/arena` : "";
    const tgUrl = `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;
    window.open(tgUrl, "_blank", "noopener,noreferrer");
  };

  // Yakuniy natija ekrani
  if (finished) {
    const me = sortedPlayers.find((p) => p.id === currentUserId);
    const winner = sortedPlayers[0];
    const isDraw =
      sortedPlayers.length >= 2 && sortedPlayers[0].score === sortedPlayers[1].score;
    const didWin = !isDraw && winner?.id === currentUserId;

    return (
      <Card className="max-w-2xl mx-auto">
        <CardHeader className="text-center space-y-2">
          <div className="mx-auto h-14 w-14 rounded-2xl bg-primary/15 border border-primary/40 flex items-center justify-center">
            <Trophy className="h-7 w-7 text-primary" />
          </div>
          <CardTitle className="text-2xl font-black">
            {isDraw
              ? "Durang!"
              : didWin
              ? "Tabriklaymiz, yutdingiz!"
              : "Raqib oldinga chiqdi"}
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Xona: <strong className="text-foreground">{roomCode}</strong> • {subject} •{" "}
            {questions.length} ta savol
          </p>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="space-y-2.5">
            {sortedPlayers.map((p, idx) => (
              <div
                key={p.id}
                className={cn(
                  "flex items-center justify-between rounded-xl border p-4",
                  p.id === currentUserId
                    ? "border-primary/60 bg-primary/10"
                    : "border-border bg-secondary/40"
                )}
              >
                <div className="flex items-center gap-3">
                  <span className="text-lg font-black tabular-nums w-6">
                    {idx + 1}.
                  </span>
                  <div>
                    <div className="font-bold text-sm">
                      {p.name} {p.id === currentUserId ? "(Siz)" : ""}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {p.correct}/{questions.length} to&apos;g&apos;ri •{" "}
                      {p.finished ? "Tugatdi" : `${p.answered}/${questions.length} ishlamoqda...`}
                    </div>
                  </div>
                </div>
                <div className="text-xl font-black tabular-nums text-primary">
                  {p.score}
                </div>
              </div>
            ))}
          </div>

          {!me && (
            <div className="text-center text-sm text-muted-foreground">
              Sizning natijangiz: <strong>{myScore}</strong> ball ({myCorrect}/{questions.length})
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Button variant="outline" onClick={shareResult}>
              <Share2 className="h-4 w-4" />
              Telegram&apos;ga ulashish
            </Button>
            <Button onClick={onExit}>Arena&apos;ga qaytish</Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!currentQuestion) {
    return null;
  }

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      {/* Jonli scoreboard */}
      <Card>
        <CardContent className="p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-primary/15 border border-primary/40 px-3 py-1.5">
              <div className="text-[10px] font-bold uppercase text-muted-foreground">Siz</div>
              <div className="text-lg font-black tabular-nums text-primary">{myScore}</div>
            </div>
            <Swords className="h-4 w-4 text-muted-foreground" />
            <div className="rounded-xl bg-secondary border border-border px-3 py-1.5">
              <div className="text-[10px] font-bold uppercase text-muted-foreground flex items-center gap-1">
                <Users className="h-3 w-3" />
                {opponent ? opponent.name : "Raqib"}
              </div>
              <div className="text-lg font-black tabular-nums">
                {opponent ? opponent.score : 0}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-xs font-semibold text-muted-foreground">
              Savol <strong className="text-foreground">{index + 1}</strong> / {questions.length}
            </div>
            <div
              className={cn(
                "inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-sm font-black tabular-nums",
                timeLeft <= 5
                  ? "border-destructive text-destructive bg-destructive/10"
                  : "border-primary/40 text-primary bg-primary/10"
              )}
            >
              <Clock className="h-4 w-4" />
              {timeLeft}s
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Savol kartasi */}
      <Card>
        <CardHeader className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-primary/15 text-primary">
              {currentQuestion.subject}
            </span>
            <span className="text-xs font-semibold text-muted-foreground">
              Xona: {roomCode}
            </span>
          </div>
          <CardTitle className="text-lg sm:text-xl leading-snug">
            {currentQuestion.question}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-1 gap-2.5">
            {currentQuestion.options.map((opt, idx) => {
              const isCorrect = idx === currentQuestion.correctIndex;
              const isChosen = idx === selected;

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={locked}
                  onClick={() => handleSelect(idx)}
                  className={cn(
                    "w-full text-left rounded-xl border px-4 py-3.5 text-sm font-semibold transition-all flex items-center justify-between gap-3",
                    !locked &&
                      "border-border bg-secondary/40 hover:border-primary/60 hover:bg-primary/5",
                    locked &&
                      isCorrect &&
                      "border-emerald-500 bg-emerald-500/15 text-emerald-400",
                    locked &&
                      isChosen &&
                      !isCorrect &&
                      "border-destructive bg-destructive/15 text-destructive",
                    locked && !isCorrect && !isChosen && "border-border opacity-55"
                  )}
                >
                  <span>{opt}</span>
                  {locked && isCorrect && <Check className="h-4 w-4 shrink-0" />}
                  {locked && isChosen && !isCorrect && <X className="h-4 w-4 shrink-0" />}
                </button>
              );
            })}
          </div>

          {locked && currentQuestion.explanation && (
            <div className="rounded-xl border border-border bg-secondary/50 p-3.5 text-xs text-muted-foreground">
              <strong className="text-foreground">Izoh:</strong> {currentQuestion.explanation}
            </div>
          )}

          {locked && (
            <div className="flex items-center justify-between gap-3 pt-2">
              <Button variant="ghost" size="sm" onClick={onExit}>
                Chiqish
              </Button>
              <Button onClick={handleNext}>
                {index + 1 >= questions.length ? "Natijani ko'rish" : "Keyingi savol"}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}