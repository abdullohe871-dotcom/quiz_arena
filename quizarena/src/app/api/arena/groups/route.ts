import { NextRequest, NextResponse } from "next/server";
import { getArenaQuestions, type ArenaSubject } from "@/lib/arena/questions";

const ALLOWED_SUBJECTS: ArenaSubject[] = [
  "Mixed",
  "Mathematics",
  "English",
  "Physics",
  "Biology",
  "History",
];

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const rawSubject = searchParams.get("subject") ?? "Mixed";
  const rawCount = Number(searchParams.get("count") ?? "15");

  const subject: ArenaSubject = ALLOWED_SUBJECTS.includes(rawSubject as ArenaSubject)
    ? (rawSubject as ArenaSubject)
    : "Mixed";
  const count = Number.isFinite(rawCount)
    ? Math.max(5, Math.min(50, Math.round(rawCount)))
    : 15;

  const questions = getArenaQuestions(subject, count);

  return NextResponse.json({
    subject,
    count: questions.length,
    questions,
  });
}