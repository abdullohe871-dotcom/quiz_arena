import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { generateGroupInviteCode } from "@/lib/arena/rating";

const createGroupSchema = z.object({
  name: z.string().trim().min(2).max(60),
  visibility: z.enum(["public", "private"]),
  ratingMode: z.enum(["with_points", "without_points"]),
  tournamentFormat: z.enum(["single_elimination", "round_robin"]),
  maxParticipants: z.number().int().min(2).max(64),
  questionCount: z.union([z.literal(15), z.literal(20), z.literal(25)]),
});

export async function POST(req: Request) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const parsed = createGroupSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid group configuration", issues: parsed.error.issues }, { status: 400 });
    }

    const admin = createAdminClient();
    let inviteCode = generateGroupInviteCode();
    let createdGroup = null;

    // Retry briefly if unique invite_code collides
    for (let attempt = 0; attempt < 5; attempt++) {
      const { data, error } = await admin
        .from("arena_groups")
        .insert({
          name: parsed.data.name,
          owner_id: user.id,
          visibility: parsed.data.visibility,
          rating_mode: parsed.data.ratingMode,
          tournament_format: parsed.data.tournamentFormat,
          max_participants: parsed.data.maxParticipants,
          question_count: parsed.data.questionCount,
          invite_code: inviteCode,
        })
        .select("*")
        .single();

      if (!error && data) {
        createdGroup = data;
        break;
      }
      if (error?.code === "23505") {
        inviteCode = generateGroupInviteCode();
        continue;
      }
      return NextResponse.json({ error: error?.message ?? "Failed to create group" }, { status: 500 });
    }

    if (!createdGroup) {
      return NextResponse.json({ error: "Could not allocate unique invitation code" }, { status: 500 });
    }

    await admin.from("arena_group_members").insert({
      group_id: createdGroup.id,
      user_id: user.id,
      role: "owner",
    });

    return NextResponse.json({
      group: {
        ...createdGroup,
        member_count: 1,
        joined: true,
      },
    });
  } catch (err) {
    console.error("[POST /api/arena/groups]", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
