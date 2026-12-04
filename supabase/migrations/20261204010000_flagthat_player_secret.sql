-- Flag That: a player id alone no longer speaks for a player.
-- Applied to the knowthat.app project (uhdnpoiyupiytqweuifp) on 2026-12-04.
--
-- The random player id is seen by other players (live presence, the friends
-- board), so anyone who learned it could post, read or forget as that player.
-- Each phone now also keeps a random secret it never shows or broadcasts. The
-- first call with an id claims it with the secret's SHA-256; every later call
-- must carry the same secret.
--
-- The new functions are overloads with an extra p_secret. The old signatures
-- stay as they were because the App Store build in people's hands still calls
-- them. TODO: drop the old (secret-less) overloads of flagthat_record_game,
-- flagthat_my_summary, flagthat_board, flagthat_forget, flagthat_daily_post,
-- flagthat_daily_board, flagthat_challenge_create, flagthat_challenge_play and
-- flagthat_challenge_boards once everyone has the update.

create table flagthat.player_keys (
  player_id text primary key check (char_length(player_id) between 4 and 64),
  secret_hash text not null check (secret_hash ~ '^[0-9a-f]{64}$'),
  created_at timestamptz not null default now()
);
alter table flagthat.player_keys enable row level security;
-- No policies: only the security definer functions below read or write it.

-- Claims the id on first use, then raises 'bad player' unless the secret matches.
create or replace function flagthat.check_player(p_player_id text, p_secret text)
returns void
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
  insert into flagthat.player_keys (player_id, secret_hash)
  values (p_player_id, v_hash)
  on conflict (player_id) do nothing;
  select k.secret_hash into v_saved from flagthat.player_keys k where k.player_id = p_player_id;
  if v_saved is distinct from v_hash then
    raise exception 'bad player';
  end if;
end;
$$;
revoke all on function flagthat.check_player(text, text) from public, anon, authenticated;

-- Save a finished game. The caller must be one of its players.
create or replace function public.flagthat_record_game(
  p_player_id text, p_secret text, p_round_id text, p_pin text, p_question_count int, p_players jsonb
) returns void
language plpgsql security definer set search_path = '' as $$
declare
  v_game uuid;
begin
  perform flagthat.check_player(p_player_id, p_secret);
  if jsonb_typeof(p_players) <> 'array' or jsonb_array_length(p_players) not between 1 and 50 then
    raise exception 'bad players';
  end if;
  if not exists (select 1 from jsonb_array_elements(p_players) e where e->>'player_id' = p_player_id) then
    raise exception 'not a player';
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

create or replace function public.flagthat_my_summary(p_player_id text, p_secret text)
returns table (games bigint, avg_rank numeric, wins bigint, right_pct numeric, avg_right_ms numeric, avg_wrong_ms numeric)
language plpgsql security definer set search_path = '' as $$
begin
  perform flagthat.check_player(p_player_id, p_secret);
  return query
  select count(*),
         round(avg(gp.rank), 1),
         count(*) filter (where gp.rank = 1),
         round(100.0 * sum(gp.right_count) / nullif(sum(g.question_count), 0)),
         round(avg(gp.avg_right_ms)),
         round(avg(gp.avg_wrong_ms))
  from flagthat.game_players gp
  join flagthat.games g on g.id = gp.game_id
  where gp.player_id = p_player_id;
end;
$$;

-- Everyone you've played live. Friends are keyed by an opaque hash made for
-- this viewer, never by their player id.
create or replace function public.flagthat_board(p_player_id text, p_secret text)
returns table (
  friend_key text, name text, games bigint, my_wins bigint, their_wins bigint,
  right_pct numeric, avg_right_ms numeric, avg_wrong_ms numeric, last_played timestamptz
)
language plpgsql security definer set search_path = '' as $$
begin
  perform flagthat.check_player(p_player_id, p_secret);
  return query
  with mine as (
    select gp.game_id, gp.rank from flagthat.game_players gp where gp.player_id = p_player_id
  )
  select md5(p_player_id || ':' || o.player_id),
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
end;
$$;

-- Reset data. The id stays claimed by this phone's secret (the key row holds
-- nothing personal), so nobody can take it over between resets.
create or replace function public.flagthat_forget(p_player_id text, p_secret text)
returns void
language plpgsql security definer set search_path = '' as $$
begin
  perform flagthat.check_player(p_player_id, p_secret);
  delete from flagthat.game_players where player_id = p_player_id;
  delete from flagthat.games g where not exists (select 1 from flagthat.game_players gp where gp.game_id = g.id);
  delete from flagthat.daily_scores where player_id = p_player_id;
  delete from flagthat.challenge_plays where player_id = p_player_id;
  delete from flagthat.challenges where host_id = p_player_id;
end;
$$;

