window.EXHIBITION_DATA.PROJECTS.sdMaterialTool = {
  "slug": "sdMaterialTool",
  "title": "AI Tiling Material Generator",
  "year": "2026",
  "roleEn": "Tools & Pipeline Technical Artist · Tencent TiMi J3",
  "roleZh": "工具与管线技术美术 · 腾讯天美 J3",
  "medium": "Substance Designer Plugin · Python & ONNX",
  "passLabel": "Tangent-Space Normal Pass",
  "finalImg": "assets/img/sdMaterialTool/sd_hero.jpg",
  "studiesHeadEn": "Pipeline Architecture & In-Host Workflow",
  "studiesHeadZh": "管线架构与宿主内工作流拆解",
  "visionEn": "Most AI tools pull artists out of their software and hand back flat, un-tileable images with baked shadows. I built an in-host instrument inside Substance 3D Designer so generated surfaces stay seamless, de-lit, and physically editable inside the node graph.",
  "visionZh": "大多数 AI 工具会把美术从工作软件里拽出去，只吐回一张接缝明显、光影烘死的平图。我把生成直接做进了 Substance 3D Designer 内部，让材质从第一秒起就保持无缝、去光照、且可在节点图里继续雕刻。",
  "studies": [
    {
      "layout": "wide-1",
      "tocEn": "Workflow · Before & After",
      "tocZh": "流程 · 前后对比",
      "kickerEn": "01 · PROBLEM · WORKFLOW BEFORE & AFTER",
      "kickerZh": "01 · 问题 · 流程前后对比",
      "titleEn": "From Five Tools to One Panel",
      "titleZh": "从五个工具到一个面板",
      "artEn": "The old route to a tileable material ran through a scan, manual cleanup, hand-made PBR maps, seam repair and a re-import, across several tools. The plugin folds that journey into one docked panel: the same brick is generated, tiled, mapped and previewed without leaving Designer.",
      "artZh": "过去做一套可平铺材质，要经过扫描、手工清理、手做 PBR 贴图、修接缝、再导入，辗转多个工具。插件把这段路程收进一个停靠面板：同一块砖的生成、平铺、出图与预览，全程不离开 Designer。",
      "mechEn": "Before: Scan → Cleanup → Hand-Made Maps → Seam Fixing → Re-Import · After: Prompt → Tile → 5 PBR Maps → Preview, In-Host",
      "mechZh": "此前：扫描 → 清理 → 手做贴图 → 修接缝 → 再导入 · 现在：提示词 → 平铺 → 五张 PBR 贴图 → 预览，全在宿主内",
      "media": [
        {
          "type": "image",
          "src": "assets/img/sdMaterialTool/sd_before.jpg",
          "capEn": "Before – scan, manual cleanup, hand-made maps and seam fixing across several tools",
          "capZh": "此前：扫描、手工清理、手做贴图与修接缝，辗转多个工具"
        },
        {
          "type": "image",
          "src": "assets/img/sdMaterialTool/sd_after.jpg",
          "capEn": "After – the same brick generated, tiled, mapped and previewed inside Designer",
          "capZh": "现在：同一块砖在 Designer 内完成生成、平铺、出图与预览"
        }
      ],
      "cats": [
        "tools"
      ]
    },
    {
      "layout": "wide-1",
      "tocEn": "Tools · Pipeline Architecture",
      "tocZh": "工具 · 管线架构",
      "kickerEn": "02 · TOOLS · PIPELINE ARCHITECTURE",
      "kickerZh": "02 · 工具 · 管线架构",
      "titleEn": "Five Stages, One Docked Panel",
      "titleZh": "五个阶段，一个停靠面板",
      "artEn": "Authentication, material seeding, seamless tiling, five-channel PBR extraction and optimization run as five stages in one docked PySide panel, so a material never leaves the application it will be used in.",
      "artZh": "身份验证、材质种子、无缝平铺、五通道 PBR 提取与优化，五个阶段都在同一个 PySide 停靠面板里完成，材质始终留在它将被使用的软件中。",
      "mechEn": "Plugin Entry → Model Clients → AI Gateway → Image Models · Local DeepBump via ONNX · QThread Async Requests",
      "mechZh": "插件入口 → 模型客户端 → AI 网关 → 图像模型 · 本地 DeepBump（ONNX）· QThread 异步请求",
      "media": [
        {
          "type": "image",
          "src": "assets/img/sdMaterialTool/sd_architecture.jpg",
          "fit": "contain",
          "capEn": "Five-stage plugin architecture embedded inside Substance 3D Designer",
          "capZh": "内嵌于 Substance 3D Designer 的五阶段插件管线架构"
        }
      ],
      "cats": [
        "tools"
      ]
    },
    {
      "kickerEn": "03 · TEXTURING · TILING & DE-LIGHTING",
      "kickerZh": "03 · 贴图 · 无缝与去光",
      "titleEn": "A Surface That Repeats Without a Seam",
      "titleZh": "铺开千遍也不露接缝的表面",
      "artEn": "A generated image only becomes a material once it can repeat across a wall and take new light. The tiling pass regenerates the wrap-around border with AI-assisted edge completion, the panel previews the result already tiled, and a de-lighting pass lifts baked shadows out of the albedo so the engine’s lighting has the last word.",
      "artZh": "一张生成图要成为材质，得先能在墙面上反复平铺，并重新接受光照。无缝环节用 AI 辅助的边缘补全重绘环绕边界，面板直接以平铺状态预览结果；去光照环节再把烘死的阴影从反照率里抽走，把光影交还给引擎。",
      "mechEn": "AI-Assisted Edge Completion · Tiled In-Panel Preview · Albedo De-Lighting · Upscaling",
      "mechZh": "AI 辅助边缘补全 · 面板内平铺预览 · 反照率去光照 · 超分放大",
      "media": [
        {
          "type": "img",
          "src": "assets/img/sdMaterialTool/sd_tile_ba.jpg",
          "fit": "contain",
          "capEn": "Before & after AI-assisted wrap-around edge completion removing visible tile seams",
          "capZh": "AI 辅助环绕边缘补全前后对比：彻底消除平铺接缝"
        },
        {
          "type": "img",
          "src": "assets/img/sdMaterialTool/sd_delight_ba.jpg",
          "fit": "contain",
          "capEn": "Before & after albedo de-lighting lifting baked directional shadows out of Base Color",
          "capZh": "反照率去光照前后对比：剥离烘死的方向性阴影"
        }
      ],
      "layout": "compare",
      "tocEn": "Texture · Tiling & De-Lighting",
      "tocZh": "贴图处理 · 无缝去光",
      "cats": [
        "tools"
      ]
    },
    {
      "kickerEn": "04 · TEXTURING · PBR MAP SYNTHESIS",
      "kickerZh": "04 · 贴图 · PBR 五通道合成",
      "titleEn": "Five Maps, One Pass",
      "titleZh": "一次生成，五张物理贴图",
      "artEn": "One pass returns Base Color, Normal, Roughness, Height and Metallic, each with its own post-processing. Surface relief is the map artists judge hardest, so the normal map is inferred on the artist’s own machine with a DeepBump model through ONNX Runtime: no round trip, no quota, and the same result every time.",
      "artZh": "一次处理即可得到 Base Color、Normal、Roughness、Height 与 Metallic 五张贴图，并按通道分别做后处理。表面起伏是美术最挑剔的一张图，所以法线由 DeepBump 模型经 ONNX Runtime 在本机推理：无需往返云端，不占配额，结果稳定可复现。",
      "mechEn": "5-Channel PBR Extraction · Per-Map Post-Processing · Local DeepBump Normal Inference (ONNX Runtime)",
      "mechZh": "五通道 PBR 提取 · 逐通道后处理 · 本地 DeepBump 法线推理（ONNX Runtime）",
      "media": [
        {
          "type": "img",
          "src": "assets/img/sdMaterialTool/sd_step4_pbr.jpg",
          "fit": "contain",
          "capEn": "Five PBR channels (Base Color, Normal, Roughness, Height, Metallic) returned directly to the panel",
          "capZh": "Base Color、Normal、Roughness、Height、Metallic 五通道贴图直接返回面板"
        },
        {
          "type": "image",
          "src": "assets/img/sdMaterialTool/sd_step5_opt.jpg",
          "capEn": "Step 5 optimization pass – calibrating roughness, normal strength, and height range",
          "capZh": "第五步优化通道——自动校准粗糙度、法线强度与高度动态范围"
        }
      ],
      "layout": "split",
      "tocEn": "Texture · 5-Channel PBR",
      "tocZh": "PBR 五通道合成",
      "cats": [
        "tools"
      ]
    },
    {
      "kickerEn": "05 · TOOLS · SUBSTANCE DESIGNER PLUGIN",
      "kickerZh": "05 · 工具 · Substance Designer 插件",
      "titleEn": "Docked Beside the Node Graph",
      "titleZh": "停靠在节点图旁的异步面板",
      "artEn": "Built in Python and PySide against the Substance Designer API, the panel lands every result as graphs and texture maps inside the artist’s own project. Generation runs on background threads so Designer never freezes, and a gateway routes each request to interchangeable image models, so a new model arrives without changing the interface artists already know.",
      "artZh": "面板以 Python 与 PySide 基于 Substance Designer API 开发，生成结果直接落进美术当前工程的节点图与贴图里。生成在后台线程运行，Designer 不会卡住；统一网关把请求路由到可替换的图像模型，换模型不必改动美术已经熟悉的界面。",
      "mechEn": "Python · PySide Docked Panel · Substance 3D Designer API · QThread Workers · Model-Agnostic Gateway · Versioned Material Library",
      "mechZh": "Python · PySide 停靠面板 · Substance 3D Designer API · QThread 异步任务 · 模型无关网关 · 可版本化材质库",
      "media": [
        {
          "type": "img",
          "src": "assets/img/sdMaterialTool/sd_in_sd_1.jpg",
          "fit": "contain",
          "capEn": "PySide plugin docked natively beside Substance Designer’s node graph and 3D viewport",
          "capZh": "原生停靠在 Substance Designer 节点图与 3D 视口旁的 PySide 插件面板"
        },
        {
          "type": "img",
          "src": "assets/img/sdMaterialTool/sd_in_sd_2.jpg",
          "fit": "contain",
          "capEn": "Prompt, model-gateway routing, and parameter controls integrated into the artist’s workspace",
          "capZh": "集成模型网关路由与参数控制的宿主内生成界面"
        }
      ],
      "layout": "wide-2",
      "tocEn": "Tools · Substance Designer UI",
      "tocZh": "工具 · SD 插件界面",
      "cats": [
        "tools"
      ]
    }
  ],
  "docStack": "Python · PySide · Substance 3D Designer API · ONNX Runtime · PBR Pipeline",
  "viewdocUrl": "viewdoc/sdMaterialTool.html",
  "windowImg": "assets/img/sdMaterialTool/thumbnail.webp"
};
window.EXHIBITION_DATA.projectShader = `
    void main() {
      vec2 uv = v_uv;
      vec2 cuv = coverUV(uv, u_res, u_imgRes);
      vec3 c0 = texture2D(u_texFinal, cuv).rgb;
      vec2 g = sobelGrad(u_texFinal, cuv, u_res);
      g *= smoothstep(0.17, 0.24, cuv.y);                       // title strip stays a flat, plain normal
      vec3 n = normalize(vec3(-g.x * 2.8, -g.y * 2.8, 1.0));

      vec3 l = normalize(vec3(u_mouse.x, u_mouse.y, 0.42) - vec3(uv, 0.0));
      vec3 h = normalize(l + vec3(0.0, 0.0, 1.0));
      float diff = max(dot(n, l), 0.0);
      float spec = pow(max(dot(n, h), 0.0), 48.0);

      vec3 tinted = mix(c0, c0 * u_tint * 1.32, length(u_tint - vec3(1.0)) > 0.01 ? 0.56 : 0.0);
      vec3 lit = tinted * (0.86 + 0.24 * diff) + vec3(1.0, 0.98, 0.95) * spec * 0.38;
      vec3 fin = mix(tinted, lit, u_hover * 0.72);

      vec3 normalCol = n * 0.5 + 0.5;
      vec2 tileGrid = abs(fract(uv * 8.0) - 0.5);
      float gLine = smoothstep(0.482, 0.5, max(tileGrid.x, tileGrid.y));
      vec3 und = mix(normalCol, vec3(1.0), gLine * 0.26);

      float aspect = u_res.x / max(u_res.y, 1.0);
      float d = length((uv - vec2(u_dragX, u_dragY)) * vec2(aspect, 1.0));
      float lensR = mix(0.0, 0.27, u_reveal);
      float inside = smoothstep(lensR + 0.008, lensR - 0.008, d);
      if (u_dragX < 0.01 && u_reveal > 0.5) inside = u_reveal;

      vec3 col = mix(fin, und, inside);
      float ring = smoothstep(0.0045, 0.0, abs(d - lensR)) * step(0.05, u_reveal) * step(0.01, u_dragX);
      col = mix(col, vec3(1.0), ring * 0.9);
      gl_FragColor = vec4(col, 1.0);
    }
  `;
