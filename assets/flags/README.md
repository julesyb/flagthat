# Flags

197 country flags bundled with the app, so flags load offline and never depend on a CDN.

- Source: [svg-country-flags](https://www.npmjs.com/package/svg-country-flags) v1.2.10 (public domain, from Wikimedia Commons), `png1000px` set.
- Resized to 800px wide and compressed to a 256-color palette.
- File name is the lowercase country code used in `src/data/countries.ts`.

Lists, grids and Browse draw the 320px copies in `assets/flags-small/`, so dozens of flags don't run phones out of memory.

After adding or replacing a file, remake the small copies (needs Pillow), then the lookup table:

```
python3 scripts/make-flag-thumbs.py
node scripts/generate-flag-assets.js
```
