window.EXHIBITION_DATA.PROJECTS.psAiToolkit = {
  "slug": "psAiToolkit",
  "title": "AI Creative Toolkit for Photoshop",
  "year": "2026",
  "roleEn": "Tools & Pipeline Technical Artist · Tencent TiMi J3",
  "roleZh": "工具与管线技术美术 · 腾讯天美 J3",
  "medium": "Photoshop Extension · 11 AI Concept Tools",
  "finalImg": "assets/img/psAiToolkit/thumbnail.webp",
  "studiesHeadEn": "Eleven Concept Workflows Inside One Photoshop Extension",
  "studiesHeadZh": "集成于同一 Photoshop 插件内的十一项概念美术工作流",
  "visionEn": "Concept artists previously bounced between Photoshop, web services, and internal utilities – flattening their layers at every handoff. I unified eleven AI-assisted workflows (generation, instruction editing, inpainting, canvas expansion, segmentation, depth, sky, multi-view, and upscaling) inside one Photoshop extension with editable layer output and centralized updates.",
  "visionZh": "过去概念美术需要在 Photoshop、网页服务和内部小工具之间来回切换，每次导入导出都会打断图层结构。我将文生图、指令修图、局部重绘、扩图、语义分割、深度图、天空替换、多视角与超分等十一项 AI 能力整合进同一个 Photoshop 插件中，输出可直接编辑的分层结果，并支持团队统一更新。",
  "studies": [
    {
      "layout": "wide-1",
      "tocEn": "Tools · Layer Writeback Pipeline",
      "tocZh": "工具 · 无损图层回写管线",
      "kickerEn": "01 · TOOLS · PIPELINE ARCHITECTURE",
      "kickerZh": "01 · 工具 · 管线架构",
      "titleEn": "One Loop Behind Eleven Tools",
      "titleZh": "十一个工具，同一条回路",
      "artEn": "Every tool in the 11-module suite shares one clean pipeline: capture the active selection or canvas from Photoshop, run inference asynchronously without freezing the brush, and write results directly back as named non-destructive layers.",
      "artZh": "11 个工具模块共用一套清晰管线：直接读取当前选区与画布、异步推理不卡顿画笔操作，并将生成结果自动以命名无损图层回写回文档。",
      "mechEn": "Photoshop UXP Panel → Async Python Inference Service → Named Layer Writeback",
      "mechZh": "Photoshop UXP 面板 → 异步 Python 推理服务 → 命名图层回写",
      "media": [
        {
          "type": "img",
          "src": "assets/img/psAiToolkit/ps_pipeline.jpg",
          "fit": "contain",
          "capEn": "Unified extension architecture routing 11 concept workflows through one gateway",
          "capZh": "经由统一服务网关调度 11 项概念工具的插件管线架构"
        }
      ],
      "cats": [
        "tools"
      ]
    },
    {
      "kickerEn": "02 · 2D TOOLS · INPAINT & EXPAND",
      "kickerZh": "02 · 2D 工具 · 重绘与扩图",
      "titleEn": "Results That Come Back as Layers",
      "titleZh": "结果以图层的方式回来",
      "artEn": "Every tool reads the active document, selection, and layer stack directly and writes results back as named, masked layers – so artists never lose brush control or undo history while iterating.",
      "artZh": "所有工具直接读取当前文档、选区与图层堆栈，并将结果以命名遮罩图层写回画布，让美术在高频迭代中始终保有笔刷控制权与完整撤销历史。",
      "mechEn": "Photoshop UXP Extension · Selection-Driven Inpaint · Outpaint Expansion · Masked Layer Writeback",
      "mechZh": "Photoshop UXP 插件 · 选区驱动局部重绘 · 画布智能扩展 · 遮罩图层非破坏写回",
      "media": [
        {
          "type": "img",
          "src": "assets/img/psAiToolkit/ps_inpaint.jpg",
          "capEn": "Selection-driven inpainting returning directly as an editable masked layer",
          "capZh": "基于选区的局部重绘，结果直接以可编辑遮罩图层写回"
        },
        {
          "type": "img",
          "src": "assets/img/psAiToolkit/ps_expand.jpg",
          "capEn": "Canvas expansion preserving perspective and ambient lighting continuity",
          "capZh": "保持透视与环境光一致的画布智能扩展"
        }
      ],
      "layout": "wide-2",
      "tocEn": "2D Tools · Inpaint & Expand",
      "tocZh": "2D 工具 · 重绘与扩图",
      "cats": [
        "tools"
      ]
    },
    {
      "layout": "wide-3",
      "tocEn": "Tools · Style & Analysis",
      "tocZh": "工具 · 风格迁移与解析",
      "kickerEn": "03 · 2D TOOLS · STYLE TRANSFER & ANALYSIS",
      "kickerZh": "03 · 2D 工具 · 风格迁移与解析",
      "titleEn": "Starting From a Paintover, Not a Blank Canvas",
      "titleZh": "从草图改起，而不是从白纸开始",
      "artEn": "Concept artists rarely start from a blank canvas – they iterate on rough paintovers and mood boards. These three tools let artists restyle an existing composition, pull cleaner depth separation for fog painting, and reverse-engineer visual traits right inside Photoshop.",
      "artZh": "概念美术很少从白纸开始，更多是在草图与氛围板基础上快速推演。这三项工具支持在 Photoshop 内直接对现有构图做风格迁移、提取更细腻的景深雾效蒙版，并一键反推画面视觉关键词。",
      "mechEn": "Image-to-Image Restyle · Multi-Pass Depth · Visual Trait Analysis · Non-Destructive Named Layers · 11-Tool UXP / Python Plugin",
      "mechZh": "图生图风格转换 · 多通道深度 · 画面特征分析 · 非破坏性命名图层 · 11 款工具的 UXP / Python 插件",
      "media": [
        {
          "type": "image",
          "src": "assets/img/psAiToolkit/ps_i2i.jpg",
          "capEn": "Image-to-image style exploration on an existing layer",
          "capZh": "基于现有图层的图生图风格探索"
        },
        {
          "type": "image",
          "src": "assets/img/psAiToolkit/ps_depth_2.jpg",
          "capEn": "High-contrast depth pass for atmospheric fog painting",
          "capZh": "用于绘制大气雾效的高对比深度通道"
        },
        {
          "type": "image",
          "src": "assets/img/psAiToolkit/ps_analysis.jpg",
          "capEn": "Visual prompt analysis assisting art-direction consistency",
          "capZh": "辅助统一美术风格的画面语义反推"
        }
      ],
      "cats": [
        "tools"
      ]
    },
    {
      "kickerEn": "04 · 2D TOOLS · MASKS & DEPTH PASSES",
      "kickerZh": "04 · 2D 工具 · 蒙版与深度通道",
      "titleEn": "Instant Masks & Relighting Passes Beside the Brush",
      "titleZh": "一键抠像遮罩、深度通道与元素拆层",
      "artEn": "Concept teams lose hours cutting foreground silhouettes and painting rough depth passes. Bundling semantic segmentation, depth estimation, and element extraction right inside the panel lets artists isolate planes and relight scenes in seconds.",
      "artZh": "概念团队常在抠前景剪影与手绘深度通道上耗费数小时。把语义分割、深度估计与元素提取直接放进侧边栏，让美术几秒内即可拆分景别与重打光。",
      "mechEn": "Semantic Segmentation Masks · Monocular Depth Estimation · Foreground Element Extraction",
      "mechZh": "语义分割遮罩 · 单目深度图提取 · 前景元素拆层",
      "media": [
        {
          "type": "img",
          "src": "assets/img/psAiToolkit/ps_semantic.jpg",
          "capEn": "Semantic segmentation generating clean matte masks directly in the layer stack",
          "capZh": "语义分割在图层堆栈中一键生成干净遮罩"
        },
        {
          "type": "img",
          "src": "assets/img/psAiToolkit/ps_depth_1.jpg",
          "capEn": "Depth map extraction for atmospheric fog, focus, and relighting passes",
          "capZh": "用于空气透视、景深与重打光的深度图提取"
        },
        {
          "type": "img",
          "src": "assets/img/psAiToolkit/ps_extract.jpg",
          "capEn": "Clean subject extraction isolated onto a transparent Photoshop layer",
          "capZh": "自动分离至透明图层的目标主体提取"
        }
      ],
      "layout": "wide-3",
      "tocEn": "Tools · Masks & Depth Passes",
      "tocZh": "工具 · 抠图与深度通道",
      "cats": [
        "tools"
      ]
    },
    {
      "kickerEn": "05 · 2D TOOLS · SKY, MULTI-VIEW & UPSCALE",
      "kickerZh": "05 · 2D 工具 · 换天、多视角与超分",
      "titleEn": "From Rough Sketch to 3D Handoff",
      "titleZh": "从草图到 3D 交接",
      "artEn": "To carry a rough sketch through to 3D handoff and key-art review, the toolkit closes with sky replacement, single-concept multi-view turnaround synthesis, and high-resolution upscaling with in-host progress feedback.",
      "artZh": "为打通从草图到 3D 交接与关键帧评审的最后一公里，工具箱内置天空替换、单图多视角三视图生成与保细节超分，并全程提供宿主内进度反馈。",
      "mechEn": "Sky Replacement · Multi-View Turnaround Synthesis · Detail-Preserving Upscaler · Centralized Team Updates",
      "mechZh": "天空替换 · 多视角参考生成 · 细节保留超分 · 团队集中更新分发",
      "media": [
        {
          "type": "img",
          "src": "assets/img/psAiToolkit/ps_sky.jpg",
          "capEn": "One-click sky replacement harmonising horizon light with the concept canvas",
          "capZh": "一键天空替换并与画面地平线光色自然融合"
        },
        {
          "type": "img",
          "src": "assets/img/psAiToolkit/ps_multiview.jpg",
          "capEn": "Multi-view turnaround synthesis from a single concept painting for 3D handoff",
          "capZh": "从单张概念图生成多视角参考以辅助 3D 建模交接"
        },
        {
          "type": "img",
          "src": "assets/img/psAiToolkit/ps_upscale.jpg",
          "capEn": "Detail-preserving key-art upscaling executed directly inside Photoshop",
          "capZh": "在 Photoshop 内直接执行的细节保留关键帧超分"
        }
      ],
      "layout": "wide-3",
      "tocEn": "Concept · Sky, Views & Upscale",
      "tocZh": "概念 · 换天与多视角",
      "cats": [
        "tools"
      ]
    }
  ],
  "docStack": "Photoshop Extension · JavaScript / UXP · Python Service Gateway · Editable Layer Pipeline",
  "viewdocUrl": "viewdoc/psAiToolkit.html"
};
