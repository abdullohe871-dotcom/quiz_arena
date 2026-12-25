"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useI18n } from "@/lib/i18n/client";
import { siteConfig, type AppLocale } from "@/config/site";
import type { Profile } from "@/types/database";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function ProfileForm({ profile }: { profile: Profile }) {
  const { t, setLocale } = useI18n();
  const router = useRouter();
  const [fullName, setFullName] = useState(profile.full_name);
  const [institution, setInstitution] = useState(profile.institution_name || "");
  const [bio, setBio] = useState(profile.bio || "");
  const [preferredLocale, setPreferredLocale] = useState<AppLocale>(profile.preferred_locale);
  const [avatarUrl, setAvatarUrl] = useState(profile.avatar_url || "");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleAvatarUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    try {
      const supabase = createClient();
      const ext = file.name.split(".").pop() || "png";
      const path = `${profile.id}/avatar-${Date.now()}.${ext}`;
      const { error: uploadErr } = await supabase.storage
        .from("avatars")
        .upload(path, file, { upsert: true });
      if (uploadErr) {
        setError(uploadErr.message);
        return;
      }
      const { data } = supabase.storage.from("avatars").getPublicUrl(path);
      setAvatarUrl(data.publicUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : t.common.error);
    }
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    setError(null);
    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: fullName.trim(),
          institution_name: institution.trim() || null,
          bio: bio.trim() || null,
          preferred_locale: preferredLocale,
          avatar_url: avatarUrl || null,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error || t.common.error);
        setSaving(false);
        return;
      }
      setLocale(preferredLocale);
      setMessage(t.settings.savedMessage);
      router.refresh();
    } catch {
      setError(t.common.error);
    } finally {
      setSaving(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t.settings.title}</CardTitle>
        <CardDescription>{t.settings.subtitle}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="space-y-5 max-w-xl">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 overflow-hidden rounded-2xl bg-primary/10 border border-primary/25 flex items-center justify-center text-lg font-bold text-primary">
              {avatarUrl ? (
                <img src={avatarUrl} alt={fullName} className="h-full w-full object-cover" />
              ) : (
                (fullName || profile.email).slice(0, 1).toUpperCase()
              )}
            </div>
            <label className="cursor-pointer">
              <span className="inline-flex h-9 items-center rounded-xl border border-input bg-card px-3.5 text-sm font-medium hover:bg-secondary transition-colors">
                {t.settings.uploadAvatar}
              </span>
              <input type="file" accept="image/*" className="sr-only" onChange={handleAvatarUpload} />
            </label>
          </div>

          <div className="space-y-2">
            <Label>{t.settings.emailReadonly}</Label>
            <Input value={profile.email} disabled />
          </div>

          <div className="space-y-2">
            <Label htmlFor="full_name">{t.settings.fullName}</Label>
            <Input id="full_name" required value={fullName} onChange={(e) => setFullName(e.target.value)} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="institution">{t.settings.institution}</Label>
            <Input id="institution" value={institution} onChange={(e) => setInstitution(e.target.value)} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="locale">{t.settings.language}</Label>
            <select
              id="locale"
              value={preferredLocale}
              onChange={(e) => setPreferredLocale(e.target.value as AppLocale)}
              className="flex h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
            >
              {siteConfig.locales.map((code) => (
                <option key={code} value={code}>
                  {code.toUpperCase()}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="bio">{t.settings.bio}</Label>
            <textarea
              id="bio"
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="flex w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>

          {message && <p className="text-sm text-emerald-600">{message}</p>}
          {error && <p className="text-sm text-destructive">{error}</p>}

          <Button type="submit" disabled={saving}>
            {saving ? t.common.loading : t.common.save}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
