"""Portfolio overview and linked pages. Original detail lives in home.py."""
from common import head, nav, footer, WIP_BADGE, WIP
from home import PROJECTS, experience_detail, skills_reference, about_detail, MARQUEE

DISCIPLINES = [
    ('ai', 'AI pipelines & tools'), ('pipeline', 'Tools & procedural'), ('character', 'Characters & animation'),
    ('render', 'Materials, lighting & VFX'), ('gameplay', 'Gameplay & interaction'),
    ('beyond', 'Art direction & audio'),
]

# Contribution first; full role and software remain available on each card.
PRESENTATION = {
    'sdMaterialTool': ('AI Tiling Material Generator', 'ai pipeline', 'Artist tools · Tencent', 'Built a Substance Designer plugin that turns generated images into tileable PBR map sets and a reusable material library.'),
    'psAiToolkit': ('AI Creative Toolkit', 'ai pipeline', 'Artist tools · Tencent', 'Built eleven AI-assisted Photoshop tools that return editable layers, with shared model routing and centralized updates.'),
    'headspace': ('Headspace', 'pipeline render character', 'Tech art &amp; tools · Unreal', 'Owned Level 5 and built the team’s editor plugins, level streaming and performance checks, plus mocap, character and destruction pipelines.'),
    'littleWorld': ('Little World', 'character render pipeline', 'Characters & interaction · VR', 'Built a shared doll rig, reusable animation and gameplay-driven singing faces for a two-person horror boat ride.'),
    'noWayOut': ('No Way Out', 'ai character render pipeline', '3D art & integration · Unity', 'Created environment art, lighting, VFX and UI, with Maya prop and character work and an AI-assisted Blender workflow.'),
    'theFeeding': ('The Feeding', 'render character', 'Look development · Unreal', 'Created a solo short film through procedural environment placement, material authoring, character animation and cinematic lighting.'),
    'rhythmEcho': ('Rhythm: Echo of the Disciple', 'gameplay render', 'Rhythm & visual feedback · Unreal', 'Programmed rhythm systems, authored lighting and co-led a nine-person team, connecting musical timing with the game experience.'),
    'bubbleFactory': ('Bubble Factory', 'gameplay render', 'Materials & interaction · Unity', 'Built gameplay systems, levels and stylized bubble materials for a 48-hour jam, using visual feedback to communicate interaction.'),
    'travelTrove': ('TravelTrove', 'ai pipeline', 'AI art research · UX prototype', 'Developed a souvenir-art workflow and interactive Figma travel-app prototype, exploring visual consistency across generated subjects.'),
    'riverOfForgetting': ('River of Forgetting', 'gameplay render', 'Narrative systems · Unity', 'Designed and built a solo narrative game with a brewing system, lantern-lit environments and endings driven by player choices.'),
    'brokenStage': ('Broken Stage', 'gameplay', 'Puzzle systems · Unity', 'Built interaction, puzzle and branching-ending systems for a solo bilingual mystery, including its UI and narrative.'),
    'puppetMystery': ('Puppet Mystery', 'gameplay', 'Team development · Unity WebGL', 'Built room-loading and puzzle systems and led development for a seven-person team’s browser-playable deduction game.'),
    'gravitas': ('Gravitas', 'beyond', 'Original music & narrative', 'Composed the soundtrack and sound effects and co-designed narrative pacing for a pixel-art tower-defense game.'),
    'theVillage': ('The Village', 'beyond', 'Costume & makeup direction', 'Developed 29 costume and makeup designs and led a 9-person makeup team, balancing period style with distinct character identities.'),
    'theInsanity': ('The Insanity', 'beyond', 'Costume design & production', 'Designed ensemble costumes, secured sponsorship and coordinated the budget and production of a contemporary play.'),
}

