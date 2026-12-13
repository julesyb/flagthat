#!/usr/bin/env node
/*
 * Writes public/.well-known/assetlinks.json, which lets flagthat.app links
 * (/c/, /r/, /d/, /l/) open the Android app instead of the browser.
 *
 *   node scripts/android-assetlinks.mjs <SHA-256> [<SHA-256> ...]
 *
 * Use the app-signing key's SHA-256 from Play Console -> Test and release ->
 * App integrity -> App signing. Add the upload key's too if you install builds
 * from EAS directly. See docs/google-play.md.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const app = JSON.parse(fs.readFileSync(path.join(ROOT, 'app.json'), 'utf8')).expo;
const pkg = app.android?.package;
if (!pkg) throw new Error('app.json has no expo.android.package');

const prints = process.argv.slice(2).map((p) => p.trim().toUpperCase());
const SHA256 = /^([0-9A-F]{2}:){31}[0-9A-F]{2}$/;
if (prints.length === 0 || prints.some((p) => !SHA256.test(p))) {
  console.error('Give one or more SHA-256 fingerprints like AB:CD:...:EF (32 pairs).');
  process.exit(1);
}

const out = [{
  relation: ['delegate_permission/common.handle_all_urls'],
  target: { namespace: 'android_app', package_name: pkg, sha256_cert_fingerprints: prints },
}];
const file = path.join(ROOT, 'public/.well-known/assetlinks.json');
fs.writeFileSync(file, `${JSON.stringify(out, null, 2)}\n`);
console.log(`Wrote ${path.relative(ROOT, file)} for ${pkg} (${prints.length} key${prints.length > 1 ? 's' : ''})`);
