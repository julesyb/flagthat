-- Flag That: today's board for the Daily Challenge.
-- Applied to the knowthat.app project (uhdnpoiyupiytqweuifp) on 2026-12-03.
-- A player posts only when they tap "Post my score". The name is generated on
-- the phone from a fixed list of animals plus a number (stored as "otter-42"),
-- so nobody types anything and nothing personal is kept.
create table flagthat.daily_scores (
  day date not null,
  player_id text not null check (char_length(player_id) between 4 and 64),
  name text not null check (
    name ~ '^[a-z]{2,12}-[1-9][0-9]?$'
    and split_part(name, '-', 1) = any (array[
      'otter','fox','owl','panda','koala','tiger','falcon','dolphin','penguin','lynx','heron',
      'beaver','badger','bison','camel','eagle','gecko','jaguar','kiwi','lemur','llama','moose',
      'orca','puffin','raven','seal','swan','toucan','walrus','yak','zebra'
    ])
  ),
  correct int not null check (correct between 0 and 10),
  time_ms int not null check (time_ms between 0 and 3600000),
  posted_at timestamptz not null default now(),
  primary key (day, player_id)
);
create index daily_scores_rank_idx on flagthat.daily_scores (day, correct desc, time_ms);
alter table flagthat.daily_scores enable row level security;

-- Post today's score. The first post of the day counts; the day must be today
-- somewhere on Earth.
create or replace function public.flagthat_daily_post(
  p_day date, p_player_id text, p_name text, p_correct int, p_time_ms int
) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if p_day not between (now() at time zone 'utc')::date - 1 and (now() at time zone 'utc')::date + 1 then
    raise exception 'bad day';
  end if;
  insert into flagthat.daily_scores (day, player_id, name, correct, time_ms)
  values (p_day, p_player_id, p_name, p_correct, p_time_ms)
  on conflict (day, player_id) do nothing;
end;
$$;

-- The day's top ten, plus your own row wherever it is, with ranks and the count.
create or replace function public.flagthat_daily_board(p_day date, p_player_id text)
returns table (rank bigint, name text, correct int, time_ms int, is_me boolean, players bigint)
language sql stable security definer set search_path = '' as $$
  with ranked as (
    select d.player_id, d.name, d.correct, d.time_ms,
           rank() over (order by d.correct desc, d.time_ms asc) as rank,
           count(*) over () as players
    from flagthat.daily_scores d
    where d.day = p_day
  )
  select r.rank, r.name, r.correct, r.time_ms, r.player_id = p_player_id, r.players
  from ranked r
  where r.rank <= 10 or r.player_id = p_player_id
  order by r.rank, r.time_ms
  limit 11;
$$;

-- Reset data now also takes the player off every daily board.
create or replace function public.flagthat_forget(p_player_id text)
returns void
language plpgsql security definer set search_path = '' as $$
begin
  delete from flagthat.game_players where player_id = p_player_id;
  delete from flagthat.games g where not exists (select 1 from flagthat.game_players gp where gp.game_id = g.id);
  delete from flagthat.daily_scores where player_id = p_player_id;
end;
$$;

revoke all on function public.flagthat_daily_post(date, text, text, int, int) from public;
revoke all on function public.flagthat_daily_board(date, text) from public;
grant execute on function public.flagthat_daily_post(date, text, text, int, int) to anon, authenticated;
grant execute on function public.flagthat_daily_board(date, text) to anon, authenticated;
