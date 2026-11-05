# Site generator

The HTML pages (index.html and projects/*.html) are generated from these Python files, so all pages share one layout.

- `home.py`: home page content (hero, project cards, skills, resume, about)
- `projects.py`: every project page (overview, contributions, challenges & solutions, galleries)
- `common.py` / `project.py` / `blocks.py`: shared layout and components

Edit the text, then run:

    pip install pillow
    python3 build/build.py

Images live in `assets/img/<projectSlug>/`. Styles are in `assets/css/site.css`.

`projects/noWayOut.html` and `projects/littleWorld.html` are standalone pages;
edit their copy directly. Their homepage cards and menu entries live in
`home.py` and `common.py`. The generator preserves these standalone files.

## Portfolio overview and linked pages

- `hub.py`: the 15-project homepage gallery, discipline filters, evidence links and the Experience, Skills and About pages.
- `home.py`: hero, original experience/skills/about detail and project role/tool metadata. All original media remain on the linked pages.
- `resume.py`: complete employment and project history, education and publication.
- `resume_layout.py`: selected current technical-art work and the résumé presentation; print styles support the browser's Save as PDF.
- `assets/css/portfolio.css`: overview, linked-page and résumé styles, scoped to avoid changing project breakdowns.

New top-level pages: `experience.html`, `skills.html`, `about.html`. Keep these generated alongside `index.html` and `resume.html`.
