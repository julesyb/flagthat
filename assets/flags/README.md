# Flags

Country flags, plus the flags beyond the 195 countries (territories, US states, Canada, UK nations, Australia, Germany, Switzerland, cities; `src/data/extraFlags.ts`), bundled with the app, so flags load offline and never depend on a CDN.

- Source: [svg-country-flags](https://www.npmjs.com/package/svg-country-flags) v1.2.10 (public domain, from Wikimedia Commons), `png1000px` set.
- Resized to 800px wide and compressed to a 256-color palette.
- File name is the lowercase country code used in `src/data/countries.ts`.
- The other flags (`us-ca.png`, `ca-qc.png`, `gb-sct.png`, `au-nsw.png`, `de-by.png`, `ch-zh.png`, `city-tyo.png`, territories by their ISO code) come from Wikimedia Commons, each public domain, CC0 or copyrighted free use, rendered at 960px and resized to 800px (step 2 rendered straight at 800px wide). Where a flag draws its white as see-through it is flattened onto white; only Ohio's swallowtail keeps its transparency. Hesse and Thuringia use their state flags with arms, since their plain civil flags match Monaco and Poland. Mississippi (2021), Utah and Minnesota (2024) are their current flags.

Lists, grids and Browse draw the 320px copies in `assets/flags-small/`, so dozens of flags don't run phones out of memory.

After adding or replacing a file, remake the small copies (needs Pillow), then the lookup table:

```
python3 scripts/make-flag-thumbs.py
node scripts/generate-flag-assets.js
```
