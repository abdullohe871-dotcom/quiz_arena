-- ============================================================================
-- QuizFlow — Combined All-in-One Supabase Migration (Phase 1 + Phase 2 + Phase 3)
-- Idempotent: safe to run once on a fresh database OR on top of Phase 1/2.
-- ============================================================================

-- >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
-- SOURCE: quizflow/supabase/migrations/0001_phase1_foundation.sql
-- >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

-- ============================================================================
-- QuizFlow — Phase 1 Foundation Schema
-- PostgreSQL / Supabase Migration
-- Includes: enums, profiles, subscriptions, payment_events, subjects,
-- categories, RLS policies, auth trigger, and storage bucket policies.
-- ============================================================================

create extension if not exists "pgcrypto";

-- ---------- Enums ----------
do $$ begin
  create type public.user_role as enum ('teacher', 'student', 'admin');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.app_locale as enum ('uz', 'ru', 'en');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.plan_tier as enum ('standard', 'pro');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.subscription_status as enum (
    'active', 'trialing', 'past_due', 'canceled', 'expired', 'pending'
  );
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.billing_interval as enum ('monthly', 'yearly');
exception when duplicate_object then null; end $$;

-- ---------- Updated-at helper ----------
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------- Profiles ----------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text not null default '',
  avatar_url text,
  role public.user_role, -- NULL until user completes /onboarding role selection
  preferred_locale public.app_locale not null default 'uz',
  institution_name text,
  bio text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_profiles_role on public.profiles(role);

drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- ---------- Subscriptions ----------
create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.profiles(id) on delete cascade,
  plan public.plan_tier not null default 'standard',
  status public.subscription_status not null default 'active',
  billing_interval public.billing_interval,
  provider text not null default 'internal',
  provider_customer_id text,
  provider_subscription_id text,
  current_period_start timestamptz not null default now(),
  current_period_end timestamptz,
  cancel_at_period_end boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_subscriptions_plan_status on public.subscriptions(plan, status);

drop trigger if exists trg_subscriptions_updated_at on public.subscriptions;
create trigger trg_subscriptions_updated_at
  before update on public.subscriptions
  for each row execute function public.set_updated_at();

-- ---------- Payment Events (idempotent webhook log) ----------
create table if not exists public.payment_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  subscription_id uuid references public.subscriptions(id) on delete set null,
  provider text not null,
  provider_event_id text not null,
  event_type text not null,
  amount_minor integer,
  currency text,
  status text not null,
  verified boolean not null default false,
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  unique (provider, provider_event_id)
);

create index if not exists idx_payment_events_user_id on public.payment_events(user_id);

-- ---------- Subjects & Categories ----------
create table if not exists public.subjects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name_uz text not null,
  name_ru text not null,
  name_en text not null,
  description_uz text not null default '',
  description_ru text not null default '',
  description_en text not null default '',
  accent_color text not null default '#4F46E5',
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  subject_id uuid not null references public.subjects(id) on delete cascade,
  slug text not null,
  name_uz text not null,
  name_ru text not null,
  name_en text not null,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  unique (subject_id, slug)
);

create index if not exists idx_categories_subject_id on public.categories(subject_id);

-- ---------- Automatic profile + Standard plan on signup ----------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_full_name text;
  v_avatar text;
