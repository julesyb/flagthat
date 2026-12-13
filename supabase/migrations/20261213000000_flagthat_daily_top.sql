-- The Daily leaderboard, for anyone to look at before they post (or without
-- ever posting): the top ten of a day and how many played. It takes no player
-- id, so looking at the board sends nothing about the phone. A player who has
-- posted keeps using flagthat_daily_board, which also gives their own row.
create or replace function public.flagthat_daily_top(p_day date)
returns table (rank bigint, name text, correct int, time_ms int, players bigint)
language sql stable security definer set search_path = '' as $$
  with ranked as (
    select d.name, d.correct, d.time_ms,
           rank() over (order by d.correct desc, d.time_ms asc) as rank,
           count(*) over () as players
    from flagthat.daily_scores d
    where d.day = p_day
  )
  select r.rank, r.name, r.correct, r.time_ms, r.players
  from ranked r
  where r.rank <= 10
  order by r.rank, r.time_ms
  limit 10;
$$;

revoke all on function public.flagthat_daily_top(date) from public;
grant execute on function public.flagthat_daily_top(date) to anon, authenticated;
