# Flags

Country flags, plus the flags beyond the 195 countries (territories, US states, Canada, UK nations; `src/data/extraFlags.ts`), bundled with the app, so flags load offline and never depend on a CDN.

- Source: [svg-country-flags](https://www.npmjs.com/package/svg-country-flags) v1.2.10 (public domain, from Wikimedia Commons), `png1000px` set.
- Resized to 800px wide and compressed to a 256-color palette.
- File name is the lowercase country code used in `src/data/countries.ts`.
- The other flags (`us-ca.png`, `ca-qc.png`, `gb-sct.png`, territories by their ISO code) come from Wikimedia Commons, each public domain, CC0 or copyrighted free use, rendered at 960px and resized to 800px. Mississippi (2021), Utah and Minnesota (2024) are their current flags.

Lists, grids and Browse draw the 320px copies in `assets/flags-small/`, so dozens of flags don't run phones out of memory.

After adding or replacing a file, remake the small copies (needs Pillow), then the lookup table:

```
python3 scripts/make-flag-thumbs.py
node scripts/generate-flag-assets.js
```
