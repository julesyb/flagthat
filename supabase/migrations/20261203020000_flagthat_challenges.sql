-- Flag That: challenges kept on the server.
-- Applied to the knowthat.app project (uhdnpoiyupiytqweuifp) on 2026-12-03.
-- A challenge is a solo round sent on. The round itself (the same string the
-- old long links carried) is saved under a six-letter code, so the link is
-- short, and everyone who plays it is saved with it, so the sender sees how
-- friends did without anyone sending results back. Kept for a year.
create table flagthat.challenges (
  code text primary key check (code ~ '^[A-HJ-NP-Z2-9]{6}$'),
  host_id text not null check (char_length(host_id) between 4 and 64),
  payload text not null check (char_length(payload) between 8 and 2400),
  created_at timestamptz not null default now()
);
create index challenges_host_idx on flagthat.challenges (host_id, created_at);
create index challenges_created_idx on flagthat.challenges (created_at);
alter table flagthat.challenges enable row level security;

create table flagthat.challenge_plays (
  code text not null references flagthat.challenges (code) on delete cascade,
  player_id text not null check (char_length(player_id) between 4 and 64),
  name text not null check (char_length(name) between 1 and 20),
  correct int not null check (correct >= 0),
  total int not null check (total between 1 and 300 and correct <= total),
  time_ms int not null check (time_ms between 0 and 200000000),
  results text not null check (results ~ '^[0-9a-f]{0,80}$'),
  is_host boolean not null default false,
  played_at timestamptz not null default now(),
  primary key (code, player_id)
);
create index challenge_plays_player_idx on flagthat.challenge_plays (player_id);
alter table flagthat.challenge_plays enable row level security;

-- Save a round as a challenge, with the sender's own play. Returns the code.
create or replace function public.flagthat_challenge_create(
  p_player_id text, p_payload text, p_name text,
  p_correct int, p_total int, p_time_ms int, p_results text
) returns text
language plpgsql security definer set search_path = '' as $$
declare
  alphabet constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  v_code text;
  i int;
begin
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

-- The round behind a code, or null.
create or replace function public.flagthat_challenge_get(p_code text)
returns text
language sql stable security definer set search_path = '' as $$
  select c.payload from flagthat.challenges c where c.code = upper(p_code);
$$;

-- A friend's play. The first one counts.
create or replace function public.flagthat_challenge_play(
  p_code text, p_player_id text, p_name text,
  p_correct int, p_total int, p_time_ms int, p_results text
) returns void
language plpgsql security definer set search_path = '' as $$
begin
  insert into flagthat.challenge_plays (code, player_id, name, correct, total, time_ms, results)
  values (upper(p_code), p_player_id, p_name, p_correct, p_total, p_time_ms, p_results)
  on conflict (code, player_id) do nothing;
end;
$$;

-- Everyone who played each of these challenges (up to 50 codes), best first.
create or replace function public.flagthat_challenge_boards(p_codes text[], p_player_id text)
returns table (code text, name text, correct int, total int, time_ms int, results text, is_me boolean, is_host boolean, played_at timestamptz)
language sql stable security definer set search_path = '' as $$
  select p.code, p.name, p.correct, p.total, p.time_ms, p.results,
         p.player_id = p_player_id, p.is_host, p.played_at
  from flagthat.challenge_plays p
  where p.code = any (p_codes[1:50])
  order by p.code, p.correct desc, p.time_ms asc
  limit 2500;
$$;

-- Reset data also takes the player out of every challenge, and deletes the ones they sent.
create or replace function public.flagthat_forget(p_player_id text)
returns void
language plpgsql security definer set search_path = '' as $$
begin
  delete from flagthat.game_players where player_id = p_player_id;
  delete from flagthat.games g where not exists (select 1 from flagthat.game_players gp where gp.game_id = g.id);
  delete from flagthat.daily_scores where player_id = p_player_id;
  delete from flagthat.challenge_plays where player_id = p_player_id;
  delete from flagthat.challenges where host_id = p_player_id;
end;
$$;

revoke all on function public.flagthat_challenge_create(text, text, text, int, int, int, text) from public;
revoke all on function public.flagthat_challenge_get(text) from public;
revoke all on function public.flagthat_challenge_play(text, text, text, int, int, int, text) from public;
revoke all on function public.flagthat_challenge_boards(text[], text) from public;
grant execute on function public.flagthat_challenge_create(text, text, text, int, int, int, text) to anon, authenticated;
grant execute on function public.flagthat_challenge_get(text) to anon, authenticated;
grant execute on function public.flagthat_challenge_play(text, text, text, int, int, int, text) to anon, authenticated;
grant execute on function public.flagthat_challenge_boards(text[], text) to anon, authenticated;
