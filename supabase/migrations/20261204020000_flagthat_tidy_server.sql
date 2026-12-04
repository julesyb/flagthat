-- Flag That: close the old doors and check challenge plays.
-- Applied to the knowthat.app project (uhdnpoiyupiytqweuifp) on 2026-12-04.
--
-- No build without the player secret is in anyone's hands, so the old
-- secret-less overloads go: they let anyone who knew a player id post, read or
-- forget as that player. The friends board is gone from the app, so its three
-- functions go too (their tables stay, and flagthat_forget still clears them).
--
-- Limits the app keeps in step with (src/utils/config.ts, checked by
-- serverLimits.test.ts): names 1 to 20 characters, codes six letters from
-- ABCDEFGHJKLMNPQRSTUVWXYZ23456789, at most 300 answers in a challenge.

drop function if exists public.flagthat_record_game(text, text, int, jsonb);
drop function if exists public.flagthat_record_game(text, text, text, text, int, jsonb);
drop function if exists public.flagthat_my_summary(text);
drop function if exists public.flagthat_my_summary(text, text);
drop function if exists public.flagthat_board(text);
drop function if exists public.flagthat_board(text, text);
drop function if exists public.flagthat_forget(text);
drop function if exists public.flagthat_daily_post(date, text, text, int, int);
drop function if exists public.flagthat_daily_board(date, text);
drop function if exists public.flagthat_challenge_create(text, text, text, int, int, int, text);
drop function if exists public.flagthat_challenge_play(text, text, text, int, int, int, text);
drop function if exists public.flagthat_challenge_boards(text[], text);

-- A friend's play counts only on a challenge that exists and only out of the
-- whole round: the same total the sender's own play was saved with. The first
-- play counts; a resend of the same play succeeds quietly.
create or replace function public.flagthat_challenge_play(
  p_code text, p_player_id text, p_secret text, p_name text,
  p_correct int, p_total int, p_time_ms int, p_results text
) returns void
language plpgsql security definer set search_path = '' as $$
declare
  v_code text := upper(p_code);
  v_total int;
begin
  perform flagthat.check_player(p_player_id, p_secret);
  select p.total into v_total from flagthat.challenge_plays p where p.code = v_code and p.is_host;
  if v_total is null then
    raise exception 'no such challenge';
  end if;
  if p_total is distinct from v_total then
    raise exception 'bad total';
  end if;
  insert into flagthat.challenge_plays (code, player_id, name, correct, total, time_ms, results)
  values (v_code, p_player_id, p_name, p_correct, p_total, p_time_ms, p_results)
  on conflict (code, player_id) do nothing;
end;
$$;

-- Codes are matched in capitals, the same as flagthat_challenge_get and _play.
create or replace function public.flagthat_challenge_boards(p_codes text[], p_player_id text, p_secret text)
returns table (code text, name text, correct int, total int, time_ms int, results text, is_me boolean, is_host boolean, played_at timestamptz)
language plpgsql security definer set search_path = '' as $$
begin
  perform flagthat.check_player(p_player_id, p_secret);
  return query
  select p.code, p.name, p.correct, p.total, p.time_ms, p.results,
         p.player_id = p_player_id, p.is_host, p.played_at
  from flagthat.challenge_plays p
  where p.code = any (select upper(c) from unnest(p_codes[1:50]) c)
  order by p.code, p.correct desc, p.time_ms asc
  limit 2500;
end;
$$;

-- Today's board only ever shows today, so a post also clears scores older
-- than 30 days (challenges clear themselves after a year the same way).
create or replace function public.flagthat_daily_post(
  p_day date, p_player_id text, p_secret text, p_name text, p_correct int, p_time_ms int
) returns void
language plpgsql security definer set search_path = '' as $$
begin
  perform flagthat.check_player(p_player_id, p_secret);
  if p_day not between (now() at time zone 'utc')::date - 1 and (now() at time zone 'utc')::date + 1 then
    raise exception 'bad day';
  end if;
  delete from flagthat.daily_scores where day < (now() at time zone 'utc')::date - 30;
  insert into flagthat.daily_scores (day, player_id, name, correct, time_ms)
  values (p_day, p_player_id, p_name, p_correct, p_time_ms)
  on conflict (day, player_id) do nothing;
end;
$$;
