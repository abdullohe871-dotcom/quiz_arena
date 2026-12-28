import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

const createInviteSchema = z.object({
  username: z.string().trim().min(2).max(40),
  questionCount: z.union([z.literal(15), z.literal(20), z.literal(25)]),
});

const patchInviteSchema = z.object({
  invitationId: z.string().uuid(),
  action: z.enum(["accepted", "declined", "cancelled"]),
});

export async function POST(req: Request) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await req.json();
    const parsed = createInviteSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid invitation payload" }, { status: 400 });
    }

    const admin = createAdminClient();
    const { data: recipient } = await admin
      .from("arena_profiles")
      .select("user_id, username")
      .ilike("username", parsed.data.username)
      .maybeSingle();

    if (!recipient) {
      return NextResponse.json({ error: "Player not found" }, { status: 404 });
    }
    if (recipient.user_id === user.id) {
      return NextResponse.json({ error: "You cannot invite yourself" }, { status: 400 });
    }

    const { data: existing } = await admin
      .from("arena_invitations")
      .select("id")
      .eq("sender_id", user.id)
      .eq("recipient_id", recipient.user_id)
      .eq("status", "pending")
      .maybeSingle();

    if (existing) {
      return NextResponse.json({ error: "A pending invitation already exists" }, { status: 409 });
    }

    const { data: invitation, error } = await admin
      .from("arena_invitations")
      .insert({
        sender_id: user.id,
        recipient_id: recipient.user_id,
        question_count: parsed.data.questionCount,
        status: "pending",
      })
      .select("*")
      .single();

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ invitation, recipient_name: recipient.username });
  } catch (err) {
    console.error("[POST /api/arena/invitations]", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await req.json();
    const parsed = patchInviteSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    const admin = createAdminClient();
    const { data: inv } = await admin
      .from("arena_invitations")
      .select("*")
      .eq("id", parsed.data.invitationId)
      .maybeSingle();

    if (!inv) return NextResponse.json({ error: "Invitation not found" }, { status: 404 });
    if (inv.status !== "pending") {
      return NextResponse.json({ error: "Invitation is no longer pending" }, { status: 409 });
    }

    const isSender = inv.sender_id === user.id;
    const isRecipient = inv.recipient_id === user.id;
    if (parsed.data.action === "cancelled" && !isSender) {
      return NextResponse.json({ error: "Only sender can cancel" }, { status: 403 });
    }
    if ((parsed.data.action === "accepted" || parsed.data.action === "declined") && !isRecipient) {
      return NextResponse.json({ error: "Only recipient can respond" }, { status: 403 });
    }

    const { data: updated, error } = await admin
      .from("arena_invitations")
      .update({ status: parsed.data.action })
      .eq("id", inv.id)
      .select("*")
      .single();

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ invitation: updated });
  } catch (err) {
    console.error("[PATCH /api/arena/invitations]", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
