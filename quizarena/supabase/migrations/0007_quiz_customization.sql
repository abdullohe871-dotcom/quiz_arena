-- =====================================================================
-- QuizFlow Migration 0007: Test Appearance Customization
-- Adds background_theme and animation_effect directly to public.quizzes.
-- Idempotent and safe to run multiple times in Supabase SQL Editor.
-- =====================================================================

alter table public.quizzes
  add column if not exists background_theme text not null default 'minimal-white',
  add column if not exists animation_effect text not null default 'fade-in';