def project_gallery():
    lookup = {p['slug']: p for p in PROJECTS}
    cards = []
    for slug, (title, cats, label, hook) in PRESENTATION.items():
        p = lookup[slug]
        tags = ''.join(f'<span class="tag">{t}</span>' for t in p['tags'])
        # Native disclosure keeps every role/tool visible on request without a wall of tags.
        cards.append(f'''<article class="project-tile" data-disciplines="{cats}">
          <a class="project-link" href="projects/{slug}.html" aria-labelledby="title-{slug}">
            <div class="project-image"><img src="assets/img/{slug}/cover.jpg" alt="{p['title']} key visual" loading="lazy">{WIP_BADGE if slug in WIP else ''}</div>
            <div class="project-copy"><span class="project-label">{label}</span><h3 id="title-{slug}">{title}</h3><p>{hook}</p><span class="project-date">{p['when']}</span><span class="project-more">View project</span></div>
          </a>
          <details class="project-meta"><summary>Role &amp; tools</summary><p>{p['role']}</p><div class="tags">{tags}</div></details>
        </article>''')
    filters = '<button class="filter active" data-project-filter="all" aria-pressed="true" aria-controls="project-gallery">All projects</button>'
    filters += ''.join(f'<button class="filter" data-project-filter="{key}" aria-pressed="false" aria-controls="project-gallery">{label}</button>' for key, label in DISCIPLINES)
    anchors = ''.join(f'<span id="work-{key}" class="filter-anchor" aria-hidden="true"></span>' for key, _ in DISCIPLINES)
    return f'''<section id="work" class="project-section"><div class="wrap">
      <div class="section-head"><div><div class="eyebrow">Industry tools · Games · Creative practice</div><h2>Projects</h2></div><p>Tools made for artists, team and solo games, and work for the stage. Each project includes what I made and how it developed.</p></div>
      {anchors}<div class="gallery-controls"><div class="filters" role="group" aria-label="Filter projects by discipline">{filters}</div><p id="project-count" role="status" aria-live="polite">15 of 15 projects</p></div>
      <div class="project-gallery" id="project-gallery">{''.join(cards)}</div>
    </div></section>'''

CAPABILITIES = [
    ('Tools for artists', 'DCC panels, model routing, editable output and deployment within existing art workflows.', 'projects/sdMaterialTool.html', 'Substance Designer workflow', 'projects/psAiToolkit.html', 'Photoshop layers & tools'),
    ('Procedural work &amp; engine handoff', 'Authoring tools and data handoffs that connect mesh attributes, materials and destruction playback.', 'projects/headspace.html#materials', 'Tear-path editor tools', 'projects/headspace.html#destruction', 'Houdini-to-Unreal handoff'),
    ('Characters &amp; shared animation', 'Shared skeletons, animation clips and material controls that support a cast and its gameplay interactions.', 'projects/littleWorld.html#animation', 'One clip, multiple dolls', 'projects/littleWorld.html#face-material', 'Gameplay-driven faces'),
    ('Materials, lighting &amp; performance', 'Materials, lighting and VFX supported by visual breakdowns and documented profiling conditions.', 'projects/theFeeding.html#renders', 'Cinematic lighting', 'projects/littleWorld.html#performance', 'Headset GPU captures'),
]

def capabilities(detail=False):
    items = ''.join(f'''<article class="capability"><span class="capability-number">0{i+1}</span><h3>{title}</h3><p>{desc}</p><div class="evidence-links"><a href="{url}">{label} →</a><a href="{url2}">{label2} →</a></div></article>''' for i, (title, desc, url, label, url2, label2) in enumerate(CAPABILITIES))
    link = '<a class="text-link" href="#reference">Techniques, software &amp; team practices ↓</a>' if detail else '<a class="text-link" href="skills.html">Explore all skills, software &amp; working methods →</a>'
    return f'''<section id="skills" class="capability-section"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Skills in practice</div><h2>In the engine</h2></div><p>The tools sit alongside my work on characters, environments and interactive systems.</p></div><div class="capability-grid">{items}</div>{link}</div></section>'''

def experience_summary():
    return '''<section id="professional" class="home-bridge"><div class="wrap bridge-grid"><div><div class="eyebrow">Industry experience</div><h2>Working with an art team</h2></div><div><p>At TiMi J3 Studio, I worked on artist tools, a shared shader library and AI-assisted workflows for <em>Delta Force</em>. My earlier G1 production role covered schedules, integration and delivery for gameplay and TA/VFX teams.</p><div class="bridge-links"><a href="experience.html">My time at Tencent</a></div></div></div></section>'''

def skills_summary():
    return '''<section id="skills" class="home-bridge"><span id="ai-pipeline"></span><div class="wrap bridge-grid"><div><div class="eyebrow">Methods &amp; tools</div><h2>How I work</h2></div><div><p>My AI work includes model integration, editable output and repeatable ComfyUI workflows. The same attention to the artist’s next step carries into my procedural tools, shared rigs and engine handoffs.</p><div class="bridge-links"><a href="skills.html">Skills, examples and working methods</a></div></div></div></section>'''

def about_summary():
    return '''<section id="about" class="home-bridge"><div class="wrap home-about"><img src="assets/img/profile.jpg" alt="Portrait of Yolanda Liu" loading="lazy"><div><div class="eyebrow">A little about me</div><h2>Hi, I’m Yolanda.</h2><p>I’m a technical artist and USC MFA student, with experience at Tencent TiMi. My focus is AI pipelines and artist tools, alongside real-time art and procedural systems.</p><a class="text-link" href="about.html">More about me</a></div></div></section>'''


