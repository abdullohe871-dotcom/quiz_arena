-- 0011_quiz_arena_ecosystem.sql
-- QuizArena Competitive Learning Ecosystem
-- Safe, additive migration: does not alter or drop existing tables.

create extension if not exists "pgcrypto";

-- 1. Arena Profiles (every user starts with 600 Arena Rating in Bronze League)
create table if not exists public.arena_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  username text not null unique,
  avatar_url text,
  rating integer not null default 600 check (rating >= 0),
  peak_rating integer not null default 600 check (peak_rating >= 0),
  league text not null default 'bronze' check (league in ('bronze', 'silver', 'gold', 'platinum', 'diamond', 'master')),
  wins integer not null default 0 check (wins >= 0),
  losses integer not null default 0 check (losses >= 0),
  draws integer not null default 0 check (draws >= 0),
  current_streak integer not null default 0 check (current_streak >= 0),
  best_streak integer not null default 0 check (best_streak >= 0),
  perfect_matches integer not null default 0 check (perfect_matches >= 0),
  tournament_wins integer not null default 0 check (tournament_wins >= 0),
  total_answered integer not null default 0 check (total_answered >= 0),
  total_correct integer not null default 0 check (total_correct >= 0),
  total_response_ms bigint not null default 0 check (total_response_ms >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_arena_profiles_rating_wins on public.arena_profiles (rating desc, wins desc);

-- 2. League & Dynamic Rating Helpers (Server-Authoritative)
create or replace function public.arena_league_for_rating(p_rating integer)
returns text language sql immutable as $$
  select case
    when p_rating >= 3000 then 'master'
    when p_rating >= 2500 then 'diamond'
    when p_rating >= 2000 then 'platinum'
    when p_rating >= 1500 then 'gold'
    when p_rating >= 1000 then 'silver'
    else 'bronze'
  end;
$$;

create or replace function public.arena_calculate_delta(
  p_player_rating integer,
  p_opponent_rating integer,
  p_outcome text,
  p_matches_played integer
) returns integer language plpgsql immutable as $$
declare
  v_expected double precision;
  v_k integer;
  v_scale double precision;
  v_delta integer;
begin
  if p_outcome = 'draw' then
    return 0;
  end if;

  v_expected := 1.0 / (1.0 + power(10.0, (p_opponent_rating - p_player_rating) / 400.0));

  if p_outcome = 'win' then
    if p_matches_played < 3 then
      v_delta := (250 - p_matches_played * 25) + round((1.0 - v_expected) * 45.0) - round(v_expected * 20.0);
      return greatest(120, least(250, v_delta));
    end if;
    v_k := greatest(36, round(180.0 * exp(-greatest(0, p_player_rating - 600) / 1700.0)));
    v_delta := round(v_k * (1.0 - v_expected) + 18.0);
    return greatest(20, least(250, v_delta));
  else
    if p_matches_played < 3 then
      v_delta := (200 - p_matches_played * 25) - (25 - round(v_expected * 25.0));
      return -greatest(25, least(200, v_delta));
    end if;
    v_scale := least(1.0, greatest(0.22, (p_player_rating - 300) / 2200.0));
    v_delta := round((140.0 * v_scale) * (0.45 + v_expected));
    return -greatest(25, least(200, v_delta));
  end if;
end;
$$;

-- 3. Matches, Players, Answers & Rating History
create table if not exists public.arena_matchmaking_queue (
  user_id uuid primary key references auth.users(id) on delete cascade,
  rating integer not null,
  question_count integer not null check (question_count in (15, 20, 25)),
  subject text not null default 'mixed',
  search_range integer not null default 60,
  joined_at timestamptz not null default now()
);

create table if not exists public.arena_matches (
  id uuid primary key default gen_random_uuid(),
  match_type text not null default '1v1' check (match_type in ('1v1', 'invite', 'tournament')),
  subject text not null default 'mixed',
  difficulty text not null default 'standard',
  question_count integer not null check (question_count in (15, 20, 25)),
  is_ranked boolean not null default true,
  is_tiebreaker boolean not null default false,
  status text not null default 'queued' check (status in ('queued', 'active', 'tiebreaker', 'completed', 'cancelled')),
  winner_user_id uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  completed_at timestamptz
);

create table if not exists public.arena_match_players (
  match_id uuid not null references public.arena_matches(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  rating_before integer not null,
  rating_after integer,
  rating_delta integer not null default 0,
  score integer not null default 0,
  correct_count integer not null default 0,
  wrong_count integer not null default 0,
  outcome text check (outcome in ('win', 'loss', 'draw')),
  primary key (match_id, user_id)
);

create table if not exists public.arena_match_answers (
  id uuid primary key default gen_random_uuid(),
  match_id uuid not null references public.arena_matches(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  question_index integer not null,
  selected_option integer,
  is_correct boolean not null,
  response_ms integer not null check (response_ms >= 0 and response_ms <= 15000),
  points_awarded integer not null default 0,
  answered_at timestamptz not null default now(),
  unique (match_id, user_id, question_index)
);

create table if not exists public.arena_rating_history (
  id bigserial primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  match_id uuid references public.arena_matches(id) on delete set null,
  rating_before integer not null,
  rating_after integer not null,
  delta integer not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_arena_rating_history_user on public.arena_rating_history (user_id, created_at desc);

-- 4. Groups & Tournaments
create table if not exists public.arena_groups (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  owner_id uuid not null references auth.users(id) on delete cascade,
  visibility text not null check (visibility in ('public', 'private')),
  rating_mode text not null check (rating_mode in ('with_points', 'without_points')),
  tournament_format text not null check (tournament_format in ('single_elimination', 'round_robin')),
  max_participants integer not null check (max_participants >= 2 and max_participants <= 64),
  question_count integer not null check (question_count in (15, 20, 25)),
  invite_code text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists public.arena_group_members (
  group_id uuid not null references public.arena_groups(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null default 'member' check (role in ('owner', 'member')),
  joined_at timestamptz not null default now(),
  primary key (group_id, user_id)
);

create table if not exists public.arena_tournaments (
  id uuid primary key default gen_random_uuid(),
  group_id uuid not null references public.arena_groups(id) on delete cascade,
  status text not null default 'open' check (status in ('open', 'in_progress', 'completed')),
  champion_user_id uuid references auth.users(id) on delete set null,
  started_at timestamptz,
  completed_at timestamptz
);

create table if not exists public.arena_tournament_rounds (
  id uuid primary key default gen_random_uuid(),
  tournament_id uuid not null references public.arena_tournaments(id) on delete cascade,
  round_number integer not null,
  match_id uuid references public.arena_matches(id) on delete set null,
  player_one_id uuid references auth.users(id) on delete set null,
  player_two_id uuid references auth.users(id) on delete set null,
  winner_id uuid references auth.users(id) on delete set null
);

-- 5. Friend Duel Invitations
create table if not exists public.arena_invitations (
  id uuid primary key default gen_random_uuid(),
  sender_id uuid not null references auth.users(id) on delete cascade,
  recipient_id uuid not null references auth.users(id) on delete cascade,
  question_count integer not null default 15 check (question_count in (15, 20, 25)),
  status text not null default 'pending' check (status in ('pending', 'accepted', 'declined', 'expired', 'cancelled')),
  match_id uuid references public.arena_matches(id) on delete set null,
  expires_at timestamptz not null default (now() + interval '5 minutes'),
  created_at timestamptz not null default now(),
  check (sender_id <> recipient_id)
);

-- 6. Achievements
create table if not exists public.arena_achievements (
  id text primary key,
  name text not null,
  description text not null,
  icon text not null,
  target_value integer not null
);

create table if not exists public.arena_user_achievements (
  user_id uuid not null references auth.users(id) on delete cascade,
  achievement_id text not null references public.arena_achievements(id) on delete cascade,
  unlocked_at timestamptz not null default now(),
  primary key (user_id, achievement_id)
);

insert into public.arena_achievements (id, name, description, icon, target_value) values
  ('first_victory', 'First Victory', 'Win your first Arena match.', 'trophy', 1),
  ('rising_challenger', 'Rising Challenger', 'Win 10 Arena matches.', 'flame', 10),
  ('winning_machine', 'Winning Machine', 'Win 25 Arena matches.', 'zap', 25),
  ('unstoppable', 'Unstoppable', 'Achieve 5 consecutive victories.', 'shield-check', 5),
  ('perfect_performance', 'Perfect Performance', 'Complete a match without an incorrect answer.', 'sparkles', 1),
  ('group_champion', 'Group Champion', 'Win a group tournament.', 'crown', 1),
  ('master_league', 'Master League', 'Reach 3000 Arena Rating.', 'gem', 3000)
on conflict (id) do nothing;

-- 7. Strictly Top-50 Leaderboard + Exact Personal Rank RPC
create or replace function public.get_top_50_leaderboard()
returns table (
  rank_position bigint,
  user_id uuid,
  username text,
  avatar_url text,
  league text,
  rating integer,
  wins integer,
  losses integer,
  draws integer,
  best_streak integer,
  win_rate numeric
) language sql security definer stable as $$
  select
    row_number() over (order by p.rating desc, p.wins desc) as rank_position,
    p.user_id,
    p.username,
    p.avatar_url,
    p.league,
    p.rating,
    p.wins,
    p.losses,
    p.draws,
    p.best_streak,
    case when (p.wins + p.losses + p.draws) > 0
      then round((p.wins::numeric / (p.wins + p.losses + p.draws)) * 100, 1)
      else 0 end as win_rate
  from public.arena_profiles p
  order by p.rating desc, p.wins desc
  limit 50;
$$;

create or replace function public.get_my_arena_rank(p_user_id uuid)
returns bigint language sql security definer stable as $$
  select rank_position from (
    select user_id, row_number() over (order by rating desc, wins desc) as rank_position
    from public.arena_profiles
  ) ranked
  where ranked.user_id = p_user_id;
$$;

-- 8. Row Level Security (RLS)
alter table public.arena_profiles enable row level security;
alter table public.arena_matchmaking_queue enable row level security;
alter table public.arena_matches enable row level security;
alter table public.arena_match_players enable row level security;
alter table public.arena_match_answers enable row level security;
alter table public.arena_rating_history enable row level security;
alter table public.arena_groups enable row level security;
alter table public.arena_group_members enable row level security;
alter table public.arena_tournaments enable row level security;
alter table public.arena_tournament_rounds enable row level security;
alter table public.arena_invitations enable row level security;
alter table public.arena_user_achievements enable row level security;

drop policy if exists "arena_profiles_select_own" on public.arena_profiles;
create policy "arena_profiles_select_own" on public.arena_profiles
  for select using (auth.uid() = user_id);

drop policy if exists "arena_rating_history_select_own" on public.arena_rating_history;
create policy "arena_rating_history_select_own" on public.arena_rating_history
  for select using (auth.uid() = user_id);

drop policy if exists "arena_groups_select_visible" on public.arena_groups;
create policy "arena_groups_select_visible" on public.arena_groups
  for select using (
    visibility = 'public'
    or owner_id = auth.uid()
    or exists (
      select 1 from public.arena_group_members gm
      where gm.group_id = arena_groups.id and gm.user_id = auth.uid()
    )
  );

drop policy if exists "arena_invitations_select_involved" on public.arena_invitations;
create policy "arena_invitations_select_involved" on public.arena_invitations
  for select using (sender_id = auth.uid() or recipient_id = auth.uid());

drop policy if exists "arena_user_achievements_select_own" on public.arena_user_achievements;
create policy "arena_user_achievements_select_own" on public.arena_user_achievements
  for select using (auth.uid() = user_id);

drop policy if exists "arena_queue_own" on public.arena_matchmaking_queue;
create policy "arena_queue_own" on public.arena_matchmaking_queue
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "arena_match_players_select_involved" on public.arena_match_players;
create policy "arena_match_players_select_involved" on public.arena_match_players
  for select using (
    exists (
      select 1 from public.arena_match_players mp2
      where mp2.match_id = arena_match_players.match_id and mp2.user_id = auth.uid()
    )
  );