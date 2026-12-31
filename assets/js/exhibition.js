(() => {
  'use strict';

  const { PROJECTS, STAGE_WORKS } = window.EXHIBITION_DATA;
  const STANDALONE_SLUG = document.body.dataset.project || null;
  const ASSET_BASE = STANDALONE_SLUG ? '../' : '';
  const asset = (p) => (!p || /^(https?:|data:|mailto:|#|\.\.\/)/i.test(p)) ? p : ASSET_BASE + p;

  const I18N = {
    en: {
      navExhibition: "Highlights", navWork: "More Works", navShaders: "Shader Lab", navAbout: "About", navResume: "Résumé",
      heroWhisper: "Light, matter, and real-time worlds.",
      heroHint: "Hover any frame to reveal its shader pass · Click to open monograph",
      toyKicker: "REAL-TIME WEBGL · LIGHT & MATTER",
      toyTitle: "Shader Lab",
      toySub: "Real-time GLSL studies behind my worlds – adjust PBR and subsurface parameters on Jade, Porcelain, and Brushed Steel, or interact directly with mountain mist, a rain-ringed koi pond, iridescent soap film, and a burning ink scroll.",
      toyFiveTitle: "Four Interactive GLSL Studies",
      toyFiveKicker: "REAL-TIME FRAGMENT SHADERS · CLICK · DRAG · FULLSCREEN",
      capWeather: "A solo Unreal Engine 5.9 slice set on a rainy Korean hillside walk as rain turns to snow. Built with a structured AI harness—native Unreal MCP, tiered models, and deterministic Python verification—alongside hand-authored character assets, C++ snow deformation, and Houdini VAT.",
      capFeeding: "A mountain village held in damp fog and ritual firelight – procedural terrain and foliage shaped like a brush for atmosphere.",
      capHeadspace: "Fragile memory translated into physical fracture, tear-path shaders, and production tools in Unreal 5.8.",
      capLittle: "Twenty-three singing porcelain dolls sharing one skeletal soul across an eerie VR dark ride.",
      capRhythm: "Dusk shrines that breathe with every drum strike – sound bending sky color and bounce light in real time.",
      fAll: "All", fTools: "Tools & Pipeline", fRender: "Rendering & Lighting", fVfx: "VFX", fArt3d: "3D Art & Rigging", fArt2d: "2D Art", fDesign: "Game Design", fStage: "Staging & Audio",
      openPiece: "Open", wipBadge: "Work in Progress",
      aboutTitle: "From cinema framing to real-time systems.",
      aboutLabel1: "Practice",
      aboutP1: "I studied film and visual storytelling as an undergraduate, learning how framing, lighting and editing move an audience. Film only speaks one way, and I wanted to build worlds people can walk into and feel respond, so I turned to games and computer graphics. Today I work as a technical artist, building shaders and tools that move an audience.",
      aboutLabel2: "Currently",
      aboutP2: "MFA candidate in Interactive Media &amp; Games at USC (2026–2029)."
    },
    zh: {
      navExhibition: "精选", navWork: "更多作品", navShaders: "Shader Lab", navAbout: "关于", navResume: "简历",
      heroWhisper: "光影、材质与实时生长的世界。",
      heroHint: "悬停任意画框透视实时着色通道 · 点击进入完整作品页",
      toyKicker: "实时 WEBGL · 光影与材质实验",
      toyTitle: "Shader Lab",
      toySub: "实时 GLSL 材质与光学练习——在下方调节青玉、白瓷与拉丝钢的 PBR 和次表面参数，或直接上手交互山雾、锦鲤池雨、虹彩肥皂泡与焚画。",
      toyFiveTitle: "四款实时 GLSL 光学互动作品",
      toyFiveKicker: "实时片元着色器 · 点击与拖拽 · 调参 · 支持全屏",
      capWeather: "一部设定在韩国夜雨坡道上的 UE 5.9 单人垂直切片，归途之中，雨渐渐化作雪。项目以自建的 AI 工程框架驱动——结合 UE 5.9 原生 MCP、分级多模型协作与确定性 Python 校验，串联起手制角色服装、C++ 雪地脚印形变与 Houdini VAT 等实时管线。",
      capFeeding: "被祭火与山雾托起的村落——把程序化地形与植被当作营造氛围的画笔。",
      capHeadspace: "将脆弱记忆转译为 Unreal 5.8 实时破碎、泪痕着色器与十四人团队工具链。",
      capLittle: "二十三个瓷偶共享同一套骨骼灵魂的暗黑 VR 游船体验。",
      capRhythm: "随鼓点呼吸的暮色神龛，声音实时牵动天光与漫反射。",
      fAll: "全部", fTools: "工具与管线", fRender: "渲染与灯光", fVfx: "特效", fArt3d: "3D 美术与绑定", fArt2d: "2D 美术", fDesign: "游戏设计", fStage: "舞台与声音",
      openPiece: "进入", wipBadge: "制作中 · WIP",
      aboutTitle: "从银幕构图到实时交互系统。",
      aboutLabel1: "创作路径",
      aboutP1: "我本科学习电影与视觉叙事，在镜头、布光与剪辑中学会了如何调动观众的情绪。但电影只能单向讲述，我更想搭建能让人走进去、并且会回应的世界，于是转向了游戏与计算机图形。如今我是一名技术美术，希望用好的着色器与工具继续打动观众。",
      aboutLabel2: "近况",
      aboutP2: "南加州大学（USC）互动媒体与游戏 MFA 在读（2026–2029）。"
    }
  };

  const RESUME_HTML = {
    en: `
      <h1 class="proj-title">Yolanda Liu</h1>
      <table class="clean-table">
        <tr>
          <th>Education</th>
          <td>
            <div class="resume-item">
              <strong>University of Southern California (USC)</strong> – Master of Fine Arts, Interactive Media &amp; Games
              <div class="resume-sub">Aug 2026 – May 2029 (Expected)</div>
            </div>
            <div class="resume-item">
              <strong>National University of Singapore (NUS)</strong> – Bachelor of Social Sciences (Honors), Highest Distinction
              <div class="resume-sub">Communications &amp; New Media · GPA 4.60 / 5.00 · Aug 2022 – Dec 2025</div>
            </div>
          </td>
        </tr>
        <tr>
          <th>Publication</th>
          <td>
            <div class="resume-item">
              X. Liu &amp; A. Mitchell, “Close-Playing War Trauma: The Tension Between Agency and Inevitability in <em>My Child Lebensborn</em> and <em>Bury Me, My Love</em>,” presented at <strong>DiGRA 2026</strong> (Digital Games Research Association), June 2026.
              <div class="resume-sub"><a class="resume-link" href="https://dl.digra.org/index.php/dl/article/view/2814/2798" target="_blank" rel="noopener">Read Paper (DiGRA Digital Library) →</a></div>
            </div>
          </td>
        </tr>
        <tr>
          <th>Experience</th>
          <td>
            <div class="resume-item">
              <strong>Tencent Games · TiMi J3 Studio (<em>Delta Force</em>)</strong> – Technical Art Intern (Tools &amp; Pipeline)
              <div class="resume-sub">Mar 2026 – Jul 2026 · Built centralized shader library &amp; cross-platform validation benchmarks; developed AI-powered 2D/3D DCC plugins (Substance Designer &amp; Photoshop), LoRA stylization workflows, and multimodal 3D AI evaluation pipelines.</div>
            </div>
            <div class="resume-item">
              <strong>Tencent Games · TiMi G1 Studio (Unannounced AAA Title)</strong> – Project Management Intern
              <div class="resume-sub">Jan 2026 – Mar 2026 · Coordinated end-to-end production pipelines for gameplay features and Technical Art/VFX assets under Agile sprints.</div>
            </div>
            <div class="resume-item">
              <strong>Marriott International, APAC Excluding China</strong> – Strategy Planning &amp; Communications Intern
              <div class="resume-sub">Strategy Planning &amp; Communications (Aug – Sep 2025) · Communications Intern (Jan – Jul 2025)</div>
            </div>
            <div class="resume-item">
              <strong>Edelman China</strong> – Corporate &amp; Financial Services PR Intern
              <div class="resume-sub">Apr 2024 – Jul 2024</div>
            </div>
            <div class="resume-item">
              <strong>Mango TV (<em>Chengfeng 2023</em>)</strong> – Director Intern
              <div class="resume-sub">May 2023 – Jul 2023</div>
            </div>
          </td>
        </tr>
        <tr>
          <th>Craft</th>
          <td>GLSL / HLSL / Substrate Shaders · Unreal Engine 5 (PCG, Niagara, Blueprints, C++) · Unity URP (C#) · Houdini VEX · Substance 3D Designer API · Python / PySide · ONNX &amp; AI Pipelines · Maya Sculpting, Retopology &amp; Rigging · Figma &amp; Interactive Audio</td>
        </tr>
        <tr>
          <th>Contact</th>
          <td><a href="mailto:yolandaliuxy@outlook.com" style="color:var(--ink);text-decoration:none;">yolandaliuxy@outlook.com</a> &nbsp;·&nbsp; <a href="https://www.linkedin.com/in/liu-xingyan-yolanda6/" target="_blank" rel="noopener" style="color:var(--accent);text-decoration:none;">LinkedIn</a></td>
        </tr>
      </table>
    `,
    zh: `
      <h1 class="proj-title">Yolanda Liu · 刘星妍</h1>
      <table class="clean-table">
        <tr>
          <th>教育背景</th>
          <td>
            <div class="resume-item">
              <strong>南加州大学（USC）</strong> — 互动媒体与游戏 艺术硕士（MFA）
              <div class="resume-sub">2026 年 8 月 – 2029 年 5 月（预计）</div>
            </div>
            <div class="resume-item">
              <strong>新加坡国立大学（NUS）</strong> — 社会科学荣誉学士（最高荣誉 / Highest Distinction）
              <div class="resume-sub">传播与新媒体 · GPA 4.60 / 5.00 · 2022 年 8 月 – 2025 年 12 月</div>
            </div>
          </td>
        </tr>
        <tr>
          <th>学术发表</th>
          <td>
            <div class="resume-item">
              X. Liu &amp; A. Mitchell, “Close-Playing War Trauma: The Tension Between Agency and Inevitability in <em>My Child Lebensborn</em> and <em>Bury Me, My Love</em>”，发表于 <strong>DiGRA 2026</strong>（国际数字游戏研究学会年会），2026 年 6 月。
              <div class="resume-sub"><a class="resume-link" href="https://dl.digra.org/index.php/dl/article/view/2814/2798" target="_blank" rel="noopener">阅读论文原文（DiGRA 数字图书馆）→</a></div>
            </div>
          </td>
        </tr>
        <tr>
          <th>实习经历</th>
          <td>
            <div class="resume-item">
              <strong>腾讯游戏 · 天美 J3 工作室（《三角洲行动》）</strong> — 技术美术实习生（工具与管线）
              <div class="resume-sub">2026 年 3 月 – 2026 年 7 月 · 搭建统一着色器库与跨平台验证基准；独立研发 Substance Designer 与 Photoshop 内嵌 AI 2D/3D 插件、LoRA 风格化工作流与多模态 3D AI 评估管线。</div>
            </div>
            <div class="resume-item">
              <strong>腾讯游戏 · 天美 G1 工作室（未公布 3A 项目）</strong> — 项目管理实习生
              <div class="resume-sub">2026 年 1 月 – 2026 年 3 月 · 在敏捷迭代周期中统筹核心玩法与技术美术 / VFX 资产的端到端生产管线。</div>
            </div>
            <div class="resume-item">
              <strong>万豪国际集团（亚太区不含中国）</strong> — 战略规划与传播实习生
              <div class="resume-sub">战略规划与传播（2025 年 8 月 – 9 月）· 传播部实习生（2025 年 1 月 – 7 月）</div>
            </div>
            <div class="resume-item">
              <strong>爱德曼中国（Edelman China）</strong> — 企业与金融公关实习生
              <div class="resume-sub">2024 年 4 月 – 2024 年 7 月</div>
            </div>
            <div class="resume-item">
              <strong>芒果 TV（《乘风 2023》）</strong> — 导演组实习生
              <div class="resume-sub">2023 年 5 月 – 2023 年 7 月</div>
            </div>
          </td>
        </tr>
        <tr>
          <th>技术栈</th>
          <td>GLSL / HLSL / Substrate 着色器 · Unreal Engine 5（PCG、Niagara、蓝图、C++）· Unity URP（C#）· Houdini VEX · Substance 3D Designer API · Python / PySide · ONNX 与 AI 管线 · Maya 雕刻、重拓扑与绑定 · Figma 与交互式音频</td>
        </tr>
        <tr>
          <th>联系方式</th>
          <td><a href="mailto:yolandaliuxy@outlook.com" style="color:var(--ink);text-decoration:none;">yolandaliuxy@outlook.com</a> &nbsp;·&nbsp; <a href="https://www.linkedin.com/in/liu-xingyan-yolanda6/" target="_blank" rel="noopener" style="color:var(--accent);text-decoration:none;">LinkedIn</a></td>
        </tr>
      </table>
    `
  };

  let lang = 'en';
  try {
    const saved = localStorage.getItem('yolanda_lang');
    if (saved === 'zh' || saved === 'en') lang = saved;
  } catch (e) {}

  function applyI18n() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.dataset.i18n;
      if (I18N[lang][k]) el.innerHTML = I18N[lang][k];
    });
    const resEl = document.getElementById('resume-container');
    if (resEl) resEl.innerHTML = RESUME_HTML[lang];
    const lt = document.getElementById('lang-toggle');
    if (lt) lt.textContent = lang === 'en' ? '中文' : 'EN';
    if (STANDALONE_SLUG && PROJECTS[STANDALONE_SLUG]) {
      renderProject(STANDALONE_SLUG);
    } else if (currentRoute === 'project' && currentSlug) {
      renderProject(currentSlug);
    } else if (currentRoute === 'work') {
      renderStageRoom();
    }
  }

  /* ==================== SHARED SINGLE-CANVAS WEBGL ENGINE (OPALINE MIST) ==================== */
  const VERT = `
    attribute vec2 a_pos;
    varying vec2 v_uv;
    void main() {
      v_uv = a_pos * 0.5 + 0.5;
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  `;

  const FRAG_AMBIENT = `
    precision highp float;
    varying vec2 v_uv;
    uniform vec2 u_res;
    uniform float u_time;
    uniform vec2 u_gmouse;

    float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float noise(vec2 p) {
      vec2 i = floor(p), f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
                 mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
    }
    float fbm(vec2 p) {
      float v = 0.0, a = 0.5;
      for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.02 + 9.3; a *= 0.5; }
      return v;
    }
    void main() {
      vec2 uv = v_uv;
      float aspect = u_res.x / max(u_res.y, 1.0);
      vec2 p = vec2(uv.x * aspect, uv.y);

      float n1 = fbm(p * 1.15 + vec2(u_time * 0.022, -u_time * 0.014));
      float n2 = fbm(p * 1.85 - vec2(n1 * 0.9, u_time * 0.016));

      vec3 cBase  = vec3(0.957, 0.965, 0.980);
      vec3 cWashA = vec3(0.855, 0.892, 0.976);
      vec3 cWashB = vec3(0.968, 0.894, 0.922);

      vec3 col = mix(cBase, cWashA, smoothstep(0.22, 0.82, n1) * 0.65);
      col = mix(col, cWashB, smoothstep(0.28, 0.85, n2) * 0.55);

      float dPtr = length((uv - u_gmouse) * vec2(aspect, 1.0));
      float halo = smoothstep(0.56, 0.0, dPtr);
      vec3 prism = 0.92 + 0.08 * cos(6.28318 * (vec3(0.0, 0.33, 0.67) + dPtr * 1.6 + u_time * 0.08));
      col = mix(col, prism, halo * 0.34);

      gl_FragColor = vec4(col, 1.0);
    }
  `;

  const COMMON_GLSL = `
    precision highp float;
    varying vec2 v_uv;
    uniform vec2 u_res;
    uniform vec2 u_imgRes;
    uniform float u_time;
    uniform vec2 u_mouse;
    uniform float u_reveal;
    uniform float u_dragX;
    uniform float u_dragY;
    uniform float u_hover;
    uniform vec3 u_tint;
    uniform sampler2D u_texFinal;

    vec2 coverUV(vec2 uv, vec2 boxRes, vec2 texRes) {
      float boxA = boxRes.x / max(boxRes.y, 1.0);
      float texA = texRes.x / max(texRes.y, 1.0);
      vec2 s = vec2(1.0);
      if (boxA > texA) s.y = texA / boxA;
      else s.x = boxA / texA;
      vec2 outUV = (uv - 0.5) * s + 0.5;
      return vec2(outUV.x, 1.0 - outUV.y);
    }
    float luma(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }
    float hash21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
    float vnoise(vec2 p) {
      vec2 i = floor(p), f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
                 mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
    }
    float fbm(vec2 p) {
      float v = 0.0, a = 0.5;
      for (int i = 0; i < 4; i++) { v += a * vnoise(p); p = p * 2.03 + 13.7; a *= 0.5; }
      return v;
    }
    vec2 sobelGrad(sampler2D tex, vec2 uv, vec2 res) {
      vec2 e = 1.6 / res;
      float tl = luma(texture2D(tex, clamp(uv + vec2(-e.x,  e.y), 0.002, 0.998)).rgb);
      float t  = luma(texture2D(tex, clamp(uv + vec2( 0.0,  e.y), 0.002, 0.998)).rgb);
      float tr = luma(texture2D(tex, clamp(uv + vec2( e.x,  e.y), 0.002, 0.998)).rgb);
      float l  = luma(texture2D(tex, clamp(uv + vec2(-e.x,  0.0), 0.002, 0.998)).rgb);
      float r  = luma(texture2D(tex, clamp(uv + vec2( e.x,  0.0), 0.002, 0.998)).rgb);
      float bl = luma(texture2D(tex, clamp(uv + vec2(-e.x, -e.y), 0.002, 0.998)).rgb);
      float b  = luma(texture2D(tex, clamp(uv + vec2( 0.0, -e.y), 0.002, 0.998)).rgb);
      float br = luma(texture2D(tex, clamp(uv + vec2( e.x, -e.y), 0.002, 0.998)).rgb);
      return vec2(-tl - 2.0*l - bl + tr + 2.0*r + br, -tl - 2.0*t - tr + bl + 2.0*b + br);
    }
  `;

  /* Crystal-clear at rest; shader effects engage cleanly on hover/drag */
  const FRAG_FEEDING = COMMON_GLSL + `
    /* Drag = carry the candle. The frame falls into night fog and only the firelight you hold shows the shrine. */
    void main() {
      vec2 uv = v_uv;
      float aspect = u_res.x / max(u_res.y, 1.0);
      vec2 par = (u_mouse - 0.5) * 0.016 * u_hover;
      vec2 cuv = coverUV(clamp(uv + par, 0.002, 0.998), u_res, u_imgRes);
      vec3 fin = texture2D(u_texFinal, cuv).rgb;
      vec3 base = fin;

      for (int i = 0; i < 6; i++) {
        float fi = float(i);
        float ex = fract(hash21(vec2(fi, 2.0)) + sin(u_time * 0.35 + fi) * 0.02);
        float ey = fract(hash21(vec2(fi, 5.0)) + u_time * (0.035 + hash21(vec2(fi, 1.0)) * 0.04));
        float de = length((uv - vec2(ex, ey)) * vec2(aspect, 1.0));
        fin += vec3(1.0, 0.56, 0.24) * smoothstep(0.010, 0.0, de) * (1.0 - ey) * 0.55 * u_hover;
      }

      vec2  c     = vec2(u_dragX, u_dragY);
      float flick = 0.93 + 0.07 * sin(u_time * 11.0) * sin(u_time * 7.3 + 1.7);
      float d     = length((uv - c) * vec2(aspect, 1.0));
      float fogN  = fbm(uv * vec2(3.0 * aspect, 3.0) + vec2(u_time * 0.07, -u_time * 0.03));
      float R     = 0.36 * flick;
      float light = clamp(exp(-d * d / (R * R) * 1.5) * (0.70 + 0.60 * fogN), 0.0, 1.0);

      vec3 night = base * vec3(0.10, 0.12, 0.19) + vec3(0.045, 0.055, 0.085) * fogN * 1.7;   // fog swallows the frame
      vec3 warm  = base * vec3(1.70, 1.26, 0.86) + vec3(0.11, 0.05, 0.012) * light;          // firelight on stone
      vec3 lit   = mix(night, warm, light);

      vec2  fp = (uv - c) * vec2(aspect, 1.0); fp.y -= 0.020;
      fp.x += sin(u_time * 9.0 + fp.y * 60.0) * 0.0025 * smoothstep(-0.02, 0.03, fp.y);
      float flame = smoothstep(0.024, 0.0, length(fp * vec2(2.6, 1.0)));
      lit += vec3(1.00, 0.74, 0.32) * flame * 1.25 + vec3(1.00, 0.50, 0.15) * exp(-d * 24.0) * 0.45;

      float rise  = uv.y - c.y;
      float sx    = (uv.x - c.x) * aspect + sin(uv.y * 16.0 - u_time * 1.6) * 0.07 * rise;
      float smoke = smoothstep(0.012 + rise * 0.10, 0.0, abs(sx)) * smoothstep(0.03, 0.10, rise) * smoothstep(0.55, 0.10, rise);
      lit += vec3(0.50, 0.50, 0.58) * smoke * (0.25 + 0.45 * fogN);

      gl_FragColor = vec4(mix(fin, lit, u_reveal), 1.0);
    }
  `;

  const FRAG_HEADSPACE = COMMON_GLSL + `
    /* Hover = the memory tears where you touch it. The frame rips along a ragged seam through the cursor,
       both halves curl away, and behind it the same moment hangs as cold shards of broken glass. */
    vec3 cells(vec2 x) {                       // x: nearest distance, y: edge distance (F2 - F1), z: cell id
      vec2 n = floor(x), f = fract(x);
      float d1 = 8.0, d2 = 8.0; vec2 id = vec2(0.0);
      for (int j = -1; j <= 1; j++) {
        for (int i = -1; i <= 1; i++) {
          vec2 g = vec2(float(i), float(j));
          vec2 o = vec2(hash21(n + g), hash21(n + g + 17.3));
          float d = length(g + o - f);
          if (d < d1) { d2 = d1; d1 = d; id = n + g; }
          else if (d < d2) { d2 = d; }
        }
      }
      return vec3(d1, d2 - d1, hash21(id));
    }
    void main() {
      vec2 uv = v_uv;
      float aspect = u_res.x / max(u_res.y, 1.0);

      float rag  = (fbm(vec2(uv.y * 5.0, 3.0)) - 0.5) * 0.12 + (vnoise(vec2(uv.y * 80.0, 1.0)) - 0.5) * 0.010;
      float sx   = uv.x - (u_dragX + rag);
      float side = sx < 0.0 ? -1.0 : 1.0;
      float pull = exp(-pow((uv.y - u_dragY) * 2.1, 2.0));
      float open = u_reveal * (0.012 + 0.17 * pull);
      float ax   = abs(sx);
      float inGap = smoothstep(open + 0.002, open - 0.002, ax);

      // The two halves: slid apart, and bowed like lifted paper near the lip
      float lip  = smoothstep(open + 0.16, open, ax) * step(0.003, open);
      vec2  suv  = vec2(uv.x - side * open * (1.0 - 0.35 * lip), uv.y + side * lip * lip * 0.018 * (uv.y - u_dragY));
      vec3  fin  = texture2D(u_texFinal, coverUV(clamp(suv, 0.002, 0.998), u_res, u_imgRes)).rgb;
      fin *= 1.0 - 0.42 * lip * lip;                                    // shadow under the curl
      fin += vec3(0.55, 0.62, 0.90) * pow(lip, 6.0) * 0.16;             // cold light leaking from the tear

      // Behind: glass shards of the same frame, each slipped and tilted, drifting slowly
      vec2 gp = vec2(uv.x * aspect, uv.y) * 6.5 + vec2(0.0, u_time * 0.035);
      vec3 ce = cells(gp);
      float id = ce.z;
      float ang = (id - 0.5) * 0.5;
      vec2  off = (vec2(hash21(vec2(id, 1.0)), hash21(vec2(id, 4.0))) - 0.5) * 0.13;
      vec2  q   = uv - 0.5; q = mat2(cos(ang), -sin(ang), sin(ang), cos(ang)) * q;
      vec3  sh  = texture2D(u_texFinal, coverUV(clamp(q + 0.5 + off, 0.002, 0.998), u_res, u_imgRes)).rgb;
      vec3  und = mix(vec3(luma(sh)), sh, 0.35) * vec3(1.35, 1.55, 2.25) + vec3(0.020, 0.028, 0.065);
      und *= 0.50 + 0.80 * hash21(vec2(id, 9.0));                        // some shards catch the light
      float crack = smoothstep(0.045, 0.0, ce.y);
      und = mix(und, vec3(0.01, 0.012, 0.03), crack * 0.9);              // dark gaps between shards
      und += vec3(0.80, 0.88, 1.00) * smoothstep(0.075, 0.045, ce.y) * (1.0 - crack) * 0.28;   // bevel glint
      und *= mix(0.35, 1.0, smoothstep(open, open * 0.30, ax));          // depth under the paper edge

      vec3 col = mix(fin, und, inGap);
      float fibre = smoothstep(0.008, 0.0, abs(ax - open)) * step(0.003, open) * (0.55 + 0.45 * vnoise(vec2(uv.y * 140.0, 7.0)));
      col = mix(col, vec3(0.97, 0.95, 0.93), fibre * 0.9);
      gl_FragColor = vec4(col, 1.0);
    }
  `;

  const FRAG_LITTLE = COMMON_GLSL + `
    /* Hover = the dolls sing to you. A wavy five-line staff flows through the cursor and notes ride it across
       the ride, while the scene sways in time and a warm spotlight follows you. */
    float noteShape(vec2 p, float kind) {            // p in note space, head at origin
      vec2  h = mat2(0.906, 0.423, -0.423, 0.906) * p;
      float head = smoothstep(1.0, 0.82, length(h / vec2(0.030, 0.021)));
      float stem = smoothstep(0.0042, 0.0022, abs(p.x - 0.026)) * step(0.0, p.y) * step(p.y, 0.125);
      float fl   = p.y - 0.125 + (p.x - 0.026) * 0.9;
      float flag = smoothstep(0.011, 0.004, abs(fl)) * step(0.026, p.x) * step(p.x, 0.070) * step(0.5, kind);
      return clamp(head + stem + flag, 0.0, 1.0);
    }
    void main() {
      vec2 uv = v_uv;
      float aspect = u_res.x / max(u_res.y, 1.0);
      float beat = sin(u_time * 2.6);
      vec2 sway = vec2(sin(u_time * 1.3 + uv.y * 3.0), 0.0) * 0.0035 * u_reveal;       // the whole ride rocks gently
      vec2 cuv = coverUV(clamp(uv + sway, 0.002, 0.998), u_res, u_imgRes);
      float slack = max(0.0, 0.5 * (1.0 - (u_imgRes.x / max(u_imgRes.y, 1.0)) / aspect));   // how much the frame crops top and bottom
      cuv.y = clamp(cuv.y - slack * 0.85, 0.002, 0.998);                                  // slide the picture down: keep the title, crop the floor
      vec3 fin = texture2D(u_texFinal, cuv).rgb;
      fin = mix(vec3(dot(fin, vec3(0.213, 0.715, 0.072))), fin, 1.23);
      fin += vec3(0.95, 0.96, 1.0) * exp(-length(uv - u_mouse) * 3.8) * (0.10 * u_hover);

      vec2  p  = vec2(uv.x * aspect, uv.y);
      vec2  c  = vec2(u_dragX * aspect, u_dragY);
      float cy = clamp(u_dragY, 0.22, 0.78);
      vec3 col = fin * mix(1.0, 0.62, u_reveal);                                        // house lights down
      col += fin * vec3(1.25, 0.95, 0.80) * exp(-pow(length(p - c) * 2.3, 2.0)) * 0.75 * u_reveal;   // spotlight on you

      // Staff: five lines that billow like ribbon
      float wave = sin(p.x * 3.2 - u_time * 1.1) * 0.045 + sin(p.x * 7.0 + u_time * 0.7) * 0.012;
      float gap  = 0.030;
      float staff = 0.0;
      for (int i = 0; i < 5; i++) {
        float ly = cy + wave + (float(i) - 2.0) * gap;
        staff += smoothstep(0.0032, 0.0010, abs(uv.y - ly));
      }
      vec3 ink = mix(vec3(1.00, 0.86, 0.62), vec3(1.00, 0.72, 0.86), 0.5 + 0.5 * sin(p.x * 2.0 + u_time * 0.5));
      col = mix(col, ink, clamp(staff, 0.0, 1.0) * 0.55 * u_reveal);

      // Notes travelling along the staff, each bouncing on its own beat
      float notes = 0.0, glow = 0.0;
      for (int i = 0; i < 9; i++) {
        float fi = float(i);
        float nx = fract(fi / 9.0 + u_time * 0.045) * (aspect + 0.3) - 0.15;
        float w  = sin(nx * 3.2 - u_time * 1.1) * 0.045 + sin(nx * 7.0 + u_time * 0.7) * 0.012;
        float step5 = floor(hash21(vec2(fi, 3.0)) * 9.0) - 4.0;                         // which line or space
        float ny = cy + w + step5 * gap * 0.5 + abs(sin(u_time * 2.6 + fi * 1.9)) * 0.012;
        vec2  np = (p - vec2(nx, ny)) / 1.25;
        notes = max(notes, noteShape(np, mod(fi, 2.0)));
        glow += exp(-dot(np, np) * 260.0);
      }
      col += ink * glow * 0.30 * u_reveal * (0.8 + 0.2 * beat);
      col = mix(col, vec3(1.00, 0.95, 0.86), notes * u_reveal);

      gl_FragColor = vec4(col, 1.0);
    }
  `;

  const FRAG_RHYTHM = COMMON_GLSL + `
    void main() {
      vec2 uv = v_uv;
      vec2 cuv = coverUV(uv, u_res, u_imgRes);
      vec3 fin = texture2D(u_texFinal, cuv).rgb;

      float beat = pow(0.5 + 0.5 * sin(u_time * 2.4 - abs(uv.x - u_mouse.x) * 7.5), 4.0);
      float edgeGlow = smoothstep(0.22, 0.0, min(uv.y, 1.0 - uv.y));
      fin += vec3(0.96, 0.62, 0.36) * beat * edgeGlow * (0.32 * u_hover);

      float lum = luma(fin);
      float emissive = smoothstep(0.32, 0.88, lum);
      vec3 und = mix(vec3(0.95, 0.93, 0.96), fin * 1.15, emissive * 0.85);
      float ctr = 0.44;                                          // the waveform runs through the heart of the armillary device
      float waveY = ctr + 0.14 * sin(uv.x * 16.0 - u_time * 3.2) * (0.3 + 0.7 * lum);
      float wave = smoothstep(0.012, 0.0, abs(uv.y - waveY));
      float wave2 = smoothstep(0.008, 0.0, abs(uv.y - (ctr - (waveY - ctr) * 0.6)));
      und = mix(und, vec3(0.78, 0.34, 0.24), wave * 0.85);
      und = mix(und, vec3(0.30, 0.38, 0.64), wave2 * 0.5);
      float titleMask = smoothstep(0.25, 0.18, cuv.y) * smoothstep(0.16, 0.42, lum);   // keep the title readable on the pale pass
      und = mix(und, fin * 0.42, titleMask);

      float mask = mix(0.0, smoothstep(u_dragX - 0.015, u_dragX + 0.015, uv.x), u_reveal);
      vec3 col = mix(fin, und, mask);
      float line = smoothstep(0.0035, 0.0, abs(uv.x - u_dragX)) * u_reveal;
      col = mix(col, vec3(1.0), line * 0.85);
      gl_FragColor = vec4(col, 1.0);
    }
  `;

  const FRAG_WEATHER = COMMON_GLSL + `
    /* Physically-inspired Rain-on-Conservatory-Glass shader:
       Subtle living raindrops at rest (keeping title & portrait crisp);
       hover/drag blooms nocturnal condensation mist with raindrop-cleared trails and a silky cursor glass-wipe. */
    float N21(vec2 p) {
      p = fract(p * vec2(123.34, 345.45));
      p += dot(p, p + 34.345);
      return fract(p.x * p.y);
    }

    vec2 rainDropLayer(vec2 uv, float t) {
      vec2 aspect = vec2(2.0, 1.0);
      vec2 st = uv * aspect;
      st.y += t * 0.25;
      vec2 st2 = st;

      /* Subtle organic gravity wobble per column */
      float wobble = sin(uv.y * 10.0) * sin(uv.y * 3.2) * 0.25;
      st.x += wobble * 0.14;

      vec2 id = floor(st);
      float n = N21(id);
      t += n * 6.2831;

      /* Stick-slip vertical fall: pauses via surface tension, then slides smoothly down */
      float w = uv.y * 10.0;
      float x = (n - 0.5) * 0.72;
      x += (0.4 - abs(x)) * sin(3.0 * w) * pow(sin(w), 6.0) * 0.35;
      float y = -sin(t + sin(t + sin(t) * 0.5)) * 0.42;
      y -= (st.x - id.x - 0.5 - x) * (st.x - id.x - 0.5 - x) * 0.35;

      vec2 gv = fract(st) - 0.5;
      vec2 dropPos = (gv - vec2(x, y)) / aspect;
      float drop = smoothstep(0.052, 0.018, length(dropPos));

      /* Beaded condensation trail left ABOVE the falling droplet */
      vec2 trailPos = (gv - vec2(x, t * 0.25)) / aspect;
      trailPos.y = (fract(trailPos.y * 8.0) - 0.5) / 8.0;
      float trail = smoothstep(0.026, 0.008, length(trailPos));
      float fogTrail = smoothstep(-0.04, 0.05, dropPos.y);
      fogTrail *= smoothstep(0.5, y, gv.y);
      trail *= fogTrail;
      fogTrail *= smoothstep(0.055, 0.025, abs(dropPos.x));

      /* Returns (droplet height, fog-clearing wake mask) */
      return vec2(max(drop, trail * 0.55), fogTrail);
    }

    float staticMicroDrops(vec2 uv, float t) {
      uv *= 36.0;
      vec2 id = floor(uv);
      vec2 gv = fract(uv) - 0.5;
      float n = N21(id);
      vec2 p = vec2(fract(n * 17.3) - 0.5, fract(n * 43.1) - 0.5) * 0.55;
      float d = length(gv - p);
      float fade = smoothstep(0.0, 0.25, fract(t * 0.08 + n)) * smoothstep(1.0, 0.45, fract(t * 0.08 + n));
      return smoothstep(0.24, 0.05, d) * fade * smoothstep(0.35, 0.95, n);
    }

    vec2 rainHeightAndWake(vec2 uv, float t, float amt) {
      vec2 a = rainDropLayer(uv * 3.4, t * 0.85);
      vec2 b = rainDropLayer(uv * 6.2 + vec2(1.7, 0.4), t * 0.65);
      float s = staticMicroDrops(uv, t) * 0.55;
      float h = clamp((a.x + b.x * 0.72 + s * 0.45) * amt, 0.0, 1.0);
      float wake = clamp(max(a.y, b.y * 0.85) * amt, 0.0, 1.0);
      return vec2(h, wake);
    }

    vec3 bokehFogBlur(sampler2D tex, vec2 uv, float radius, float aspect) {
      vec3 acc = vec3(0.0);
      float total = 0.0;
      /* 12-tap golden-angle spiral bokeh disc for realistic frosted condensation */
      for (int i = 0; i < 12; i++) {
        float fi = float(i);
        float ang = fi * 2.39996323;
        float r = sqrt((fi + 0.5) / 12.0) * radius;
        vec2 off = vec2(cos(ang) / aspect, sin(ang)) * r;
        float w = 1.0 - 0.25 * (fi / 12.0);
        acc += texture2D(tex, clamp(uv + off, 0.002, 0.998)).rgb * w;
        total += w;
      }
      return acc / total;
    }

    void main() {
      vec2 uv = v_uv;
      float aspect = u_res.x / max(u_res.y, 1.0);
      vec2 asp = vec2(aspect, 1.0);
      float active = clamp(max(u_hover, u_reveal), 0.0, 1.0);

      /* Subtle parallax shift on hover */
      vec2 par = (u_mouse - 0.5) * 0.010 * u_hover;
      vec2 cuv = coverUV(clamp(uv + par, 0.002, 0.998), u_res, u_imgRes);
      vec3 fin = texture2D(u_texFinal, cuv).rgb;

      /* Cursor hand-wipe mask: wipes BOTH rainwater droplets and condensation mist completely clear */
      float fogNoise = fbm(uv * vec2(aspect * 3.2, 3.2) + vec2(0.0, u_time * 0.014));
      float dist = length((uv - u_mouse) * asp);
      float wipeR = 0.30 + 0.12 * u_reveal + (fogNoise - 0.5) * 0.08;
      float wipe = smoothstep(wipeR, wipeR * 0.42, dist) * active;
      float rainClear = smoothstep(wipeR * 0.95, wipeR * 0.38, dist) * active;

      /* Rain intensity: living beads at rest, richer outside cursor on hover, wiped clean inside cursor */
      // Work in cover coordinates so the type and profile stay clear on a cropped phone screen.
      vec2 titleD = abs(cuv - vec2(0.276, 0.48));
      float title = 1.0 - smoothstep(0.0, 0.062, max(titleD.x - 0.157, titleD.y - 0.138));
      float face = 1.0 - smoothstep(0.65, 1.25, length((cuv - vec2(0.749, 0.50)) / vec2(0.091, 0.18)));
      float rainAmt = mix(0.42, 1.0, active) * (1.0 - rainClear) * (1.0 - max(title, 0.65 * face));
      vec2 rUV = vec2(uv.x * aspect, uv.y);

      /* Analytical 2-tap heightfield gradient for true convex-lens droplet normals */
      vec2 eps = vec2(0.0022, 0.0);
      vec2 rw = rainHeightAndWake(rUV, u_time, rainAmt);
      float hx = rainHeightAndWake(rUV + eps.xy, u_time, rainAmt).x;
      float hy = rainHeightAndWake(rUV + eps.yx, u_time, rainAmt).x;
      vec2 normal = vec2(rw.x - hx, rw.x - hy) * 14.0;
      float dropMask = rw.x;
      float wakeMask = rw.y;

      /* Refracted sharp layer with subtle optical chromatic dispersion on droplet rims */
      vec2 refrUV = clamp(cuv + normal * vec2(0.045 / aspect, 0.045), 0.002, 0.998);
      vec2 ca = normal * 0.0045;
      vec3 sharpRefr;
      sharpRefr.r = texture2D(u_texFinal, clamp(refrUV + ca, 0.002, 0.998)).r;
      sharpRefr.g = texture2D(u_texFinal, refrUV).g;
      sharpRefr.b = texture2D(u_texFinal, clamp(refrUV - ca, 0.002, 0.998)).b;

      /* Nocturnal condensation mist on hover, cleared by cursor hand-wipe AND falling raindrop trails */
      float clearMask = clamp(max(wipe, max(wakeMask * 0.88, dropMask)), 0.0, 1.0);
      float mist = (1.0 - clearMask) * active * (1.0 - max(0.88 * title, 0.58 * face));

      vec3 col = sharpRefr;
      if (mist > 0.005) {
        float blurR = (0.011 + 0.012 * fogNoise) * (0.45 + 0.55 * mist);
        vec3 fogged = bokehFogBlur(u_texFinal, refrUV, blurR, aspect);
        /* Cool misty glass scatter that preserves warm amber streetlight bokeh */
        vec3 mistTint = mix(vec3(0.20, 0.28, 0.36), vec3(0.42, 0.34, 0.26), smoothstep(0.45, 0.92, uv.x));
        fogged = mix(fogged, mistTint, 0.18 + 0.12 * fogNoise);
        col = mix(sharpRefr, fogged, mist * 0.94);
      }

      /* Directional specular catchlights & lower caustic crescent on remaining raindrops */
      vec2 lightDir = normalize(vec2(0.65, 0.76));
      float specHi = pow(max(dot(normalize(vec3(normal, 0.35)), normalize(vec3(lightDir, 0.55))), 0.0), 10.0) * dropMask;
      float caustic = smoothstep(0.08, 0.55, -normal.y) * dropMask;
      vec3 lampColor = mix(vec3(0.62, 0.80, 0.98), vec3(1.0, 0.82, 0.54), smoothstep(0.32, 0.88, uv.x));
      col += lampColor * (specHi * 0.48 + caustic * 0.22) * mix(0.65, 1.0, active) * (1.0 - rainClear);

      /* Delicate diagonal background rain streaks outside the wiped window */
      if (active > 0.01) {
        vec2 sUV = vec2(uv.x * aspect * 52.0 + uv.y * 6.0, uv.y * 7.5 + u_time * 4.8);
        float sRand = N21(floor(sUV));
        float streak = smoothstep(0.94, 0.996, sRand) * smoothstep(0.32, 0.0, abs(fract(sUV.x) - 0.5));
        col += vec3(0.72, 0.82, 0.95) * streak * 0.14 * active * (1.0 - wipe);

        /* Crystal-clear pure image inside the wiped glass center */
        float coreClear = smoothstep(wipeR * 0.68, wipeR * 0.28, dist) * active;
        col = mix(col, fin, coreClear);

        /* Subtle damp water-edge meniscus rim where wiped rainwater gathers */
        float rim = smoothstep(wipeR + 0.015, wipeR - 0.012, dist) * smoothstep(wipeR - 0.055, wipeR - 0.012, dist);
        col += mix(vec3(0.76, 0.86, 0.98), vec3(0.98, 0.86, 0.68), smoothstep(0.35, 0.85, uv.x)) * rim * 0.20 * active;
      }

      gl_FragColor = vec4(col, 1.0);
    }
  `;

  const SHADER_MAP = {
    weatherWithin: FRAG_WEATHER,
    theFeeding: FRAG_FEEDING,
    headspace: FRAG_HEADSPACE,
    littleWorld: FRAG_LITTLE,
    rhythmEcho: FRAG_RHYTHM
  };

  if (STANDALONE_SLUG && window.EXHIBITION_DATA.projectShader) {
    SHADER_MAP[STANDALONE_SLUG] = COMMON_GLSL + window.EXHIBITION_DATA.projectShader;
  }

  const TINT_PRESETS = {
    natural: { rgb: [1.0, 1.0, 1.0], label: "Natural" },
    jade: { rgb: [0.38, 0.72, 0.58], label: "Jade" },
    lacquer: { rgb: [0.85, 0.28, 0.20], label: "Red Lacquer" },
    porcelain: { rgb: [0.98, 0.96, 0.92], label: "Porcelain" }
  };

  const canvas = document.getElementById('gl-canvas');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const gl = canvas ? canvas.getContext('webgl', { alpha: false, antialias: true }) : null;

  let activeTint = TINT_PRESETS.natural.rgb;
  let gMouseX = 0.5, gMouseY = 0.5;
  let currentRoute = STANDALONE_SLUG ? 'project' : 'home';
  let currentSlug = STANDALONE_SLUG;

  const windowStates = {};
  const shaderSlugsToLoad = STANDALONE_SLUG
    ? (SHADER_MAP[STANDALONE_SLUG] && !PROJECTS[STANDALONE_SLUG].videoUrl ? [STANDALONE_SLUG] : [])
    : Object.keys(SHADER_MAP);

  shaderSlugsToLoad.forEach(slug => {
    windowStates[slug] = {
      el: document.querySelector(`.aperture-frame[data-window="${slug}"]`),
      hover: 0, targetHover: 0, reveal: 0, targetReveal: 0,
      dragging: false, mouseX: 0.5, mouseY: 0.5, dragX: 0.5, dragY: 0.5,
      program: null, locs: {}, texFinal: null, imgRes: [1024, 576], ready: false, failed: false
    };
  });

  function compileProgram(glCtx, fragSrc) {
    const vs = glCtx.createShader(glCtx.VERTEX_SHADER);
    glCtx.shaderSource(vs, VERT); glCtx.compileShader(vs);
    const fs = glCtx.createShader(glCtx.FRAGMENT_SHADER);
    glCtx.shaderSource(fs, fragSrc); glCtx.compileShader(fs);
    if (!glCtx.getShaderParameter(fs, glCtx.COMPILE_STATUS)) { console.error(glCtx.getShaderInfoLog(fs)); return null; }
    const prog = glCtx.createProgram();
    glCtx.attachShader(prog, vs); glCtx.attachShader(prog, fs); glCtx.linkProgram(prog);
    glCtx.deleteShader(vs); glCtx.deleteShader(fs);
    return prog;
  }

  function loadTexture(glCtx, src, onDim, onFail) {
    const tex = glCtx.createTexture();
    glCtx.bindTexture(glCtx.TEXTURE_2D, tex);
    glCtx.texImage2D(glCtx.TEXTURE_2D, 0, glCtx.RGBA, 1, 1, 0, glCtx.RGBA, glCtx.UNSIGNED_BYTE, new Uint8Array([220, 224, 232, 255]));
    const fail = () => {
      document.body.classList.add('no-webgl');
      if (onFail) onFail();
    };
    const img = new Image();
    if (/^https?:\/\//i.test(src) && !src.startsWith(location.origin)) img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        glCtx.bindTexture(glCtx.TEXTURE_2D, tex);
        glCtx.pixelStorei(glCtx.UNPACK_FLIP_Y_WEBGL, false);
        glCtx.texParameteri(glCtx.TEXTURE_2D, glCtx.TEXTURE_WRAP_S, glCtx.CLAMP_TO_EDGE);
        glCtx.texParameteri(glCtx.TEXTURE_2D, glCtx.TEXTURE_WRAP_T, glCtx.CLAMP_TO_EDGE);
        glCtx.texParameteri(glCtx.TEXTURE_2D, glCtx.TEXTURE_MIN_FILTER, glCtx.LINEAR);
        glCtx.texParameteri(glCtx.TEXTURE_2D, glCtx.TEXTURE_MAG_FILTER, glCtx.LINEAR);
        glCtx.texImage2D(glCtx.TEXTURE_2D, 0, glCtx.RGBA, glCtx.RGBA, glCtx.UNSIGNED_BYTE, img);
        if (onDim) onDim(img.naturalWidth, img.naturalHeight);
      } catch (err) {
        fail();
      }
    };
    img.onerror = fail;
    img.src = src;
    return tex;
  }

  let quadBuf = null, ambientProg = null, ambientLocs = {};
  let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  let projStageState = null;

  function resizeCanvas() {
    if (!gl) return;
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = Math.max(1, Math.round(window.innerWidth * dpr));
    const h = Math.max(1, Math.round(window.innerHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
  }

  if (gl) {
    quadBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, -1,1, 1,-1, 1,1]), gl.STATIC_DRAW);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    ambientProg = compileProgram(gl, FRAG_AMBIENT);
    if (ambientProg) ['u_res','u_time','u_gmouse'].forEach(u => ambientLocs[u] = gl.getUniformLocation(ambientProg, u));

    shaderSlugsToLoad.forEach(slug => {
      const st = windowStates[slug];
      st.program = compileProgram(gl, SHADER_MAP[slug]);
      if (!st.program) return;
      ['u_res','u_imgRes','u_time','u_mouse','u_reveal','u_dragX','u_dragY','u_hover','u_tint','u_texFinal'].forEach(u => {
        st.locs[u] = gl.getUniformLocation(st.program, u);
      });
      const imgSrc = PROJECTS[slug].windowImg || PROJECTS[slug].finalImg;
      if (!imgSrc) {
        st.texFinal = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, st.texFinal);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([18, 26, 40, 255]));
        st.imgRes = [1600, 900];
        st.ready = true;
        if (st.el) st.el.classList.add('gl-ready');
        if (projStageState && projStageState.slug === slug) {
          projStageState.imgRes = [1600, 900];
          projStageState.ready = true;
          if (projStageState.el) projStageState.el.classList.add('gl-ready');
        }
      } else {
        st.texFinal = loadTexture(gl, asset(imgSrc), (w, h) => {
          st.imgRes = [w, h];
          st.ready = true;
          if (st.el) st.el.classList.add('gl-ready');
          if (projStageState && projStageState.slug === slug) {
            projStageState.imgRes = [w, h];
            projStageState.ready = true;
            if (projStageState.el) projStageState.el.classList.add('gl-ready');
          }
        }, () => {
          st.failed = true;
          if (projStageState && projStageState.slug === slug) projStageState.failed = true;
        });
      }
    });

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });
  } else {
    document.body.classList.add('no-webgl');
  }

  /* ==================== CURSOR & HOVER-REVEAL HOME WINDOWS ==================== */
  const cursorRing = document.getElementById('cursor-ring');
  window.addEventListener('pointermove', (e) => {
    gMouseX = e.clientX / Math.max(window.innerWidth, 1);
    gMouseY = 1.0 - (e.clientY / Math.max(window.innerHeight, 1));
    if (cursorRing) {
      cursorRing.classList.add('visible');
      cursorRing.style.left = e.clientX + 'px';
      cursorRing.style.top = e.clientY + 'px';
    }
  }, { passive: true });

  // Each listed work chooses a specific destination for each filter. Related chapters
  // can still be marked in Contents without taking priority over the chosen example.
  const listed = new Map(STAGE_WORKS.map(item => [item.slug, item]));
  function goToProject(slug, focus) {
    if (!listed.has(slug)) return;
    haltMedia();
    const q = Object.hasOwn(listed.get(slug).focus, focus) ? `?focus=${encodeURIComponent(focus)}` : '';
    window.location.href = (STANDALONE_SLUG ? '' : 'projects/') + `${slug}.html${q}`;
  }
  const FOCUS = new URLSearchParams(window.location.search).get('focus');
  let cancelLanding = () => {};
  let stopTrackingContents = () => {};

  function landOnExample(section, detail) {
    // A lazy image, video or font above the selected chapter may change its position.
    // Stop aligning immediately when the reader takes over.
    const controller = new AbortController();
    const align = () => {
      if (controller.signal.aborted || !section.isConnected) return;
      const top = Math.ceil(document.querySelector('.topbar')?.getBoundingClientRect().bottom || 0) + 16;
      const target = detail && detail.getBoundingClientRect().top - section.getBoundingClientRect().top > innerHeight * .48
        ? detail : section;
      const delta = target.getBoundingClientRect().top - top;
      if (Math.abs(delta) > 1) window.scrollBy({top: delta, behavior: 'instant'});
    };
    const resize = new ResizeObserver(align);
    const stop = () => {
      controller.abort();
      resize.disconnect();
      clearTimeout(timer);
    };
    const timer = setTimeout(stop, 8000);
    cancelLanding = stop;
    for (const event of ['wheel', 'touchstart', 'pointerdown', 'keydown']) {
      window.addEventListener(event, stop, {passive: true, signal: controller.signal});
    }
    for (const event of ['load', 'loadedmetadata']) {
      document.addEventListener(event, align, {capture: true, signal: controller.signal});
    }
    resize.observe(document.getElementById('project-container'));
    requestAnimationFrame(align);
    document.fonts?.ready.then(align);
  }

  Object.keys(windowStates).forEach(slug => {
    const st = windowStates[slug];
    const el = st.el;
    if (!el) return;
    /* Hover reveals, click opens: no drag, so the two never compete. */
    const updatePtr = (e) => {
      const r = el.getBoundingClientRect();
      const x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      const y = Math.min(1, Math.max(0, 1 - (e.clientY - r.top) / r.height));
      st.mouseX = x; st.mouseY = y;
      st.dragX = x; st.dragY = y;
    };
    el.addEventListener('pointerenter', (e) => {
      updatePtr(e);
      st.targetHover = 1; st.targetReveal = 1;
    });
    el.addEventListener('pointerleave', () => {
      st.targetHover = 0; st.targetReveal = 0;
    });
    el.addEventListener('pointermove', updatePtr);
    el.addEventListener('pointercancel', () => { st.targetReveal = 0; });
    el.addEventListener('click', () => goToProject(slug));
  });

  document.querySelectorAll('.swatch-dot').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.swatch-dot').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const preset = TINT_PRESETS[btn.dataset.tint] || TINT_PRESETS.natural;
      activeTint = preset.rgb;
      const lbl = document.getElementById('swatch-label');
      if (lbl) lbl.textContent = preset.label;
    });
  });

  /* ==================== WORK ENDLESS CIRCULAR 3D RING EXHIBITION ROOM ==================== */
  let stageFilter = 'all';
  let stageItems = [];
  let stageIdx = 0;
  let stagePos = 0, stageTargetPos = 0, stageDragging = false;
  let stageDragStartX = 0, stageDragStartY = 0, stageDragStartTarget = 0, stageDownItem = null;

  function wrapIdx(i, n) {
    return n > 0 ? ((i % n) + n) % n : 0;
  }

  function circularDelta(i, pos, n) {
    if (n <= 1) return 0;
    let d = (i - pos) % n;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    return d;
  }

  function filteredWorks() {
    if (stageFilter === 'all') return STAGE_WORKS;
    return STAGE_WORKS.filter(w => Object.hasOwn(w.focus, stageFilter));
  }

  function updateStagePlacard(idx) {
    const list = stageItems.length ? stageItems : filteredWorks();
    if (!list.length) return;
    stageIdx = wrapIdx(idx, list.length);
    const item = list[stageIdx];
    const t = document.getElementById('placard-title');
    const s = document.getElementById('placard-sub');
    const c = document.getElementById('stage-counter');
    const bg = document.getElementById('stage-bg-img');
    const statusTxt = item.statusEn ? (lang === 'zh' ? (item.statusZh || item.statusEn) : item.statusEn) : '';
    if (t) t.innerHTML = statusTxt ? `${item.name} <span class="wip-badge placard-wip">${statusTxt}</span>` : item.name;
    if (s) s.textContent = `${lang === 'zh' && item.kindZh || item.kind} · ${item.year}`;
    if (c) c.textContent = `${String(stageIdx + 1).padStart(2, '0')} / ${String(list.length).padStart(2, '0')}`;
    if (bg) {
      if (item.img) {
        bg.src = asset(item.img);
        bg.style.opacity = '';
      } else {
        bg.style.opacity = '0';
      }
    }
    document.querySelectorAll('.stage-item').forEach((el, i) => el.classList.toggle('focused', i === stageIdx));
  }

  function openStageItem(item) {
    if (!item) return;
    if (item.slug && PROJECTS[item.slug]) {
      goToProject(item.slug, stageFilter);
    }
  }

  function renderStageRoom(selectedSlug) {
    const track = document.getElementById('stage-track');
    if (!track) return;
    const list = filteredWorks();
    stageItems = list;

    track.innerHTML = list.map((item, i) => {
      const st = item.statusEn ? (lang === 'zh' ? (item.statusZh || item.statusEn) : item.statusEn) : '';
      const inner = item.img
        ? `<img src="${asset(item.img)}" alt="${item.name}" draggable="false">`
        : `<div class="stage-cover-placeholder"><span class="weather-cover-kicker">UNREAL ENGINE 5.9 · CONCEPT ART INCOMING</span><span class="weather-cover-title">${item.name}</span></div>`;
      return `
      <div class="stage-item ${item.shape} ${i === 0 ? 'focused' : ''}" data-sidx="${i}">
        <div class="stage-item-frame" style="--ar:${item.shape === 'portrait' ? 0.72 : (item.shape === 'wide' ? 1.9 : 1.6)}">${st ? `<span class="stage-wip-badge">${st}</span>` : ''}${inner}</div>
      </div>`;
    }).join('');

    /* Each frame takes the proportions of its own thumbnail, so nothing is cropped whatever shape it is. */
    track.querySelectorAll('.stage-item-frame img').forEach(img => {
      const fit = () => {
        if (img.naturalWidth && img.naturalHeight) {
          img.parentElement.style.setProperty('--ar', Math.min(2.4, Math.max(0.6, img.naturalWidth / img.naturalHeight)).toFixed(4));
        }
      };
      if (img.complete) fit(); else img.addEventListener('load', fit, { once: true });
    });

    stageIdx = Math.max(0, list.findIndex(item => item.slug === selectedSlug));
    stagePos = stageTargetPos = stageIdx;
    updateStagePlacard(stageIdx);
  }

  const stageViewport = document.getElementById('stage-viewport');
  function findStageItemAtPoint(clientX, clientY, targetEl) {
    const direct = targetEl && targetEl.closest ? targetEl.closest('.stage-item') : null;
    if (direct && direct.style.pointerEvents !== 'none') return direct;
    const track = document.getElementById('stage-track');
    if (!track) return null;
    const items = Array.from(track.querySelectorAll('.stage-item')).filter(el => el.style.pointerEvents !== 'none');
    items.sort((a, b) => (Number(b.style.zIndex) || 0) - (Number(a.style.zIndex) || 0));
    for (const el of items) {
      const frame = el.querySelector('.stage-item-frame') || el;
      const r = frame.getBoundingClientRect();
      if (clientX >= r.left && clientX <= r.right && clientY >= r.top && clientY <= r.bottom) {
        return el;
      }
    }
    return null;
  }

  function stepStage(dir) {
    if (!stageItems.length) return;
    stageTargetPos = Math.round(stageTargetPos) + dir;
    updateStagePlacard(wrapIdx(Math.round(stageTargetPos), stageItems.length));
  }

  function snapNearestStage() {
    if (!stageItems.length) return;
    stageTargetPos = Math.round(stageTargetPos);
    updateStagePlacard(wrapIdx(stageTargetPos, stageItems.length));
  }

  if (stageViewport) {
    stageViewport.addEventListener('pointerdown', (e) => {
      stageDragging = true;
      stageDragStartX = e.clientX;
      stageDragStartY = e.clientY;
      stageDragStartTarget = stageTargetPos;
      stageDownItem = findStageItemAtPoint(e.clientX, e.clientY, e.target);
    });
    stageViewport.addEventListener('pointermove', (e) => {
      if (currentRoute !== 'work' || stageDragging) return;
      const over = findStageItemAtPoint(e.clientX, e.clientY, e.target);
      stageViewport.style.cursor = over ? 'var(--cur-pointer)' : 'var(--cur-drag)';
    });
    window.addEventListener('pointermove', (e) => {
      if (!stageDragging || currentRoute !== 'work') return;
      const dx = e.clientX - stageDragStartX;
      if (Math.abs(dx) > 6) {
        stageViewport.style.cursor = 'var(--cur-dragging)';
        const pxPerStep = Math.max(260, window.innerWidth * 0.32);
        stageTargetPos = stageDragStartTarget - dx / pxPerStep;
      }
    });
    window.addEventListener('pointerup', (e) => {
      if (!stageDragging) return;
      stageDragging = false;
      const dist = Math.hypot(e.clientX - stageDragStartX, e.clientY - stageDragStartY);
      const hitItem = stageDownItem || findStageItemAtPoint(e.clientX, e.clientY, e.target);
      stageDownItem = null;
      stageViewport.style.cursor = hitItem ? 'var(--cur-pointer)' : 'var(--cur-drag)';
      if (dist < 14 && hitItem && currentRoute === 'work') {
        const idx = Number(hitItem.dataset.sidx);
        if (!Number.isNaN(idx) && stageItems[idx]) {
          openStageItem(stageItems[idx]);
          return;
        }
      }
      snapNearestStage();
    });

    let wheelTimer = null;
    stageViewport.addEventListener('wheel', (e) => {
      if (currentRoute !== 'work') return;
      e.preventDefault();
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      stageTargetPos += delta / 300;
      clearTimeout(wheelTimer);
      wheelTimer = setTimeout(snapNearestStage, 140);
    }, { passive: false });

    window.addEventListener('keydown', (e) => {
      if (currentRoute !== 'work') return;
      if (e.key === 'ArrowLeft') { e.preventDefault(); stepStage(-1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); stepStage(1); }
    });

    const prevBtn = document.getElementById('stage-prev');
    const nextBtn = document.getElementById('stage-next');
    const openBtn = document.getElementById('stage-open');
    const pTitle = document.getElementById('placard-title');
    if (prevBtn) prevBtn.addEventListener('click', () => stepStage(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => stepStage(1));
    if (openBtn) openBtn.addEventListener('click', () => openStageItem(stageItems[stageIdx]));
    if (pTitle) pTitle.addEventListener('click', () => openStageItem(stageItems[stageIdx]));

    document.querySelectorAll('.stage-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.stage-filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        stageFilter = btn.dataset.cat;
        history.replaceState(null, '', stageFilter === 'all' ? '#work' : '#work?focus=' + stageFilter);
        renderStageRoom();
      });
    });
  }

  /* ==================== MAIN RENDER LOOP ==================== */
  let smoothPtrX = 0.5, smoothPtrY = 0.5;

  function renderLoop(now) {
    requestAnimationFrame(renderLoop);
    if (document.hidden) return;

    smoothPtrX += (gMouseX - smoothPtrX) * 0.06;
    smoothPtrY += (gMouseY - smoothPtrY) * 0.06;

    if (currentRoute === 'work') {
      stagePos += (stageTargetPos - stagePos) * 0.11;
      const track = document.getElementById('stage-track');
      const n = stageItems.length;
      if (track && n > 0) {
        const liveIdx = wrapIdx(Math.round(stagePos), n);
        if (liveIdx !== stageIdx) updateStagePlacard(liveIdx);
        const arcStepPx = Math.min(window.innerWidth * 0.56, 760);
        const stepAngle = n >= 7 ? (Math.PI * 2) / n : Math.min(0.64, (Math.PI * 2) / Math.max(n, 5));
        const radiusX = Math.max(window.innerWidth * 0.86, arcStepPx / Math.max(Math.sin(stepAngle), 0.22));
        const radiusZ = Math.min(radiusX * 0.42, 740);
        const items = track.children;
        for (let i = 0; i < items.length; i++) {
          const el = items[i];
          const d = circularDelta(i, stagePos, n);
          const angle = d * stepAngle;
          const cosA = Math.cos(angle);
          const sinA = Math.sin(angle);
          const x = sinA * radiusX;
          const z = (cosA - 1) * radiusZ + 45;
          const yArc = (1 - cosA) * 34 + Math.sin(i * 1.4) * 8;
          const rotY = -(angle * 180 / Math.PI) * 0.68;
          const distNorm = Math.min(1, Math.abs(d) / 2.2);
          const scale = 1.0 - distNorm * 0.26;
          const frontVis = Math.max(0, Math.min(1, 1 - (Math.abs(d) - 1.15) / 1.05));
          const ptrTiltX = Math.abs(d) < 0.3 ? (smoothPtrY - 0.5) * 5 : 0;
          const ptrTiltY = Math.abs(d) < 0.3 ? (smoothPtrX - 0.5) * 6 : 0;
          el.style.transform = `translate3d(-50%, -50%, 0) translate3d(${x.toFixed(1)}px, ${yArc.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${(rotY + ptrTiltY).toFixed(2)}deg) rotateX(${ptrTiltX.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
          el.style.opacity = frontVis.toFixed(3);
          el.style.zIndex = String(Math.round((cosA + 1) * 100));
          el.style.pointerEvents = frontVis > 0.25 ? 'auto' : 'none';
        }
      }
    }

    if (!gl) return;
    const t = reducedMotion ? 1.5 : now * 0.001;

    gl.disable(gl.SCISSOR_TEST);
    gl.viewport(0, 0, canvas.width, canvas.height);
    if (ambientProg) {
      gl.useProgram(ambientProg);
      const posLoc = gl.getAttribLocation(ambientProg, 'a_pos');
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
      gl.enableVertexAttribArray(posLoc);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);
      gl.uniform2f(ambientLocs.u_res, canvas.width, canvas.height);
      gl.uniform1f(ambientLocs.u_time, t);
      gl.uniform2f(ambientLocs.u_gmouse, gMouseX, gMouseY);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }

    const vh = window.innerHeight;
    gl.enable(gl.SCISSOR_TEST);

    const drawWindow = (st, slug) => {
      if (!st || !st.el || !st.program || !st.ready || st.failed) return;
      st.hover += (st.targetHover - st.hover) * 0.1;
      st.reveal += (st.targetReveal - st.reveal) * 0.11;
      const r = st.el.getBoundingClientRect();
      if (r.bottom < -40 || r.top > vh + 40 || r.width < 2 || r.height < 2) return;

      const x = Math.round(r.left * dpr);
      const y = Math.round((vh - r.bottom) * dpr);
      const w = Math.round(r.width * dpr);
      const h = Math.round(r.height * dpr);

      gl.viewport(x, y, w, h);
      gl.scissor(x, y, w, h);
      gl.useProgram(st.program);

      const posLoc = gl.getAttribLocation(st.program, 'a_pos');
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
      gl.enableVertexAttribArray(posLoc);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, st.texFinal);
      gl.uniform1i(st.locs.u_texFinal, 0);
      gl.uniform2f(st.locs.u_res, w, h);
      gl.uniform2f(st.locs.u_imgRes, st.imgRes[0], st.imgRes[1]);
      gl.uniform1f(st.locs.u_time, t);
      gl.uniform2f(st.locs.u_mouse, st.mouseX, st.mouseY);
      gl.uniform1f(st.locs.u_reveal, st.reveal);
      gl.uniform1f(st.locs.u_dragX, st.dragX);
      gl.uniform1f(st.locs.u_dragY, st.dragY);
      gl.uniform1f(st.locs.u_hover, st.hover);
      gl.uniform3fv(st.locs.u_tint, window.EXHIBITION_DATA.projectShader ? activeTint : [1.0, 1.0, 1.0]);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    if (currentRoute === 'home') {
      Object.keys(SHADER_MAP).forEach(slug => drawWindow(windowStates[slug], slug));
    } else if (currentRoute === 'project' && projStageState) {
      drawWindow(projStageState, projStageState.slug);
    }
  }
  requestAnimationFrame(renderLoop);

  /* ==================== AUDIO & VIEWS ==================== */
  let activeAudio = null;
  function stopActiveAudio() {
    if (window.NiceShift && typeof window.NiceShift.stop === 'function') window.NiceShift.stop();
    if (!activeAudio) return;
    activeAudio.audio.pause();
    activeAudio.audio.currentTime = 0;
    if (activeAudio.reset) activeAudio.reset();
    activeAudio = null;
  }

  /* Stop every video, embed and sound on the page. Called before any navigation and when the page is hidden,
     so a film or score never keeps playing after the visitor leaves the project. */
  function haltMedia() {
    stopActiveAudio();
    document.querySelectorAll('video, audio').forEach(m => { try { m.pause(); } catch (e) {} });
    document.querySelectorAll('iframe').forEach(f => {
      try { f.contentWindow.postMessage('{"event":"command","func":"pauseVideo","args":""}', '*'); } catch (e) {}
      f.dataset.haltedSrc = f.getAttribute('src') || '';
      f.setAttribute('src', 'about:blank');
    });
  }
  window.addEventListener('pagehide', haltMedia);
  window.addEventListener('pageshow', (e) => {            // restored from the back/forward cache: bring the embeds back, paused
    if (!e.persisted) return;
    document.querySelectorAll('iframe[data-halted-src]').forEach(f => { if (f.dataset.haltedSrc) f.setAttribute('src', f.dataset.haltedSrc); f.removeAttribute('data-halted-src'); });
  });

  function showView(route, slug = null, pushHash = true) {
    if (document.body.dataset.page === 'shaders') {
      if (route === 'home') window.location.href = 'index.html';
      else if (route === 'work') window.location.href = 'index.html#work';
      else if (route === 'about') window.location.href = 'index.html#about';
      else if (route === 'resume') window.location.href = 'index.html#resume';
      else if (route === 'project' && slug) window.location.href = `projects/${slug}.html`;
      return;
    }
    if (STANDALONE_SLUG) {
      haltMedia();
      if (route === 'home') window.location.href = '../index.html';
      else if (route === 'work') {
        const fromFilter = Object.hasOwn(listed.get(STANDALONE_SLUG)?.focus || {}, FOCUS);
        const state = fromFilter ? '?' + new URLSearchParams({focus: FOCUS, project: STANDALONE_SLUG}) : '';
        window.location.href = '../index.html#work' + state;
      }
      else if (route === 'about') window.location.href = '../index.html#about';
      else if (route === 'resume') window.location.href = '../index.html#resume';
      else if (route === 'project' && slug) window.location.href = `${slug}.html`;
      return;
    }

    stopActiveAudio();
    currentRoute = route;
    currentSlug = slug;
    projStageState = null;
    if (cursorRing) cursorRing.classList.remove('drag-mode');
    document.body.classList.toggle('work-lock', route === 'work');
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.route === route));

    if (route === 'home') {
      document.getElementById('view-home').classList.add('active');
      if (pushHash) history.replaceState(null, '', '#/');
    } else if (route === 'work') {
      document.getElementById('view-work').classList.add('active');
      if (pushHash) history.replaceState(null, '', '#work');
      const params = new URLSearchParams(location.hash.split('?')[1]);
      const requested = params.get('focus');
      stageFilter = STAGE_WORKS.some(w => Object.hasOwn(w.focus, requested)) ? requested : 'all';
      document.querySelectorAll('.stage-filter-btn').forEach(b => b.classList.toggle('active', b.dataset.cat === stageFilter));
      renderStageRoom(params.get('project'));
    } else if (route === 'project' && slug && PROJECTS[slug]) {
      goToProject(slug);
      return;
    } else if (route === 'about') {
      document.getElementById('view-about').classList.add('active');
      if (pushHash) history.replaceState(null, '', '#/about');
    } else if (route === 'resume') {
      document.getElementById('view-resume').classList.add('active');
      if (pushHash) history.replaceState(null, '', '#/resume');
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function routeFromHash() {
    if (document.body.dataset.page === 'shaders') return;
    if (STANDALONE_SLUG) {
      renderProject(STANDALONE_SLUG);
      return;
    }
    const h = (location.hash || '#/').replace(/^#\/?/, '');
    if (!h) return showView('home', null, false);
    if (h === 'work' || h.startsWith('work?')) return showView('work', null, false);
    if (h === 'about') return showView('about', null, false);
    if (h === 'resume') return showView('resume', null, false);
    if (h.startsWith('work/')) {
      const slug = h.slice(5);
      if (PROJECTS[slug]) { goToProject(slug); return; }
    }
    showView('home', null, false);
  }
  window.addEventListener('hashchange', routeFromHash);

  /* Full-Viewport Museum Lightbox */
  const modal = document.getElementById('archive-modal');
  if (modal) {
    const mc = document.getElementById('modal-close');
    if (mc) mc.addEventListener('click', () => modal.classList.remove('open'));
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('open'); });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) modal.classList.remove('open');
    });
  }

  function openLightbox(title, caption, imgSrc) {
    if (!modal) return;
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-meta').textContent = caption || '';
    const mImg = document.getElementById('modal-img');
    mImg.src = imgSrc;
    document.getElementById('modal-desc').textContent = '';
    modal.classList.add('open');
  }

  /* ==================== PROJECT MONOGRAPH RENDERER ==================== */
  function renderProject(slug) {
    stopActiveAudio();
    const p = PROJECTS[slug];
    const container = document.getElementById('project-container');
    if (!p || !container) return;

    cancelLanding();
    stopTrackingContents();
    const slugs = Object.keys(PROJECTS).filter(id => listed.has(id));
    const nextSlug = slugs[(slugs.indexOf(slug) + 1) % slugs.length];
    const nextProj = PROJECTS[nextSlug];

    const resolvedVideoUrl = p.videoUrl || (p.videoId && PROJECTS.theFeeding && PROJECTS.theFeeding.videoUrl ? PROJECTS.theFeeding.videoUrl.replace('_LaT0FU4JkQ', p.videoId) : '');
    const hasVideo = Boolean(resolvedVideoUrl);
    const hasShader = Boolean(SHADER_MAP[slug]);
    const idea = lang === 'zh' ? p.visionZh : p.visionEn;
    const role = lang === 'zh' ? p.roleZh : p.roleEn;
    const destinations = listed.get(slug)?.focus || {};
    const focusCat = Object.hasOwn(destinations, FOCUS) ? FOCUS : null;
    const backTarget = hasShader && !focusCat ? 'home' : 'work';
    const backLbl = lang === 'zh'
      ? (backTarget === 'home' ? '← 返回精选' : '← 返回更多作品')
      : (backTarget === 'home' ? '← Back to highlights' : '← Back to more works');
    const ideaLbl = lang === 'zh' ? '体验目标与创作意图' : 'The Vision';
    const instLbl = lang === 'zh' ? '媒介与管线' : 'Instruments';
    const nextLbl = lang === 'zh' ? `下一件作品：${nextProj.title} →` : `Next piece: ${nextProj.title} →`;

    /* Hero Stage: If a project has capture/video, show capture directly (NO optional shader-pass switcher).
       Audio-verified videos get full controls; silent captures play cleanly as seamless GIF-style loops. */
    let heroStageHtml = '';
    if (hasVideo) {
      let videoInner = '';
      if (p.videoType === 'youtube') {
        videoInner = `<iframe src="${resolvedVideoUrl}" title="${p.title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
      } else if (p.videoType === 'mp4') {
        if (p.videoHasAudio === false) {
          videoInner = `<video src="${asset(p.videoUrl)}" ${p.videoPoster ? `poster="${asset(p.videoPoster)}"` : ''} autoplay muted loop playsinline preload="metadata"></video>`;
        } else {
          videoInner = `<video src="${asset(p.videoUrl)}" ${p.videoPoster ? `poster="${asset(p.videoPoster)}"` : ''} controls playsinline preload="metadata"></video>`;
        }
      }
      heroStageHtml = `<div class="proj-video-stage" id="proj-video-stage">${videoInner}</div>`;
    } else if (hasShader && !p.heroStillOnly) {
      heroStageHtml = `
        <div class="proj-shader-stage" id="proj-shader-stage">
          <img class="aperture-fallback" src="${asset(p.windowImg || p.finalImg)}" alt="${p.title}">
          <span class="split-label l">Final</span>
          <span class="split-label r">${p.passLabel || 'Shader Pass'}</span>
        </div>
      `;
    } else {
      heroStageHtml = `
        <div class="proj-hero-still">
          <img src="${asset(p.finalImg)}" alt="${p.title}">
        </div>
      `;
    }

    const actionRole = role.split(' · ').join('<span class="role-break"> · </span>');
    const projectActions = (p.externalLinks || []).map(link => `
      <a class="proj-build" href="${link.url}" target="_blank" rel="noopener noreferrer">
        ${lang === 'zh' ? link.labelZh : link.labelEn} <span aria-hidden="true">↗</span>
      </a>`).join('');

    let audioHtml = '';
    if (p.audioShowcase) {
      const tracks = p.audioShowcase.tracks || [];
      const sfx = p.audioShowcase.sfx || [];
      audioHtml = `
        <div class="monograph-section-head">
          <h2 class="monograph-section-title">${lang === 'zh' ? p.audioShowcase.tocZh : p.audioShowcase.tocEn}</h2>
          <span class="monograph-section-kicker">${lang === 'zh' ? `${tracks.length} 首配乐 · ${sfx.length} 组音效 · 点击即时播放` : `${tracks.length} Tracks · ${sfx.length} SFX · Click to Listen`}</span>
        </div>
        <div class="audio-showcase">
          <div class="audio-tracks">
            ${tracks.map((tr, i) => `
              <div class="audio-track-row" data-track-idx="${i}">
                <button class="audio-play-btn" type="button" data-audio-src="${asset(tr.src)}" aria-label="Play ${tr.title}">▶</button>
                <div class="audio-track-meta">
                  <b>${tr.title}</b>
                  <span>${lang === 'zh' ? tr.subZh : tr.subEn}</span>
                </div>
                <div class="audio-bar-wrap"><div class="audio-bar-fill"></div></div>
                <span class="audio-time">0:00</span>
              </div>
            `).join('')}
          </div>
          ${sfx.length ? `
            <div class="sfx-head">${lang === 'zh' ? '战斗与界面音效采样 (SFX)' : 'Combat & UI Sound Effects (SFX)'}</div>
            <div class="sfx-grid">
              ${sfx.map(s => `
                <button class="sfx-chip" type="button" data-sfx-src="${asset(s.src)}">♪ ${lang === 'zh' ? s.labelZh : s.labelEn}</button>
              `).join('')}
            </div>
          ` : ''}
        </div>
      `;
    }

    /* Interactive Layer / Specimen Inspector – side video is a clean silent GIF-style loop */
    let layerHtml = '';
    if (p.layerInspector && p.layerInspector.items && p.layerInspector.items.length) {
      const li = p.layerInspector;
      const it0 = li.items[0];
      const hasSideVid = Boolean(li.video && li.video.src);
      layerHtml = `
        <div class="monograph-section-head">
          <h2 class="monograph-section-title">${lang === 'zh' ? li.titleZh : li.titleEn}</h2>
          <span class="monograph-section-kicker">${lang === 'zh' ? li.kickerZh : li.kickerEn}</span>
        </div>
        <div class="layer-inspector" id="layer-inspector">
          <div class="mat-tabs">
            ${li.items.map((it, idx) => `
              <button class="mat-tab ${idx === 0 ? 'active' : ''}" data-layer-idx="${idx}" type="button">
                ${lang === 'zh' ? it.tabZh : it.tabEn}
              </button>
            `).join('')}
          </div>
          <div class="layer-stage-grid ${hasSideVid ? '' : 'single'}">
            <div class="layer-main-img-wrap" id="layer-zoom-trigger">
              <img id="layer-main-img" src="${asset(it0.img)}" alt="${lang === 'zh' ? it0.titleZh : it0.titleEn}">
            </div>
            ${hasSideVid ? `
              <figure class="layer-side-video">
                <video src="${asset(li.video.src)}" ${li.video.poster ? `poster="${asset(li.video.poster)}"` : ''} autoplay muted loop playsinline></video>
                <figcaption>${lang === 'zh' ? '实机循环参考 (Real-Time Loop)' : 'Real-Time Composite Loop'}</figcaption>
              </figure>
            ` : ''}
          </div>
          <div class="mat-detail-box" style="margin-top:20px;">
            <div>
              <div class="mat-detail-title" id="layer-d-title">${lang === 'zh' ? it0.titleZh : it0.titleEn}</div>
              <p class="mat-detail-note" id="layer-d-note">${lang === 'zh' ? it0.noteZh : it0.noteEn}</p>
            </div>
            <div class="mat-detail-shader" id="layer-d-tech">${it0.tech}</div>
          </div>
        </div>
      `;
    }

    let matShelfHtml = '';
    if (p.materialShelf) {
      const famKeys = Object.keys(p.materialShelf.families);
      const firstKey = famKeys[0];
      const f0 = p.materialShelf.families[firstKey];
      matShelfHtml = `
        <div class="monograph-section-head">
          <h2 class="monograph-section-title">${lang === 'zh' ? p.materialShelf.tocZh : p.materialShelf.tocEn}</h2>
          <span class="monograph-section-kicker">${lang === 'zh' ? '5 大母材质族 · 点击切换着色逻辑' : '5 Master Families · Select to Inspect Shader'}</span>
        </div>
        <div class="material-shelf">
          <div class="mat-tabs" id="mat-tabs">
            ${famKeys.map((k, idx) => `
              <button class="mat-tab ${idx === 0 ? 'active' : ''}" data-matfam="${k}" type="button">
                ${lang === 'zh' ? p.materialShelf.families[k].tabZh : p.materialShelf.families[k].tabEn}
              </button>
            `).join('')}
          </div>
          <div class="mat-spheres" id="mat-spheres">
            ${p.materialShelf.spheres.map(sp => `
              <div class="mat-sphere ${sp.fam === firstKey ? 'highlighted' : 'dimmed'}" data-matfam="${sp.fam}">
                <img src="${asset(sp.img)}" alt="${sp.label}" loading="lazy">
                <span>${sp.label}</span>
              </div>
            `).join('')}
          </div>
          <div class="mat-detail-box">
            <div>
              <div class="mat-detail-title" id="mat-d-title">${lang === 'zh' ? f0.titleZh : f0.titleEn}</div>
              <p class="mat-detail-note" id="mat-d-note">${lang === 'zh' ? f0.noteZh : f0.noteEn}</p>
            </div>
            <div class="mat-detail-shader" id="mat-d-shader">${f0.shader}</div>
          </div>
        </div>
      `;
    }

    const mediaStyle = (item) => {
      const s = [item.pos && `object-position:${item.pos}`, item.ratio && `aspect-ratio:${item.ratio}`].filter(Boolean).join(';');
      return s ? ` style="${s}"` : '';
    };

    /* Interactive Storyboard Flipbook (e.g., SIAMBU 8-page / 56-panel pencil boards) */
    let storyboardHtml = '';
    if (p.storyboardDeck && p.storyboardDeck.pages && p.storyboardDeck.pages.length) {
      const sb = p.storyboardDeck;
      const p0 = sb.pages[0];
      storyboardHtml = `
        <section class="proj-anchor" id="sec-storyboard">
          <div class="monograph-section-head">
            <h2 class="monograph-section-title">${lang === 'zh' ? sb.titleZh : sb.titleEn}</h2>
            <span class="monograph-section-kicker">${lang === 'zh' ? sb.kickerZh : sb.kickerEn}</span>
          </div>
          <div class="storyboard-deck" id="storyboard-deck">
            <div class="sb-head">
              <div class="sb-title" id="sb-page-title">${lang === 'zh' ? p0.labelZh : p0.labelEn}</div>
              <div class="sb-controls">
                <button class="stage-btn" id="sb-prev" type="button" aria-label="Previous page">←</button>
                <span class="stage-counter" id="sb-counter">01 / ${String(sb.pages.length).padStart(2, '0')}</span>
                <button class="stage-btn" id="sb-next" type="button" aria-label="Next page">→</button>
              </div>
            </div>
            <div class="sb-stage" id="sb-stage-zoom" title="${lang === 'zh' ? '点击全屏查看分镜' : 'Click to enlarge storyboard'}">
              <img id="sb-main-img" src="${asset(p0.src)}" alt="${lang === 'zh' ? p0.labelZh : p0.labelEn}">
            </div>
            <div class="sb-cap" id="sb-cap">${lang === 'zh' ? p0.noteZh : p0.noteEn}</div>
            <div class="sb-thumbs" id="sb-thumbs">
              ${sb.pages.map((pg, idx) => `
                <button class="sb-thumb ${idx === 0 ? 'active' : ''}" data-sb-idx="${idx}" type="button" aria-label="${pg.labelEn}">
                  <img src="${asset(pg.src)}" alt="${pg.labelEn}" loading="lazy">
                </button>
              `).join('')}
            </div>
          </div>
        </section>
      `;
    }

    /* Bespoke Craft Studies – tailored per-section layout grammar (wide-3, wide-2, wide-1, compare, split, split-rev) */
    const renderMediaItem = (item, st) => {
      const spanCls = (item.span === 2 ? ' is-span-2' : '') + (item.compact ? ' is-compact' : '')
        + (focusCat && item.focusFor === focusCat ? ' is-focus-example' : '');
      if (item.type === 'video') {
        const cap = lang === 'zh' ? (item.capZh || '') : (item.capEn || '');
        return `<div class="study-media${spanCls}"><video src="${asset(item.src)}" ${item.poster ? `poster="${asset(item.poster)}"` : ''}${mediaStyle(item)} autoplay muted loop playsinline></video>${cap ? `<div class="study-media-cap">${cap}</div>` : ''}</div>`;
      }
      const cap = lang === 'zh' ? (item.capZh || st.titleZh) : (item.capEn || st.titleEn);
      return `<div class="study-media${spanCls} ${item.fit === 'contain' ? 'is-contain' : ''}" data-zoom-img="${asset(item.src)}" data-zoom-cap="${cap.replace(/"/g, '&quot;')}" style="cursor:var(--cur-zoom);"><img src="${asset(item.src)}" alt="${cap.replace(/"/g, '&quot;')}" loading="lazy"${mediaStyle(item)}>${item.capEn || item.capZh ? `<div class="study-media-cap">${cap}</div>` : ''}</div>`;
    };

    /* Section markup by id, so projects with parts can place sections in reading order while ids stay put */
    const blocks = {};
    const studyBlocks = (p.studies || []).map((st, idx) => {
      const mediaHtml = st.media.map(item => renderMediaItem(item, st)).join('');
      const layout = st.layout || (idx % 2 === 1 ? 'split-rev' : 'split');
      const secId = `sec-study-${idx}`;
      const kicker = lang === 'zh' ? st.kickerZh : st.kickerEn;
      const title = lang === 'zh' ? st.titleZh : st.titleEn;
      const art = lang === 'zh' ? st.artZh : st.artEn;
      const mech = lang === 'zh' ? st.mechZh : st.mechEn;

      if (layout === 'wide-3' || layout === 'wide-2' || layout === 'wide-1' || layout === 'compare') {
        const galCls = layout === 'wide-3' ? 'study-gallery-3'
          : layout === 'wide-2' ? 'study-gallery-2'
          : layout === 'compare' ? 'study-gallery-compare'
          : 'study-gallery-1';
        return `
          <section class="study-block proj-anchor" id="${secId}">
            <div class="study-wide-head">
              <div>
                ${kicker ? `<div class="study-kicker">${kicker}</div>` : ''}
                <h3 class="study-title">${title}</h3>
              </div>
              <div>
                <p class="study-art">${art}</p>
                <div class="study-mech">${mech}</div>
              </div>
            </div>
            <div class="${galCls}">${mediaHtml}</div>
          </section>
        `;
      }

      const wrapClass = st.media.length >= 4 ? 'study-media-pair is-quad' : (st.media.length > 1 ? 'study-media-pair' : '');
      const revCls = layout === 'split-rev' ? 'reverse' : '';
      return `
        <section class="study-block proj-anchor" id="${secId}">
          <div class="study-row ${revCls}">
            <div class="${wrapClass}">${mediaHtml}</div>
            <div class="study-text">
              ${kicker ? `<div class="study-kicker">${kicker}</div>` : ''}
              <h3 class="study-title">${title}</h3>
              <p class="study-art">${art}</p>
              <div class="study-mech">${mech}</div>
            </div>
          </div>
        </section>
      `;
    });

    const studiesHtml = (studyBlocks.length && !p.parts) ? `
      <div class="monograph-section-head">
        <h2 class="monograph-section-title">${lang === 'zh' ? (p.studiesHeadZh || '创作过程与工艺拆解') : (p.studiesHeadEn || 'Process & Craft Studies')}</h2>
        <span class="monograph-section-kicker">${lang === 'zh' ? '点击任意图片全屏检视' : 'Click Any Image to Enlarge'}</span>
      </div>
      <div class="monograph-studies" style="margin-top:28px;">
        ${studyBlocks.join('')}
      </div>
    ` : '';

    const moduleHtml = p.module ? `<section class="proj-anchor" id="sec-module"><div id="proj-module-root"></div></section>` : '';

    /* Build dynamic sticky left sidebar TOC */
    const tocItems = [{ id: 'sec-overview', label: lang === 'zh' ? '作品概览' : 'Overview' }];
    if (p.audioShowcase) tocItems.push({ id: 'sec-audio', cats: p.audioShowcase.cats, label: lang === 'zh' ? (p.audioShowcase.tocZh || '原创配乐与音效') : (p.audioShowcase.tocEn || 'Score & SFX') });
    if (p.layerInspector) tocItems.push({ id: 'sec-inspector', cats: p.layerInspector.cats, label: lang === 'zh' ? (p.layerInspector.tocZh || p.layerInspector.titleZh) : (p.layerInspector.tocEn || p.layerInspector.titleEn) });
    if (p.materialShelf) tocItems.push({ id: 'sec-materials', cats: p.materialShelf.cats, label: lang === 'zh' ? (p.materialShelf.tocZh || '16 套实时材质') : (p.materialShelf.tocEn || '16-Shader Library') });
    if (p.module) {
      const modToc = window[p.module] && typeof window[p.module].toc === 'function' ? window[p.module].toc(lang) : null;
      if (modToc && modToc.length) modToc.forEach(it => tocItems.push(it));          // one entry per track inside the module
      else tocItems.push({ id: 'sec-module', label: lang === 'zh' ? '互动控制台' : 'Interactive Lab' });
    }
    if (p.storyboardDeck) tocItems.push({ id: 'sec-storyboard', cats: p.storyboardDeck.cats, label: lang === 'zh' ? (p.storyboardDeck.tocZh || '手绘分镜') : (p.storyboardDeck.tocEn || 'Storyboards') });
    if (p.studies && p.studies.length) {
      p.studies.forEach((st, idx) => {
        tocItems.push({
          id: `sec-study-${idx}`,
          cats: st.cats,
          label: lang === 'zh' ? (st.tocZh || st.titleZh) : (st.tocEn || st.titleEn)
        });
      });
    }

    /* Projects with parts: one numbered menu entry per part, its sections nested beneath */
    const partId = i => `sec-part-${i + 1}`;
    const tocTree = !p.parts ? tocItems : [tocItems[0], ...p.parts.map((part, i) => {
      const sub = part.sections.map(id => tocItems.find(it => it.id === id)).filter(Boolean);
      return { id: partId(i), label: lang === 'zh' ? part.titleZh : part.titleEn, sub };
    })];
    const chapterIds = tocTree.flatMap(it => [it.id, ...(it.sub || []).map(s => s.id)]);

    const isRelated = it => Boolean(focusCat) && ((it.cats || []).includes(focusCat) || (it.sub || []).some(isRelated));
    const focusLabel = focusCat ? (I18N[lang]['f' + focusCat.charAt(0).toUpperCase() + focusCat.slice(1)] || focusCat) : '';
    const useToc = tocItems.length >= 2;
    container.classList.toggle('has-toc', useToc);

    const wrappedAudio = audioHtml ? `<section class="proj-anchor" id="sec-audio">${audioHtml}</section>` : '';
    const wrappedLayer = layerHtml ? `<section class="proj-anchor" id="sec-inspector">${layerHtml}</section>` : '';
    const wrappedMat = matShelfHtml ? `<section class="proj-anchor" id="sec-materials">${matShelfHtml}</section>` : '';

    if (p.parts) {
      Object.assign(blocks, { 'sec-audio': wrappedAudio, 'sec-inspector': wrappedLayer, 'sec-materials': wrappedMat, 'sec-storyboard': storyboardHtml });
      studyBlocks.forEach((html, idx) => { blocks[`sec-study-${idx}`] = html; });
    }
    const partsHtml = (p.parts || []).map((part, i) => `
      <section class="proj-part proj-anchor" id="${partId(i)}">
        <div class="proj-part-head">
          <h2 class="proj-part-title">${lang === 'zh' ? part.titleZh : part.titleEn}</h2>
          ${i === 0 ? `<span class="monograph-section-kicker">${lang === 'zh' ? '点击任意图片全屏检视' : 'Click Any Image to Enlarge'}</span>` : ''}
        </div>
        ${part.sections.map(id => blocks[id] || '').join('')}
      </section>`).join('');

    const bodyContentHtml = `
      <section class="proj-anchor" id="sec-overview">
        <div class="editorial-grid">
          <div class="ed-label">${ideaLbl}</div>
          <div class="ed-prose">${idea}</div>
        </div>
      </section>
      ${p.parts ? partsHtml : `
      ${wrappedAudio}
      ${wrappedLayer}
      ${wrappedMat}
      ${moduleHtml}
      ${storyboardHtml}
      ${studiesHtml}`}
      <div class="instruments-bar" style="margin-top:64px;">
        <span class="instruments-label">${instLbl}</span>
        <span class="instruments-list">${p.docStack}</span>
      </div>
      <div class="quiet-viewdoc-bar">
        <button class="quiet-link" id="proj-next" type="button">${nextLbl}</button>
      </div>
    `;

    const tocLink = (it, active, num) => `
              <a class="proj-toc-link ${active ? 'active' : ''} ${isRelated(it) ? 'related' : ''}" href="#${it.id}" data-toc-target="${it.id}">
                ${num ? `<span class="proj-toc-num">${num}</span>` : ''}
                <span>${it.label}</span>
              </a>`;
    const tocSidebarHtml = useToc ? `
      <aside class="proj-toc" aria-label="Section navigation">
        <div class="proj-toc-head">${lang === 'zh' ? '目录导航' : 'Contents'}</div>
        ${focusCat ? `<div class="proj-toc-focus"><span>${lang === 'zh' ? '相关章节' : 'Related to'}</span> ${focusLabel}</div>` : ''}
        <ul class="proj-toc-list">
          ${tocTree.map((it, idx) => `
            <li${it.sub ? ' class="proj-toc-part"' : ''}>
              ${tocLink(it, idx === 0, String(idx + 1).padStart(2, '0'))}
              ${it.sub ? `<ul class="proj-toc-sub">${it.sub.map(s => `<li>${tocLink(s)}</li>`).join('')}</ul>` : ''}
            </li>
          `).join('')}
        </ul>
      </aside>
    ` : '';

    const projStatus = p.statusEn ? (lang === 'zh' ? (p.statusZh || p.statusEn) : p.statusEn) : '';
    container.innerHTML = `
      <button class="back-btn" id="proj-back" type="button">${backLbl}</button>
      <div class="proj-header${projectActions ? ' has-actions' : ''}">
        <div class="proj-title-wrap">
          <h1 class="proj-title">${p.title}</h1>
          ${projStatus ? `<span class="wip-badge">${projStatus}</span>` : ''}
        </div>
        <div class="proj-meta-quiet">
          ${projectActions ? `<div class="proj-role">${actionRole}</div><div class="proj-actions">${projectActions}</div>` : `${role}<br>${lang === 'zh' && p.mediumZh || p.medium} · ${p.year}`}
        </div>
      </div>
      ${heroStageHtml}
      ${useToc ? `<div class="proj-shell">${tocSidebarHtml}<div class="proj-body-col">${bodyContentHtml}</div></div>` : bodyContentHtml}
    `;

    document.getElementById('proj-back').addEventListener('click', () => showView(backTarget));
    document.getElementById('proj-next').addEventListener('click', () => goToProject(nextSlug));

    /* Mount the project's interactive module first, so its sections exist for the Contents rail */
    if (p.module && window[p.module] && typeof window[p.module].mount === 'function') {
      window[p.module].mount(document.getElementById('proj-module-root'), lang);
    }

    if (focusCat && !location.hash) {
      const section = document.getElementById(destinations[focusCat]);
      if (section) {
        const detail = section.querySelector('.is-focus-example');
        landOnExample(section, detail);
      }
    }

    /* Sticky TOC smooth scroll + active highlight */
    const tocLinks = Array.from(container.querySelectorAll('.proj-toc-link'));
    if (tocLinks.length) {
      tocLinks.forEach(a => {
        a.addEventListener('click', (e) => {
          e.preventDefault();
          const target = document.getElementById(a.dataset.tocTarget);
          if (target) target.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth', block: 'start' });
        });
      });
      // Multiple chapters can be visible. Track the last heading past the reading
      // line rather than the order in which sections entered the viewport.
      const chapters = chapterIds.map(id => document.getElementById(id)).filter(Boolean);
      const menu = container.querySelector('.db-jump');
      let frame = 0, current;
      const markChapter = () => {
        frame = 0;
        const line = Math.max(145, innerHeight * .2);
        const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
        const active = atEnd ? chapters.at(-1) : chapters.findLast(el => el.getBoundingClientRect().top <= line) || chapters[0];
        if (!active || active === current) return;
        current = active;
        tocLinks.forEach(link => {
          const selected = link.dataset.tocTarget === current.id;
          link.classList.toggle('active', selected);
          if (selected) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
        if (menu) menu.value = current.id;
      };
      const schedule = () => { if (!frame) frame = requestAnimationFrame(markChapter); };
      const resize = new ResizeObserver(schedule);
      resize.observe(container);
      window.addEventListener('scroll', schedule, {passive: true});
      schedule();
      stopTrackingContents = () => {
        resize.disconnect();
        window.removeEventListener('scroll', schedule);
        cancelAnimationFrame(frame);
      };
    }

    /* Storyboard Flipbook wiring */
    if (p.storyboardDeck && p.storyboardDeck.pages && p.storyboardDeck.pages.length) {
      const pages = p.storyboardDeck.pages;
      let sbIdx = 0;
      const mainImg = document.getElementById('sb-main-img');
      const titleEl = document.getElementById('sb-page-title');
      const capEl = document.getElementById('sb-cap');
      const counterEl = document.getElementById('sb-counter');
      const thumbs = Array.from(container.querySelectorAll('.sb-thumb'));
      const setSbPage = (idx) => {
        sbIdx = ((idx % pages.length) + pages.length) % pages.length;
        const pg = pages[sbIdx];
        if (mainImg) { mainImg.src = asset(pg.src); mainImg.alt = lang === 'zh' ? pg.labelZh : pg.labelEn; }
        if (titleEl) titleEl.textContent = lang === 'zh' ? pg.labelZh : pg.labelEn;
        if (capEl) capEl.textContent = lang === 'zh' ? pg.noteZh : pg.noteEn;
        if (counterEl) counterEl.textContent = `${String(sbIdx + 1).padStart(2, '0')} / ${String(pages.length).padStart(2, '0')}`;
        thumbs.forEach((t, i) => t.classList.toggle('active', i === sbIdx));
      };
      const prevSb = document.getElementById('sb-prev');
      const nextSb = document.getElementById('sb-next');
      const zoomSb = document.getElementById('sb-stage-zoom');
      if (prevSb) prevSb.addEventListener('click', () => setSbPage(sbIdx - 1));
      if (nextSb) nextSb.addEventListener('click', () => setSbPage(sbIdx + 1));
      thumbs.forEach(t => t.addEventListener('click', () => setSbPage(Number(t.dataset.sbIdx))));
      if (zoomSb) {
        zoomSb.addEventListener('click', () => {
          const pg = pages[sbIdx];
          openLightbox(p.title, `${lang === 'zh' ? pg.labelZh : pg.labelEn} – ${lang === 'zh' ? pg.noteZh : pg.noteEn}`, asset(pg.src));
        });
      }
    }


    if (p.layerInspector && p.layerInspector.items) {
      const items = p.layerInspector.items;
      let curLayer = items[0];
      const imgEl = document.getElementById('layer-main-img');
      const titleEl = document.getElementById('layer-d-title');
      const noteEl = document.getElementById('layer-d-note');
      const techEl = document.getElementById('layer-d-tech');
      const zoomTrig = document.getElementById('layer-zoom-trigger');

      container.querySelectorAll('[data-layer-idx]').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.layerIdx);
          const it = items[idx];
          if (!it) return;
          curLayer = it;
          container.querySelectorAll('[data-layer-idx]').forEach(b => b.classList.toggle('active', b === btn));
          imgEl.src = asset(it.img);
          imgEl.alt = lang === 'zh' ? it.titleZh : it.titleEn;
          titleEl.textContent = lang === 'zh' ? it.titleZh : it.titleEn;
          noteEl.textContent = lang === 'zh' ? it.noteZh : it.noteEn;
          techEl.textContent = it.tech;
        });
      });
      if (zoomTrig) {
        zoomTrig.addEventListener('click', () => openLightbox(
          p.title,
          `${lang === 'zh' ? curLayer.titleZh : curLayer.titleEn} – ${lang === 'zh' ? curLayer.noteZh : curLayer.noteEn}`,
          asset(curLayer.img)
        ));
      }
    }

    if (p.audioShowcase) {
      const fmtTime = (sec) => {
        if (!isFinite(sec) || sec < 0) return '0:00';
        const m = Math.floor(sec / 60);
        const s = Math.floor(sec % 60);
        return `${m}:${String(s).padStart(2, '0')}`;
      };
      container.querySelectorAll('.audio-track-row').forEach(row => {
        const btn = row.querySelector('.audio-play-btn');
        const barWrap = row.querySelector('.audio-bar-wrap');
        const barFill = row.querySelector('.audio-bar-fill');
        const timeEl = row.querySelector('.audio-time');
        const audio = new Audio(btn.dataset.audioSrc);
        audio.preload = 'metadata';

        const resetRow = () => {
          row.classList.remove('playing');
          btn.textContent = '▶';
          barFill.style.width = '0%';
          timeEl.textContent = audio.duration ? fmtTime(audio.duration) : '0:00';
        };
        audio.addEventListener('loadedmetadata', () => {
          if (!row.classList.contains('playing')) timeEl.textContent = fmtTime(audio.duration);
        });
        audio.addEventListener('timeupdate', () => {
          if (audio.duration) {
            barFill.style.width = `${(audio.currentTime / audio.duration) * 100}%`;
            timeEl.textContent = `${fmtTime(audio.currentTime)} / ${fmtTime(audio.duration)}`;
          }
        });
        audio.addEventListener('ended', () => {
          if (activeAudio && activeAudio.audio === audio) activeAudio = null;
          resetRow();
        });
        btn.addEventListener('click', () => {
          if (activeAudio && activeAudio.audio === audio) { stopActiveAudio(); return; }
          stopActiveAudio();
          audio.currentTime = 0;
          audio.play().catch(() => {});
          row.classList.add('playing');
          btn.textContent = '❚❚';
          activeAudio = { audio, reset: resetRow };
        });
        if (barWrap) {
          barWrap.addEventListener('click', (e) => {
            if (!audio.duration) return;
            const r = barWrap.getBoundingClientRect();
            const ratio = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
            audio.currentTime = ratio * audio.duration;
            if (!activeAudio || activeAudio.audio !== audio) {
              stopActiveAudio();
              audio.play().catch(() => {});
              row.classList.add('playing');
              btn.textContent = '❚❚';
              activeAudio = { audio, reset: resetRow };
            }
          });
        }
      });

      container.querySelectorAll('.sfx-chip').forEach(chip => {
        const audio = new Audio(chip.dataset.sfxSrc);
        audio.preload = 'none';
        const resetChip = () => chip.classList.remove('playing');
        audio.addEventListener('ended', () => {
          if (activeAudio && activeAudio.audio === audio) activeAudio = null;
          resetChip();
        });
        chip.addEventListener('click', () => {
          stopActiveAudio();
          audio.currentTime = 0;
          audio.play().catch(() => {});
          chip.classList.add('playing');
          activeAudio = { audio, reset: resetChip };
        });
      });
    }

    if (p.materialShelf) {
      const setMatFam = (famKey) => {
        const fam = p.materialShelf.families[famKey];
        if (!fam) return;
        container.querySelectorAll('.mat-tab').forEach(b => b.classList.toggle('active', b.dataset.matfam === famKey));
        container.querySelectorAll('.mat-sphere').forEach(s => {
          const hit = s.dataset.matfam === famKey;
          s.classList.toggle('highlighted', hit);
          s.classList.toggle('dimmed', !hit);
        });
        document.getElementById('mat-d-title').textContent = lang === 'zh' ? fam.titleZh : fam.titleEn;
        document.getElementById('mat-d-note').textContent = lang === 'zh' ? fam.noteZh : fam.noteEn;
        document.getElementById('mat-d-shader').textContent = fam.shader;
      };
      container.querySelectorAll('.mat-tab, .mat-sphere').forEach(el => {
        el.addEventListener('click', () => setMatFam(el.dataset.matfam));
      });
    }

    container.querySelectorAll('[data-zoom-img]').forEach(card => {
      card.addEventListener('click', () => openLightbox(p.title, card.dataset.zoomCap, card.dataset.zoomImg));
    });

    if (hasShader && !hasVideo) {
      const stageEl = document.getElementById('proj-shader-stage');
      const srcSt = windowStates[slug];
      if (srcSt && stageEl) {
        if (srcSt.ready && !srcSt.failed) stageEl.classList.add('gl-ready');
        projStageState = {
          slug, el: stageEl, program: srcSt.program, locs: srcSt.locs,
          texFinal: srcSt.texFinal, imgRes: srcSt.imgRes,
          ready: srcSt.ready, failed: srcSt.failed,
          hover: 1, targetHover: 1, reveal: 1, targetReveal: 1,
          dragging: false, mouseX: 0.5, mouseY: 0.5, dragX: 0.55, dragY: 0.5
        };
        const updateP = (e) => {
          const r = stageEl.getBoundingClientRect();
          const x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
          const y = Math.min(1, Math.max(0, 1 - (e.clientY - r.top) / r.height));
          projStageState.mouseX = x; projStageState.mouseY = y;
          if (projStageState.dragging) { projStageState.dragX = x; projStageState.dragY = y; }
        };
        stageEl.addEventListener('pointerdown', (e) => { projStageState.dragging = true; stageEl.setPointerCapture(e.pointerId); updateP(e); });
        stageEl.addEventListener('pointermove', updateP);
        stageEl.addEventListener('pointerup', () => { projStageState.dragging = false; });
        stageEl.addEventListener('pointercancel', () => { projStageState.dragging = false; });
      }
    }
  }

  const navHome = document.getElementById('nav-home');
  if (navHome) navHome.addEventListener('click', () => showView('home'));
  document.querySelectorAll('.nav-btn').forEach(b => b.addEventListener('click', () => showView(b.dataset.route)));
  document.querySelectorAll('[data-open]').forEach(el => el.addEventListener('click', () => goToProject(el.dataset.open)));
  const ltBtn = document.getElementById('lang-toggle');
  if (ltBtn) {
    ltBtn.addEventListener('click', () => {
      lang = lang === 'en' ? 'zh' : 'en';
      try { localStorage.setItem('yolanda_lang', lang); } catch (e) {}
      applyI18n();
      window.dispatchEvent(new CustomEvent('yolanda-lang-change'));
    });
  }

  const topbarEl = document.querySelector('.topbar');
  if (topbarEl) {
    const syncTopbar = () => {
      const scrolled = !document.body.classList.contains('work-lock') && window.scrollY > 8;
      topbarEl.classList.toggle('scrolled', scrolled);
    };
    window.addEventListener('scroll', syncTopbar, { passive: true });
    window.addEventListener('hashchange', () => setTimeout(syncTopbar, 0));
    syncTopbar();
  }

  applyI18n();
  if (!STANDALONE_SLUG) routeFromHash();
})();
