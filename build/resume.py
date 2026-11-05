from common import head, nav, footer, EMAIL, LINKEDIN, RESUME

EXPERIENCE = [
    ("Mar – Jul 2026", "Tencent Games", "Technical Art Intern (Tools & Pipeline)", "TiMi J3 Studio · <em>Delta Force</em>",
     ["Co-developed a shared shader library and cross-platform validation benchmarks for internal artists and external vendors.",
      "Built AI-powered production tools by integrating proprietary and open-source generative models into existing 2D/3D DCC tools and pipelines (<a href=\"projects/sdMaterialTool.html\" style=\"color:var(--accent)\">Substance Designer</a> · <a href=\"projects/psAiToolkit.html\" style=\"color:var(--accent)\">Photoshop</a>).",
      "Prototyped LoRA-based stylization workflows for project-specific look development and asset generation.",
      "Evaluated multimodal 3D AI technologies and delivered technical recommendations that informed an internal AI-driven art platform."],
     ["Shaders", "Python", "PySide", "ComfyUI", "LoRA"]),
    ("Jan – Mar 2026", "Tencent Games", "Project Management Intern", "TiMi G1 Studio · Unannounced AAA title",
     ["Managed schedules and tracked risks for gameplay and Technical Art/VFX production, from planning through integration, validation and milestone delivery.",
      "Coordinated iteration plans, schedules and delivery requirements across teams."],
     ["Agile", "TA/VFX pipeline", "Risk management"]),
    ("Aug – Sep 2025", "Marriott International", "Strategy Planning & Communications Intern", "Asia Pacific excluding China",
     ["Supported regional project planning by tracking scope, milestones and risks across departments.",
      "Prepared post-opening performance reviews using Guest Voice, ITR, RevPAR and departmental feedback."],
     ["PMO", "Stakeholder comms", "Analysis"]),
    ("Jan – Jul 2025", "Marriott International", "Communications Intern", "Asia Pacific excluding China",
     ["Benchmarked executive LinkedIn performance and recommended leadership-communication best practices.",
      "Assessed 50+ Chinese KOLs and contributed market research to a China social media playbook."],
     ["Research", "Strategy"]),
    ("Apr – Jul 2024", "Edelman China", "Corporate & Financial Services PR Intern", "",
     ["Analysed performance data across markets for client reports. Benchmarking and pitch research contributed to 5+ client renewals and new engagements."],
     ["Research", "Client comms"]),
    ("May – Jul 2023", "Mango TV", "Director Intern · <em>Chengfeng 2023</em>", "",
     ["Analyzed Weibo trends and audience sentiment to shape storyline recommendations for a program that reached 610M+ viewers and drove 12,000+ trending discussions."],
     ["Audience insight", "Narrative"]),
]

PROJECTS = [
    ("Oct 2025", "Rhythm: Echo of the Disciple", "Producer · Developer · Technical Artist", "Global Game Jam × WIPO", "rhythmEcho",
     "Co-led a month-long project with two weeks of implementation, building a 20-minute rhythm-and-puzzle demo in UE5 Blueprints and optimizing lighting, skybox, rendering and build size."),
    ("Feb – Apr 2025", "Puppet Mystery", "Lead Developer · Producer", "Malanshan Cup, Mango TV", "puppetMystery",
     "Led the team to a 10-minute demo in three months, developing core mechanics and puzzle systems in Unity (C#)."),
    ("Jan 2025", "Bubble Factory", "Lead Developer · Level Designer · Technical Artist", "Global Game Jam", "bubbleFactory",
     "Developed gameplay systems in C# and a stylized bubble material in Shader Graph using Fresnel, transparency and normal distortion within 48 hours."),
    ("Sep – Oct 2024", "Gravitas", "Audio Designer · Narrative Designer", "UCSD Triton Ware · Featured Game", "gravitas",
     "Composed the original soundtrack and SFX, and co-designed narrative and gameplay pacing."),
    ("Feb 2024", "The Village", "Costume & Makeup Head", "NUS KE VII Chinese Drama · NUS Achievement Award", "theVillage",
     "Developed 29 costume and makeup designs and led a 9-person makeup team for the production."),
    ("Feb 2023", "The Insanity", "Costume Designer · Assistant Producer", "NUS KE VII Chinese Drama · SGD 7,000 sponsorship", "theInsanity",
     "Secured SGD 7,000 in sponsorship and ran budget, timeline and risk for a show seen by 600 people."),
]


EDUCATION = '<section class="p-sec" id="education"><h2><span class="n">04</span>Education</h2>\n        <div class="tl-item"><div class="tl-when">Aug 2026 – May 2029 (exp.)<span class="co">Los Angeles</span></div><div><h4>University of Southern California</h4><span class="org">Master of Fine Arts, Interactive Media &amp; Games</span><p style="font-size:14.5px;margin:0">Courses: Experiment in Interactivity, 3D Graphics and Rendering, Procedural Animation</p></div></div>\n        <div class="tl-item"><div class="tl-when">Aug 2022 – Dec 2025<span class="co">Singapore</span></div><div><h4>National University of Singapore</h4><span class="org">B.Soc.Sci. (Honours), Highest Distinction · Communications &amp; New Media · GPA 4.60/5.00</span><p style="font-size:14.5px;margin:0">Courses: Game Design, Computational Communication, Computational Media Literacy, Digital Storytelling</p></div></div>\n      </section>'
PUBLICATION = '<section class="p-sec" id="publication"><h2><span class="n">07</span>Publication</h2>\n        <div class="pub">X. Liu and A. Mitchell, “Close-Playing War Trauma: The Tension Between Agency and Inevitability in <em>My Child Lebensborn</em> and <em>Bury Me, My Love</em>,” presented at DiGRA 2026, Digital Games Research Association, June 2026. <a href="https://dl.digra.org/index.php/dl/article/view/2814/2798" target="_blank" rel="noopener">Read the paper ↗</a></div>\n      </section>'


def build():
    from resume_layout import render
    experience = list(EXPERIENCE)
    when, co, title, org, bullets, tags = experience[0]
    experience[0] = (when, co, title, org, [bullets[1], bullets[0], *bullets[2:]], tags)
    return render(experience, PROJECTS, EDUCATION, PUBLICATION)
