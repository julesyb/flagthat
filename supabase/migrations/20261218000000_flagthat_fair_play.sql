-- Fair play, on the server only (old apps keep working).
--
-- 1. A Daily score or challenge play faster than anyone could play it is kept,
--    but shown only to the player who sent it. No error, so there is no signal
--    to tune a script against, and a fast honest player still sees their score.
-- 2. A challenge play's marks must add up: as many right marks as it says it
--    got right, and no more marks than the round has.
-- 3. Only calls that save something claim a new player id. Looking at a board
--    or asking to forget no longer adds a key.
-- 4. Old scores, challenges and keys that never saved anything are cleared
--    once a day by pg_cron, not inside every post.

-- Kept in step with MIN_MS_PER_RIGHT in config.ts by serverLimits.test.ts
create or replace function flagthat.too_fast(p_correct int, p_time_ms int)
returns boolean
language sql immutable set search_path = '' as $$
  select coalesce(p_correct, 0) > 0 and coalesce(p_time_ms, 0) < 400 * p_correct;
$$;

alter table flagthat.daily_scores add column hidden boolean not null default false;
alter table flagthat.challenge_plays add column hidden boolean not null default false;
update flagthat.daily_scores set hidden = true where flagthat.too_fast(correct, time_ms);
update flagthat.challenge_plays set hidden = true where flagthat.too_fast(correct, time_ms);
create index if not exists challenge_plays_player_idx on flagthat.challenge_plays (player_id);
create index if not exists daily_scores_player_idx on flagthat.daily_scores (player_id);

-- Claims the id on first use when p_claim, then raises 'bad player' unless the
-- secret matches. Without p_claim an unknown id is not saved and returns false.
drop function if exists flagthat.check_player(text, text);
create or replace function flagthat.check_player(p_player_id text, p_secret text, p_claim boolean default true)
returns boolean
language plpgsql security definer set search_path = '' as $$
declare
  v_hash text;
  v_saved text;
begin
  if p_player_id is null or char_length(p_player_id) not between 4 and 64
     or p_secret is null or char_length(p_secret) not between 32 and 128 then
    raise exception 'bad player';
  end if;
  v_hash := encode(extensions.digest(p_secret, 'sha256'), 'hex');
  if p_claim then
    insert into flagthat.player_keys (player_id, secret_hash)
    values (p_player_id, v_hash)
    on conflict (player_id) do nothing;
  end if;
  select k.secret_hash into v_saved from flagthat.player_keys k where k.player_id = p_player_id;
  if v_saved is null then
    return false;
  end if;
  if v_saved <> v_hash then
    raise exception 'bad player';
  end if;
  return true;
end;
$$;
revoke all on function flagthat.check_player(text, text, boolean) from public, anon, authenticated;

-- A play's marks, as packBits writes them: hex, leading zeros dropped.
-- Raises 'bad results' (a lasting refusal, code 22023) unless they add up.
create or replace function flagthat.check_marks(p_correct int, p_total int, p_results text)
returns void
language plpgsql immutable set search_path = '' as $$
declare
  v_bits text;
  v_first int;
begin
  if p_results is null or p_results !~ '^[0-9a-f]{1,80}$' or p_total is null or p_correct is null then
    raise exception 'bad results' using errcode = '22023';
  end if;
  v_bits := (('x' || p_results)::varbit)::text;
  v_first := position('1' in v_bits);
  if length(replace(v_bits, '0', '')) <> p_correct
     or (v_first > 0 and length(v_bits) - v_first + 1 > p_total) then
    raise exception 'bad results' using errcode = '22023';
  end if;
end;
$$;
revoke all on function flagthat.check_marks(int, int, text) from public, anon, authenticated;

create or replace function public.flagthat_daily_post(
  p_day date, p_player_id text, p_secret text, p_name text, p_correct int, p_time_ms int
)
returns void
language plpgsql security definer set search_path = '' as $$
begin
  perform flagthat.check_player(p_player_id, p_secret);
  if p_day not between (now() at time zone 'utc')::date - 1 and (now() at time zone 'utc')::date + 1 then
    raise exception 'bad day';
  end if;
  insert into flagthat.daily_scores (day, player_id, name, correct, time_ms, hidden)
  values (p_day, p_player_id, p_name, p_correct, p_time_ms, flagthat.too_fast(p_correct, p_time_ms))
  on conflict (day, player_id) do nothing;
end;
$$;

-- Everyone's top ten leaves out hidden scores; a player still sees their own.
create or replace function public.flagthat_daily_board(p_day date, p_player_id text, p_secret text)
returns table (rank bigint, name text, correct int, time_ms int, is_me boolean, players bigint)
language plpgsql security definer set search_path = '' as $$
declare
  v_me text;
begin
  if flagthat.check_player(p_player_id, p_secret, false) then
    v_me := p_player_id;
  end if;
  return query
  with ranked as (
    select d.player_id, d.name, d.correct, d.time_ms,
           rank() over (order by d.correct desc, d.time_ms asc) as rank,
           count(*) over () as players
    from flagthat.daily_scores d
    where d.day = p_day and (not d.hidden or d.player_id = v_me)
  )
  select r.rank, r.name, r.correct, r.time_ms, r.player_id = v_me, r.players
  from ranked r
  where r.rank <= 10 or r.player_id = v_me
  order by r.rank, r.time_ms
  limit 11;
