-- ============================================================================
-- QuizFlow — Migration 0008
-- 1. Default new user profiles to 'teacher' role (removes Student/Teacher
--    onboarding selection screen while preserving all existing user accounts).
-- 2. Insert four new educational subject cards (no quizzes or questions):
--    Biology, Physics, History, Computer Science (Informatics).
-- Idempotent & non-destructive: safe to run on existing production databases.
-- ============================================================================

-- 1. Update auth signup trigger to assign default role ('teacher') immediately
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

  insert into public.profiles (id, email, full_name, avatar_url, role, preferred_locale)
  values (new.id, new.email, v_full_name, v_avatar, 'teacher', 'uz')
  on conflict (id) do nothing;

  insert into public.subscriptions (user_id, plan, status, provider)
  values (new.id, 'standard', 'active', 'internal')
  on conflict (user_id) do nothing;

  return new;
end;
$$;

-- Safely assign default role ONLY to existing profiles that still have role IS NULL.
-- Existing 'teacher', 'student', and 'admin' accounts are NOT modified.
update public.profiles
set role = 'teacher'
where role is null;

-- 2. Add new educational subject cards (without creating tests/questions)
insert into public.subjects (
  slug,
  name_uz,
  name_ru,
  name_en,
  description_uz,
  description_ru,
  description_en,
  accent_color,
  sort_order,
  is_active
)
values
  (
    'biology',
    'Biologiya',
    'Биология',
    'Biology',
    'Hujayra, genetika, ekologiya va tirik organizmlar asoslari.',
    'Клетка, генетика, экология и основы живых организмов.',
    'Cells, genetics, ecology, and the fundamentals of living organisms.',
    '#059669',
    3,
    true
  ),
  (
    'physics',
    'Fizika',
    'Физика',
    'Physics',
    'Mexanika, elektr, optika va zamonaviy fizika qonunlari.',
    'Механика, электричество, оптика и законы современной физики.',
    'Mechanics, electricity, optics, and laws of modern physics.',
    '#2563EB',
    4,
    true
  ),
  (
    'history',
    'Tarix',
    'История',
    'History',
    'O''zbekiston va jahon tarixi bo''yicha asosiy davrlar hamda voqealar.',
    'Ключевые эпохи и события истории Узбекистана и мира.',
    'Key eras and events from the history of Uzbekistan and the world.',
    '#D97706',
    5,
    true
  ),
  (
    'informatics',
    'Informatika',
    'Информатика',
    'Computer Science (Informatics)',
    'Algoritmlar, dasturlash asoslari, ma''lumotlar tuzilmasi va axborot texnologiyalari.',
    'Алгоритмы, основы программирования, структуры данных и ИТ.',
    'Algorithms, programming fundamentals, data structures, and information technology.',
    '#0EA5E9',
    6,
    true
  )
on conflict (slug) do nothing;
