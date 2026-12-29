-- =====================================================================
-- QuizArena Migration 0010: Expand Vocabulary Sets to 60 Sets (6,000 Words)
-- Idempotent and safe to run in Supabase SQL Editor.
-- =====================================================================

alter table public.vocabulary_sets
  drop constraint if exists vocabulary_sets_set_number_check;

alter table public.vocabulary_sets
  add constraint vocabulary_sets_set_number_check check (set_number between 1 and 60);