begin
  v_full_name := coalesce(
    new.raw_user_meta_data ->> 'full_name',
    new.raw_user_meta_data ->> 'name',
    split_part(coalesce(new.email, ''), '@', 1)
  );
  v_avatar := new.raw_user_meta_data ->> 'avatar_url';

  insert into public.profiles (id, email, full_name, avatar_url, preferred_locale)
  values (new.id, new.email, v_full_name, v_avatar, 'uz')
  on conflict (id) do nothing;

  insert into public.subscriptions (user_id, plan, status, provider)
  values (new.id, 'standard', 'active', 'internal')
  on conflict (user_id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------- Row Level Security ----------
alter table public.profiles enable row level security;
alter table public.subscriptions enable row level security;
alter table public.payment_events enable row level security;
alter table public.subjects enable row level security;
alter table public.categories enable row level security;

-- Helper: check admin role safely
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- PROFILES: users can read and update their own profile (cannot self-promote to admin)
drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own"
  on public.profiles for select
  using (auth.uid() = id or public.is_admin());

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own"
  on public.profiles for update
  using (auth.uid() = id)
  with check (
    auth.uid() = id
    and (role is null or role in ('teacher', 'student') or public.is_admin())
  );

-- SUBSCRIPTIONS: read-only for the owning user; writes ONLY via service_role / verified webhooks
drop policy if exists "subscriptions_select_own" on public.subscriptions;
create policy "subscriptions_select_own"
  on public.subscriptions for select
  using (auth.uid() = user_id or public.is_admin());

-- PAYMENT EVENTS: read-only billing history for owning user; writes ONLY via service_role
drop policy if exists "payment_events_select_own" on public.payment_events;
create policy "payment_events_select_own"
  on public.payment_events for select
  using (auth.uid() = user_id or public.is_admin());

-- SUBJECTS & CATEGORIES: readable by authenticated users (or public); writable only by admin
drop policy if exists "subjects_select_all" on public.subjects;
create policy "subjects_select_all"
  on public.subjects for select
  using (is_active = true or public.is_admin());

drop policy if exists "categories_select_all" on public.categories;
create policy "categories_select_all"
  on public.categories for select
  using (is_active = true or public.is_admin());

-- ---------- Storage bucket for avatars ----------
insert into storage.buckets (id, name, public)
values ('avatars', 'avatars', true)
on conflict (id) do nothing;

drop policy if exists "avatars_public_read" on storage.objects;
create policy "avatars_public_read"
  on storage.objects for select
  using (bucket_id = 'avatars');

drop policy if exists "avatars_user_upload_own" on storage.objects;
create policy "avatars_user_upload_own"
  on storage.objects for insert
  with check (
    bucket_id = 'avatars'
    and auth.uid()::text = (storage.foldername(name))[1]
  );

drop policy if exists "avatars_user_update_own" on storage.objects;
create policy "avatars_user_update_own"
  on storage.objects for update
  using (
    bucket_id = 'avatars'
    and auth.uid()::text = (storage.foldername(name))[1]
  );

-- ---------- Seed 4 Core Educational Subjects ----------
insert into public.subjects (slug, name_uz, name_ru, name_en, description_uz, description_ru, description_en, accent_color, sort_order)
values
  ('english', 'Ingliz tili', 'Английский язык', 'English Language',
   'Grammatika, lug''at, IELTS va A1–C2 darajadagi testlar.',
   'Грамматика, лексика, IELTS и тесты уровней A1–C2.',
   'Grammar, vocabulary, IELTS preparation, and A1–C2 quizzes.',
   '#4F46E5', 1),
  ('russian', 'Rus tili', 'Русский язык', 'Russian Language',
   'Grammatika, orfografiya, kelishiklar va o''qib tushunish.',
   'Грамматика, орфография, падежи и понимание текста.',
   'Grammar, spelling, cases, and reading comprehension.',
   '#0EA5E9', 2),
  ('uzbek', 'O''zbek tili', 'Узбекский язык', 'Uzbek Language',
   'O''zbek tili grammatikasi, imlo, adabiyot va matn tahlili.',
   'Грамматика узбекского языка, орфография, литература и анализ текста.',
   'Uzbek grammar, spelling rules, literature, and text analysis.',
   '#10B981', 3),
  ('mathematics', 'Matematika', 'Математика', 'Mathematics',
   'Arifmetika, algebra, geometriya, trigonometriya va ehtimollik.',
   'Арифметика, алгебра, геометрия, тригонометрия и вероятность.',
   'Arithmetic, algebra, geometry, trigonometry, and probability.',
   '#7C3AED', 4)
on conflict (slug) do nothing;

-- ---------- Seed Topic Categories ----------
-- English Language
insert into public.categories (subject_id, slug, name_uz, name_ru, name_en, sort_order)
select s.id, v.slug, v.uz, v.ru, v.en, v.ord
from public.subjects s
cross join (values
  ('grammar', 'Grammatika', 'Грамматика', 'English Grammar', 1),
  ('vocabulary', 'Lug''at boyligi', 'Словарный запас', 'Vocabulary', 2),
  ('reading', 'O''qish', 'Чтение', 'Reading', 3),
  ('idioms', 'Idiomalar', 'Идиомы', 'Idioms', 4)
) as v(slug, uz, ru, en, ord)
where s.slug = 'english'
on conflict (subject_id, slug) do nothing;

-- Russian Language
insert into public.categories (subject_id, slug, name_uz, name_ru, name_en, sort_order)
select s.id, v.slug, v.uz, v.ru, v.en, v.ord
from public.subjects s
cross join (values
  ('ru-grammar', 'Rus tili grammatikasi', 'Русская грамматика', 'Russian Grammar', 1),
  ('ru-vocabulary', 'Lug''at boyligi', 'Словарный запас', 'Vocabulary', 2),
  ('ru-reading', 'Matnni tushunish', 'Понимание прочитанного', 'Reading Comprehension', 3),
  ('ru-spelling', 'Orfografiya', 'Орфография', 'Spelling', 4),
  ('ru-punctuation', 'Tinish belgilari', 'Пунктуация', 'Punctuation', 5),
  ('ru-syntax', 'Gap tuzilishi', 'Структура предложения', 'Sentence Structure', 6),
  ('ru-conjugation', 'Fe''l tuslanishi', 'Спряжение глаголов', 'Verb Conjugation', 7),
  ('ru-cases', 'Kelishiklar', 'Падежи', 'Cases', 8),
  ('ru-literature', 'Adabiyot', 'Литература', 'Literature', 9),
  ('ru-practice', 'Rus tili amaliyoti', 'Практика русского языка', 'Russian Language Practice', 10)
) as v(slug, uz, ru, en, ord)
where s.slug = 'russian'
on conflict (subject_id, slug) do nothing;

-- Uzbek Language
insert into public.categories (subject_id, slug, name_uz, name_ru, name_en, sort_order)
select s.id, v.slug, v.uz, v.ru, v.en, v.ord
from public.subjects s
cross join (values
  ('uz-grammar', 'O''zbek tili grammatikasi', 'Грамматика узбекского языка', 'Uzbek Grammar', 1),
  ('uz-spelling', 'Imlo qoidalari', 'Правила орфографии', 'Spelling Rules', 2),
  ('uz-vocabulary', 'So''z boyligi', 'Словарный запас', 'Vocabulary', 3),
  ('uz-parts-of-speech', 'So''z turkumlari', 'Части речи', 'Parts of Speech', 4),
  ('uz-syntax', 'Gap tuzilishi', 'Структура предложения', 'Sentence Structure', 5),
  ('uz-reading', 'O''qib tushunish', 'Понимание прочитанного', 'Reading Comprehension', 6),
  ('uz-literature', 'Adabiyot', 'Литература', 'Literature', 7),
  ('uz-punctuation', 'Tinish belgilari', 'Пунктуация', 'Punctuation', 8),
  ('uz-text-analysis', 'Matn tahlili', 'Анализ текста', 'Text Analysis', 9)
) as v(slug, uz, ru, en, ord)
where s.slug = 'uzbek'
on conflict (subject_id, slug) do nothing;

-- Mathematics
insert into public.categories (subject_id, slug, name_uz, name_ru, name_en, sort_order)
select s.id, v.slug, v.uz, v.ru, v.en, v.ord
from public.subjects s
cross join (values
  ('arithmetic', 'Arifmetika', 'Арифметика', 'Arithmetic', 1),
  ('algebra', 'Algebra', 'Алгебра', 'Algebra', 2),
  ('geometry', 'Geometriya', 'Геометрия', 'Geometry', 3),
  ('trigonometry', 'Trigonometriya', 'Тригонометрия', 'Trigonometry', 4),
  ('statistics', 'Statistika', 'Статистика', 'Statistics', 5),
  ('probability', 'Ehtimollik', 'Вероятность', 'Probability', 6),
  ('calculus', 'Matematik analiz', 'Математический анализ', 'Calculus', 7),
  ('equations', 'Tenglamalar', 'Уравнения', 'Equations', 8),
  ('logic', 'Matematik mantiq', 'Математическая логика', 'Mathematical Logic', 9),
  ('problem-solving', 'Masala yechish', 'Решение задач', 'Problem Solving', 10)
) as v(slug, uz, ru, en, ord)
where s.slug = 'mathematics'
on conflict (subject_id, slug) do nothing;

-- >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
-- SOURCE: quizflow/supabase/migrations/0002_phase2_quizzes.sql
-- >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

-- ============================================================================
-- QuizFlow — Phase 2 Educational Platform Schema
-- Tables: quizzes, questions, answer_options, quiz_attempts, student_answers
-- Includes: enums, foreign keys, indexes, updated_at triggers, and RLS.
-- ============================================================================

do $$ begin
  create type public.quiz_status as enum ('draft', 'published', 'archived');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.quiz_visibility as enum ('public', 'unlisted', 'private');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.question_type as enum (
    'single_choice',
    'multiple_select',
    'true_false',
    'fill_blank',
    'matching',
    'ordering',
    'image',
    'audio'
  );
exception when duplicate_object then null; end $$;

-- ---------- Quizzes ----------
create table if not exists public.quizzes (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  subject_id uuid not null references public.subjects(id) on delete restrict,
  category_id uuid references public.categories(id) on delete set null,
  title text not null,
  description text not null default '',
  language public.app_locale not null default 'uz',
  difficulty text not null default 'beginner',
  grade_level text,
  status public.quiz_status not null default 'draft',
  visibility public.quiz_visibility not null default 'public',
  share_slug text unique default encode(gen_random_bytes(6), 'hex'),
  is_timed boolean not null default false,
  time_limit_seconds integer,
  shuffle_questions boolean not null default false,
  shuffle_options boolean not null default false,
  max_attempts integer,
  show_answers_mode text not null default 'after_completion',
  passing_score integer not null default 60,
  attempts_count integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_quizzes_owner_id on public.quizzes(owner_id);
create index if not exists idx_quizzes_subject_status on public.quizzes(subject_id, status, visibility);
create index if not exists idx_quizzes_category_id on public.quizzes(category_id);

drop trigger if exists trg_quizzes_updated_at on public.quizzes;
create trigger trg_quizzes_updated_at
  before update on public.quizzes
  for each row execute function public.set_updated_at();

-- ---------- Questions ----------
create table if not exists public.questions (
  id uuid primary key default gen_random_uuid(),
  quiz_id uuid not null references public.quizzes(id) on delete cascade,
  question_type public.question_type not null default 'single_choice',
  prompt text not null,
  explanation text,
  media_url text,
  points integer not null default 1 check (points >= 0),
  time_limit_seconds integer,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists idx_questions_quiz_order on public.questions(quiz_id, sort_order);

-- ---------- Answer Options ----------
create table if not exists public.answer_options (
  id uuid primary key default gen_random_uuid(),
  question_id uuid not null references public.questions(id) on delete cascade,
  option_text text not null,
  is_correct boolean not null default false,
  match_text text,
  sort_order integer not null default 0
);

create index if not exists idx_answer_options_question_order on public.answer_options(question_id, sort_order);

-- ---------- Quiz Attempts (ready for Phase 3) ----------
create table if not exists public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  quiz_id uuid not null references public.quizzes(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  score integer not null default 0,
  max_score integer not null default 0,
  percentage numeric(5,2) not null default 0,
  time_spent_seconds integer not null default 0,
  status text not null default 'in_progress',
  started_at timestamptz not null default now(),
  completed_at timestamptz
);

create index if not exists idx_quiz_attempts_quiz_user on public.quiz_attempts(quiz_id, user_id);

-- ---------- Student Answers (ready for Phase 3) ----------
create table if not exists public.student_answers (
  id uuid primary key default gen_random_uuid(),
  attempt_id uuid not null references public.quiz_attempts(id) on delete cascade,
  question_id uuid not null references public.questions(id) on delete cascade,
  selected_option_ids uuid[] not null default '{}',
  text_answer text,
  is_correct boolean,
  points_earned integer not null default 0,
  answered_at timestamptz not null default now(),
  unique (attempt_id, question_id)
);

-- ---------- Helper: teacher or admin check ----------
create or replace function public.is_teacher_or_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role in ('teacher', 'admin')
  );
$$;

-- ---------- Row Level Security ----------
alter table public.quizzes enable row level security;
alter table public.questions enable row level security;
alter table public.answer_options enable row level security;
alter table public.quiz_attempts enable row level security;
alter table public.student_answers enable row level security;

-- QUIZZES
drop policy if exists "quizzes_select_owner_or_public" on public.quizzes;
create policy "quizzes_select_owner_or_public"
  on public.quizzes for select
  using (
    owner_id = auth.uid()
    or public.is_admin()
    or (status = 'published' and visibility = 'public')
  );

drop policy if exists "quizzes_insert_teacher_or_admin" on public.quizzes;
create policy "quizzes_insert_teacher_or_admin"
  on public.quizzes for insert
  with check (
    owner_id = auth.uid()
    and public.is_teacher_or_admin()
  );

drop policy if exists "quizzes_update_owner_or_admin" on public.quizzes;
create policy "quizzes_update_owner_or_admin"
  on public.quizzes for update
  using (owner_id = auth.uid() or public.is_admin())
  with check (owner_id = auth.uid() or public.is_admin());

drop policy if exists "quizzes_delete_owner_or_admin" on public.quizzes;
create policy "quizzes_delete_owner_or_admin"
  on public.quizzes for delete
  using (owner_id = auth.uid() or public.is_admin());

-- QUESTIONS: owner/admin have full access; students see questions via published quizzes
drop policy if exists "questions_select_owner_or_published" on public.questions;
create policy "questions_select_owner_or_published"
  on public.questions for select
  using (
    exists (
      select 1 from public.quizzes q
      where q.id = quiz_id
        and (
          q.owner_id = auth.uid()
          or public.is_admin()
          or (q.status = 'published' and q.visibility = 'public')
        )
    )
  );

drop policy if exists "questions_manage_owner_or_admin" on public.questions;
create policy "questions_manage_owner_or_admin"
  on public.questions for all
  using (
    exists (
      select 1 from public.quizzes q
      where q.id = quiz_id
        and (q.owner_id = auth.uid() or public.is_admin())
    )
  )
  with check (
    exists (
      select 1 from public.quizzes q
      where q.id = quiz_id
        and (q.owner_id = auth.uid() or public.is_admin())
    )
  );

-- ANSWER OPTIONS: ONLY quiz owner or admin can read directly (prevents exposing is_correct!)
drop policy if exists "answer_options_owner_or_admin" on public.answer_options;
create policy "answer_options_owner_or_admin"
  on public.answer_options for all
  using (
    exists (
      select 1 from public.questions qs
      join public.quizzes q on q.id = qs.quiz_id
      where qs.id = question_id
        and (q.owner_id = auth.uid() or public.is_admin())
    )
  )
  with check (
    exists (
      select 1 from public.questions qs
      join public.quizzes q on q.id = qs.quiz_id
      where qs.id = question_id
        and (q.owner_id = auth.uid() or public.is_admin())
    )
  );

-- ATTEMPTS & STUDENT ANSWERS
drop policy if exists "attempts_select_own_or_quiz_owner" on public.quiz_attempts;
create policy "attempts_select_own_or_quiz_owner"
  on public.quiz_attempts for select
  using (
    user_id = auth.uid()
    or public.is_admin()
    or exists (
      select 1 from public.quizzes q
      where q.id = quiz_id and q.owner_id = auth.uid()
    )
  );

drop policy if exists "attempts_insert_own" on public.quiz_attempts;
create policy "attempts_insert_own"
  on public.quiz_attempts for insert
  with check (user_id = auth.uid());

drop policy if exists "student_answers_select_own_or_quiz_owner" on public.student_answers;
create policy "student_answers_select_own_or_quiz_owner"
  on public.student_answers for select
  using (
    exists (
      select 1 from public.quiz_attempts a
      left join public.quizzes q on q.id = a.quiz_id
      where a.id = attempt_id
        and (a.user_id = auth.uid() or q.owner_id = auth.uid() or public.is_admin())
    )
  );

-- >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
-- SOURCE: quizflow/supabase/migrations/0003_phase3_10_types_and_explore.sql
-- >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

-- ============================================================================
-- QuizFlow — Phase 3 Schema Migration
-- Adds: short_answer & essay question types, media/rubric columns,
-- quiz-media storage bucket, and manual grading tracking.
-- ============================================================================

alter type public.question_type add value if not exists 'short_answer';
alter type public.question_type add value if not exists 'essay';

alter table public.questions
  add column if not exists accepted_answers text[] not null default '{}',
  add column if not exists case_sensitive boolean not null default false,
  add column if not exists rubric jsonb;

alter table public.quiz_attempts
  add column if not exists needs_manual_grading boolean not null default false,
  add column if not exists pending_manual_points integer not null default 0;

alter table public.student_answers
  add column if not exists json_answer jsonb,
  add column if not exists teacher_feedback text;

-- Storage bucket for Image-Based and Audio-Based questions
insert into storage.buckets (id, name, public)
values ('quiz-media', 'quiz-media', true)
on conflict (id) do nothing;

do $$ begin
  drop policy if exists "quiz_media_public_read" on storage.objects;
create policy "quiz_media_public_read"
    on storage.objects for select
    using (bucket_id = 'quiz-media');
exception when duplicate_object then null; end $$;

do $$ begin
  drop policy if exists "quiz_media_teacher_upload" on storage.objects;
create policy "quiz_media_teacher_upload"
    on storage.objects for insert
    with check (
      bucket_id = 'quiz-media'
      and public.is_teacher_or_admin()
      and auth.uid()::text = (storage.foldername(name))[1]
    );
exception when duplicate_object then null; end $$;