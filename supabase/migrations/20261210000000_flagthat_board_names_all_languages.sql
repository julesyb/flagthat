-- Board names (also used in live rooms) stay fine for kids in every language.
-- Each phone shows the animal in its own language, so drop the ones that are rude,
-- an insult or body shaming in some language: fox, owl, badger, camel, llama,
-- orca, seal, walrus. Also refuse numbers with a rude or hateful meaning:
-- 2, 13, 14, 18, 28, 38, 69, 88. The reasons are listed in src/utils/dailyBoard.ts.
-- Not valid: posts already on the board keep their names until they age out.
alter table flagthat.daily_scores drop constraint daily_scores_name_check;
alter table flagthat.daily_scores add constraint daily_scores_name_check check (
  name ~ '^[a-z]{2,12}-[1-9][0-9]?$'
  and split_part(name, '-', 2) <> all (array['2','13','14','18','28','38','69','88'])
  and split_part(name, '-', 1) = any (array[
    'otter','panda','koala','tiger','falcon','dolphin','penguin','lynx','heron',
    'bison','eagle','gecko','jaguar','kiwi','lemur','moose',
    'puffin','raven','swan','toucan','yak','zebra'
  ])
) not valid;

-- Challenges stop taking typed names: every name saved with a challenge play is a
-- made-up one from the same list, so nobody can put a real or rude name on a board.
-- Not valid: plays saved before keep their names until challenges age out (the app
-- already shows any old typed name as a made-up one).
alter table flagthat.challenge_plays drop constraint if exists challenge_plays_name_check;
alter table flagthat.challenge_plays add constraint challenge_plays_name_check check (
  char_length(name) between 1 and 20
  and name ~ '^[a-z]{2,12}-[1-9][0-9]?$'
  and split_part(name, '-', 2) <> all (array['2','13','14','18','28','38','69','88'])
  and split_part(name, '-', 1) = any (array[
    'otter','panda','koala','tiger','falcon','dolphin','penguin','lynx','heron',
    'bison','eagle','gecko','jaguar','kiwi','lemur','moose',
    'puffin','raven','swan','toucan','yak','zebra'
  ])
) not valid;
