-- =====================================================================
-- QuizFlow Migration 0006: English Idioms (350) + Mathematics (10 Subjects)
-- Idempotent and safe to run multiple times in Supabase SQL Editor.
-- =====================================================================

-- Ensure 'idioms' category stays present under English
insert into public.categories (subject_id, slug, name_uz, name_ru, name_en, sort_order)
select s.id, 'idioms', 'Idiomalar', 'Идиомы', 'Idioms', 4
from public.subjects s
where s.slug = 'english'
on conflict (subject_id, slug) do nothing;

-- =====================================================================
-- 1. ENGLISH IDIOMS TABLES
-- =====================================================================

create table if not exists public.idioms (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  idiom text not null unique,
  meaning_en text not null,
  meaning_uz text not null,
  example_en text not null,
  example_uz text not null,
  cefr_level text not null check (cefr_level in ('A2', 'B1', 'B2', 'C1')),
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists idx_idioms_cefr on public.idioms(cefr_level);
create index if not exists idx_idioms_sort on public.idioms(sort_order);

create table if not exists public.user_idiom_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  idiom_id uuid not null references public.idioms(id) on delete cascade,
  is_learned boolean not null default false,
  updated_at timestamptz not null default now(),
  unique (user_id, idiom_id)
);

create index if not exists idx_user_idiom_progress_user on public.user_idiom_progress(user_id);

create table if not exists public.user_favorite_idioms (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  idiom_id uuid not null references public.idioms(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_id, idiom_id)
);

create index if not exists idx_user_favorite_idioms_user on public.user_favorite_idioms(user_id);

alter table public.idioms enable row level security;
alter table public.user_idiom_progress enable row level security;
alter table public.user_favorite_idioms enable row level security;

drop policy if exists "idioms_read_all" on public.idioms;
create policy "idioms_read_all" on public.idioms for select using (true);

drop policy if exists "user_idiom_progress_own" on public.user_idiom_progress;
create policy "user_idiom_progress_own" on public.user_idiom_progress
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "user_favorite_idioms_own" on public.user_favorite_idioms;
create policy "user_favorite_idioms_own" on public.user_favorite_idioms
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- =====================================================================
-- 2. MATHEMATICS TABLES
-- =====================================================================

create table if not exists public.math_subjects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name_uz text not null,
  name_en text not null,
  name_ru text not null default '',
  description_uz text not null default '',
  subject_type text not null check (subject_type in ('standard', 'class_based')),
  accent_color text not null default '#7C3AED',
  sort_order integer not null default 0,
  tests_count integer not null default 15,
  questions_per_test integer not null default 20,
  created_at timestamptz not null default now()
);

create table if not exists public.math_classes (
  id uuid primary key default gen_random_uuid(),
  subject_id uuid not null references public.math_subjects(id) on delete cascade,
  grade integer not null check (grade between 1 and 9),
  title_uz text not null,
  tests_count integer not null default 15,
  unique (subject_id, grade)
);

create index if not exists idx_math_classes_subject on public.math_classes(subject_id);

create table if not exists public.math_tests (
  id uuid primary key default gen_random_uuid(),
  subject_id uuid not null references public.math_subjects(id) on delete cascade,
  class_id uuid references public.math_classes(id) on delete cascade,
  grade integer check (grade between 1 and 9),
  test_number integer not null check (test_number between 1 and 15),
  title text not null,
  difficulty text not null check (difficulty in ('easy', 'medium', 'hard')),
  questions_count integer not null default 20,
  created_at timestamptz not null default now()
);

create unique index if not exists uq_math_tests_standard
  on public.math_tests(subject_id, test_number) where grade is null;
create unique index if not exists uq_math_tests_graded
  on public.math_tests(subject_id, grade, test_number) where grade is not null;

create table if not exists public.math_questions (
  id uuid primary key default gen_random_uuid(),
  test_id uuid not null references public.math_tests(id) on delete cascade,
  question_number integer not null check (question_number between 1 and 20),
  question_type text not null check (question_type in ('multiple_choice', 'numerical', 'true_false', 'fill_blank', 'matching')),
  prompt text not null,
  correct_answer text not null,
  explanation text not null default '',
  pairs_json jsonb,
  unique (test_id, question_number)
);

create index if not exists idx_math_questions_test on public.math_questions(test_id);

create table if not exists public.math_answers (
  id uuid primary key default gen_random_uuid(),
  question_id uuid not null references public.math_questions(id) on delete cascade,
  option_label text not null check (option_label in ('A', 'B', 'C', 'D')),
  option_text text not null,
  is_correct boolean not null default false,
  unique (question_id, option_label)
);

create index if not exists idx_math_answers_question on public.math_answers(question_id);

create table if not exists public.user_math_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  subject_id uuid not null references public.math_subjects(id) on delete cascade,
  class_id uuid references public.math_classes(id) on delete set null,
  test_id uuid not null references public.math_tests(id) on delete cascade,
  grade integer check (grade between 1 and 9),
  total_questions integer not null default 20,
  correct_count integer not null default 0,
  incorrect_count integer not null default 0,
  unanswered_count integer not null default 0,
  score_percent numeric(5,2) not null default 0,
  timer_per_question_sec integer not null check (timer_per_question_sec in (15, 20, 25, 30)),
  time_spent_sec integer not null default 0,
  completed_at timestamptz not null default now()
);

create index if not exists idx_user_math_attempts_user on public.user_math_attempts(user_id);
create index if not exists idx_user_math_attempts_subject on public.user_math_attempts(user_id, subject_id);

create table if not exists public.user_math_answers (
  id uuid primary key default gen_random_uuid(),
  attempt_id uuid not null references public.user_math_attempts(id) on delete cascade,
  question_number integer not null check (question_number between 1 and 20),
  user_answer text,
  is_correct boolean not null default false,
  is_unanswered boolean not null default false,
  unique (attempt_id, question_number)
);

alter table public.math_subjects enable row level security;
alter table public.math_classes enable row level security;
alter table public.math_tests enable row level security;
alter table public.math_questions enable row level security;
alter table public.math_answers enable row level security;
alter table public.user_math_attempts enable row level security;
alter table public.user_math_answers enable row level security;

drop policy if exists "math_subjects_read_all" on public.math_subjects;
create policy "math_subjects_read_all" on public.math_subjects for select using (true);
drop policy if exists "math_classes_read_all" on public.math_classes;
create policy "math_classes_read_all" on public.math_classes for select using (true);
drop policy if exists "math_tests_read_all" on public.math_tests;
create policy "math_tests_read_all" on public.math_tests for select using (true);
drop policy if exists "math_questions_read_all" on public.math_questions;
create policy "math_questions_read_all" on public.math_questions for select using (true);
drop policy if exists "math_answers_read_all" on public.math_answers;
create policy "math_answers_read_all" on public.math_answers for select using (true);

drop policy if exists "user_math_attempts_own" on public.user_math_attempts;
create policy "user_math_attempts_own" on public.user_math_attempts
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "user_math_answers_own" on public.user_math_answers;
create policy "user_math_answers_own" on public.user_math_answers
  for all using (
    exists (
      select 1 from public.user_math_attempts a
      where a.id = attempt_id and a.user_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1 from public.user_math_attempts a
      where a.id = attempt_id and a.user_id = auth.uid()
    )
  );
