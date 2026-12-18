jest.mock('../supabase', () => ({ supabase: () => { throw new Error('no server in tests'); } }));

import fs from 'fs';
import path from 'path';
import { SERVER_FUNCTIONS } from '../server';
import { CODE_CHARS } from '../challengeCode';
import { MAX_CHALLENGE_FLAGS, MIN_MS_PER_RIGHT, SERVER_NAME_MAX, SHORT_CODE_LENGTH } from '../config';

// Every migration in order, as one text: the server as it stands
const dir = path.join(__dirname, '..', '..', '..', 'supabase', 'migrations');
const sql = fs.readdirSync(dir).filter((f) => f.endsWith('.sql')).sort()
  .map((f) => fs.readFileSync(path.join(dir, f), 'utf8')).join('\n');

describe('the app and the server agree', () => {
  it.each(SERVER_FUNCTIONS)('%s is a server function', (fn) => {
    expect(sql).toContain(`create or replace function public.${fn}(`);
  });

  it('on the longest name a challenge keeps', () => {
    expect(sql).toContain(`name text not null check (char_length(name) between 1 and ${SERVER_NAME_MAX})`);
  });

  it('on the most answers in a challenge', () => {
    expect(sql).toContain(`check (total between 1 and ${MAX_CHALLENGE_FLAGS} and correct <= total)`);
  });

  it('on the fastest believable play', () => {
    expect(sql).toContain(`coalesce(p_time_ms, 0) < ${MIN_MS_PER_RIGHT} * p_correct`);
  });

  it('on the letters and length of a code', () => {
    expect(sql).toContain(`alphabet constant text := '${CODE_CHARS}'`);
    expect(sql).toContain(`for i in 1..${SHORT_CODE_LENGTH} loop`);
    expect(sql).toContain(`random() * ${CODE_CHARS.length})`);
  });
});
