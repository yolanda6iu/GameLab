"""Evidence-led web résumé. The full prior history remains in resume.py."""
from common import head, nav, footer, EMAIL, LINKEDIN

CURRENT_PROJECTS = [
    ('2025', 'TravelTrove', 'Solo: AI art workflow · Research · UX', 'Design & research prototype', 'travelTrove',
     'Trained and evaluated a style LoRA on held-out subjects, combined it with IP-Adapter and ControlNet in ComfyUI, and automated batch generation and image cleanup for a Figma souvenir collection.'),
    ('2026', 'Headspace', 'Technical Artist & Tool Engineer', 'In development', 'headspace',
     'Owned Level 5 from prototype to build, wrote C++ editor plugins for performance checks, QA start points and level streaming, and was lead engineer for the build freeze; also built mocap, MetaHuman and destruction pipelines.'),
    ('2026', 'Little World', '3D Art · Technical Art · Lighting · VFX', 'Unreal Engine', 'littleWorld',
     'Built a shared rig and reusable animation for 23 dolls, gameplay-driven singing faces and first-person interaction art, with documented asset handoff and GPU frame-time comparisons from headset playtesting.'),
    ('2026', 'No Way Out', '3D Art · Lighting · VFX · UI · Rigging', 'Unity URP', 'noWayOut',
     'Created environment art, lighting, effects and UI for a campus escape game, documenting a repeatable prop pipeline, foliage revisions and engine integration alongside Maya character and animation development.'),
    ('2025', 'The Feeding', 'Solo: environment, materials, lighting, characters, cinematics', 'Unreal Engine short film', 'theFeeding',
     'Combined material authoring, PCG placement, character animation and cinematic lighting in a solo short film, with documented look-development and cloth-integration decisions.'),
]

def experience_rows(entries):
    rows = []
    for when, co, title, org, bullets, tags in entries:
        b = ''.join(f'<li>{x}</li>' for x in bullets)
        t = ''.join(f'<span class="tag">{x}</span>' for x in tags)
        rows.append(f'<div class="tl-item"><div class="tl-when">{when}<span class="co">{co}</span></div><div><h3>{title}</h3><span class="org">{org}</span><ul>{b}</ul><div class="tags">{t}</div></div></div>')
    return ''.join(rows)

PROJECT_CONTEXT = {'travelTrove': 'Solo project · AI art & UX prototype', 'headspace': '14-person team · Unreal Engine game', 'littleWorld': '2-person team · VR Themed Entertainment', 'noWayOut': '2-person team · Campus escape game', 'theFeeding': 'Solo project · Unreal Engine short film', 'rhythmEcho': '9-person team · Rhythm & puzzle game', 'puppetMystery': '7-person team · Mystery puzzle game', 'bubbleFactory': '5-person team · 48-hour game jam', 'gravitas': '3-person team · Pixel-art tower defense', 'theVillage': '51-person team · Theatre', 'theInsanity': '37-person team · Theatre'}

def project_rows(entries):
    return ''.join(f'''<div class="tl-item"><div class="tl-when">{when}<span class="co">{event}</span></div><div><h3><a href="projects/{slug}.html">{name} <span aria-hidden="true">↗</span></a></h3><span class="org">{role}</span><p><strong class="project-context">{PROJECT_CONTEXT[slug]}</strong>{desc}</p></div></div>''' for when, name, role, event, slug, desc in entries)

def render(experience, projects, education, publication):
    sections = [
        ('experience', 'Relevant experience', experience_rows(experience[:2])),
        ('projects', 'Selected technical-art projects', project_rows(CURRENT_PROJECTS + [projects[0]])),
        ('technical-skills', 'Technical skills', '''<dl class="resume-skills">
          <div><dt>AI workflows &amp; evaluation</dt><dd>ComfyUI, SDXL style LoRA training, IP-Adapter, ControlNet, fixed sampling, batch generation and held-out subject comparisons. <a href="projects/travelTrove.html#ai-pipeline">Workflow research →</a></dd></div>
          <div><dt>Tools &amp; pipelines</dt><dd>Python, PySide / Qt, Photoshop UXP / JavaScript, DCC APIs, editor scripting, ComfyUI and ONNX. <a href="projects/sdMaterialTool.html">Artist-tool example →</a></dd></div>
          <div><dt>Materials &amp; procedural systems</dt><dd>Unreal Engine, Houdini / VEX, HLSL / GLSL, Niagara, PCG and Substance. <a href="projects/headspace.html">Procedural-system example →</a></dd></div>
          <div><dt>Characters &amp; interaction</dt><dd>Maya rigging and skinning, animation reuse, Unreal Blueprints and Unity / C#. <a href="projects/littleWorld.html">Character-system example →</a></dd></div>
          <div><dt>Team delivery</dt><dd>Perforce, Git, technical documentation, artist support, Jira / Confluence and production planning. <a href="experience.html">Industry experience →</a></dd></div>
        </dl><a class="text-link" href="skills.html#reference">Full techniques, software and working methods →</a>'''),
    ]
    body = ''.join(f'<section class="p-sec" id="{key}"><h2><span class="n">0{i+1}</span>{title}</h2>{content}</section>' for i, (key, title, content) in enumerate(sections))
    body += education
    body += '<section class="p-sec" id="additional-experience"><h2><span class="n">05</span>Additional experience</h2>' + experience_rows(experience[2:]) + '</section>'
    body += '<section class="p-sec" id="leadership"><h2><span class="n">06</span>Games, audio &amp; leadership</h2>' + project_rows(projects[1:]) + '</section>'
    body += publication
    toc = [(key, title) for key, title, _ in sections] + [('education', 'Education'), ('additional-experience', 'Additional experience'), ('leadership', 'Games, audio & leadership'), ('publication', 'Publication')]
    links = ''.join(f'<li><a href="#{key}">{label}</a></li>' for key, label in toc)
    html = head('Résumé · Yolanda Liu, Technical Artist', 'AI pipeline and tools technical artist: Tencent TiMi DCC tools, model integration, ComfyUI / LoRA workflow research and USC MFA Interactive Media & Games.')
    html += '<body class="resume-page">' + nav('', home=False)
    html += f'''<header class="r-hero"><div class="wrap"><div class="r-head"><div>
      <div class="eyebrow">Résumé · Updated November 2026</div><h1>Yolanda Liu <span class="resume-name">(Liu Xingyan)</span></h1><p class="resume-role">Technical Artist · AI Pipelines &amp; Artist Tools</p>
      </div><div class="contact" id="contact-top"><a href="mailto:{EMAIL}">{EMAIL}</a><a href="{LINKEDIN}" target="_blank" rel="noopener">linkedin.com/in/liu-xingyan-yolanda6</a></div></div>
      <p class="resume-intro">Technical artist focused on AI pipelines and artist tools, with Tencent TiMi experience integrating generative models into DCC workflows, researching AI-assisted art pipelines and supporting shader workflows. Currently pursuing an MFA in Interactive Media &amp; Games at USC, with project work in Unreal Engine, Unity and Houdini.</p>
      <div class="hero-actions"><a class="btn primary" href="mailto:{EMAIL}">Get in touch</a><a class="btn" href="index.html#work">Explore projects</a><button type="button" class="btn" data-print-resume>Print / save PDF</button></div>
    </div></header><div class="wrap"><div class="p-layout"><aside class="toc"><h4>Sections</h4><ol>{links}</ol></aside><main class="p-content">{body}</main></div></div>'''
    return html + footer('')
