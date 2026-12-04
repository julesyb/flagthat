-- Flag That: live results fit every game the app can start.
-- Applied to the knowthat.app project (uhdnpoiyupiytqweuifp) on 2026-12-04.
-- Live Questions can be All (every flag, or up to the GeoFacts bank of about
-- 2,200), a question can last up to 200 s and a race up to 120 s on one
-- answer, so the old caps (100 questions, 100,000 points, 60 s) made finished
-- games fail to save. Caps now leave room above what the app deals.
alter table flagthat.games drop constraint games_question_count_check;
alter table flagthat.games add constraint games_question_count_check
  check (question_count between 1 and 5000);

alter table flagthat.game_players drop constraint game_players_points_check;
alter table flagthat.game_players add constraint game_players_points_check
  check (points between 0 and 5000000);

alter table flagthat.game_players drop constraint game_players_avg_right_ms_check;
alter table flagthat.game_players add constraint game_players_avg_right_ms_check
  check (avg_right_ms between 0 and 600000);

alter table flagthat.game_players drop constraint game_players_avg_wrong_ms_check;
alter table flagthat.game_players add constraint game_players_avg_wrong_ms_check
  check (avg_wrong_ms between 0 and 600000);