def skills_index():
    return '''<nav class="wrap methods-index" aria-label="Methods on this page"><a href="#ai-pipeline">AI pipelines &amp; tools</a><a href="#skills">Real-time art &amp; animation</a><a href="#reference">Software &amp; team practices</a></nav>'''


def ai_detail():
    return '''<section id="ai-pipeline" class="ai-detail"><div class="wrap">
      <div class="section-head"><div><div class="eyebrow">Specialization</div><h2>AI pipelines &amp; artist tools</h2></div><p>My industry work focuses on integration and artist control. My independent research explores style consistency, conditioning and evaluation.</p></div>
      <div class="ai-detail-grid">
        <article><span class="ai-scope">Tencent · DCC integration</span><h3>Model orchestration &amp; inference</h3><p>Built the Substance Designer plugin around a shared client contract and gateway routing, with provider-specific handling. QThread workers keep remote requests off the UI thread; normal-map processing also uses a local ONNX path.</p><p class="ai-stack">Python · PySide / Qt · DCC APIs · ONNX</p><a href="projects/sdMaterialTool.html#architecture">Designer plugin architecture</a></article>
        <article><span class="ai-scope">Tencent · Artist-facing tools</span><h3>Editable output &amp; deployment</h3><p>Built Photoshop tools for generation, editing, extraction and analysis, returning results as editable layers. Co-designed configuration and JavaScript hotfixes alongside installer updates for compatible tool delivery.</p><p class="ai-stack">Photoshop UXP · JavaScript · ComfyUI · Local masks</p><div class="evidence-links"><a href="projects/psAiToolkit.html#pipeline">Photoshop processing &amp; layers</a><a href="projects/psAiToolkit.html#deployment">Tool updates</a></div></article>
        <article><span class="ai-scope">Independent · Design &amp; research prototype</span><h3>LoRA training &amp; visual evaluation</h3><p>Curated and captioned style references, trained a style LoRA, and compared checkpoints and weights using held-out subjects. Combined LoRA, IP-Adapter and ControlNet to guide style, palette and framing while checking whether prompts still produced the intended subjects.</p><p class="ai-stack">SDXL · LoRA · kohya_ss · IP-Adapter · ControlNet</p><a href="projects/travelTrove.html#ai-pipeline">TravelTrove training notes</a></article>
        <article><span class="ai-scope">Independent · Repeatable art workflow</span><h3>Batch automation &amp; asset handoff</h3><p>Saved the ComfyUI graph and fixed model and sampling settings, then drove a souvenir batch through the API. Background removal and upscaling prepared the outputs for the Figma prototype.</p><p class="ai-stack">ComfyUI API · Saved workflows · RMBG · Real-ESRGAN</p><a href="projects/travelTrove.html#ai-pipeline">ComfyUI batch workflow</a></article>
      </div>
      <p class="ai-related">Industry research: at Tencent, I also evaluated multimodal 3D AI and delivered recommendations for an internal art platform. <a href="experience.html">Research at Tencent</a><br>Also in practice: <a href="projects/noWayOut.html">AI-assisted Blender asset production in No Way Out →</a></p>
    </div></section>'''

def detail_shell(title, intro, body, cls):
    return head(title + ' · Yolanda Liu', intro) + f'''<body class="detail-page {cls}">''' + nav('', home=False) + f'''<header class="hub-hero"><div class="wrap"><p class="crumbs"><a href="index.html">Portfolio</a> / {title}</p><h1>{title}</h1><p class="lede">{intro}</p></div></header><main>''' + body + '''<div class="wrap hub-return"><a class="btn" href="index.html#work">← Explore all projects</a><a class="btn" href="resume.html">Résumé →</a></div></main>''' + footer()

def detail_pages():
    experience = experience_detail().replace('class="panel active" data-panel-of="pro"', 'class="panel active" id="artist-tools" data-panel-of="pro"')
    # Ordinary sections allow direct links, printing and reading without a tab hunt.
    import re
    experience = re.sub(r'      <div class="tabs".*?</div>', '', experience, flags=re.S)
    experience = experience.replace('class="panel" data-panel-of="pro"', 'class="panel active" data-panel-of="pro"')
    experience = experience.replace('The tabs below cover my contributions in each role.', 'The sections below cover my contributions in each role.')
    about = about_detail()
    return {
        'experience.html': detail_shell('Industry experience', 'Artist tools, shader standards, look development and production at Tencent Games’ TiMi Studio Group.', experience, 'experience-page'),
        'skills.html': detail_shell('How I work', 'My focus is AI pipelines and artist tools. Here are the methods behind that work, alongside my practice in real-time art, animation and team production.', skills_index() + ai_detail() + capabilities(True) + skills_reference() + MARQUEE, 'skills-page'),
        'about.html': detail_shell('About me', 'Technical artist and MFA student at the University of Southern California.', about, 'about-page'),
    }
