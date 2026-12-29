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
  try {
    const { searchParams } = new URL(req.url);
    const rawSubject = (searchParams.get("subject") || "Mixed") as ArenaSubject;
    const rawCount = Number(searchParams.get("count") || 15);

    const subject: ArenaSubject = ALLOWED_SUBJECTS.includes(rawSubject)
      ? rawSubject
      : "Mixed";
    const count = Math.min(50, Math.max(5, Number.isFinite(rawCount) ? rawCount : 15));

    const questions = getArenaQuestions(subject, count);

    if (!questions || questions.length === 0) {
      return NextResponse.json(
        { error: "Tanlangan fan bo'yicha savollar topilmadi" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      subject,
      count: questions.length,
      questions,
    });
  } catch (error) {
    console.error("Arena questions API error:", error);
    return NextResponse.json(
      { error: "Savollarni yuklashda server xatosi" },
      { status: 500 }
    );
  }
}