create or replace function public.flagthat_daily_post(
  p_day date, p_player_id text, p_secret text, p_name text, p_correct int, p_time_ms int
) returns void
language plpgsql security definer set search_path = '' as $$
begin
  perform flagthat.check_player(p_player_id, p_secret);
  if p_day not between (now() at time zone 'utc')::date - 1 and (now() at time zone 'utc')::date + 1 then
    raise exception 'bad day';
  end if;
  insert into flagthat.daily_scores (day, player_id, name, correct, time_ms)
  values (p_day, p_player_id, p_name, p_correct, p_time_ms)
  on conflict (day, player_id) do nothing;
end;
$$;

create or replace function public.flagthat_daily_board(p_day date, p_player_id text, p_secret text)
returns table (rank bigint, name text, correct int, time_ms int, is_me boolean, players bigint)
language plpgsql security definer set search_path = '' as $$
begin
  perform flagthat.check_player(p_player_id, p_secret);
  return query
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
end;
$$;

create or replace function public.flagthat_challenge_create(
  p_player_id text, p_secret text, p_payload text, p_name text,
  p_correct int, p_total int, p_time_ms int, p_results text
) returns text
language plpgsql security definer set search_path = '' as $$
declare
  alphabet constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  v_code text;
  i int;
begin
  perform flagthat.check_player(p_player_id, p_secret);
  if (select count(*) from flagthat.challenges
      where host_id = p_player_id and created_at > now() - interval '1 day') >= 200 then
    raise exception 'too many challenges today';
  end if;
  delete from flagthat.challenges where created_at < now() - interval '1 year';
  for attempt in 1..12 loop
    v_code := '';
    for i in 1..6 loop
      v_code := v_code || substr(alphabet, 1 + floor(random() * 32)::int, 1);
    end loop;
    insert into flagthat.challenges (code, host_id, payload)
    values (v_code, p_player_id, p_payload)
    on conflict (code) do nothing;
    if found then
      insert into flagthat.challenge_plays (code, player_id, name, correct, total, time_ms, results, is_host)
      values (v_code, p_player_id, p_name, p_correct, p_total, p_time_ms, p_results, true);
      return v_code;
    end if;
  end loop;
  raise exception 'no free code';
end;
$$;

-- A friend's play. The first one counts; a resend of the same play succeeds quietly.
create or replace function public.flagthat_challenge_play(
  p_code text, p_player_id text, p_secret text, p_name text,
  p_correct int, p_total int, p_time_ms int, p_results text
) returns void
language plpgsql security definer set search_path = '' as $$
begin
  perform flagthat.check_player(p_player_id, p_secret);
  insert into flagthat.challenge_plays (code, player_id, name, correct, total, time_ms, results)
  values (upper(p_code), p_player_id, p_name, p_correct, p_total, p_time_ms, p_results)
  on conflict (code, player_id) do nothing;
end;
$$;

create or replace function public.flagthat_challenge_boards(p_codes text[], p_player_id text, p_secret text)
returns table (code text, name text, correct int, total int, time_ms int, results text, is_me boolean, is_host boolean, played_at timestamptz)
language plpgsql security definer set search_path = '' as $$
begin
  perform flagthat.check_player(p_player_id, p_secret);
  return query
  select p.code, p.name, p.correct, p.total, p.time_ms, p.results,
         p.player_id = p_player_id, p.is_host, p.played_at
  from flagthat.challenge_plays p
  where p.code = any (p_codes[1:50])
  order by p.code, p.correct desc, p.time_ms asc
  limit 2500;
end;
$$;

revoke all on function public.flagthat_record_game(text, text, text, text, int, jsonb) from public;
revoke all on function public.flagthat_my_summary(text, text) from public;
revoke all on function public.flagthat_board(text, text) from public;
revoke all on function public.flagthat_forget(text, text) from public;
revoke all on function public.flagthat_daily_post(date, text, text, text, int, int) from public;
revoke all on function public.flagthat_daily_board(date, text, text) from public;
revoke all on function public.flagthat_challenge_create(text, text, text, text, int, int, int, text) from public;
revoke all on function public.flagthat_challenge_play(text, text, text, text, int, int, int, text) from public;
revoke all on function public.flagthat_challenge_boards(text[], text, text) from public;
grant execute on function public.flagthat_record_game(text, text, text, text, int, jsonb) to anon, authenticated;
grant execute on function public.flagthat_my_summary(text, text) to anon, authenticated;
grant execute on function public.flagthat_board(text, text) to anon, authenticated;
grant execute on function public.flagthat_forget(text, text) to anon, authenticated;
grant execute on function public.flagthat_daily_post(date, text, text, text, int, int) to anon, authenticated;
grant execute on function public.flagthat_daily_board(date, text, text) to anon, authenticated;
grant execute on function public.flagthat_challenge_create(text, text, text, text, int, int, int, text) to anon, authenticated;
grant execute on function public.flagthat_challenge_play(text, text, text, text, int, int, int, text) to anon, authenticated;
grant execute on function public.flagthat_challenge_boards(text[], text, text) to anon, authenticated;
