import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from home import build as build_home
from projects import ORDER
from project import page
from resume import build as build_resume
from shaderlab import build as build_lab
from typo import polish
from hub import detail_pages
SITE = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
open(f"{SITE}/index.html", "w", encoding="utf-8").write(polish(build_home()))
open(f"{SITE}/resume.html", "w", encoding="utf-8").write(polish(build_resume()))
open(f"{SITE}/shaders.html", "w", encoding="utf-8").write(polish(build_lab()))
ps = [f() for f in ORDER]
os.makedirs(f"{SITE}/projects", exist_ok=True)
for i, p in enumerate(ps):
    html = page(p, ps[i - 1], ps[(i + 1) % len(ps)])
    open(f"{SITE}/projects/{p['slug']}.html", "w", encoding="utf-8").write(polish(html))
    print("built", p["slug"])

for filename, html in detail_pages().items():
    with open(f"{SITE}/{filename}", "w", encoding="utf-8") as out:
        out.write(polish(html))

# Localize the generated pages and the manually maintained case studies.
from localize import localize_site
localize_site(SITE)
