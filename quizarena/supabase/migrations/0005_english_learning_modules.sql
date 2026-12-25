-- =====================================================================
-- QuizFlow Migration 0005: English Vocabulary Flashcards + Grammar Tests
-- & Removal of 8 unwanted English categories
-- Idempotent and safe to run multiple times in Supabase SQL Editor.
-- =====================================================================

-- 1. Remove the 8 specified English categories (preserves quizzes via ON DELETE SET NULL)
delete from public.categories c
using public.subjects s
where c.subject_id = s.id
  and s.slug = 'english'
  and c.slug in (
    'writing',
    'listening',
    'speaking',
    'phrasal-verbs',
    'pronunciation',
    'ielts',
    'general-english',
    'academic-english'
  );

-- Ensure the remaining English grammar label is clear
update public.categories c
set name_en = 'English Grammar'
from public.subjects s
where c.subject_id = s.id
  and s.slug = 'english'
  and c.slug = 'grammar';

-- =====================================================================
-- 2. VOCABULARY FLASHCARDS TABLES
-- =====================================================================

create table if not exists public.vocabulary_sets (
  id uuid primary key default gen_random_uuid(),
  set_number integer not null unique check (set_number between 1 and 30),
  slug text not null unique,
  title_en text not null,
  title_uz text not null,
  title_ru text not null default '',
  cefr_range text not null,
  word_count integer not null default 100,
  created_at timestamptz not null default now()
);

create table if not exists public.vocabulary_words (
  id uuid primary key default gen_random_uuid(),
  set_id uuid not null references public.vocabulary_sets(id) on delete cascade,
  word text not null unique,
  translation_uz text not null,
  definition_en text not null,
  example_en text not null,
  example_uz text not null,
  cefr_level text not null check (cefr_level in ('A2', 'B1', 'B2', 'C1')),
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists idx_vocabulary_words_set_id on public.vocabulary_words(set_id);
create index if not exists idx_vocabulary_words_cefr on public.vocabulary_words(cefr_level);

create table if not exists public.user_vocabulary_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  word_id uuid not null references public.vocabulary_words(id) on delete cascade,
  set_id uuid not null references public.vocabulary_sets(id) on delete cascade,
  is_learned boolean not null default false,
  is_difficult boolean not null default false,
  review_count integer not null default 0,
  last_reviewed_at timestamptz not null default now(),
  unique (user_id, word_id)
);

create index if not exists idx_user_vocab_progress_user_set on public.user_vocabulary_progress(user_id, set_id);

create table if not exists public.user_favorite_words (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  word_id uuid not null references public.vocabulary_words(id) on delete cascade,
  set_id uuid not null references public.vocabulary_sets(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_id, word_id)
);

create index if not exists idx_user_fav_words_user_set on public.user_favorite_words(user_id, set_id);

-- =====================================================================
-- 3. ENGLISH GRAMMAR TABLES
-- =====================================================================

create table if not exists public.grammar_topics (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description_uz text not null default '',
  description_en text not null default '',
  group_name text not null,
  cefr_level text not null default 'A2–B2',
  sort_order integer not null default 0,
  tests_count integer not null default 20,
  created_at timestamptz not null default now()
);

create table if not exists public.grammar_tests (
  id uuid primary key default gen_random_uuid(),
  topic_id uuid not null references public.grammar_topics(id) on delete cascade,
  test_number integer not null check (test_number between 1 and 20),
  title text not null,
  difficulty text not null default 'intermediate',
  questions_count integer not null default 15,
  created_at timestamptz not null default now(),
  unique (topic_id, test_number)
);

create index if not exists idx_grammar_tests_topic_id on public.grammar_tests(topic_id);

create table if not exists public.grammar_questions (
  id uuid primary key default gen_random_uuid(),
  test_id uuid not null references public.grammar_tests(id) on delete cascade,
  question_number integer not null check (question_number between 1 and 15),
  prompt text not null,
  explanation text not null,
  created_at timestamptz not null default now(),
  unique (test_id, question_number)
);

