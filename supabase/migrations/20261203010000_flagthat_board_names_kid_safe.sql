-- Board names stay fine for kids: drop "beaver" (slang in English) and the number 69.
-- Applied to the knowthat.app project (uhdnpoiyupiytqweuifp) on 2026-12-03, before any real posts.
alter table flagthat.daily_scores drop constraint daily_scores_name_check;
alter table flagthat.daily_scores add constraint daily_scores_name_check check (
  name ~ '^[a-z]{2,12}-[1-9][0-9]?$'
  and split_part(name, '-', 2) <> '69'
  and split_part(name, '-', 1) = any (array[
    'otter','fox','owl','panda','koala','tiger','falcon','dolphin','penguin','lynx','heron',
    'badger','bison','camel','eagle','gecko','jaguar','kiwi','lemur','llama','moose',
    'orca','puffin','raven','seal','swan','toucan','walrus','yak','zebra'
  ])
);
