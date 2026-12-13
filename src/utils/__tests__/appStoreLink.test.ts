import * as fs from 'fs';
import * as path from 'path';
import { APP_STORE_URL } from '../config';

// The store link is written in config.ts; the support page can't import it, so keep them in step
describe('App Store link', () => {
  it('is the same on the support page', () => {
    const html = fs.readFileSync(path.join(__dirname, '../../../public/support.html'), 'utf8');
    expect(html).toContain(APP_STORE_URL);
  });

  it('carries the id build-pwa puts in the Safari banner', () => {
    expect(APP_STORE_URL).toMatch(/\/id\d+$/);
  });
});
