# English and Simplified Chinese portfolio

English pages remain at the site root and in `projects/`. Chinese counterparts
live in `zh/` and `zh/projects/`. Images, video, audio and scripts are shared.

After editing English HTML, run `python build/localize.py` from the site root.
This translates the current HTML, including the two manually maintained case
studies, without regenerating their English content. `python build/build.py`
also invokes localization after the normal site build.

`zh-CN.json` maps normalized English text to reviewed Chinese text. Add or update
entries when changing the English copy. Missing prose causes localization to
fail before writing pages, so it cannot silently publish untranslated content.
The `__code_labels__` section translates descriptive labels marked up as inline
code; executable listings, shader sources and technical identifiers stay intact.

Keep the Chinese voice appropriate to a student portfolio. Use “美术”, not
“美术同事”. Preserve internship scope, project credits, and prototype limitations.

Language links are ordinary links in the shared navigation, outside the mobile
menu. They open the same page in the other language at the top, without carrying
section or gallery-filter fragments. Switching works without JavaScript.
Share `zh/index.html` or `zh/resume.html` for a Chinese-first visit; the root
`index.html` remains English. Relative links also support subdirectory hosting.

Chinese typography uses locally hosted Noto Serif SC variable WOFF2 subsets
(400–600). Font sources and the SIL Open Font License are in
`assets/fonts/noto-serif-sc/`. Local hosting avoids a Google Fonts dependency
for Chinese readers. The browser selects subsets by Unicode range.

Original screenshots, embedded demos and code retain their original language;
their captions, descriptions and navigation are localized.