end;
$$;

create or replace function public.flagthat_daily_top(p_day date)
returns table (rank bigint, name text, correct int, time_ms int, players bigint)
language sql stable security definer set search_path = '' as $$
  with ranked as (
    select d.name, d.correct, d.time_ms,
           rank() over (order by d.correct desc, d.time_ms asc) as rank,
           count(*) over () as players
    from flagthat.daily_scores d
    where d.day = p_day and not d.hidden
  )
  select r.rank, r.name, r.correct, r.time_ms, r.players
  from ranked r
  where r.rank <= 10
  order by r.rank, r.time_ms
  limit 10;
$$;

create or replace function public.flagthat_challenge_create(
  p_player_id text, p_secret text, p_payload text, p_name text,
  p_correct int, p_total int, p_time_ms int, p_results text
)
returns text
language plpgsql security definer set search_path = '' as $$
declare
  alphabet constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  v_code text;
  i int;
begin
  perform flagthat.check_player(p_player_id, p_secret);
  perform flagthat.check_marks(p_correct, p_total, p_results);
  if (select count(*) from flagthat.challenges
      where host_id = p_player_id and created_at > now() - interval '1 day') >= 200 then
    raise exception 'too many challenges today';
  end if;
  for attempt in 1..12 loop
    v_code := '';
    for i in 1..6 loop
      v_code := v_code || substr(alphabet, 1 + floor(random() * 32)::int, 1);
    end loop;
    insert into flagthat.challenges (code, host_id, payload)
    values (v_code, p_player_id, p_payload)
    on conflict (code) do nothing;
    if found then
      insert into flagthat.challenge_plays (code, player_id, name, correct, total, time_ms, results, is_host, hidden)
      values (v_code, p_player_id, p_name, p_correct, p_total, p_time_ms, p_results, true,
              flagthat.too_fast(p_correct, p_time_ms));
      return v_code;
    end if;
  end loop;
  raise exception 'no free code';
end;
$$;

create or replace function public.flagthat_challenge_play(
  p_code text, p_player_id text, p_secret text, p_name text,
  p_correct int, p_total int, p_time_ms int, p_results text
)
returns void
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
  perform flagthat.check_marks(p_correct, p_total, p_results);
  insert into flagthat.challenge_plays (code, player_id, name, correct, total, time_ms, results, hidden)
  values (v_code, p_player_id, p_name, p_correct, p_total, p_time_ms, p_results,
          flagthat.too_fast(p_correct, p_time_ms))
  on conflict (code, player_id) do nothing;
end;
$$;

create or replace function public.flagthat_challenge_boards(p_codes text[], p_player_id text, p_secret text)
returns table (code text, name text, correct int, total int, time_ms int, results text, is_me boolean, is_host boolean, played_at timestamptz)
language plpgsql security definer set search_path = '' as $$
declare
  v_me text;
begin
  if flagthat.check_player(p_player_id, p_secret, false) then
    v_me := p_player_id;
  end if;
  return query
  select p.code, p.name, p.correct, p.total, p.time_ms, p.results,
         p.player_id = v_me, p.is_host, p.played_at
  from flagthat.challenge_plays p
  where p.code = any (select upper(c) from unnest(p_codes[1:50]) c)
    and (not p.hidden or p.player_id = v_me)
  order by p.code, p.correct desc, p.time_ms asc
  limit 2500;
end;
$$;

-- An unknown id has nothing to forget. A known one loses its key too.
create or replace function public.flagthat_forget(p_player_id text, p_secret text)
returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not flagthat.check_player(p_player_id, p_secret, false) then
    return;
  end if;
  delete from flagthat.daily_scores where player_id = p_player_id;
  delete from flagthat.challenge_plays where player_id = p_player_id;
  delete from flagthat.challenges where host_id = p_player_id;
  delete from flagthat.player_keys where player_id = p_player_id;
end;
$$;

-- What used to run inside every post, once a day instead.
create or replace function flagthat.tidy()
returns void
language plpgsql security definer set search_path = '' as $$
begin
  delete from flagthat.daily_scores where day < (now() at time zone 'utc')::date - 30;
  delete from flagthat.challenges where created_at < now() - interval '1 year';
  delete from flagthat.player_keys k
  where k.created_at < now() - interval '7 days'
    and not exists (select 1 from flagthat.daily_scores d where d.player_id = k.player_id)
    and not exists (select 1 from flagthat.challenge_plays p where p.player_id = k.player_id)
    and not exists (select 1 from flagthat.challenges c where c.host_id = k.player_id);
end;
$$;
revoke all on function flagthat.tidy() from public, anon, authenticated;
revoke all on function flagthat.too_fast(int, int) from public, anon, authenticated;

create extension if not exists pg_cron;
select cron.schedule('flagthat-tidy', '17 4 * * *', 'select flagthat.tidy()');
