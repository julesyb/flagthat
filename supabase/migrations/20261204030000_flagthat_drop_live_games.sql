-- Flag That: the live-game tables go.
-- Applied to the knowthat.app project (uhdnpoiyupiytqweuifp) on 2026-12-04.
-- They held finished live games for the friends board, which is gone; nothing
-- writes or reads them, and the only rows were test games. Reset data now
-- clears daily posts and challenges only.

create or replace function public.flagthat_forget(p_player_id text, p_secret text)
returns void
language plpgsql security definer set search_path = '' as $$
begin
  perform flagthat.check_player(p_player_id, p_secret);
  delete from flagthat.daily_scores where player_id = p_player_id;
  delete from flagthat.challenge_plays where player_id = p_player_id;
  delete from flagthat.challenges where host_id = p_player_id;
end;
$$;

drop table if exists flagthat.game_players;
drop table if exists flagthat.games;
