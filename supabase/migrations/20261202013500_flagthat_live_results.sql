-- Flag That: finished live games, for the friends stats board.
-- Applied to the knowthat.app project (uhdnpoiyupiytqweuifp) on 2026-12-02.
-- Tables live in their own schema, apart from other apps in this project.
-- The app never touches them directly; it calls the flagthat_* functions below.
create schema if not exists flagthat;
revoke all on schema flagthat from public, anon, authenticated;

create table flagthat.games (
  id uuid primary key default gen_random_uuid(),
  round_id text not null unique check (char_length(round_id) between 4 and 40),
  pin text not null check (char_length(pin) between 4 and 8),
  question_count int not null check (question_count between 1 and 100),
  played_at timestamptz not null default now()
);

create table flagthat.game_players (
  game_id uuid not null references flagthat.games(id) on delete cascade,
  player_id text not null check (char_length(player_id) between 4 and 64),
  name text not null check (char_length(name) between 1 and 20),
  points int not null check (points between 0 and 100000),
  rank int not null check (rank between 1 and 1000),
  right_count int not null check (right_count >= 0),
  answered int not null check (answered >= 0),
  avg_right_ms int check (avg_right_ms between 0 and 60000),
  avg_wrong_ms int check (avg_wrong_ms between 0 and 60000),
  primary key (game_id, player_id)
);
create index game_players_player_idx on flagthat.game_players (player_id);

alter table flagthat.games enable row level security;
alter table flagthat.game_players enable row level security;

-- Save a finished game. Every phone in the room sends it; the first one wins.
create or replace function public.flagthat_record_game(
  p_round_id text, p_pin text, p_question_count int, p_players jsonb
) returns void
language plpgsql security definer set search_path = '' as $$
declare
  v_game uuid;
begin
  if jsonb_typeof(p_players) <> 'array' or jsonb_array_length(p_players) not between 1 and 50 then
    raise exception 'bad players';
  end if;
  insert into flagthat.games (round_id, pin, question_count)
  values (p_round_id, p_pin, p_question_count)
  on conflict (round_id) do nothing
  returning id into v_game;
  if v_game is null then return; end if;
  insert into flagthat.game_players (game_id, player_id, name, points, rank, right_count, answered, avg_right_ms, avg_wrong_ms)
  select v_game, p.player_id, left(p.name, 20), p.points, p.rank, p.right_count, p.answered, p.avg_right_ms, p.avg_wrong_ms
  from jsonb_to_recordset(p_players) as p(
    player_id text, name text, points int, rank int, right_count int, answered int, avg_right_ms int, avg_wrong_ms int
  )
  where p.right_count <= p_question_count and p.answered <= p_question_count
  on conflict do nothing;
end;
$$;

-- Your own summary across live games.
create or replace function public.flagthat_my_summary(p_player_id text)
returns table (games bigint, avg_rank numeric, wins bigint, right_pct numeric, avg_right_ms numeric, avg_wrong_ms numeric)
language sql stable security definer set search_path = '' as $$
  select count(*),
         round(avg(gp.rank), 1),
         count(*) filter (where gp.rank = 1),
         round(100.0 * sum(gp.right_count) / nullif(sum(g.question_count), 0)),
         round(avg(gp.avg_right_ms)),
         round(avg(gp.avg_wrong_ms))
  from flagthat.game_players gp
  join flagthat.games g on g.id = gp.game_id
  where gp.player_id = p_player_id;
$$;

-- Everyone you've played live, with your head-to-head record against them.
create or replace function public.flagthat_board(p_player_id text)
returns table (
  player_id text, name text, games bigint, my_wins bigint, their_wins bigint,
  right_pct numeric, avg_right_ms numeric, avg_wrong_ms numeric, last_played timestamptz
)
language sql stable security definer set search_path = '' as $$
  with mine as (
    select game_id, rank from flagthat.game_players where player_id = p_player_id
  )
  select o.player_id,
         (array_agg(o.name order by g.played_at desc))[1],
         count(*),
         count(*) filter (where m.rank < o.rank),
         count(*) filter (where o.rank < m.rank),
         round(100.0 * sum(o.right_count) / nullif(sum(g.question_count), 0)),
         round(avg(o.avg_right_ms)),
         round(avg(o.avg_wrong_ms)),
         max(g.played_at)
  from mine m
  join flagthat.game_players o on o.game_id = m.game_id and o.player_id <> p_player_id
  join flagthat.games g on g.id = m.game_id
  group by o.player_id
  order by max(g.played_at) desc
  limit 50;
$$;

-- Reset data: remove this player from every saved game.
create or replace function public.flagthat_forget(p_player_id text)
returns void
language plpgsql security definer set search_path = '' as $$
begin
  delete from flagthat.game_players where player_id = p_player_id;
  delete from flagthat.games g where not exists (select 1 from flagthat.game_players gp where gp.game_id = g.id);
end;
$$;

revoke all on function public.flagthat_record_game(text, text, int, jsonb) from public;
revoke all on function public.flagthat_my_summary(text) from public;
revoke all on function public.flagthat_board(text) from public;
revoke all on function public.flagthat_forget(text) from public;
grant execute on function public.flagthat_record_game(text, text, int, jsonb) to anon, authenticated;
grant execute on function public.flagthat_my_summary(text) to anon, authenticated;
grant execute on function public.flagthat_board(text) to anon, authenticated;
grant execute on function public.flagthat_forget(text) to anon, authenticated;
