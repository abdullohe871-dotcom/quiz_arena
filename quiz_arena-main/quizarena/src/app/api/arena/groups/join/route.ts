import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

const joinSchema = z.object({
  groupId: z.string().uuid().optional(),
  inviteCode: z.string().trim().min(4).max(20).optional(),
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
    const parsed = joinSchema.safeParse(body);
    if (!parsed.success || (!parsed.data.groupId && !parsed.data.inviteCode)) {
      return NextResponse.json({ error: "Provide groupId or inviteCode" }, { status: 400 });
    }

    const admin = createAdminClient();
    const query = admin.from("arena_groups").select("*");
    const { data: group, error } = parsed.data.inviteCode
      ? await query.eq("invite_code", parsed.data.inviteCode.toUpperCase()).maybeSingle()
      : await query.eq("id", parsed.data.groupId!).maybeSingle();

    if (error || !group) {
      return NextResponse.json({ error: "Group not found or invalid invitation code" }, { status: 404 });
    }

    if (group.visibility === "private" && !parsed.data.inviteCode) {
      return NextResponse.json({ error: "Invitation code required for private group" }, { status: 403 });
    }

    const { count } = await admin
      .from("arena_group_members")
      .select("*", { count: "exact", head: true })
      .eq("group_id", group.id);

    const { data: existing } = await admin
      .from("arena_group_members")
      .select("user_id")
      .eq("group_id", group.id)
      .eq("user_id", user.id)
      .maybeSingle();

    if (!existing) {
      if ((count ?? 0) >= group.max_participants) {
        return NextResponse.json({ error: "Group is already full" }, { status: 409 });
      }
      const { error: insertErr } = await admin.from("arena_group_members").insert({
        group_id: group.id,
        user_id: user.id,
        role: "member",
      });
      if (insertErr) {
        return NextResponse.json({ error: insertErr.message }, { status: 500 });
      }
    }

    return NextResponse.json({
      group: {
        ...group,
        member_count: existing ? count ?? 1 : (count ?? 0) + 1,
        joined: true,
      },
    });
  } catch (err) {
    console.error("[POST /api/arena/groups/join]", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