create index if not exists idx_grammar_questions_test_id on public.grammar_questions(test_id);

create table if not exists public.grammar_answers (
  id uuid primary key default gen_random_uuid(),
  question_id uuid not null references public.grammar_questions(id) on delete cascade,
  option_label text not null check (option_label in ('A', 'B', 'C', 'D')),
  option_text text not null,
  is_correct boolean not null default false,
  unique (question_id, option_label)
);

create index if not exists idx_grammar_answers_question_id on public.grammar_answers(question_id);

create table if not exists public.user_test_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  topic_id uuid not null references public.grammar_topics(id) on delete cascade,
  test_id uuid not null references public.grammar_tests(id) on delete cascade,
  total_questions integer not null default 15,
  correct_count integer not null default 0,
  incorrect_count integer not null default 0,
  unanswered_count integer not null default 0,
  score_percent numeric(5,2) not null default 0,
  timer_per_question_sec integer not null default 20,
  time_spent_sec integer not null default 0,
  completed_at timestamptz not null default now()
);

create index if not exists idx_user_test_attempts_user_topic on public.user_test_attempts(user_id, topic_id);
create index if not exists idx_user_test_attempts_user_test on public.user_test_attempts(user_id, test_id);

create table if not exists public.user_question_answers (
  id uuid primary key default gen_random_uuid(),
  attempt_id uuid not null references public.user_test_attempts(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  question_id uuid not null references public.grammar_questions(id) on delete cascade,
  selected_label text check (selected_label in ('A', 'B', 'C', 'D')),
  is_correct boolean not null default false,
  is_unanswered boolean not null default false,
  created_at timestamptz not null default now(),
  unique (attempt_id, question_id)
);

create index if not exists idx_user_question_answers_attempt on public.user_question_answers(attempt_id);

-- =====================================================================
-- 4. ROW LEVEL SECURITY (RLS)
-- =====================================================================

alter table public.vocabulary_sets enable row level security;
alter table public.vocabulary_words enable row level security;
alter table public.user_vocabulary_progress enable row level security;
alter table public.user_favorite_words enable row level security;

alter table public.grammar_topics enable row level security;
alter table public.grammar_tests enable row level security;
alter table public.grammar_questions enable row level security;
alter table public.grammar_answers enable row level security;
alter table public.user_test_attempts enable row level security;
alter table public.user_question_answers enable row level security;

-- Public read access for curriculum tables
drop policy if exists "Anyone can read vocabulary_sets" on public.vocabulary_sets;
create policy "Anyone can read vocabulary_sets" on public.vocabulary_sets for select using (true);

drop policy if exists "Anyone can read vocabulary_words" on public.vocabulary_words;
create policy "Anyone can read vocabulary_words" on public.vocabulary_words for select using (true);

drop policy if exists "Anyone can read grammar_topics" on public.grammar_topics;
create policy "Anyone can read grammar_topics" on public.grammar_topics for select using (true);

drop policy if exists "Anyone can read grammar_tests" on public.grammar_tests;
create policy "Anyone can read grammar_tests" on public.grammar_tests for select using (true);

drop policy if exists "Anyone can read grammar_questions" on public.grammar_questions;
create policy "Anyone can read grammar_questions" on public.grammar_questions for select using (true);

drop policy if exists "Anyone can read grammar_answers" on public.grammar_answers;
create policy "Anyone can read grammar_answers" on public.grammar_answers for select using (true);

-- Strict per-user RLS on progress, favorites, attempts, and answers
drop policy if exists "Users manage own vocabulary progress" on public.user_vocabulary_progress;
create policy "Users manage own vocabulary progress"
  on public.user_vocabulary_progress for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users manage own favorite words" on public.user_favorite_words;
create policy "Users manage own favorite words"
  on public.user_favorite_words for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users manage own test attempts" on public.user_test_attempts;
create policy "Users manage own test attempts"
  on public.user_test_attempts for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users manage own question answers" on public.user_question_answers;
create policy "Users manage own question answers"
  on public.user_question_answers for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
