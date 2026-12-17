window.EXHIBITION_DATA = {
  "PROJECTS": {
    "weatherWithin": {
      "slug": "weatherWithin",
      "title": "Weather Within",
      "year": "2026",
      "statusEn": "Work in Progress",
      "statusZh": "制作中 · WIP",
      "roleEn": "Solo Technical Artist · Unreal Engine 5.9 Vertical Slice",
      "roleZh": "独立技术美术 · Unreal Engine 5.9 垂直切片",
      "medium": "Solo Project · AI-Integrated UE 5.9 Pipeline · MetaHuman · Maya · Marvelous Designer",
      "passLabel": "Rain Condensation & Optical Refraction",
      "finalImg": "assets/img/weatherWithin/cover.png",
      "windowImg": "assets/img/weatherWithin/cover.png",
      "heroStillOnly": true,
      "studiesHeadEn": "Character Modeling, Rigging, Animation & Clothing Pipeline",
      "studiesHeadZh": "角色建模、绑定动画与服装全流程管线",
      "visionEn": "A solo Unreal Engine 5.9 narrative vertical slice following a night-shift botanical researcher walking home through rain into her glass conservatory and two weather-bound memories. Built solo to demonstrate how AI can be integrated into production to increase efficiency without sacrificing craft: ~85% manual Technical Art (character look-dev, Maya rigging, facial/body animation, layered tailoring, shaders, profiling) paired with ~15% public editor-side AI and automation (Unreal Canvas lighting exploration, Unreal MCP FabToolset & PerfToolset, GaiA/Kimodo locomotion blocking, and UE 5.9 Python scripts — zero runtime AI dependency). Currently presenting the complete character production pipeline, with environment and weather shader chapters added as milestones complete.",
      "visionZh": "由我独立制作的 Unreal Engine 5.9 叙事垂直切片，讲述夜班植物标本修复师穿过雨夜山坡街道回到玻璃温室，并在两段与天气相连的记忆间穿行的故事。项目在保持手工技术美术精度的前提下，将公开的编辑器侧 AI 工具融入生产管线以提升单人研发效率：约 85% 核心手工 TA 工艺（角色视效、Maya 绑定、面部与肢体动画、层次化服装制作、着色器与性能调优）结合约 15% 编辑器侧 AI 与脚本辅助（Unreal Canvas 氛围打光、Unreal MCP FabToolset/PerfToolset、GaiA/Kimodo 动作阻断与 UE 5.9 Python 自动化，运行时零 AI 依赖）。当前呈现完整角色生产管线，后续将随进度持续扩展场景与天气着色器章节。",
      "studies": [
        {
          "kickerEn": "01 · CHARACTER MODELING · SCULPT & GROOM (METAHUMAN & UE 5.9)",
          "kickerZh": "01 · 角色建模 · 雕刻与发型（MetaHuman & UE 5.9）",
          "titleEn": "MetaHuman Sculpting & Hair Groom Look-Dev",
          "titleZh": "MetaHuman 角色雕刻与头发（Groom）定妆",
          "artEn": "Haneul begins in MetaHuman with custom facial sculpting, proportion tuning, and a refined close-range strand groom pass. Decoupling Hair from close-range card LOD sync, widening roots to soften part gaps, taming crown speculars, and adding a 3,440-triangle tapered temple underlayer gives the short bob crisp, natural framing against the cheek and neck under dim rainy night lighting.",
          "artZh": "主角 Haneul 从 MetaHuman 面部雕刻、体态比例调节与近景发丝级 Groom 精修起步：将头发从近距面片 LOD 同步中解耦，加厚发根弱化发缝空隙、压低头顶锐利高光，并在太阳穴两侧补充 3,440 三角面的渐变碎发内衬层，使短发在低照度雨夜光影下自然贴合脸颊与颈侧。",
          "mechEn": "MetaHuman & UE 5.9 (L_01_Street) · Hair_M_BobMessy (0.0108 cm width, 1.36 root / 0.66 tip, 0.74 shadow) · 3,440-Tri Temple Underlayer (650 cm draw)",
          "mechZh": "MetaHuman 与 UE 5.9（L_01_Street）· Hair_M_BobMessy（发宽 0.0108 cm / 发根 1.36 / 发梢 0.66 / 阴影密度 0.74）· 3,440 面鬓角碎发内衬",
          "media": [
            {
              "type": "img",
              "src": "assets/img/weatherWithin/MetaHumanFront_refinedhair.png",
              "fit": "contain",
              "capEn": "Front portrait in UE 5.9 (refined hair pass) — fuller roots, softer crown highlight, and tapered temple strands with Hair_M_BobMessy",
              "capZh": "UE 5.9 实机正面定妆（精修发型版）：发根更饱满、头顶高光更柔和，鬓角渐变碎发自然贴合脸颊"
            },
            {
              "type": "img",
              "src": "assets/img/weatherWithin/MetaHumanThreeQuarter_refinedhair.png",
              "fit": "contain",
              "capEn": "Three-quarter portrait (refined hair pass) showing fine tapered ends framing the cheek and nape",
              "capZh": "UE 5.9 实机 3/4 侧面定妆（精修发型版）：呈现细碎发梢沿脸颊与后颈的自然收束层次"
            }
          ],
          "layout": "wide-2",
          "tocEn": "Character · MetaHuman",
          "tocZh": "角色建模 · MetaHuman",
          "cats": [
            "art3d",
            "render"
          ]
        },
        {
          "kickerEn": "02 · RIGGING · SKELETON & RETARGETING (MAYA)",
          "kickerZh": "02 · 绑定 · 骨骼与重定向（Maya）",
          "titleEn": "MetaHuman Rigging & Retargeting in Maya 2026",
          "titleZh": "Maya 2026 骨骼绑定调整与重定向",
          "artEn": "Both the body skeleton and MetaHuman Face DNA are assembled inside Maya 2026 (SK_Researcher_Fitting.fbx and Researcher_PerformanceBR_Hair.ma) for direct control-rig tuning and motion retargeting. Keeping rigging, retargeting, and Python verification scripts in one Maya workspace allows body and facial performances to be refined before exporting back to Unreal Engine 5.9.",
          "artZh": "将 MetaHuman 身体骨架与 Face DNA 同步导入 Maya 2026（SK_Researcher_Fitting.fbx 与 Researcher_PerformanceBR_Hair.ma），在统一的绑定环境中完成控制器调整、动作重定向与 Python 校验脚本，确保肢体与面部动作在回导 Unreal Engine 5.9 前即达到干净可控的状态。",
          "mechEn": "MetaHuman Face DNA → Maya 2026 · Body Skeleton & Control Rig Retargeting · PerformanceBR.py Assembly · UE 5.9 Export Pipeline",
          "mechZh": "MetaHuman Face DNA → Maya 2026 · 身体骨架与控制器重定向 · PerformanceBR.py 场景装配 · UE 5.9 回导管线",
          "media": [
            {
              "type": "img",
              "src": "assets/img/weatherWithin/MayaBodyRig.png",
              "fit": "contain",
              "capEn": "Haneul testing a puddle at frame 350 — X-Ray Joints and control curves showing weight shift and forward reach (facial & secondary joints hidden for clarity)",
              "capZh": "第 350 帧试探水洼姿态：X-Ray 全身骨骼与控制器曲线清晰呈现重心转移与前探步幅"
            },
            {
              "type": "img",
              "src": "assets/img/weatherWithin/MayaJointHierarchy.png",
              "capEn": "Outliner paired with two views of the bus braking gesture at frame 270 — tracing left clavicle to wrist and orientation constraints against the shaded arm",
              "capZh": "第 270 帧公交刹车姿态：Outliner 骨骼层级、左锁骨至手腕的旋转约束与双视口动作对照"
            },
            {
              "type": "video",
              "src": "assets/img/weatherWithin/FaceControls.mp4",
              "poster": "assets/img/weatherWithin/FaceControls.png",
              "capEn": "Maya 2026 MetaHuman facial control rig driving 14 paired L/R channels",
              "capZh": "Maya 2026 MetaHuman 面部控制器驱动 14 个左右对称通道"
            }
          ],
          "layout": "wide-3",
          "tocEn": "Rigging · Maya",
          "tocZh": "绑定 · Maya",
          "cats": [
            "art3d",
            "tools"
          ]
        },
        {
          "kickerEn": "03 · FACIAL ANIMATION · PERFORMANCE & DEFORMATION (METAHUMAN & MAYA)",
          "kickerZh": "03 · 面部动画 · 表情与形变验证（MetaHuman & Maya）",
          "titleEn": "Porch Light Facial Animation & 11,977-Vertex Deformation",
          "titleZh": "Porch Light 面部动画与 11,977 顶点形变热力图",
          "artEn": "For restrained, quiet acting without exaggerated keyframe distortion, the 145-frame Porch Light sequence drives 7 paired L/R channels (14 channels, 116 authored keys). Head-space displacement is measured across all 11,977 LOD 1 head vertices (peaking at 10.85 mm on blink and 4.30 mm on lower-face motion), then verified in Unreal Engine 5.9 across four emotional beats: Observe, Listen, Exhale, and Reach.",
          "artZh": "为呈现克制细腻的微表情，145 帧的 Porch Light 表演在 Maya 中手调 7 对左右通道（共 14 通道、116 个关键帧），并在头部空间量化全部 11,977 个 LOD 1 头部顶点的形变位移（眨眼峰值 10.85 mm，下半脸峰值 4.30 mm），随后在 Unreal Engine 5.9 中完成 Observe、Listen、Exhale、Reach 四段情绪实机验证。",
          "mechEn": "PorchLight_FACE (145f, 14 L/R Channels, 116 Keys) · 11,977 LOD 1 Vertex Heatmap (0–11 mm) · UE 5.9 Channel Audit (HeroMotionBA.csv)",
          "mechZh": "PorchLight_FACE（145 帧、14 通道、116 关键帧）· 11,977 顶点 0–11 mm 形变热力图 · UE 5.9 通道实测验证",
          "media": [
            {
              "type": "video",
              "src": "assets/img/weatherWithin/Hero_refinedhair.mp4",
              "poster": "assets/img/weatherWithin/Observe_refinedhair.png",
              "span": 2,
              "capEn": "Four real-time Unreal Engine 5.9 facial beats: Observe, Listen, Exhale, and Reach",
              "capZh": "Unreal Engine 5.9 实时四段面部情绪表演：观察、倾听、呼气与伸手"
            },
            {
              "type": "video",
              "src": "assets/img/weatherWithin/Face.mp4",
              "poster": "assets/img/weatherWithin/Face.png",
              "compact": true,
              "capEn": "Isolated 0–11 mm head-space deformation heatmap across 11,977 LOD 1 vertices",
              "capZh": "11,977 个 LOD 1 头部顶点的 0–11 mm 头部空间形变热力图"
            }
          ],
          "layout": "wide-2",
          "tocEn": "Facial · Maya & UE",
          "tocZh": "面部动画 · Maya & UE",
          "cats": [
            "art3d",
            "tools"
          ]
        },
        {
          "kickerEn": "04 · BODY ANIMATION · GESTURES & LOCOMOTION (MAYA & UE 5.9)",
          "kickerZh": "04 · 动作动画 · 姿态与步态精修（Maya & UE 5.9）",
          "titleEn": "City Gestures & Walk-to-Run Curve Refinement",
          "titleZh": "城市肢体姿态库与走跑步态曲线精修",
          "artEn": "Narrative gestures and locomotion cycles are authored and curve-audited in Maya 2026. Eight three-second city gestures are staged in synchronized front and 3/4 views, while the forward jog clip is curve-edited to reduce upper-arm angular excursion (Left 137.7° → 88.1°, Right 124.3° → 79.5° across 54 samples) so shoulders and sleeves stay clean inside the outer raincoat.",
          "artZh": "叙事肢体动作与玩法移动均在 Maya 2026 中制作并做曲线审计：8 组 3 秒城市生活姿态采用正面与 3/4 双视角同步校验；前进奔跑动作重调了上臂摆动曲线（54 采样点内左臂由 137.7° 降至 88.1°、右臂由 124.3° 降至 79.5°），确保走跑过渡时肩袖在雨衣内顺滑不穿插。",
          "mechEn": "Maya 2026 24 fps Gesture Library (8 × 72f) · Forward Jog Curve Revision (−36% Arm Excursion) · UE 5.9 BlendSpace (WW_BS_Idle_Walk_Run)",
          "mechZh": "Maya 2026 24 fps 姿态库（8 组 × 72 帧）· 奔跑上臂曲线精修（摆幅降低约 36%）· UE 5.9 混合空间",
          "media": [
            {
              "type": "video",
              "src": "assets/img/weatherWithin/CityGestures.mp4",
              "poster": "assets/img/weatherWithin/CityGestures.png",
              "capEn": "Eight city gestures authored in Maya 2026 in synchronized front and 3/4 views",
              "capZh": "Maya 2026 制作的 8 组城市肢体姿态（正面与 3/4 双视角同步）"
            },
            {
              "type": "video",
              "src": "assets/img/weatherWithin/Stride.mp4",
              "poster": "assets/img/weatherWithin/Walk.png",
              "capEn": "Revised walk-to-run transition inside the translucent rain shell (−36% upper-arm excursion, 130-frame cut)",
              "capZh": "透明雨衣内的走跑过渡精修效果（上臂摆幅收束约 36%，130 帧实机剪辑）"
            }
          ],
          "layout": "wide-2",
          "tocEn": "Animation · Maya",
          "tocZh": "动作动画 · Maya",
          "cats": [
            "art3d"
          ]
        },
        {
          "kickerEn": "05 · CHARACTER CLOTHING · PATTERNS, TAILORING & LOOK-DEV (MARVELOUS DESIGNER & MAYA)",
          "kickerZh": "05 · 角色服装 · 打版、精修与实机视效（Marvelous Designer & Maya）",
          "titleEn": "Layered Wardrobe From Pattern Simulation to UE 5.9",
          "titleZh": "三层服装管线：打版模拟、裁缝结构与 UE 5.9 实时穿搭",
          "artEn": "Haneul’s three-layer wardrobe (knitwear, wool trench, translucent rain shell) is drafted and draped in Marvelous Designer (24,509 vertices / 48,077 triangles on the trench base), then refined in Maya 2026 with fitted panels, continuous center-back seams (139 shared vertices on the trench, 184 on the clear shell), turned neckline, rolled collar, and a skinned two-loop waist belt. Python clearance audits verify a 1.18 cm minimum bind-pose belt-to-shell gap for clean real-time playback in Unreal Engine 5.9.",
          "artZh": "Haneul 的三层服装（针织内搭、羊毛风衣、透明雨衣）先在 Marvelous Designer 完成 2D 打版与 3D 悬垂模拟（风衣基础网格 24,509 顶点 / 48,077 三角面），再导入 Maya 2026 精修衣片贴合、贯通后中缝（风衣 139 / 雨衣 184 共享顶点）、翻折领口、卷领与可动双环腰带；通过 Python 净空审计保持绑定态最小 1.18 cm 腰带至雨衣间距，最终在 Unreal Engine 5.9 中呈现透明雨衣叠加羊毛风衣的实时层次。",
          "mechEn": "Marvelous Designer Patterns (24,509 Verts / 48,077 Tris) → Maya 2026 Tailoring & Skinning → UE 5.9 · Continuous Back Seam (139 / 184 Verts) · 1.18 cm Bind-Pose Clearance",
          "mechZh": "Marvelous Designer 打版 → Maya 2026 裁缝精修与蒙皮 → UE 5.9 · 贯通后中缝（139 / 184 顶点）· 1.18 cm 绑定态净空",
          "media": [
            {
              "type": "video",
              "src": "assets/img/weatherWithin/GarmentPipeline_refinedhair.mp4",
              "poster": "assets/img/weatherWithin/GarmentPipeline_refinedhair.png",
              "span": 2,
              "capEn": "Three-stage turntable comparing Marvelous Designer drape, Maya tailored mesh, and Unreal Engine 5.9",
              "capZh": "三阶段旋转对比：Marvelous Designer 模拟、Maya 精修网格与 Unreal Engine 5.9 实机渲染"
            },
            {
              "type": "img",
              "src": "assets/img/weatherWithin/MDTrenchPatterns.png",
              "capEn": "Simulated trench base on the dress form alongside the two body panels and two sleeves, with colored sewing marks matching sleeve caps to armholes",
              "capZh": "Marvelous Designer 风衣 3D 模拟人台与 2D 裁片分屏，彩色缝合线对应袖山与袖窿结构"
            },
            {
              "type": "video",
              "src": "assets/img/weatherWithin/TrenchConstruction.mp4",
              "poster": "assets/img/weatherWithin/TrenchConstruction.png",
              "capEn": "Underlying rolled collar, neckline turn, and two-loop waist belt geometry in Maya",
              "capZh": "Maya 中卷领、领口折边与双环腰带底层结构展示"
            },
            {
              "type": "img",
              "src": "assets/img/weatherWithin/WardrobeFront.png",
              "capEn": "Front look-dev of Haneul’s three-layer silhouette in Unreal Engine 5.9",
              "capZh": "Unreal Engine 5.9 中 Haneul 三层服装正面视效"
            },
            {
              "type": "img",
              "src": "assets/img/weatherWithin/WardrobeBack.png",
              "capEn": "Back silhouette showing continuous center seam, hood drape, and belted waist",
              "capZh": "背面轮廓：贯通后中缝、连帽垂坠与束腰结构"
            },
            {
              "type": "img",
              "src": "assets/img/weatherWithin/Collar_refinedhair.png",
              "capEn": "Close-up of rolled collar, turned neckline, and shoulder layer clearance",
              "capZh": "卷领、翻折领口与肩部层次间隙特写"
            },
            {
              "type": "img",
              "src": "assets/img/weatherWithin/RainDetail.png",
              "capEn": "Close-up of translucent rain shell specular response over the woven trench and skinned two-loop waist tie (1.18 cm bind-pose clearance)",
              "capZh": "透明雨衣叠加风衣面料与双环蒙皮腰带特写（保持 1.18 cm 绑定态净空）"
            }
          ],
          "layout": "wide-2",
          "tocEn": "Clothing · MD & Maya",
          "tocZh": "角色服装 · MD & Maya",
          "cats": [
            "art3d",
            "render",
            "tools"
          ]
        }
      ],
      "instruments": "Unreal Engine 5.9 · MetaHuman · Autodesk Maya 2026 · Marvelous Designer · Python · C++ · Unreal MCP",
      "docStack": "UE 5.9 · MetaHuman DNA · Maya 2026 · Marvelous Designer · Python · C++ · PerfToolset",
      "viewdocUrl": "viewdoc/weatherWithin.html"
    },
    "theFeeding": {
      "slug": "theFeeding",
      "title": "The Feeding",
      "year": "2025",
      "roleEn": "Solo Director & Technical Artist",
      "roleZh": "独立导演与技术美术",
      "medium": "Solo Short Film · Unreal Engine 5.6",
      "passLabel": "Topographic Contour Pass",
      "finalImg": "assets/img/theFeeding/yt_cover.jpg",
      "videoType": "youtube",
      "videoUrl": "https://www.youtube-nocookie.com/embed/_LaT0FU4JkQ?rel=0",
      "studiesHeadEn": "End-to-End Solo Pipeline · Terrain, PCG, Character & Cinematics",
      "studiesHeadZh": "独立全流程管线 · 地形、PCG、角色、布料与成片",
      "visionEn": "Inspired by the folklore and silverwork of China’s Miao people, The Feeding follows a mountain priestess who lures curious travelers upward with rumors of a forbidden resurrection ritual. Built solo in Unreal Engine 5.6, every shader, cliff, and cloth fold serves one rule: let fog, moonlight, and a single hearth carry the dread.",
      "visionZh": "灵感源自中国苗族神话与银饰工艺，《The Feeding》讲述深山女祭司以“起死回生”的禁忌传言诱惑旅人上山的故事。全片由我在 Unreal Engine 5.6 中独立完成——从 Gaea 山体、PCG 悬崖青苔、十六套材质到 MetaHuman 面捕与 Marvelous 布料解算，所有技术只服务于一件事：让湿雾、月光与一簇孤火承担整部片子的寒意。",
      "materialShelf": {
        "spheres": [
          {
            "id": "m01",
            "fam": "terrain",
            "img": "assets/img/theFeeding/m01_grass.png",
            "label": "M1 Grass"
          },
          {
            "id": "m04",
            "fam": "terrain",
            "img": "assets/img/theFeeding/m04_rocks.png",
            "label": "M4 Cliff Rock"
          },
          {
            "id": "m05",
            "fam": "foliage",
            "img": "assets/img/theFeeding/m05_tree_leaves.png",
            "label": "M5 Leaves"
          },
          {
            "id": "m07",
            "fam": "water",
            "img": "assets/img/theFeeding/m07_water1.png",
            "label": "M7 Jade Water"
          },
          {
            "id": "m08",
            "fam": "water",
            "img": "assets/img/theFeeding/m08_water2.png",
            "label": "M8 Ink River"
          },
          {
            "id": "m11",
            "fam": "arch",
            "img": "assets/img/theFeeding/m11_attic.png",
            "label": "M11 Lacquer"
          },
          {
            "id": "m15",
            "fam": "props",
            "img": "assets/img/theFeeding/m15_book.png",
            "label": "M15 Book"
          },
          {
            "id": "m16",
            "fam": "props",
            "img": "assets/img/theFeeding/m16_lantern.png",
            "label": "M16 Lantern"
          }
        ],
        "families": {
          "terrain": {
            "tabEn": "Terrain & Cliffs (M1–M4)",
            "tabZh": "地貌与岩壁 (M1–M4)",
            "titleEn": "Slope-Driven Landscape & World-Aligned Cliffs",
            "titleZh": "坡度驱动地貌与世界空间三平面岩壁",
            "noteEn": "Steep karst faces smear standard UVs. World-space normal masks push rock onto vertical faces, height-lerp tucks grass into crevices, and triplanar projection keeps cliffs crisp at any scale.",
            "noteZh": "陡峭山壁极易拉伸 UV。通过世界法线坡度遮罩自动把岩石推向峭壁，用 Height-Lerp 让青草嵌进岩缝，峭壁本身采用三平面世界对齐投影彻底消除拉伸。",
            "shader": "UE 5.6 Landscape Layer Blend · World-Normal Slope Mask · Height-Lerp · Triplanar (World-Aligned) UV · Distance-Based Macro Tiling"
          },
          "foliage": {
            "tabEn": "Foliage & Wind (M5–M6)",
            "tabZh": "林木与风动 (M5–M6)",
            "titleEn": "Fire-Backlit Two-Sided Foliage",
            "titleZh": "火光透射的双面次表面植被",
            "noteEn": "Forest firelight feels dead on opaque leaves. Using Two-Sided Foliage with a warm subsurface tint lets embers glow through canopy edges while World-Position Offset drives subtle night wind.",
            "noteZh": "不透明叶片在火光下会显得发死。采用 Two-Sided Foliage 配合暖色次表面散射，让林间火光真正穿透叶缘，同时用 World Position Offset 驱动微风摇曳。",
            "shader": "Two-Sided Foliage Shading Model · Masked Opacity Cutout · Subsurface Scattering Color · World-Position Offset Wind"
          },
          "water": {
            "tabEn": "Single-Layer Water (M7–M8)",
            "tabZh": "单层水体 (M7–M8)",
            "titleEn": "One Master: Murky Jade by Day, Mirror Ink by Night",
            "titleZh": "同一母材质：白昼幽碧，长夜墨镜",
            "noteEn": "Both the daytime village stream and the midnight ritual river share a single master material – shifting only absorption, scattering, roughness, and dual panning normal speeds.",
            "noteZh": "白天的村溪与午夜的祭河共用一套水体母材质，仅通过调整吸收/散射色、粗糙度与双层流动法线速度，就完成了从浑浊碧玉到漆黑墨镜的氛围切换。",
            "shader": "UE 5.6 Single Layer Water · Dual-Scale Panning Normals · Absorption & Scattering Coefficients · Shared Master Instance"
          },
          "arch": {
            "tabEn": "Aged Architecture (M9–M12)",
            "tabZh": "风化古建 (M9–M12)",
            "titleEn": "Procedural Moss & Chipped Red Lacquer",
            "titleZh": "程序化青苔与剥落朱漆",
            "noteEn": "Modular pillars, roof tiles, and temple attics stay non-repetitive because wear is computed in shader space – top-down world normals grow damp moss while height-lerp chips red lacquer down to raw wood.",
            "noteZh": "模块化古建构件共享贴图却不显重复：通过向上的世界法线在顶面程序化生长青苔与积尘，并用 Height-Lerp 让朱红漆面自然剥落出底层旧木。",
            "shader": "Top-Down World-Normal Dirt/Moss Mask · Height-Lerp Lacquer Chipping · Shared Parameterized Master Instances"
          },
          "props": {
            "tabEn": "Props & Lantern (M13–M16)",
            "tabZh": "器物与灯笼 (M13–M16)",
            "titleEn": "Calligraphy Paper Lantern & Physical Flicker",
            "titleZh": "书法纸灯笼与物理联动微光",
            "noteEn": "The calligraphy paper lantern combines two-sided subsurface translucency, a gently flickering emissive parameter, and a paired point light so it reads faithfully both directly in camera and in wet reflections.",
            "noteZh": "书法纸灯笼结合双面次表面透光、微弱闪烁的自发光参数与联动点光源，确保它在镜头直射与湿润水面的反射中都具备真实体感。",
            "shader": "Two-Sided Subsurface Paper · Animated Emissive Flicker · Paired Real Point Light · Neutral-Sphere Look-Dev Validation"
          }
        },
        "cats": [
          "render"
        ]
      },
      "studies": [
        {
          "kickerEn": "01 · LIGHTING · CINEMATOGRAPHY",
          "kickerZh": "01 · 灯光 · 摄影与色彩",
          "titleEn": "From Misty Dawn to Burning Village Under Locked Exposure",
          "titleZh": "锁定曝光下从暮雾山村到焚村长夜的八场光影调度",
          "artEn": "The same stilt-house village had to read as serene at dusk, eerie under moonlight, and terrifying in firelight. Every material was calibrated on a neutral sphere first and Cine Camera exposure was locked per sequence inside Sequencer and Movie Render Queue – so real surface response, never auto-exposure drift, carried the story.",
          "artZh": "同一座吊脚楼山村需要在暮色安宁、幽暗古庙与黑夜焚毁之间自然过渡。所有材质先在中性光球下统一反照率基准，并在 Sequencer 与 Movie Render Queue 中逐镜头锁定电影机曝光——让真实材质反射而非自动曝光主导全片情绪。",
          "mechEn": "Neutral-Sphere Material Calibration · Locked Cine Camera Exposure · 8-Scene Fog/Moonlight/Firelight Passes · Sequencer & MRQ",
          "mechZh": "中性光球材质校准 · 锁定电影机曝光 · 八场雾/月光/火光布光 · Sequencer 与 MRQ 渲染队列",
          "media": [
            {
              "type": "video",
              "src": "assets/img/theFeeding/clip_fire.mp4",
              "poster": "assets/img/theFeeding/clip_fire_poster.jpg",
              "capEn": "From the film: the village in firelight",
              "capZh": "片中画面：火光中的村寨"
            },
            {
              "type": "video",
              "src": "assets/img/theFeeding/clip_peaks.mp4",
              "poster": "assets/img/theFeeding/clip_peaks_poster.jpg",
              "capEn": "From the film: the opening peaks in mist",
              "capZh": "片中画面：开场的雾中群峰"
            },
            {
              "type": "img",
              "src": "assets/img/theFeeding/r1_mountain.jpg",
              "capEn": "Western Hunan karst silhouette calibrated with exponential height fog at dusk",
              "capZh": "暮色指数高度雾下的湘西喀斯特山脉剪影"
            },
            {
              "type": "img",
              "src": "assets/img/theFeeding/r4_temple.jpg",
              "capEn": "Candlelit mountain temple interior driven by practical point lights & warm bounce",
              "capZh": "由孤烛实景光源与暖色漫反射主导的深山古庙内景"
            },
            {
              "type": "img",
              "src": "assets/img/theFeeding/r5_town.jpg",
              "capEn": "Stilt-house village before nightfall under locked twilight exposure",
              "capZh": "锁定暮光曝光下入夜前的吊脚楼村落"
            },
            {
              "type": "image",
              "src": "assets/img/theFeeding/r6_fire.jpg",
              "capEn": "Climax firelight – locked exposure lets embers and temple flames carry the frame",
              "capZh": "高潮火光镜头——锁定曝光后，余烬与祭火自然撑起整个画面层次"
            }
          ],
          "layout": "wide-3",
          "tocEn": "Lighting & Cinematography",
          "tocZh": "灯光与色彩弧线",
          "cats": [
            "render"
          ]
        },
        {
          "kickerEn": "02 · ENVIRONMENT ART · PCG & FOLIAGE",
          "kickerZh": "02 · 环境美术 · PCG 与植被",
          "titleEn": "Moss That Only Grows Where Sunlight Reaches",
          "titleZh": "只长在阳光照得到之处的苔藓",
          "artEn": "Heightfields alone soften overhangs, so I built two dedicated PCG graphs in Unreal 5.6. PCG_Cliff wraps modular rock meshes along spline contours via Blueprints to carve sheer karst walls; the second PCG Moss system samples a directional light vector against surface normals so damp moss only colonizes faces real sunlight can reach.",
          "artZh": "纯高度图无法表现陡峭的悬崖反斜面，因此我在 Unreal 5.6 中搭建了两套独立的 PCG 系统：PCG_Cliff 通过蓝图沿样条批量拼装岩石模块，塑出凌厉峭壁；第二套青苔 PCG 则对岩面法线与主光方向做采样计算，让青苔只生长在真实能照到阳光的受光面上。",
          "mechEn": "UE 5.6 PCG_Cliff Blueprint · Modular Rock Mesh Assembly · Light-Direction Vector Sampling · PCG Moss Density Graph",
          "mechZh": "UE 5.6 PCG_Cliff 蓝图 · 模块化岩石悬崖组装 · 主光方向向量采样 · PCG 青苔密度图",
          "media": [
            {
              "type": "video",
              "src": "assets/img/theFeeding/clip_forest.mp4",
              "poster": "assets/img/theFeeding/clip_forest_poster.jpg",
              "capEn": "From the film: firelight through the forest-floor foliage",
              "capZh": "片中画面：透过林下植被的火光"
            },
            {
              "type": "img",
              "src": "assets/img/theFeeding/pcg_cliff.jpg",
              "capEn": "PCG_Cliff spline system assembling vertical karst walls from modular rock meshes",
              "capZh": "PCG_Cliff 样条系统用模块化岩石实时组装垂直喀斯特崖壁"
            },
            {
              "type": "img",
              "src": "assets/img/theFeeding/pcg_graph.jpg",
              "fit": "contain",
              "capEn": "Custom Unreal PCG node graph controlling cliff scatter, scale variance, and pruning",
              "capZh": "控制岩石散布、缩放随机与碰撞剔除的 Unreal PCG 节点图"
            },
            {
              "type": "img",
              "src": "assets/img/theFeeding/pcg_moss.jpg",
              "capEn": "Light-aware PCG moss growing strictly along upward and sun-facing rock ledges",
              "capZh": "仅沿受光面与岩阶生长的光照感知 PCG 青苔实机效果"
            },
            {
              "type": "img",
              "src": "assets/img/theFeeding/pcg_sampling.jpg",
              "fit": "contain",
              "capEn": "Surface normal & directional-light dot-product sampling setup inside PCG",
              "capZh": "PCG 内部基于表面法线与光照方向点积的采样筛选逻辑"
            }
          ],
          "layout": "wide-3",
          "tocEn": "Environment · PCG & Foliage",
          "tocZh": "环境美术 · PCG 植被",
          "cats": [
            "art3d"
          ]
        },
        {
          "kickerEn": "03 · ENVIRONMENT ART · TERRAIN (GAEA)",
          "kickerZh": "03 · 环境美术 · 地形（Gaea）",
          "titleEn": "Sculpting Western Hunan Ridges Node by Node",
          "titleZh": "用侵蚀与水流节点塑形湘西喀斯特山脉",
          "artEn": "Rather than sculpting mountains by hand, I authored the valley’s geological history inside Gaea – layering tectonic karst peaks, hydraulic erosion, and debris flow masks so ridge silhouettes read naturally in deep mist before exporting heightfields and splat masks into Unreal 5.6.",
          "artZh": "我没有手工拉扯山体，而是在 Gaea 中逐节点构建地质演化——叠加喀斯特峰丛、水力侵蚀与泥石流冲沟遮罩，让远山剪影在浓雾中自然成立，再导出高精度高度图与权重遮罩进入 Unreal 5.6。",
          "mechEn": "Gaea Node Graph · Karst Peak & Hydraulic Erosion · Flow & Wear Splat Masks → UE 5.6 Landscape Mesh",
          "mechZh": "Gaea 节点图 · 喀斯特峰丛与水力侵蚀 · 水流/风化权重遮罩 → UE 5.6 地形导入",
          "media": [
            {
              "type": "img",
              "src": "assets/img/theFeeding/ter_gaea.jpg",
              "capEn": "Gaea terrain look-dev viewport with eroded karst ridges and valley basin",
              "capZh": "Gaea 视口中的喀斯特山脊与谷地侵蚀形态"
            },
            {
              "type": "img",
              "src": "assets/img/theFeeding/gaea_1.jpg",
              "fit": "contain",
              "capEn": "Gaea procedural node graph driving erosion, flow lines, and heightfield export",
              "capZh": "驱动山体侵蚀、水流纹理与高度图导出的 Gaea 节点图"
            },
            {
              "type": "img",
              "src": "assets/img/theFeeding/ter_mesh.jpg",
              "capEn": "Imported Unreal 5.6 landscape mesh calibrated to village scale and camera framing",
              "capZh": "导入 Unreal 5.6 并按村落尺度与镜头构图校准的地形网格"
            }
          ],
          "layout": "wide-3",
          "tocEn": "Environment · Terrain (Gaea)",
          "tocZh": "环境美术 · 地形",
          "cats": [
            "art3d"
          ]
        },
        {
          "layout": "wide-3",
          "tocEn": "3D Modeling & Look-Dev",
          "tocZh": "3D 建模与视觉开发",
          "kickerEn": "04 · 3D MODELING · LOOK-DEV",
          "kickerZh": "04 · 3D 建模 · 视觉开发",
          "titleEn": "Weathered Cliffs, Carved Deity & Candlelit Priestess",
          "titleZh": "潮湿崖壁、古庙神像与烛火中的祭司",
          "artEn": "Before animating a single camera move, I tested how damp Western Hunan stone, gilded wood, and painted silk hold up against volumetric mountain fog. Every silhouette needed to read clearly in low light without looking muddy.",
          "artZh": "在铺开镜头运动前，我先测试了湘西潮湿青石、斑驳木雕与织锦在山间体积雾中的质感表现，确保低照度下每个剪影依然清晰有力。",
          "mechEn": "Modular Temple Columns · Carved Deity Statue · Priestess Look-Dev · Locked EV100 Exposure Rig in UE 5.6",
          "mechZh": "模块化庙宇立柱 · 神像雕刻 · 女祭司视觉开发 · UE 5.6 锁定 EV100 曝光环境",
          "media": [
            {
              "type": "image",
              "src": "assets/img/theFeeding/r2_cliffs.jpg",
              "capEn": "Cliffside approach framed through damp mist",
              "capZh": "山雾掩映下的悬崖石阶远景"
            },
            {
              "type": "image",
              "src": "assets/img/theFeeding/r3_statue.jpg",
              "capEn": "Carved shrine deity catching warm candlelight",
              "capZh": "承接暖色烛光的古庙神像"
            },
            {
              "type": "image",
              "src": "assets/img/theFeeding/r4_priestess.jpg",
              "capEn": "Priestess close-up balancing silver ornament speculars and fog",
              "capZh": "祭司近景：平衡银饰高光与环境雾气"
            }
          ],
          "cats": [
            "render",
            "art3d"
          ]
        },
        {
          "kickerEn": "05 · CHARACTER FX · CLOTH SIMULATION",
          "kickerZh": "05 · 角色特效 · 布料解算",
          "titleEn": "Patterning Heavy Ritual Cloth Without Hand Clipping",
          "titleZh": "多层厚重披风打版、修版解算与无穿模缓存",
          "artEn": "Her layered hooded cloak had to feel heavy with mountain dampness yet survive sweeping ritual gestures. I drafted the 2D sewing patterns in Marvelous Designer, adjusted sleeve drapes and collision thickness against the animated MetaHuman body to eliminate hand poke-through, and baked the final cloth motion as Alembic geometry caches.",
          "artZh": "多层兜帽披风既要有被山雾浸湿的垂坠重量，又不能在大幅度祭祀手势中穿模。我在 Marvelous Designer 中实打实完成 2D 纸样打版与缝合，针对角色动作反复修正袖口版型与碰撞厚度以消除手部穿插，最终导出 Alembic 几何缓存回引擎渲染。",
          "mechEn": "Marvelous Designer 2D Pattern Drafting · Multi-Layer Cloth Sim · Collision Offset Fix · Alembic Cache to UE 5.6",
          "mechZh": "Marvelous Designer 2D 打版缝制 · 多层布料解算 · 手势穿模碰撞修正 · Alembic 几何缓存导入 UE 5.6",
          "media": [
            {
              "type": "img",
              "src": "assets/img/theFeeding/cl_md.jpg",
              "capEn": "Marvelous Designer 3D drape simulation of the layered hooded ritual cloak",
              "capZh": "Marvelous Designer 中的多层兜帽祭祀披风 3D 垂坠解算"
            },
            {
              "type": "img",
              "src": "assets/img/theFeeding/cl_ui.jpg",
              "fit": "contain",
              "capEn": "2D sewing pattern layout and fabric physical preset tuning in Marvelous Designer",
              "capZh": "Marvelous Designer 2D 纸样排布与面料物理参数调校"
            },
            {
              "type": "img",
              "src": "assets/img/theFeeding/cl_split.jpg",
              "capEn": "Before/after cloak re-simulation eliminating hand clipping during ritual gestures",
              "capZh": "修正手势穿模前后的披风解算对比，最终以 Alembic 缓存回引擎"
            }
          ],
          "layout": "wide-3",
          "tocEn": "Cloth Simulation",
          "tocZh": "布料解算",
          "cats": [
            "art3d"
          ]
        },
        {
          "kickerEn": "06 · CHARACTER ART · RIGGING & RETARGETING",
          "kickerZh": "06 · 角色美术 · 绑定与重定向",
          "titleEn": "An Elder’s Stoop That Survives Retargeting",
          "titleZh": "经得起重定向的老者身形",
          "artEn": "The elderly priestess was sculpted in MetaHuman Creator with weathered eye tension and a subtle forward stoop. Because stock retargeters broke her shoulders and pelvis on Mixamo clips, I authored a custom T-pose & pelvis-offset IK Retargeter in Unreal 5.6, layered with Live Link Face performance capture for intimate close-ups.",
          "artZh": "年迈女祭司在 MetaHuman 中精细调整了眼角纹路、颧骨张力与微微前倾的驼背体态。针对默认重定向在 Mixamo 动作上出现的肩部坍塌与骨盆错位，我制作了自定义 T-Pose 与骨盆补偿的 IK Retargeter，并叠加 Live Link Face 实时面捕完成近景微表情表演。",
          "mechEn": "MetaHuman DNA Sculpting · Custom Mixamo → MetaHuman IK Retargeter · Pelvis & Shoulder Correction · Live Link Face",
          "mechZh": "MetaHuman DNA 雕塑 · 自定义 Mixamo→MetaHuman IK 重定向 · 骨盆与肩部修正 · Live Link 面捕",
          "media": [
            {
              "type": "img",
              "src": "assets/img/theFeeding/mh_face.jpg",
              "capEn": "MetaHuman facial sculpt focusing on weathered skin tension and shadowed eye sockets",
              "capZh": "MetaHuman 面部雕塑：强化岁月纹路与深陷眼窝的暗场可读性"
            },
            {
              "type": "img",
              "src": "assets/img/theFeeding/mh_body.jpg",
              "capEn": "Body silhouette calibration with aged posture and ritual proportion tests",
              "capZh": "角色体态与微微驼背轮廓的身材比例校准"
            },
            {
              "type": "img",
              "src": "assets/img/theFeeding/mh_retarget.jpg",
              "fit": "contain",
              "capEn": "Custom Mixamo-to-MetaHuman IK Retargeter alignment resolving pelvis & shoulder drift",
              "capZh": "解决骨盆偏移与肩部挤压的自定义 Mixamo → MetaHuman IK 重定向配置"
            },
            {
              "type": "img",
              "src": "assets/img/theFeeding/livelink.jpg",
              "capEn": "Live Link Face facial capture driving close-up expressions inside Unreal 5.6",
              "capZh": "Unreal 5.6 中通过 Live Link Face 实时驱动特写面部表演"
            }
          ],
          "layout": "split-rev",
          "tocEn": "Character Art & Rigging",
          "tocZh": "角色与绑定重定向",
          "cats": [
            "art3d"
          ]
        },
        {
          "kickerEn": "07 · PRE-PRODUCTION · RESEARCH & STORYBOARDS",
          "kickerZh": "07 · 前期制作 · 调研与分镜",
          "titleEn": "Grounding Folklore in Silverwork, Stilt Houses & Shot Beats",
          "titleZh": "扎根苗族银饰、吊脚楼建筑与分镜叙事节奏",
          "artEn": "Before opening Gaea or Unreal, I gathered visual references on Western Hunan stilt-house joinery and Miao silver headdresses, translating them into hand-drawn storyboards that locked every camera reveal and lighting beat.",
          "artZh": "在打开 Gaea 与 Unreal 之前，我系统搜集了湘西吊脚楼结构与苗族银饰工艺参考，并绘制分镜脚本提前锁定全片镜头揭晓与光影情绪转折。",
          "mechEn": "Miao Silverwork & Stilt-House Visual Research · Hand-Drawn Storyboards · Shot-by-Shot Mood Continuity",
          "mechZh": "苗族银饰与吊脚楼建筑考据 · 手绘分镜脚本 · 逐镜头光影情绪规划",
          "media": [
            {
              "type": "img",
              "src": "assets/img/theFeeding/ref_miao_silver.jpg",
              "capEn": "Visual reference – Miao silverwork motifs informing costume and temple ornament",
              "capZh": "文化视觉参考 — 启发角色服饰与古庙纹样的苗族银饰工艺"
            },
            {
              "type": "img",
              "src": "assets/img/theFeeding/ref_stilt.jpg",
              "capEn": "Visual reference – Western Hunan timber stilt-house proportions and damp mountain slate",
              "capZh": "文化视觉参考 — 湘西木构吊脚楼比例与潮湿青石山村"
            },
            {
              "type": "img",
              "src": "assets/img/theFeeding/sb_1.jpg",
              "fit": "contain",
              "capEn": "Scene 02 / Town – Storyteller VO, burning town flashback, and pressing past the ‘禁’ warning gate",
              "capZh": "前期分镜 Scene 02 / Town：说书人旁白、焚城闪回与越过「禁」字山门"
            },
            {
              "type": "img",
              "src": "assets/img/theFeeding/sb_2.jpg",
              "fit": "contain",
              "capEn": "Scene 03 / Priest (Night) – Quiet temple entry, ritual push-in, crawling insects, tipped candle & bridge escape",
              "capZh": "前期分镜 Scene 03 / Priest (Night)：夜入古庙、祭司推镜、虫群攀身、烛火倾倒与跃桥逃生"
            }
          ],
          "layout": "wide-2",
          "tocEn": "Pre-Production & Storyboards",
          "tocZh": "前期调研与分镜",
          "cats": [
            "stage"
          ]
        }
      ],
      "docStack": "Unreal Engine 5.6 · PCG · Gaea · MetaHuman · Live Link · Marvelous Designer · Sequencer / MRQ",
      "viewdocUrl": "viewdoc/theFeeding.html"
    },
    "sdMaterialTool": {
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
    },
    "headspace": {
      "slug": "headspace",
      "title": "Headspace",
      "year": "2026",
      "statusEn": "Work in Progress",
      "statusZh": "制作中 · WIP",
      "roleEn": "Technical Artist & Tool Engineer · 14-Person Studio (USC CTIN 594)",
      "roleZh": "技术美术与工具工程师 · 十四人工作室（USC CTIN 594）",
      "medium": "Interactive World · Unreal Engine 5.8 & Houdini",
      "passLabel": "Voronoi & Wireframe Pass",
      "finalImg": "assets/img/headspace/hs_hero_duet.jpg",
      "videoType": "mp4",
      "videoUrl": "assets/img/headspace/l05_finale.mp4",
      "videoPoster": "assets/img/headspace/hs_hero_duet.jpg",
      "videoHasAudio": false,
      "studiesHeadEn": "Shaders, Houdini Destruction, Level 5 & Studio Tooling",
      "studiesHeadZh": "着色器、Houdini 破碎、第五关导演系统与团队工具链",
      "visionEn": "A 14-person Unreal Engine 5.8 narrative studio game (USC CTIN 594) following Mia inside her fracturing inner world – from the tear path flowing out of her eye to a giant guitar bridge and a collapsing spiral piano. As Technical Artist & Tool Engineer, I own Level 5 from prototype to build, connect all levels through C++ level streaming, write daily Python/C++ editor tools, and craft real-time Substrate shaders and Houdini destruction that directors can cue live.",
      "visionZh": "USC CTIN 594 十四人工作室研发的 Unreal Engine 5.8 叙事游戏，讲述主角 Mia 穿行于自身崩裂内心世界的旅程——从眼眶流出的泪河、巨型吉他弦桥，到轰然崩塌的螺旋钢琴。作为团队技术美术与工具工程师，我从原型到打包全权负责第五关、以 C++ 串联全流程关卡流式加载、开发团队日常使用的 Python/C++ 编辑器插件，并打造可由导演实时调度的 Substrate 材质与 Houdini 破碎系统。",
      "studies": [
        {
          "kickerEn": "01 · VFX · DESTRUCTION (HOUDINI)",
          "kickerZh": "01 · 特效 · 破碎（Houdini）",
          "titleEn": "Memories That Break on Cue",
          "titleZh": "按节拍碎裂的记忆",
          "artEn": "Each act ends with a memory breaking apart, and each break has to land on a story beat. The LED wall that spells MIA cracks outward from a single impact into 64 glass shards; the piano bursts as 78 whole keys that slow and hang in the air instead of falling. Both are authored in Houdini and played back in Unreal as baked animation, so the timing belongs to the director, not to a runtime simulation.",
          "artZh": "每一幕都以一段记忆的碎裂收尾，而每次碎裂都必须踩在叙事节拍上。拼出 MIA 的 LED 墙从一次撞击向外龟裂成 64 片玻璃；钢琴则以 78 个完整琴键迸散，随后减速、悬停在空中而不坠落。两者都在 Houdini 中制作，再以烘焙动画在 Unreal 中回放，节奏由导演掌控，而不是交给运行时模拟。",
          "mechEn": "Houdini RBD Glass Fracture & Bullet Solver · Closed-Form VEX Key Choreography · One Rigid Bone per Piece · Baked Skeletal Animation in UE 5.8 · Niagara Sparks & Ash",
          "mechZh": "Houdini RBD 玻璃破碎与 Bullet 解算 · 闭式 VEX 琴键编排 · 每块碎片一根刚性骨骼 · Unreal 5.8 烘焙骨骼动画 · Niagara 火花与灰烬",
          "media": [
            {
              "type": "video",
              "src": "assets/img/headspace/mia_shatter.mp4",
              "poster": "assets/img/headspace/mia_shatter_poster.jpg",
              "capEn": "64-shard Houdini RBD glass fracture on the MIA LED wall with Niagara sparks",
              "capZh": "MIA LED 墙 64 片 Houdini RBD 玻璃破碎与 Niagara 火花"
            },
            {
              "type": "video",
              "src": "assets/img/headspace/piano_collapse.mp4",
              "poster": "assets/img/headspace/piano_collapse_poster.jpg",
              "capEn": "78 individual piano keys choreographed in VEX to burst and suspend mid-air",
              "capZh": "78 枚独立琴键通过 VEX 编排实现迸散并悬停半空"
            },
            {
              "type": "img",
              "src": "assets/img/headspace/mia_led.jpg",
              "capEn": "Emissive LED matrix look-dev prior to impact fracture",
              "capZh": "碎裂前 MIA 发光 LED 阵列材质与表面视觉开发"
            }
          ],
          "layout": "wide-3",
          "tocEn": "VFX · Houdini Fracture",
          "tocZh": "VFX · 破碎与坍塌",
          "cats": [
            "vfx"
          ]
        },
        {
          "kickerEn": "02 · SHADERS · SUBSTRATE MATERIALS",
          "kickerZh": "02 · 着色器 · Substrate 材质",
          "titleEn": "A River of Tears, Drawn With One Spline",
          "titleZh": "一条样条画出的泪河",
          "artEn": "The path out of Mia’s eye had to run downhill, bead on the steep cheek, fall away as a waterfall and ripple under every footstep, all without a fluid simulation. A level designer edits one spline and clicks once; the tool carves the channel and writes flow, depth and shore data into the mesh, and a translucent Substrate material turns that data into water that reddens as it deepens.",
          "artZh": "从 Mia 眼中流出的泪径要顺坡而下，在陡峭的脸颊上凝成水珠，在边缘坠成瀑布，并在每一步脚下泛起涟漪，而且不依赖流体模拟。关卡设计师只需编辑一条样条并点击一次：工具会刻出河道，把流向、深度与岸线数据写进网格，再由半透明 Substrate 材质把这些数据变成越深越红的泪水。",
          "mechEn": "Python & Geometry Script Spline Tool · Flow / Depth / Shore Data in UV0–UV3 · Substrate Slab with Colored Transmittance · Two-Phase Flow Map · Footstep Ripples via MPC",
          "mechZh": "Python 与 Geometry Script 样条工具 · UV0–UV3 存储流向/深度/岸线数据 · Substrate Slab 有色透射 · 双相位 Flow Map · 材质参数集驱动脚步涟漪",
          "media": [
            {
              "type": "video",
              "src": "assets/img/headspace/tearpath_flow.mp4",
              "poster": "assets/img/headspace/tearpath_cheek.jpg",
              "capEn": "Two-phase flow map & depth-driven transmittance running down Mia’s cheek",
              "capZh": "沿脸颊流淌的双相位 Flow Map 与深度透射变色"
            },
            {
              "type": "video",
              "src": "assets/img/headspace/tearpath_walk.mp4",
              "poster": "assets/img/headspace/tearpath_walk_poster.jpg",
              "capEn": "Live footstep ripples driven by Material Parameter Collection",
              "capZh": "由 Material Parameter Collection 实时触发的脚步涟漪"
            },
            {
              "type": "img",
              "src": "assets/img/headspace/tearpath_waterfall.jpg",
              "capEn": "Tear-Path Substrate shader extended across a surreal vertical waterfall drop",
              "capZh": "延展至超现实垂直瀑布落差的 Tear-Path Substrate 着色器"
            },
            {
              "type": "img",
              "src": "assets/img/headspace/mat_graph.jpg",
              "fit": "contain",
              "capEn": "Unreal 5.8 Substrate material graph driving colored transmittance and ripple blending",
              "capZh": "驱动有色透射与涟漪混合的 Unreal 5.8 Substrate 材质节点图"
            }
          ],
          "layout": "split",
          "tocEn": "Shaders · Tear-Path",
          "tocZh": "着色器 · 泪痕路径",
          "cats": [
            "render"
          ]
        },
        {
          "kickerEn": "03 · TECHNICAL ART · PROFILING & TOOLS",
          "kickerZh": "03 · 技术美术 · 性能与工具",
          "titleEn": "Keeping a 14-Person Unreal 5.8 Build Shippable",
          "titleZh": "让十四人 Unreal 5.8 工程随时可打包交付",
          "artEn": "I wrote four internal Unreal tools – Perf Checker, QA Start Points, Level Flow (C++), and Headspace Tools (Python) – each with written team docs. One-click asset audits flag heavy textures, materials, and draw-call spikes across device tiers so the team clears bottlenecks in planned batch passes.",
          "artZh": "我为团队编写了四套内部工具——Perf Checker、QA Start Points、Level Flow（C++）与 Headspace Tools（Python）并配齐使用指南。一键资产巡检可按设备档位标出贴图、材质与绘制调用瓶颈，让十四人工程始终保持可流畅运行的交付状态。",
          "mechEn": "C++ Level Flow & Streaming · Python Editor Tools · One-Click Asset & GPU Budget Audit · Packaged Build QA",
          "mechZh": "C++ 关卡流式加载 · Python 编辑器工具 · 一键资产与 GPU 预算巡检 · 打包版本质检",
          "media": [
            {
              "type": "img",
              "src": "assets/img/headspace/perf_asset_audit.jpg",
              "fit": "contain",
              "capEn": "Perf Checker one-click asset audit flagging oversized textures & material instruction spikes",
              "capZh": "Perf Checker 一键资产巡检：按档位标出超标贴图与高指令数材质"
            },
            {
              "type": "img",
              "src": "assets/img/headspace/perf_play_profile.jpg",
              "fit": "contain",
              "capEn": "In-game GPU & frame-time profiling view validating Level 5 performance budget",
              "capZh": "第五关实机 GPU 帧时间剖析与性能预算验证界面"
            },
            {
              "type": "img",
              "src": "assets/img/headspace/perf_l05_marked.jpg",
              "fit": "contain",
              "capEn": "Level 5 annotated performance pass highlighting draw-call & shader hotspots cleared before milestone build",
              "capZh": "第五关性能标注图：在里程碑打包前逐项清理的绘制调用与着色器热点"
            }
          ],
          "layout": "wide-3",
          "tocEn": "Tech Art · Profiling & Audit",
          "tocZh": "技术美术 · 性能巡检",
          "cats": [
            "tools"
          ]
        },
        {
          "kickerEn": "04 · ANIMATION · MOCAP PIPELINE",
          "kickerZh": "04 · 动画 · 动捕管线",
          "titleEn": "Blocking Seven Memories From Phone Video",
          "titleZh": "用手机视频先排出七段记忆",
          "artEn": "Because Level 5 timing couldn’t wait for the mocap studio, I built a MediaPipe pose-tracking pipeline that turns iPhone rehearsal clips into Unreal mannequin animation – allowing the seven shadow memories to be blocked weeks early, then swapped cleanly when suit capture arrived.",
          "artZh": "为让第五关在正式动捕前数周就能排演节奏，我搭建了基于 MediaPipe 的手机视频姿态追踪管线，将 iPhone 排练视频转为 Unreal 骨骼曲线，后续正式动捕数据无缝替换同一骨架。",
          "mechEn": "MediaPipe Landmarks → Filtered 15-Bone CurveTable · Suit-Capture Drop-In · MetaHuman IK Retargeter · Marvelous Designer",
          "mechZh": "MediaPipe 姿态追踪 → 滤波 15 骨骼 CurveTable · 正式动捕无缝替换 · MetaHuman IK 重定向 · Marvelous Designer 打版",
          "media": [
            {
              "type": "img",
              "src": "assets/img/headspace/mocap_landmarks.jpg",
              "fit": "contain",
              "capEn": "MediaPipe 3D pose landmark extraction from iPhone rehearsal footage",
              "capZh": "从 iPhone 排练视频提取的 MediaPipe 3D 姿态关节点"
            },
            {
              "type": "img",
              "src": "assets/img/headspace/mocap_raw_vs_refined.jpg",
              "fit": "contain",
              "capEn": "Raw landmark jitter vs. filtered 15-bone CurveTable ready for Unreal Mannequin",
              "capZh": "原始追踪抖动与滤波后的 15 骨骼 Unreal CurveTable 对比"
            },
            {
              "type": "img",
              "src": "assets/img/headspace/mocap_shadows_ingame.jpg",
              "capEn": "Seven shadow-memory silhouettes blocked in-engine weeks ahead of studio suit capture",
              "capZh": "在正式动捕前数周即完成引擎内站位与节奏排演的七段影子记忆"
            },
            {
              "type": "image",
              "src": "assets/img/headspace/mocap_curves.jpg",
              "capEn": "Smoothed 15-bone CurveTables ready for Unreal Sequencer",
              "capZh": "平滑滤波后的 15 骨骼曲线表，可直接接入 Unreal Sequencer"
            }
          ],
          "layout": "split-rev",
          "tocEn": "Animation · Phone-Video Mocap",
          "tocZh": "动画 · 手机视频动捕",
          "cats": [
            "art3d",
            "tools"
          ]
        },
        {
          "layout": "wide-3",
          "tocEn": "Character Art & Cloth",
          "tocZh": "角色服装与布料",
          "kickerEn": "05 · CHARACTER ART · CLOTH (MARVELOUS DESIGNER)",
          "kickerZh": "05 · 角色美术 · 布料（Marvelous Designer）",
          "titleEn": "Dressing Mia and Alex: Marvelous Designer to MetaHuman",
          "titleZh": "为 Mia 与 Alex 着装：从 Marvelous Designer 到 MetaHuman",
          "artEn": "Mia the guitarist wears denim bib overalls over a ribbed henley; Alex the pianist a shirt with rolled sleeves, a knit vest and pleated trousers. Both outfits are patterned, sewn and simulated in Marvelous Designer, so collars, cuffs and hems belong to the garment, then detailed in Blender and fitted to the MetaHumans in Unreal. Playing the piano is Alex’s key animation, so his outfit was reviewed seated and reaching.",
          "artZh": "吉他手 Mia 穿牛仔背带裤配罗纹亨利衫；钢琴手 Alex 穿挽袖衬衫、针织背心与打褶长裤。两套服装都在 Marvelous Designer 中打版、缝合并完成布料解算，衣领、袖口与下摆都是衣服本身的一部分；随后在 Blender 中补充细节，再适配到 Unreal 里的 MetaHuman 上。弹琴是 Alex 最关键的动画，所以他的服装专门在坐姿与伸手姿态下检查。",
          "mechEn": "Marvelous Designer Patterns & Cloth Simulation · Blender Detailing & Accessories · MetaHuman Fitting in UE 5.8 · Reusable Body Mask · One Master Character (BP_MC_Mia) via IK Retargeter",
          "mechZh": "Marvelous Designer 打版与布料解算 · Blender 细节与配饰 · UE 5.8 MetaHuman 适配 · 可复用身体遮罩 · 经 IK 重定向的统一主角色（BP_MC_Mia）",
          "media": [
            {
              "type": "video",
              "src": "assets/img/headspace/alex_outfit_turntable.mp4",
              "poster": "assets/img/headspace/alex_outfit_turntable_poster.jpg",
              "capEn": "Alex outfit 360° turntable",
              "capZh": "Alex 服装 360° 转盘展示"
            },
            {
              "type": "image",
              "src": "assets/img/headspace/alex_outfit_poses.jpg",
              "capEn": "Pose testing Alex seated and reaching, where belt and waist breaks show most",
              "capZh": "Alex 坐姿与伸手姿态测试：腰带与腰线最容易穿帮之处"
            },
            {
              "type": "video",
              "src": "assets/img/headspace/mia_outfit_turntable.mp4",
              "poster": "assets/img/headspace/mia_outfit_turntable_poster.jpg",
              "capEn": "Mia outfit 360° turntable",
              "capZh": "Mia 服装 360° 转盘展示"
            }
          ],
          "cats": [
            "art3d"
          ]
        },
        {
          "kickerEn": "06 · LEVEL ART · STAGING & CINEMATICS",
          "kickerZh": "06 · 关卡美术 · 调度与镜头",
          "titleEn": "From Giant Guitar Strings to a Spiral Piano",
          "titleZh": "从巨型吉他弦到螺旋琴键",
          "artEn": "Level 5 pivots the story from Act 2 into Act 3. Mia walks giant guitar strings while memories of Alex play on TV screens; a single Blueprint Fall Director drives her body, camera, lighting, and audio from the same clock as the strings strain, snap, and drop her into a darker spiral piano below.",
          "artZh": "第五关承接第二幕到第三幕的叙事转折：Mia 踏上巨型吉他弦，由同一个蓝图 Fall Director 统一驱动角色身体、运镜、灯光与音频时钟，在琴弦绷紧断裂的瞬间坠入下方幽暗的螺旋钢琴。",
          "mechEn": "BP_GuitarPiano_FallDirector · Single-Clock Body/Camera/Light Sync · Unbound Post-Process Grade · Hidden-Mesh Shadow Continuity",
          "mechZh": "BP_GuitarPiano_FallDirector 统一时钟导演 · 角色/运镜/灯光同步 · 无边界后处理调色 · 隐藏网格阴影延续",
          "media": [
            {
              "type": "video",
              "src": "assets/img/headspace/l05_strings.mp4",
              "poster": "assets/img/headspace/l05_strings_poster.jpg",
              "capEn": "Walking the giant guitar strings above Act 2’s memory space",
              "capZh": "行走在巨型吉他弦桥上的第五关开场调度"
            },
            {
              "type": "video",
              "src": "assets/img/headspace/l05_fall.mp4",
              "poster": "assets/img/headspace/l05_fall_poster.jpg",
              "capEn": "Single-clock Fall Director syncing string snap, camera roll, and lighting shift",
              "capZh": "Fall Director 同步驱动断弦、运镜翻转与灯光骤变"
            },
            {
              "type": "video",
              "src": "assets/img/headspace/l05_alex.mp4",
              "poster": "assets/img/headspace/l05_alex_poster.jpg",
              "capEn": "Shadow memory staging of Alex projected along the descent",
              "capZh": "坠落途中浮现的 Alex 影子记忆群像"
            }
          ],
          "layout": "wide-3",
          "tocEn": "Environment · Level 05",
          "tocZh": "场景 · 第五关机关",
          "cats": [
            "render"
          ]
        }
      ],
      "docStack": "Unreal Engine 5.8 · Houdini · Substrate Materials · Python & C++ Editor Tools · MetaHuman · Marvelous Designer · Niagara",
      "viewdocUrl": "viewdoc/headspace.html"
    },
    "niceShift": {
      "slug": "niceShift",
      "title": "The Nice Shift",
      "year": "2026",
      "roleEn": "Gameplay Engineer, Sound Designer & Tools · USC CTIN 541 (Team of 5)",
      "roleZh": "玩法程序、声音设计与工具开发 · USC CTIN 541（五人团队）",
      "medium": "First-Person Narrative Horror · Unity 6 · CTIN 541 Final Project",
      "finalImg": "assets/img/niceShift/st_crawl.jpg",
      "videoType": "mp4",
      "videoUrl": "assets/img/niceShift/trailer.mp4",
      "videoPoster": "assets/img/niceShift/thumbnail.webp",
      "videoHasAudio": true,
      "module": "NiceShift",
      "visionEn": "The Nice Shift is a first-person horror game about a night job at a toy factory. You sit at one desk with four walls around you: good toys go out, bad toys go into the fire, and whatever you are not looking at gets closer. On a team of five I built the systems behind that rule, designed the sound that tells you which wall to turn to, and wrote the Unity art-swap plugin that kept gameplay from waiting on final models.",
      "visionZh": "《The Nice Shift》是一款第一人称恐怖游戏，讲述在玩具工厂上夜班的故事。你坐在一张桌前，四面是墙。好的玩偶放行，坏的送进火里，而你没在看的东西，会慢慢靠近。我是团队的工程师，搭建了支撑这条规则的系统；也是声音设计师，用空间音效告诉你该转向哪一面墙；同时编写了 Unity Art Swap 美术替换插件，让玩法开发完全不必等待终版模型。",
      "studies": [],
      "docStack": "Unity 6 · C# · URP · Editor Tooling · Input System · 3D Audio · MIDI & Sampler Composition · Perforce",
      "viewdocUrl": "viewdoc/niceShift.html"
    },
    "littleWorld": {
      "slug": "littleWorld",
      "title": "Little World",
      "year": "2026",
      "roleEn": "Sole Art & Character Technical Artist · Team of 2 (USC CTIN 534)",
      "roleZh": "全美术与角色技术美术 · 双人团队（USC CTIN 534）",
      "medium": "VR Dark-Ride Experience · Maya & Unreal 5.8",
      "passLabel": "Porcelain X-Ray & UV Pass",
      "finalImg": "assets/img/littleWorld/ue_hero.jpg",
      "videoType": "mp4",
      "videoUrl": "assets/img/littleWorld/littleworld_ending_web.mp4",
      "videoPoster": "assets/img/littleWorld/thumbnail.webp",
      "videoHasAudio": true,
      "studiesHeadEn": "VR Hands, HLSL Singing Faces, Shared Rigging & VR Lighting",
      "studiesHeadZh": "VR 双手、HLSL 歌唱表情、共享骨架与 VR 暗黑骑乘布光",
      "visionEn": "A two-person VR dark-ride experience (USC CTIN 534, Unreal Engine 5.8 + Quest Pro via Link) where you paddle through candlelit canals and sing with twenty-three porcelain dolls – until the river drops away, you wake up inside a doll, and hear your own recorded voice sing back from the approaching boat. I owned all art and technical art: sculpting and retopologizing the tracked first-person hands in Maya, rigging the shared 23-doll cast, authoring 116 material instances, diegetic VR song UI, MetaHuman visitor, and GPU frame-budget optimization.",
      "visionZh": "USC CTIN 534 双人合作 VR 暗黑游船体验（Unreal Engine 5.8 + Quest Pro）：你划船驶入烛光运河，与二十三个瓷偶对唱——直到河道骤然坠落，你在其中一个瓷偶体内醒来，听见载着“片刻前的自己”的小船驶来并回放你刚才录下的歌声，最终成为游乐设施的一部分。我负责全部美术与技术美术：在 Maya 中亲手雕刻并重拓扑第一人称追踪双手、搭建 23 个瓷偶共享骨架、116 个材质实例、船头情景式歌唱 UI、访客 MetaHuman 与 VR 帧率优化。",
      "studies": [
        {
          "kickerEn": "01 · CHARACTER TECH ART · VR HANDS (MAYA → UNREAL)",
          "kickerZh": "01 · 角色技术美术 · VR 双手（Maya → Unreal）",
          "titleEn": "The Most-Watched Asset in the Game, in Nine Steps",
          "titleZh": "全场被注视最久的资产：九个步骤",
          "artEn": "Your hands never leave the frame on a VR boat ride, which makes them the most-watched asset in the game. I sculpted them from scratch to 244k triangles for natural knuckle landmarks and delicate wrist planes, then retopologized by hand in Maya to 12.7k, packing edge loops around every knuckle and the wrist so gripping an oar or pointing never collapses the silhouette. A normal bake carries the fine creases and tendon shading onto the light mesh at no extra draw-call or vertex cost. The rig spreads forearm roll across lowerarm_r, two twist joints and a wrist helper, so skin turns gradually from elbow to wrist instead of pinching like a candy wrapper, with every vertex capped at four influences for VR. Eight keyed poses blend continuously as your real hand opens, grips, pinches or points under Quest Pro tracking, and three named sockets (Grip, Palm, Index-Tip), sized to a 2.2 cm oar handle, let gameplay attach props with no offset guesswork. Then the ride turns: you wake inside a doll, and the same 25-joint skeleton is suddenly wearing glazed porcelain, ball-jointed fingers and a costume cuff.",
          "artZh": "手部追踪让双手在整个 VR 游船过程中始终处于视线焦点。我亲手雕刻了 24.4 万面高模，细化指节骨点与腕部自然转折。 在 Maya 中手工重拓扑至 1.27 万面游戏低模，在指节与手腕等大形变区域加密循环边，确保握桨与指向姿态轮廓干净不塌陷。 将高模的指节细纹与肌腱起伏烘焙至轻量法线贴图，在不增加 VR 顶点开销的前提下保留近距离真实质感。前臂旋转由两根扭转关节与腕部辅助关节共同分担，彻底消除手腕“拧麻花”穿帮，同时严格控制每顶点不超过 4 根骨骼影响以适配 VR。八个关键姿态随玩家真实手部的张开、抓握、捏合与指向在 Quest Pro 手部追踪中实时混合。导出 Grip、Palm、Index-Tip 三个命名插槽（按 2.2 cm 船桨握径校准），让玩法代码直接吸附道具，无需反复手调偏移。 当玩家在瓷偶体内醒来时，双手无缝切换为釉面瓷质前臂、球形关节手指与戏服袖口，并蒙皮至完全相同的 25 关节骨架。",
          "mechEn": "244k Sculpt → 12.7k Game Mesh · High-to-Low Normal Bake · 25-Joint Hand Rig · 2 Twist Joints + Wrist Helper · Max 4 Influences/Vertex · 8 Keyed Poses per Hand · Grip / Palm / Index-Tip Sockets · SK_FP_DollArm on the Shared Skeleton",
          "mechZh": "24.4 万面雕刻 → 1.27 万面游戏模型 · 高模到低模法线烘焙 · 25 关节手部骨架 · 2 根扭转关节 + 腕部辅助 · 每顶点最多 4 个影响 · 每只手 8 组关键姿态 · Grip / Palm / Index-Tip 插槽 · 共用骨架的 SK_FP_DollArm",
          "media": [
            {
              "type": "img",
              "src": "assets/img/littleWorld/v2_fp_sculpt.jpg",
              "capEn": "Step 1 · High-poly sculpt, 244k triangles",
              "capZh": "步骤 1 · 24.4 万面高模雕刻",
              "fit": "contain"
            },
            {
              "type": "img",
              "src": "assets/img/littleWorld/v2_fp_low_wire.jpg",
              "capEn": "Step 2 · Manual Maya retopology, 12.7k triangles",
              "capZh": "步骤 2 · Maya 手工重拓扑，1.27 万面",
              "fit": "contain"
            },
            {
              "type": "img",
              "src": "assets/img/littleWorld/v2_fp_low_normal.jpg",
              "capEn": "Step 3 · Skin-detail normal bake",
              "capZh": "步骤 3 · 皮肤细节法线烘焙",
              "fit": "contain"
            },
            {
              "type": "img",
              "src": "assets/img/littleWorld/v2_fp_weights.jpg",
              "capEn": "Step 4 · 25-joint skin weights, max 4 influences per vertex",
              "capZh": "步骤 4 · 25 关节蒙皮权重，每顶点最多 4 个影响",
              "fit": "contain"
            },
            {
              "type": "video",
              "src": "assets/img/littleWorld/v2_fp_twist.mp4",
              "poster": "assets/img/littleWorld/v2_fp_twist_poster.jpg",
              "capEn": "Step 5 · Forearm twist test: no candy-wrapper pinching at extreme wrist angles",
              "capZh": "步骤 5 · 前臂扭转测试：极限腕部角度下不“拧麻花”"
            },
            {
              "type": "video",
              "src": "assets/img/littleWorld/v2_fp_hand_poses.mp4",
              "poster": "assets/img/littleWorld/v2_fp_hand_poses_poster.jpg",
              "capEn": "Step 6 · Eight keyed poses blending across open, grip, pinch and point",
              "capZh": "步骤 6 · 张开、抓握、捏合、指向等八组关键姿态混合"
            },
            {
              "type": "img",
              "src": "assets/img/littleWorld/v2_pose_sheet.jpg",
              "capEn": "Step 7 · The eight keyed poses: Relaxed, Open, Reach, Point, Pinch, Palm Up, Relaxed Grip and Grip",
              "capZh": "步骤 7 · 八组关键姿态：放松、张开、伸手、指向、捏合、掌心向上、松握与抓握",
              "fit": "contain"
            },
            {
              "type": "img",
              "src": "assets/img/littleWorld/v2_fp_grip_socket.jpg",
              "capEn": "Step 8 · Grip, Palm and Index-Tip sockets sized to the oar",
              "capZh": "步骤 8 · 按船桨握径校准的 Grip、Palm、Index-Tip 插槽",
              "fit": "contain"
            },
            {
              "type": "img",
              "src": "assets/img/littleWorld/v2_fp_dollarm.jpg",
              "capEn": "Step 9 · Porcelain doll arm on the same 25-joint skeleton",
              "capZh": "步骤 9 · 蒙皮到同一套 25 关节骨架的瓷偶手臂",
              "fit": "contain"
            }
          ],
          "layout": "wide-3",
          "tocEn": "VR Hands · Sculpt to Tracked Poses",
          "tocZh": "VR 双手 · 从雕刻到追踪姿态",
          "cats": [
            "art3d"
          ]
        },
        {
          "kickerEn": "02 · ANIMATION · FACIAL SHADER (HLSL)",
          "kickerZh": "02 · 动画 · 面部着色器（HLSL）",
          "titleEn": "Painted Faces That Learn to Sing",
          "titleZh": "学会歌唱的手绘面孔",
          "artEn": "Blend-shape lip-sync on twenty-three dolls would have meant another rig layer, so the faces are painted instead: four base faces, each with three sung vowels and a pinpoint stare saved for the moment the ride turns. In Unreal the mouths become a material layer that covers the painted smile and opens with the song, driven by a few scalar parameters the singing logic already animates.",
          "artZh": "给二十三个瓷偶做混合变形口型意味着再加一层绑定，于是表情改用手绘：四张基础面孔，各配三个歌唱元音，以及一张留给游乐变调那一刻的针尖瞳孔凝视。进入 Unreal 后，嘴型成为一层材质，盖住原本画上的微笑并随歌声开合，只由歌唱逻辑本就在驱动的几个标量参数控制。",
          "mechEn": "20 Face Textures on One Shared UV Layout · Custom HLSL Mouth Layer · 2×2 Mouth Atlas with Normal Map · SingAmount / MouthShape / MouthOpen Parameters",
          "mechZh": "20 张面部贴图共用同一 UV 布局 · 自定义 HLSL 嘴型图层 · 2×2 嘴型图集与法线 · SingAmount / MouthShape / MouthOpen 参数",
          "media": [
            {
              "type": "video",
              "src": "assets/img/littleWorld/v2_face_swap.mp4",
              "poster": "assets/img/littleWorld/v2_face_swap_poster.jpg",
              "capEn": "Real-time HLSL mouth-atlas switching driven directly by gameplay singing parameters",
              "capZh": "由歌唱参数实时驱动的 HLSL 嘴型图集切换"
            },
            {
              "type": "img",
              "src": "assets/img/littleWorld/v2_face_states.jpg",
              "fit": "contain",
              "capEn": "Painted base smiles, three sung vowels, and the pinpoint stare state on one shared UV",
              "capZh": "共用同一 UV 布局的基础微笑、三组元音口型与针尖凝视表情"
            }
          ],
          "layout": "compare",
          "tocEn": "Animation · Singing Faces",
          "tocZh": "面部动画与着色器",
          "cats": [
            "render",
            "art3d"
          ]
        },
        {
          "kickerEn": "03 · CHARACTER ART · SHARED RIG (MAYA)",
          "kickerZh": "03 · 角色美术 · 共享骨骼绑定（Maya）",
          "titleEn": "Twenty-Three Dolls, One Skeleton",
          "titleZh": "二十三个瓷偶，一副骨架",
          "artEn": "Every doll wears its own costume, wig and headwear over one base body, and all twenty-three share a single 13-joint skeleton, so any clip plays on any doll. When the cast was redesigned late into porcelain, with sculpted heads, painted faces and fingered hands, the new surfaces were skinned to the same joints and the level and its fourteen clips kept working untouched.",
          "artZh": "每个瓷偶在同一副基础身体上穿着各自的服饰、假发与头饰，二十三个角色共用一副 13 关节骨架，任何一段动画都能在任何一个瓷偶身上播放。制作后期把全员重做成瓷质质感时，新的雕刻头部、手绘面孔与带手指的双手仍蒙皮到原有关节上，关卡与十四段动画因此原封不动地继续工作。",
          "mechEn": "Maya 13-Joint Shared Skeleton · IK/FK Arm Chains · Referenced Rig, Control-Only Clips · 14-Clip Library on One Unreal Skeleton Asset",
          "mechZh": "Maya 13 关节共享骨架 · IK/FK 手臂链 · 引用绑定、仅关键控制器的动画片段 · 14 段动画共用一个 Unreal Skeleton 资产",
          "media": [
            {
              "type": "video",
              "src": "assets/img/littleWorld/v2_anim_doll_library.mp4",
              "poster": "assets/img/littleWorld/v2_anim_doll_library_poster.jpg",
              "capEn": "14-clip animation library playing across dolls sharing one 13-joint skeleton",
              "capZh": "14 段动画在共享 13 关节骨架的不同瓷偶间无缝复用"
            },
            {
              "type": "img",
              "src": "assets/img/littleWorld/v2_cast.jpg",
              "capEn": "Full 23-doll porcelain cast lineup skinned to the single master rig",
              "capZh": "蒙皮至同一母骨架的 23 位瓷偶全员阵容"
            },
            {
              "type": "img",
              "src": "assets/img/littleWorld/maya_rig_xray.jpg",
              "fit": "contain",
              "capEn": "X-ray skeleton view of the 13-joint master rig shared across all 23 dolls",
              "capZh": "23 个瓷偶共享的 13 关节母骨架 X-Ray 透视图"
            },
            {
              "type": "img",
              "src": "assets/img/littleWorld/maya_texel_checker.jpg",
              "fit": "contain",
              "capEn": "UV & texel density validation ensuring consistent crispness in VR close-up",
              "capZh": "确保 VR 近景清晰一致的 UV 与纹素密度棋盘格校验"
            }
          ],
          "layout": "split",
          "tocEn": "3D Character & Rigging",
          "tocZh": "角色与共享骨骼绑定",
          "cats": [
            "art3d"
          ]
        },
        {
          "kickerEn": "04 · LIGHTING · ATMOSPHERE & VFX",
          "kickerZh": "04 · 灯光 · 氛围与特效",
          "titleEn": "Lit Like a Real Theme-Park Dark Ride",
          "titleZh": "按真实暗黑骑乘布景打光与 Niagara 特效",
          "artEn": "The showroom is lit the way a real dark ride is: colored key lights on the stage flats, gels on the sets and a small under-light for every pedestal, so each doll stays readable against black inside a VR frame budget. The Niagara systems share four small FX materials; the stylized water runs in the final ride, and the flame study shown here comes from the VFX test level.",
          "artZh": "展厅按真实暗黑骑乘的方式布光：舞台景片上的彩色主光、布景上的色纸，以及每个底座下的一盏小底光，让每个瓷偶在 VR 帧预算内依然能从黑暗中被读清。Niagara 系统共用四种小型特效材质；风格化水体用在最终成品中，这里展示的火焰研究来自特效测试关卡。",
          "mechEn": "UE 5.8 VR Forward Shading · MSAA 2× · Instanced Stereo · Pedestal Under-Lights · 4 Shared Niagara FX Materials",
          "mechZh": "UE 5.8 VR 前向渲染 · MSAA 2× · Instanced Stereo · 底座底光 · 4 套共享 Niagara 特效材质",
          "media": [
            {
              "type": "img",
              "src": "assets/img/littleWorld/ue_showroom_wide.jpg",
              "capEn": "Porcelain pavilion wide staging lit with colored stage gels and pedestal under-lights",
              "capZh": "采用舞台色纸主光与底座底光调度的瓷偶展厅全景"
            },
            {
              "type": "img",
              "src": "assets/img/littleWorld/ue_farewell_bridge.jpg",
              "capEn": "Finale canal and candlelit farewell bridge before the drop",
              "capZh": "坠落前的终章运河与烛光告别桥"
            },
            {
              "type": "img",
              "src": "assets/img/littleWorld/ue_fx_water.jpg",
              "capEn": "Niagara canal water & cascade FX study built on lightweight VR-safe shaders",
              "capZh": "适配 VR 帧预算的 Niagara 运河水流特效研究"
            },
            {
              "type": "img",
              "src": "assets/img/littleWorld/ue_fx_fire.jpg",
              "capEn": "Flipbook candle & torch flame Niagara system carried into the final dark ride",
              "capZh": "应用于最终成片的 Niagara 序列帧烛火特效"
            }
          ],
          "layout": "wide-2",
          "tocEn": "Lighting & VFX",
          "tocZh": "灯光氛围与特效",
          "cats": [
            "render",
            "vfx"
          ]
        },
        {
          "layout": "wide-3",
          "tocEn": "3D Modeling · Props & Boat",
          "tocZh": "3D 建模 · 游船与道具",
          "kickerEn": "05 · 3D MODELING · PROPS & SETS (MAYA)",
          "kickerZh": "05 · 3D 建模 · 道具与布景（Maya）",
          "titleEn": "Building the Ride Boat, Paper Lanterns & Clockwork Props",
          "titleZh": "打造暗黑游船、灯笼与发条舞台道具",
          "artEn": "A great dark ride feels handcrafted down to the rivets on the boat bow and the paper lanterns swaying overhead. Every prop was modeled to stay crisp up close in VR while animating on simple, hypnotic clockwork loops.",
          "artZh": "优秀的游船体验经得起 VR 凑近细看——从船头铆钉、摇曳纸灯笼到机械发条小道具，都以轻量化拓扑配合催眠般的机械循环动画驱动。",
          "mechEn": "Maya Sub-D / Low-Poly Assets · Shared Trim Sheets · Lightweight Looping Rig Animations · Built for 90 FPS VR",
          "mechZh": "Maya 细分/低模资产 · 共享 Trim Sheet · 轻量循环绑定动画 · 面向 90 FPS VR",
          "media": [
            {
              "type": "image",
              "src": "assets/img/littleWorld/maya_asset_RideBoat.jpg",
              "capEn": "Hero dark-ride boat modeled for first-person VR seating",
              "capZh": "为第一人称 VR 乘坐视角打造的游船主资产"
            },
            {
              "type": "image",
              "src": "assets/img/littleWorld/maya_asset_PaperLantern.jpg",
              "capEn": "Paper lantern asset with warm translucent shading",
              "capZh": "暖色透光纸灯笼资产"
            },
            {
              "type": "video",
              "src": "assets/img/littleWorld/anim_props.mp4",
              "poster": "assets/img/littleWorld/anim_props_poster.jpg",
              "capEn": "Clockwork props animated in real-time loops",
              "capZh": "机械发条道具实时循环动画"
            }
          ],
          "cats": [
            "art3d"
          ]
        },
        {
          "kickerEn": "06 · OPTIMIZATION · VR PERFORMANCE & ASSET PIPELINE",
          "kickerZh": "06 · 优化 · VR 性能与资产管线",
          "titleEn": "A Frame Rate That Holds in the Headset",
          "titleZh": "在头显里稳得住的帧率",
          "artEn": "Tethered VR forgives nothing, so the last pass was about cost. I profiled GPU captures and turned off global Substrate on the unlit water to keep the headset smooth, and built a JSON-sidecar export pipeline that carries 163 assets from Maya into Unreal. The visitor you glimpse in mirrors and replays is a MetaHuman I designed for the ride.",
          "artZh": "有线 VR 对帧率毫不留情，所以最后一轮工作都花在成本上：我通过 GPU 抓帧关闭无必要的全局 Substrate，稳住头显帧率；搭建带 JSON 描述文件的导出管线，把 163 件资产从 Maya 送进 Unreal。镜面与回放中出现的访客，则是我为这段旅程制作的 MetaHuman。",
          "mechEn": "MetaHuman Visitor · 163-Asset JSON Sidecar Pipeline · Forward Shading + MSAA 2×",
          "mechZh": "MetaHuman 访客 · 163 件资产 JSON 导出管线 · 前向渲染 + MSAA 2×",
          "media": [
            {
              "type": "img",
              "src": "assets/img/littleWorld/ue_metahuman.jpg",
              "capEn": "Visitor MetaHuman & Tethered VR Profiling",
              "capZh": "访客 MetaHuman 与头显帧率剖析",
              "fit": "contain"
            }
          ],
          "layout": "wide-1",
          "tocEn": "VR Performance & Pipeline",
          "tocZh": "VR 性能与管线",
          "cats": [
            "tools"
          ]
        }
      ],
      "docStack": "Maya Modeling, Rigging & Animation · Unreal Engine 5.8 VR · Material Instances & Custom HLSL · Niagara VFX",
      "viewdocUrl": "viewdoc/littleWorld.html",
      "windowImg": "assets/img/littleWorld/thumbnail.webp"
    },
    "rhythmEcho": {
      "slug": "rhythmEcho",
      "title": "Rhythm: Echo of the Disciple",
      "year": "2025",
      "roleEn": "Producer, Developer & Technical Artist (Team of 9 · 2 Weeks)",
      "roleZh": "制作人、程序与技术美术（9 人团队 · 两周开发）",
      "medium": "Audio-Reactive Rhythm World · Unreal Engine 5.6",
      "passLabel": "Emissive & Acoustic Pass",
      "finalImg": "assets/img/rhythmEcho/cover.jpg",
      "videoType": "youtube",
      "videoUrl": "https://www.youtube-nocookie.com/embed/724kNPAQR84?rel=0",
      "studiesHeadEn": "Quartz Audio Clock, Relic Look-Dev & Reactive Lumen Lighting",
      "studiesHeadZh": "Quartz 音频时钟、乐器圣物视觉与 Lumen 响应式光照",
      "visionEn": "Built in two weeks for the Global Game Jam × WIPO Next Great IP Game Jam (20-minute playable demo), Rhythm: Echo of the Disciple turns traditional ethnic-minority instruments – drum, gupiaoqin, and lusheng – into playable relics. Sound bends the light: Quartz-scheduled beats ripple directly through dusk skies, stone shrines, and Lumen bounce light, turning the entire mountain temple into a responsive stage fixture.",
      "visionZh": "在 Global Game Jam × WIPO（Next Great IP Game Jam）两周内完成的 20 分钟可玩版本。《Rhythm: Echo of the Disciple》将中国少数民族传统乐器——鼓、古瓢琴与芦笙化作可演奏的圣物。声音实时牵动光线：由 Unreal Quartz 音频时钟驱动的节拍穿透暮色天光、石龛与 Lumen 漫反射，让整座山间古刹化作一座可演奏的光影舞台。",
      "studies": [
        {
          "kickerEn": "01 · SHADERS · AUDIO-REACTIVE SKY",
          "kickerZh": "01 · 着色器 · 声光联动天空",
          "titleEn": "A Clock You Can Hear, a Sky You Can Read",
          "titleZh": "听得见的时钟，读得懂的天空",
          "artEn": "A rhythm game feels wrong the moment the frame rate dips, so every note is scheduled on Unreal’s Quartz audio clock and charted in bars and beats, the same language the composer writes in. Above it, each realm gets its own time of day from one sky system tuned per level: a low dusk sun behind the ridge, then volumetric clouds lit from below under a field of stars.",
          "artZh": "帧率一掉，节奏游戏的手感立刻就不对了，所以每个音符都由 Unreal 的 Quartz 音频时钟调度，并用小节与拍来写谱，与作曲者使用的语言一致。在它之上，每个界域都由同一套天空系统按关卡调出各自的时辰：先是山脊后低垂的暮日，再是星野之下被自下而上照亮的体积云。",
          "mechEn": "Quartz Audio Clock · Charts in Bars & Beats as Data Assets · Beat-Space Hit Windows · Ultra Dynamic Sky Tuned per Realm · Volumetric Clouds & Height Fog",
          "mechZh": "Quartz 音频时钟 · 以小节与拍编写的数据资产谱面 · 拍空间判定窗口 · 逐界域调校的 Ultra Dynamic Sky · 体积云与高度雾",
          "media": [
            {
              "type": "video",
              "src": "assets/img/rhythmEcho/clip_sky.mp4",
              "poster": "assets/img/rhythmEcho/clip_sky_poster.jpg",
              "capEn": "Gameplay capture: the star field over the altar",
              "capZh": "实机画面：祭坛上方的星空"
            },
            {
              "type": "video",
              "src": "assets/img/rhythmEcho/clip_clouds.mp4",
              "poster": "assets/img/rhythmEcho/clip_clouds_poster.jpg",
              "capEn": "Gameplay capture: volumetric clouds lit from below",
              "capZh": "实机画面：自下而上被照亮的体积云"
            },
            {
              "type": "img",
              "src": "assets/img/rhythmEcho/sky_ridge.jpg",
              "capEn": "Low dusk sun tuned behind the mountain ridge for the opening shrine realm",
              "capZh": "开篇神龛界域中调校于山脊背后的低垂暮日"
            },
            {
              "type": "img",
              "src": "assets/img/rhythmEcho/sky_stars.jpg",
              "capEn": "Starfield & under-lit volumetric clouds tuned for the night trial realm",
              "capZh": "夜晚试炼界域中的星野与自下而上照亮的体积云"
            }
          ],
          "layout": "wide-2",
          "tocEn": "Shaders · Audio-Reactive Sky",
          "tocZh": "着色器 · 声光天空",
          "cats": [
            "render"
          ]
        },
        {
          "kickerEn": "02 · LIGHTING · VISUAL GUIDANCE",
          "kickerZh": "02 · 灯光 · 视觉引导",
          "titleEn": "Light as the Game’s Voice",
          "titleZh": "让光替游戏开口",
          "artEn": "Light sets each realm’s mood, and it is also how the game speaks to the player: warm means play this, green means correct, and a light that goes dark means a stage is done. The whole project is fully dynamic, lit with Lumen and virtual shadow maps under a fixed exposure, so every sky could keep changing until the final hours of the jam and still look exactly as graded.",
          "artZh": "光决定每个界域的情绪，也是游戏对玩家说话的方式：暖色意味着“来演奏”，绿色意味着“正确”，熄灭的灯意味着这一段已经完成。整个项目采用全动态光照，以 Lumen 与虚拟阴影贴图配合固定曝光，所以直到 Game Jam 的最后几个小时，天空仍可随时调整，并始终保持调色时的样子。",
          "mechEn": "Lumen GI & Reflections · Virtual Shadow Maps · No Baked Lighting · Fixed Exposure · Progress-Gated Puzzle Lights · Merged Static Meshes",
          "mechZh": "Lumen 全局光照与反射 · 虚拟阴影贴图 · 无烘焙光照 · 固定曝光 · 按进度分组的谜题灯光 · 合并静态网格",
          "media": [
            {
              "type": "video",
              "src": "assets/img/rhythmEcho/clip_light.mp4",
              "poster": "assets/img/rhythmEcho/clip_light_poster.jpg",
              "capEn": "Gameplay capture: the drum in its pool of light during a rhythm trial",
              "capZh": "实机画面：节奏试炼中，光池里的鼓"
            },
            {
              "type": "img",
              "src": "assets/img/rhythmEcho/gate_dusk.jpg",
              "capEn": "Shrine gate lit with fully dynamic Lumen GI under fixed dusk exposure",
              "capZh": "固定暮光曝光下全动态 Lumen 全局光照驱动的神龛之门"
            },
            {
              "type": "img",
              "src": "assets/img/rhythmEcho/orb.jpg",
              "capEn": "Audio-reactive shrine orb shifting hue and bounce intensity on beat",
              "capZh": "随节拍改变色相与漫反射强度的音频响应灵珠"
            },
            {
              "type": "img",
              "src": "assets/img/rhythmEcho/stage_tree.jpg",
              "capEn": "World Tree sanctuary staging with progress-gated altar lighting",
              "capZh": "带进度联动祭台灯光的世界树圣殿调度"
            },
            {
              "type": "img",
              "src": "assets/img/rhythmEcho/itch_1.jpg",
              "capEn": "In-game trial chamber showing warm playable beacons vs. cool architectural stone",
              "capZh": "实机乐器试炼之间：暖色交互信标与冷色石材的清晰对照"
            }
          ],
          "layout": "wide-3",
          "tocEn": "Lighting · Visual Guidance",
          "tocZh": "灯光与视觉引导",
          "cats": [
            "render"
          ]
        },
        {
          "kickerEn": "03 · LOOK-DEV · HERO PROPS",
          "kickerZh": "03 · 视觉开发 · 主道具",
          "titleEn": "Drum, Gupiaoqin and Lusheng as Relics",
          "titleZh": "化作圣物的鼓、古瓢琴与芦笙",
          "artEn": "The instruments of China’s ethnic-minority music traditions are the relics of this world and the keepers of each realm. The art team modeled them; I placed, lit and surfaced them in engine. Each one rests in a pool of warm light against cool marble, so the playable object is always the brightest, warmest thing in frame, and a correct hit answers with a flash of its own light.",
          "artZh": "中国少数民族音乐传统中的乐器，是这个世界的圣物，也是各界域的守关者。模型由美术团队制作，我负责在引擎内摆放、布光与赋材质：每件乐器都安放在一汪暖光里，衬着冷色的大理石，让可演奏之物永远是画面中最亮、最暖的存在；每次击中，它都以自身的光回应。",
          "mechEn": "In-Engine Material Application · Gold & Silver Relic Master Materials · Marble, Red Granite & Oxidized Metal Altars · Warm Key on Cool Stone · Per-Instrument Hit Light",
          "mechZh": "引擎内材质赋予 · 金银圣物母材质 · 大理石、红花岗岩与氧化金属祭台 · 冷石暖光 · 逐乐器击中反馈灯",
          "media": [
            {
              "type": "img",
              "src": "assets/img/rhythmEcho/inst_drum.jpg",
              "capEn": "Ritual drum surfaced with gold-and-lacquer master materials under warm altar key light",
              "capZh": "在祭台暖主光下以金漆母材质渲染的圣物鼓"
            },
            {
              "type": "img",
              "src": "assets/img/rhythmEcho/inst_gupiaoqin.jpg",
              "capEn": "Gupiaoqin relic staged against cool carved stone for instant silhouette clarity",
              "capZh": "衬于冷色石雕前的古瓢琴圣物，确保一眼读清交互焦点"
            },
            {
              "type": "img",
              "src": "assets/img/rhythmEcho/inst_lusheng.jpg",
              "capEn": "Lusheng bamboo-and-silver shader look-dev with reactive hit-light feedback",
              "capZh": "具备击中闪光反馈的芦笙竹银材质视觉开发"
            }
          ],
          "layout": "wide-3",
          "tocEn": "Look-Dev · Folk Relics",
          "tocZh": "视觉开发 · 古乐器道具",
          "cats": [
            "render"
          ]
        },
        {
          "layout": "wide-2",
          "tocEn": "Environment · Shrine Vistas",
          "tocZh": "环境美术 · 神龛探索",
          "kickerEn": "04 · ENVIRONMENT ART · LEVEL VISTAS",
          "kickerZh": "04 · 环境美术 · 关卡远景",
          "titleEn": "Guiding Players Across Foggy Ridges Without a Single HUD Arrow",
          "titleZh": "不用一颗箭头 UI，靠光柱与回声指引山脊探索",
          "artEn": "Instead of cluttering the screen with minimaps or objective markers, each awakened shrine sends a resonant light pulse across the mist – inviting players to follow color temperature and echo distance like a lantern trail.",
          "artZh": "画面里没有任何小地图或任务箭头。每唤醒一座神龛，光脉冲便穿过山雾与远景呼应，玩家顺着色温变化与回声方向自然前行。",
          "mechEn": "Real-Time Unreal Engine 5.6 Lumen Captures · Distance-Faded Shrines · Emissive Resonance Paths · Dusk Atmospheric Scattering",
          "mechZh": "Unreal Engine 5.6 Lumen 实机截图 · 远景雾效衰减 · 自发光共鸣路径 · 暮色大气散射",
          "media": [
            {
              "type": "image",
              "src": "assets/img/rhythmEcho/itch_2.jpg",
              "capEn": "Resonant shrine vista across the dusk valley",
              "capZh": "暮色山谷中彼此呼应的神龛远景"
            },
            {
              "type": "image",
              "src": "assets/img/rhythmEcho/itch_3.jpg",
              "capEn": "Following harmonic light cues up the ridge",
              "capZh": "循着和声光影线索登上山脊"
            }
          ],
          "cats": [
            "art3d"
          ]
        }
      ],
      "docStack": "Unreal Engine 5.6 · Quartz Audio Clock · Lumen Real-Time GI · Reactive Blueprint Systems",
      "viewdocUrl": "viewdoc/rhythmEcho.html",
      "windowImg": "assets/img/rhythmEcho/thumbnail.webp"
    },
    "lastCall": {
      "slug": "lastCall",
      "title": "Last Call",
      "year": "2026",
      "roleEn": "2D Artist, Python Balance Modeler & Web Engineer",
      "roleZh": "2D 美术、Python 数值建模与网页开发",
      "medium": "Cooperative Tabletop Card Game · 4 Players · 8 Rounds · Figma & Python",
      "finalImg": "assets/img/lastCall/thumbnail.webp",
      "studiesHeadEn": "Character Design, Card & Board Art, Balance Math & Online Table",
      "studiesHeadZh": "角色设计、卡牌与版图美术、数值推演与线上牌桌",
      "visionEn": "Last Call is a 4-player cooperative action-queue tabletop game (25–30 min, 8 rounds) about running a busy bar for one night: earn $26+ Revenue ($28+ to become famous) while keeping room Pressure below 8 and ensuring no customer ends the night at Intoxication 4. Beyond designing the full 2D illustration system, cards, board, and double-sided backs in Figma, I stepped in with Python mathematical modeling to rebalance the entire numerical economy – and built a serverless web companion (online four-player tables and a mobile round timer) so live tables run timed and silent planning phases seamlessly.",
      "visionZh": "《Last Call》是一款 4 人合作行动队列桌游（8 回合，25–30 分钟）：玩家扮演调酒师、服务员、保安与经理，合力经营一夜喧闹酒吧——既要赚够 $26 营收（$28+ 成为网红名店），又必须将全场压力（Pressure）控制在 8 以下且收官时无人醉酒至 4 级。作为团队美术，我在 Figma 中完成了整套 2D 角色、卡牌、最终版图与双面牌背视觉体系；同时主动用 Python 建立数学模型重写了全盘数值平衡，并上线了无需服务器的网页伴随应用（四人线上牌桌与手机回合计时器）。",
      "externalLinks": [
        {
          "labelEn": "Play Last Call Online / Launch Table Companion →",
          "labelZh": "在线试玩 Last Call / 启动桌游伴随计时器 →",
          "url": "https://yolanda6iu.github.io/Last-Call-Demo/"
        }
      ],
      "studies": [
        {
          "kickerEn": "01 · CHARACTER DESIGN · STAFF & CUSTOMERS",
          "kickerZh": "01 · 角色设计 · 员工与顾客",
          "titleEn": "Four Staff, Ten Customers, One Folded-Paper Style",
          "titleZh": "四位员工、十位顾客，同一种折纸风格",
          "artEn": "The bar is staffed and filled by fourteen people folded out of the same paper: one origami style of smooth low-poly facets and folded-paper shading. Four playable staff – Bartender, Server, Bouncer and Manager – front the individual A/B action-queue player mats. The customers grew from 6 to 10 distinct patrons in v1022: The Regular, Karaoke Star, First Date, Off-Duty Chef, Sports Fan, Tourist, The Lightweight, The Night Owl, The Big Spender and The Designated Driver.",
          "artZh": "所有角色都采用同一种折纸风格：平滑的低多边形切面与折纸般的明暗。我为四位可扮演的酒吧员工（调酒师、服务员、保安、经理）绘制了用于个人 A/B 行动槽桌垫的专属立绘，并在 v1022 最终版把顾客从 6 位扩展到 10 位性格鲜明的酒吧常客。",
          "mechEn": "14 Original Characters · 4 Playable Role Portraits · 10 Customers · Geometric Flat Vector Style · Figma",
          "mechZh": "14 个原创角色 · 4 位职业立绘 · 10 位顾客 · 扁平几何矢量风格 · Figma",
          "media": [
            {
              "type": "img",
              "src": "assets/img/lastCall/art_characters.jpg",
              "capEn": "Top row: the four playable staff. Below: the ten customers",
              "capZh": "上排：四位可扮演员工；下方：十位顾客",
              "fit": "contain"
            }
          ],
          "layout": "wide-1",
          "tocEn": "Character Design",
          "tocZh": "角色设计",
          "cats": [
            "art2d"
          ]
        },
        {
          "kickerEn": "02 · ILLUSTRATION · PROPS & EVENT ICONS",
          "kickerZh": "02 · 插画 · 道具与事件图标",
          "titleEn": "Twenty-Six Spot Illustrations for Actions and Night Events",
          "titleZh": "26 幅行动与夜间事件小插画",
          "artEn": "Every action earns its own small still life on warm cream – Beer, Wine, Cocktail, Drink + Food, Cover Charge, Break It Up, Happy Hour, Comp a Round and more. When the night turns on the players, the palette turns with it: the 14 Night Events drop into deep midnight navy, so a room crisis can never be mistaken for a player action. Big Tipper, Argument, Last Call Rush, I Can Drive, Karaoke Encore, Surprise Inspection, Celebrity Visit and Game Night Final are among them.",
          "artZh": "每一种行动都有一幅暖米色底的原创扁平几何插画。14 张夜间事件则换成深邃的午夜蓝与星点装饰，一眼区分“外界突发事件”与“玩家行动牌”——涵盖土豪小费、酒客争执、打烊抢单、酒驾劝阻与球赛决赛夜等。",
          "mechEn": "12 Action Illustrations · 14 Night Event Illustrations · Custom Vector Iconography · Cream for Actions, Midnight Navy for Events",
          "mechZh": "12 幅行动插画 · 14 幅夜间事件插画 · 原创矢量图标 · 行动用暖米色，事件用午夜蓝",
          "media": [
            {
              "type": "img",
              "src": "assets/img/lastCall/art_props.jpg",
              "capEn": "Top: the 12 action illustrations. Bottom: the 14 Night Event illustrations",
              "capZh": "上：12 幅行动插画；下：14 幅夜间事件插画",
              "fit": "contain"
            }
          ],
          "layout": "wide-1",
          "tocEn": "Props & Event Icons",
          "tocZh": "道具与事件图标",
          "cats": [
            "art2d"
          ]
        },
        {
          "kickerEn": "03 · GRAPHIC DESIGN · CARD LAYOUT (FRONT & BACK)",
          "kickerZh": "03 · 平面设计 · 卡牌版式（正面与背面）",
          "titleEn": "Six Decks You Can Read From Across the Table",
          "titleZh": "隔着牌桌也能读懂的六套牌",
          "artEn": "Terracotta (Bartender), teal (Server), ochre (Bouncer) and indigo (Manager) let players read who queued what across the table in half a second. Each customer card carries a 0→4 color-ramped Intoxication tracker designed for laminated dry-erase play. The backs use a concentric Art Deco diamond lattice across all six decks, so face-down draw piles, locked plans and discarded cards stay visually cohesive and unmistakable during 60-second timed planning.",
          "artZh": "砖红（调酒师）、青绿（服务员）、琥珀黄（保安）与靛蓝（经理）四大高辨识色系，让玩家隔着牌桌半秒读懂行动队列。顾客牌底部集成 0→4 渐进色醉酒槽，专为过塑白板笔擦写设计。全部 6 套牌组使用同构的嵌套菱形几何牌背，在 60 秒紧张规划与暗置抽牌时兼顾秩序感与极高辨识度。",
          "mechEn": "56 × 78 mm Action Cards (40, 4 Role Palettes) · 47 × 66 mm Customer Deck · 14 Midnight-Navy Event Cards · 6 Color-Matched Double-Sided Backs · Long-Edge Duplex Bleed & Registration",
          "mechZh": "56 × 78 mm 行动牌（40 张，4 套职业配色）· 47 × 66 mm 顾客牌 · 14 张午夜蓝事件牌 · 6 套配色双面牌背 · 长边双面印刷出血与对位",
          "media": [
            {
              "type": "img",
              "src": "assets/img/lastCall/cards_actions.jpg",
              "capEn": "Four Color-Coded Role Decks (40 Action Cards)",
              "capZh": "四职业色系行动牌组（共 40 张）",
              "fit": "contain"
            },
            {
              "type": "img",
              "src": "assets/img/lastCall/cards_events.jpg",
              "capEn": "Midnight-Navy Night Event Deck",
              "capZh": "深蓝星夜视觉基调的夜间事件牌",
              "fit": "contain"
            },
            {
              "type": "img",
              "src": "assets/img/lastCall/cards_customers.jpg",
              "capEn": "Ten Illustrated Customers with Write-and-Wipe Intoxication Tracks",
              "capZh": "10 位定制顾客立绘与可擦写醉酒刻度",
              "fit": "contain"
            },
            {
              "type": "img",
              "src": "assets/img/lastCall/cards_backs.jpg",
              "capEn": "Double-Sided Art Deco Diamond Card Backs",
              "capZh": "双面印刷装饰艺术菱形牌背",
              "fit": "contain"
            }
          ],
          "layout": "wide-2",
          "tocEn": "Card Layout · Front & Back",
          "tocZh": "卡牌版式 · 正面与背面",
          "cats": [
            "art2d"
          ]
        },
        {
          "kickerEn": "04 · GRAPHIC DESIGN · BOARD & PLAYER MATS",
          "kickerZh": "04 · 平面设计 · 版图与玩家桌垫",
          "titleEn": "One Laminated Board for the Whole Bar",
          "titleZh": "一张过塑大版图，装下整间酒吧",
          "artEn": "A standalone laminated tabletop board consolidates the 6-seat Bar Floor, the unified Pressure track (0–8 with a Silent Planning warning at 5+), the $0–$30 Revenue track ($26 Goal / $28 Famous) and dedicated Night Events and Customers card zones. The four player mats carry the staff portraits, which remained unchanged from the v1015 print through the v1022 final edition.",
          "artZh": "独立设计的过塑桌游大版图：清晰分区呈现 6 席酒吧座位、单一压力主轴（0–8，5+ 标示静默规划警戒）、$0–$30 营收轨（标注 $26 过关与 $28 传奇名店），以及夜间事件与顾客牌堆位。四张玩家桌垫使用员工立绘，这组视觉资产自 v1015 首版定稿后一直延续至 v1022 最终版。",
          "mechEn": "Laminated Board Art Asset · Unified Pressure 0–8 Track · $0–$30 Revenue Scale · 6-Seat Bar Floor · 4 Player Mats",
          "mechZh": "过塑版图美术资产 · 统一的 0–8 压力轨 · $0–$30 营收刻度 · 6 席酒吧座位 · 4 张玩家桌垫",
          "media": [
            {
              "type": "img",
              "src": "assets/img/lastCall/final_board.jpg",
              "capEn": "Final Laminated Bar Floor Board (v1022 Art Asset)",
              "capZh": "最终过塑酒吧大版图（v1022 美术资产）",
              "fit": "contain"
            },
            {
              "type": "img",
              "src": "assets/img/lastCall/role_portraits.jpg",
              "capEn": "Player Mat Character Illustrations (Carried Forward from v1015)",
              "capZh": "玩家桌垫角色立绘（v1 延续至最终版）",
              "fit": "contain"
            }
          ],
          "layout": "wide-2",
          "tocEn": "Board & Player Mats",
          "tocZh": "版图与玩家桌垫",
          "cats": [
            "art2d"
          ]
        },
        {
          "kickerEn": "05 · GAME DESIGN · SYSTEMS & BALANCING",
          "kickerZh": "05 · 游戏设计 · 系统与数值平衡",
          "titleEn": "Rebuilding the 8-Round Economy From Playtest Math",
          "titleZh": "以 Python 数学建模重构 8 回合经济与双页规则书",
          "artEn": "Early playtests exposed an unsolvable $48 target and redundant Chaos/Safety tracks. I wrote a Python balance model across the 32-action budget, step-by-step Pressure ceiling, and state-weighted card utility – converging everything into a single 0–8 Pressure track, a $26+ Revenue goal ($28+ Famous), and the final two-page printed rulebook covering setup, intoxication rules, and the 8-round Plan+A / Play B rhythm.",
          "artZh": "早期试玩暴露出 $48 营收目标几乎无解、且 Chaos/Safety 双槽高度冗余的问题。我用 Python 建立数学模型，对 32 次总行动预算、逐效果步进压力上限与卡牌状态效用进行推演，最终将系统收敛为单一 0–8 压力轨与 $26+ 营收目标（$28+ 名店），并定版印刷了涵盖开局设置、醉酒规则与 8 回合 Plan+A / Play B 流程的双页规则书。",
          "mechEn": "2-Page Rulebook Layout · 32-Action Budget (4 Players × 8 Rounds) · Single 0–8 Pressure Track · Win at $26 Revenue ($28 Famous) with No Customer at Intoxication 4",
          "mechZh": "两页规则书排版 · 32 次行动预算（4 人 × 8 回合）· 单一 0–8 压力轨 · 营收达 $26 获胜（$28 成名），且无顾客醉酒值达到 4",
          "media": [
            {
              "type": "img",
              "src": "assets/img/lastCall/board_rules.jpg",
              "fit": "contain",
              "capEn": "Rulebook Page 1 – How to Play, Win Together ($26+ / Pressure < 8 / Nobody at 4), 5-Step Setup & Intoxication Rules",
              "capZh": "规则书第 1 页 — 玩法总览、三项胜利条件、五步开局设置与顾客醉酒规则"
            },
            {
              "type": "img",
              "src": "assets/img/lastCall/round_flow.jpg",
              "fit": "contain",
              "capEn": "Rulebook Page 2 – 8-Round Plan/Act/Event Rhythm, 60s Timer, 30s Silent Planning (Pressure 5+) & End-of-Night Outcomes",
              "capZh": "规则书第 2 页 — 8 回合流程、60 秒规划、压力 5+ 静默规则与终局判定"
            }
          ],
          "layout": "wide-2",
          "tocEn": "Game Systems & Rules",
          "tocZh": "系统设计与数值平衡",
          "cats": [
            "design"
          ]
        },
        {
          "kickerEn": "06 · TOOLS · WEB COMPANION APP",
          "kickerZh": "06 · 工具 · 网页伴随应用",
          "titleEn": "A Table You Can Join With Four Letters",
          "titleZh": "四个字母就能入座的牌桌",
          "artEn": "To let remote players try the full card game, and to run the timed planning phases at a physical table without extra hardware, I built and deployed a two-part web app. The online table seats four players by a 4-letter room code, each on their own device, with the real Figma board and card art and the rules resolved automatically; the companion timer runs rounds 1–8 on a phone, including the 60-second planning window and the 30-second Silent Planning lock-in at Pressure 5+. There is no game server: the host’s device runs the rules and the other devices sync through a public message relay.",
          "artZh": "为了让远程玩家也能试玩完整卡牌游戏，并让实体桌面无需额外配件就能运行限时规划阶段，我开发并上线了一个两部分的网页应用。线上牌桌通过四位字母房间码容纳四名玩家，每人使用自己的设备，直接加载真实的 Figma 版图与卡面，并自动结算规则；伴随计时器在手机上运行第 1–8 回合，包括 60 秒规划时间与压力 5+ 时的 30 秒静默锁牌。它没有游戏服务器：规则在房主设备上运行，其他设备通过公共消息中继同步。",
          "mechEn": "Static Site on GitHub Pages · Host-Authoritative Rules Engine in JavaScript · MQTT Relay Sync (HiveMQ, EMQX Fallback) · 4-Letter Room Codes · Saved Table & Rejoin via localStorage · Standalone Round Timer",
          "mechZh": "GitHub Pages 静态站点 · JavaScript 房主权威规则引擎 · MQTT 中继同步（HiveMQ，EMQX 备用）· 四位字母房间码 · localStorage 存档与重连 · 独立回合计时器",
          "media": [
            {
              "type": "img",
              "src": "assets/img/lastCall/web_online.jpg",
              "fit": "contain",
              "capEn": "Deployed web app home – 4-player Online Game room-code lobby alongside Physical Copy companion launcher",
              "capZh": "上线网页应用首页：支持 4 人联机房间大厅与实体桌游伴随模式一键切换"
            },
            {
              "type": "img",
              "src": "assets/img/lastCall/web_timer.jpg",
              "fit": "contain",
              "capEn": "Physical Copy Companion Timer – Round 1–8 progress bar, 60s Talk + Lock-in vs. 30s Silent (Pressure 5+) mode",
              "capZh": "实体桌游伴随计时器界面：1–8 回合进度条、60 秒讨论锁牌与压力 5+ 静默规划切换"
            }
          ],
          "layout": "compare",
          "tocEn": "Web Tooling · Lobby & Timer",
          "tocZh": "网页工具 · 大厅与计时器",
          "cats": [
            "design"
          ]
        }
      ],
      "docStack": "2D Vector Illustration · Figma Component System · Python Balance Modeling · Serverless Web Companion (JavaScript, MQTT)",
      "viewdocUrl": "viewdoc/lastCall.html"
    },
    "noWayOut": {
      "slug": "noWayOut",
      "title": "No Way Out",
      "year": "2026",
      "roleEn": "Sole Art, Lighting, VFX & Character Tech Art · Team of 2 (USC CTIN 534)",
      "roleZh": "全美术、灯光、特效与角色技术美术 · 双人项目（USC CTIN 534）",
      "medium": "First-Person Campus Escape · USC CTIN 534 · Unity 6 URP",
      "finalImg": "assets/img/noWayOut/ae_ui_menu.jpg",
      "videoType": "mp4",
      "videoUrl": "assets/img/noWayOut/light_alarm_walk.mp4",
      "videoPoster": "assets/img/noWayOut/thumbnail.webp",
      "videoHasAudio": false,
      "studiesHeadEn": "Real-World Reconstruction, Lighting Plans, Foliage, Props & Rigging",
      "studiesHeadZh": "实景测绘还原、逐层布光方案、植被开发、道具与绑定",
      "visionEn": "A two-person USC CTIN 534 first-person campus mystery and escape game set inside USC’s SCI building after 19:02. Returning for your unfinished Up the River board game, you alternate between safe-room evidence inspection and tense corridor escapes – restoring the elevator and reconstructing memories while unreliable stairs loop and the fire alarm pulses. I owned all art and technical art: modular campus modeling, lighting, color script, multi-layer fire & smoke VFX, Maya character rigging/animation, and an AI-assisted Blender prop pipeline.",
      "visionZh": "USC CTIN 534 双人第一人称校园悬疑逃生游戏，故事发生在 19:02 下课后的真实教学楼内。你返回教室寻找未完成的《Up the River》桌游原型，在安全室搜证与危机四伏的走廊逃生之间来回切换——在不断重置的火警与循环楼梯中修复电梯并拼凑当晚真相。我负责全部美术与技术美术：模块化教学楼建模、灯光与色彩脚本、多层火焰烟雾特效、Maya 角色绑定动画，以及 AI 辅助的 Blender 道具管线。",
      "layerInspector": {
        "titleEn": "Fire VFX Flipbook & 8-Layer Breakdown",
        "titleZh": "火场特效 · 序列帧贴图与八层拆解台",
        "kickerEn": "Select Any Layer to Inspect Sprite Sheet, Flames, Embers, Smoke & Floor Glow",
        "kickerZh": "点击切换火焰序列帧贴图与 7 个独立特效分层",
        "video": {
          "src": "assets/img/noWayOut/vfx_fire_loop.mp4",
          "poster": "assets/img/noWayOut/vfx_fire_loop_poster.jpg"
        },
        "items": [
          {
            "id": "sheet",
            "tabEn": "Flipbook Sheet",
            "tabZh": "序列帧贴图",
            "img": "assets/img/noWayOut/vfx_textures.jpg",
            "fit": "contain",
            "titleEn": "Custom Fire & Smoke Flipbook Texture Sheet",
            "titleZh": "火焰与烟雾序列帧纹理图集",
            "noteEn": "Authored compact flipbook and noise sprite sheets driving flame tongues, rising smoke columns, glowing embers, and scorch decals – keeping real-time fire cheap enough for indoor corridor performance.",
            "noteZh": "制作紧凑的火焰、烟柱、火星与焦痕序列帧图集，在保证教学楼走廊实时帧率的同时呈现有层次的动态火场。",
            "tech": "Flipbook Sprite Atlas · Sub-UV Animation · Additive & Alpha-Blended Particle Materials"
          },
          {
            "id": "all",
            "tabEn": "All Layers",
            "tabZh": "完整合成",
            "img": "assets/img/noWayOut/vfx_layer_all.jpg",
            "fit": "contain",
            "titleEn": "Full Composite Fire System",
            "titleZh": "七层叠加后的完整火场特效",
            "noteEn": "All seven particle and light layers working together inside the lobby corridor – balancing bright core readability against thick overhead smoke.",
            "noteZh": "七层粒子与动态底光共同作用于大厅走廊，在明亮火芯与厚重浓烟之间保持清晰的逃生视野引导。",
            "tech": "7-Layer Modular VFX Stack · Real-Time Corridor Lighting Integration"
          },
          {
            "id": "flames",
            "tabEn": "Flames",
            "tabZh": "主火苗",
            "img": "assets/img/noWayOut/vfx_layer_flames.jpg",
            "fit": "contain",
            "titleEn": "Primary Flame Tongues",
            "titleZh": "主火舌分层",
            "noteEn": "Sub-UV flipbook flames with randomized scale and lifetime create organic upward licking motion without repetitive looping.",
            "noteZh": "通过 Sub-UV 序列帧配合随机缩放与生命周期，形成自然升腾且不显循环感的主火舌。",
            "tech": "Sub-UV Flipbook Emitter · Velocity-Aligned Scale"
          },
          {
            "id": "base",
            "tabEn": "Flame Base",
            "tabZh": "火源底芯",
            "img": "assets/img/noWayOut/vfx_layer_flame_base.jpg",
            "fit": "contain",
            "titleEn": "Dense Core & Ignition Base",
            "titleZh": "高热底芯层",
            "noteEn": "Anchors the fire physically to the floor and furniture edges with hotter color temperature at the ignition point.",
            "noteZh": "以更高色温锚定起火点与地面接触面，让火焰稳稳“长”在场景表面上。",
            "tech": "Core Heat Gradient · Floor-Anchored Emitter"
          },
          {
            "id": "embers",
            "tabEn": "Embers",
            "tabZh": "飞溅火星",
            "img": "assets/img/noWayOut/vfx_layer_embers.jpg",
            "fit": "contain",
            "titleEn": "Turbulent Rising Embers",
            "titleZh": "乱流升腾火星",
            "noteEn": "Curl-noise spark particles drift up into the dark ceiling grid, adding parallax depth as the player runs past.",
            "noteZh": "受涡旋噪声驱动的火星飘向黑色天花板网格，在玩家奔跑经过时提供极强的空间视差层次。",
            "tech": "Curl-Noise Turbulence · HDR Emissive Sparks"
          },
          {
            "id": "smoke",
            "tabEn": "Smoke Column",
            "tabZh": "浓烟柱",
            "img": "assets/img/noWayOut/vfx_layer_fx_smoke_column.jpg",
            "fit": "contain",
            "titleEn": "Soft-Particle Smoke Column",
            "titleZh": "软粒子上升烟柱",
            "noteEn": "Depth-faded smoke billows upward without harsh intersection seams against walls and ceiling ducts.",
            "noteZh": "采用深度淡出软粒子，让浓烟贴近墙面与风管时过渡柔和、无生硬穿插切边。",
            "tech": "Depth-Fade Soft Particles · Warm Under-Lit Smoke"
          },
          {
            "id": "glow",
            "tabEn": "Floor Glow",
            "tabZh": "地面火光反射",
            "img": "assets/img/noWayOut/vfx_layer_floor_glow.jpg",
            "fit": "contain",
            "titleEn": "Flickering Floor Bounce Glow",
            "titleZh": "地面跳动火光反射",
            "noteEn": "Subtle warm floor bounce illuminates surrounding carpet tiles in rhythm with the flame flicker.",
            "noteZh": "柔和的暖色地面溢光随火苗明暗同步跳动，照亮周围的地毯纹理。",
            "tech": "Animated Flicker Light · Additive Floor Bounce"
          },
          {
            "id": "scorch",
            "tabEn": "Scorch Debris",
            "tabZh": "焦痕与碎屑",
            "img": "assets/img/noWayOut/vfx_layer_scorchdebris.jpg",
            "fit": "contain",
            "titleEn": "Scorch Marks & Ground Debris",
            "titleZh": "地面焦痕与燃烧碎屑",
            "noteEn": "Ground scorch decals tie the bright dynamic fire back into the architectural floor so it reads as an ongoing incident rather than a floating effect.",
            "noteZh": "地面焦黑贴花与碎屑将动态火焰与建筑地毯融为一体，强化真实火场质感。",
            "tech": "Ground Scorch Decals · Environmental Storytelling"
          }
        ],
        "tocEn": "VFX · Fire Breakdown",
        "tocZh": "特效 · 火焰分层",
        "cats": [
          "vfx"
        ]
      },
      "studies": [
        {
          "kickerEn": "01 · LIGHTING · POST-PROCESS & FIRE STATES",
          "kickerZh": "01 · 灯光 · 后期与火警状态",
          "titleEn": "From Neutral Base Lighting to Urgent Firelight",
          "titleZh": "从冷静的夜间教室到充满压迫感的火场大厅",
          "artEn": "Each room translates the lighting plans directly into playable contrast – calm fluorescent warmth in L114, claustrophobic pools down B1, and a burning lobby where post-process grading and bloom shift cold academic architecture into urgent psychological threat.",
          "artZh": "布光方案直接落进实机对比：L114 教室的冷静荧光、B1 地下走廊压迫感极强的孤立光池，以及通过后处理调色与泛光将冷静校园大厅推向紧迫危机的火场对比。",
          "mechEn": "Practical Fixture Lighting · B1 Shadow Pools · Lobby Fire Post-Process Before/After Grading",
          "mechZh": "实景灯具布光 · B1 暗场光池 · 火场大厅后处理调色前后对比",
          "media": [
            {
              "type": "img",
              "src": "assets/img/noWayOut/ae_L114_classroom.jpg",
              "capEn": "Classroom L114 opening safe-room lighting after 19:02",
              "capZh": "19:02 后的 L114 教室开场安全室布光"
            },
            {
              "type": "img",
              "src": "assets/img/noWayOut/ae_B1_corridor.jpg",
              "capEn": "B1 basement corridor claustrophobic light pools guiding sightlines",
              "capZh": "B1 地下走廊用明暗光池引导视线与压迫感"
            },
            {
              "type": "img",
              "src": "assets/img/noWayOut/ae_lobby_fire_nopost.jpg",
              "capEn": "Burning lobby before color grading & bloom post-process pass",
              "capZh": "火场大厅应用调色与泛光后处理前的原始光照"
            },
            {
              "type": "img",
              "src": "assets/img/noWayOut/ae_lobby_fire_post.jpg",
              "capEn": "Burning lobby after post-process grading, bloom, and heat-contrast tuning",
              "capZh": "叠加后处理调色、泛光与暗部反差后的最终火场氛围"
            }
          ],
          "layout": "compare",
          "tocEn": "Lighting · Fire & Post-Process",
          "tocZh": "灯光与后期 · 火警氛围",
          "cats": [
            "render"
          ]
        },
        {
          "kickerEn": "02 · LIGHTING · PLANS & COLOR SCRIPT",
          "kickerZh": "02 · 灯光 · 平面图与色彩脚本",
          "titleEn": "A Lighting Plan Before a Single Light",
          "titleZh": "先有布光图，再放第一盏灯",
          "artEn": "Before placing lights blindly across four floors, I drafted architectural lighting plans for B1, Ground Floor (L1), and L2 – budgeting room practicals, hall fills, hanging lanterns, showcase accents, firelights, and pulsing alarm strobes alongside a building-wide color script that separates calm study rooms from danger corridors without HUD arrows.",
          "artZh": "在四层教学楼全面布光前，我绘制了 B1、一层（L1）与二层（L2）的逐层建筑灯光平面图——精确规划实景顶灯、走廊补光、吊灯、展柜重点光、火光与火警频闪的数量及衰减半径，并配合全楼色彩脚本，无需 HUD 箭头即可用光色引导逃生路线。",
          "mechEn": "B1 / L1 / L2 Architectural Lighting Schematics · Light-Type Budgeting · Building-Wide Color Script",
          "mechZh": "B1 / L1 / L2 逐层灯光平面图 · 光源类型与半径预算 · 全楼色彩脚本",
          "media": [
            {
              "type": "img",
              "src": "assets/img/noWayOut/light_plan_L1.jpg",
              "fit": "contain",
              "capEn": "Ground floor (L1) lighting plan – 22 room practicals, 12 hall fills, 12 firelights, 11 lanterns, 4 alarm strobes",
              "capZh": "一层（L1）灯光平面图 — 22 盏室内实景灯、12 盏走廊补光、12 处火光、11 盏吊灯与 4 处火警频闪"
            },
            {
              "type": "img",
              "src": "assets/img/noWayOut/light_plan_L2.jpg",
              "fit": "contain",
              "capEn": "Level 2 lighting plan mapping classroom practicals, corridor rhythm, and alarm sightlines",
              "capZh": "二层（L2）灯光平面图：规划教室实景光、走廊节律与火警视觉引导"
            },
            {
              "type": "img",
              "src": "assets/img/noWayOut/light_plan_B1.jpg",
              "fit": "contain",
              "capEn": "B1 basement lighting plan establishing tight light pools and deep shadow breaks",
              "capZh": "B1 地下室灯光平面图：确立孤立光池与深暗阴影断点"
            },
            {
              "type": "img",
              "src": "assets/img/noWayOut/light_color_script.jpg",
              "fit": "contain",
              "capEn": "Building-wide color script contrasting cold safe rooms against pulsing crimson alarm zones",
              "capZh": "全楼色彩脚本：用冷白安全室对比闪烁赤红的火警走廊"
            }
          ],
          "layout": "wide-2",
          "tocEn": "Lighting · Plans & Color Script",
          "tocZh": "灯光设计 · 平面图与色本",
          "cats": [
            "render"
          ]
        },
        {
          "kickerEn": "03 · RIGGING · CHARACTER (MAYA)",
          "kickerZh": "03 · 绑定 · 角色（Maya）",
          "titleEn": "Rigging the Professor in Maya",
          "titleZh": "在 Maya 中为教授绑定",
          "artEn": "The professor’s base mesh and animation clips (idle, walk, run, item hold and a roaming patrol) are a licensed asset. I built his control rig in Maya with IK/FK limbs, foot roll and 36 face controls, and verified joint deformation through range-of-motion tests.",
          "artZh": "教授的基础模型与动画片段（待机、行走、奔跑、手持道具与巡逻）来自授权素材。我在 Maya 中为他搭建控制绑定：IK/FK 四肢、脚部滚动与 36 个面部控制器，并通过关节活动范围（ROM）测试确认形变无误。",
          "mechEn": "Maya Control Rig · IK/FK & Foot Roll · 36 Face Controls (121 Controls in All) · ROM Deformation Test",
          "mechZh": "Maya 控制绑定 · IK/FK 与脚部滚动 · 36 个面部控制器（共 121 个）· ROM 形变测试",
          "media": [
            {
              "type": "img",
              "src": "assets/img/noWayOut/maya_rig_controls.jpg",
              "fit": "contain",
              "capEn": "Maya NURBS control rig built for animator-friendly posing and clean export",
              "capZh": "在 Maya 中搭建的角色 NURBS 控制器与绑定结构"
            },
            {
              "type": "video",
              "src": "assets/img/noWayOut/maya_rom.mp4",
              "poster": "assets/img/noWayOut/maya_rom_poster.jpg",
              "capEn": "Range-of-motion (ROM) skin-weight verification test in Maya",
              "capZh": "Maya 关节活动范围（ROM）蒙皮权重变形测试"
            }
          ],
          "layout": "compare",
          "tocEn": "Rigging · Character",
          "tocZh": "角色绑定",
          "cats": [
            "art3d"
          ]
        },
        {
          "kickerEn": "04 · ANIMATION · WALK CYCLE (MAYA → UNITY)",
          "kickerZh": "04 · 动画 · 行走循环（Maya → Unity）",
          "titleEn": "Reworking the Professor’s Walk for the Patrol",
          "titleZh": "为巡逻重做教授的行走",
          "artEn": "The original walk has the professor’s hands clasped under his chin. For the patrol, I wanted relaxed arms and more movement through the torso, so I revised the cycle on the Maya rig, kept the source leg timing, and reimported it into Unity ahead of the state-machine hookup.",
          "artZh": "原始行走动画里，教授的双手一直合在下巴下方。巡逻时我希望他的手臂放松、躯干有更多动态，于是在 Maya 绑定上重做了这段循环并重新导入 Unity，保留原有的腿部节奏，再接入引擎状态机。",
          "mechEn": "32-Frame Walk Loop · Reworked on the Maya Rig · Reimported to Unity · Source Leg Timing Kept",
          "mechZh": "32 帧行走循环 · 在 Maya 绑定上重做 · 重新导入 Unity · 保留原始腿部节奏",
          "media": [
            {
              "type": "video",
              "src": "assets/img/noWayOut/anim_walk_maya_compare.mp4",
              "poster": "assets/img/noWayOut/anim_walk_maya_compare_poster.jpg",
              "capEn": "One 32-frame loop, three ways: the pack clip in Unity, my rework playblasted in Maya, and the reimported clip back in Unity",
              "capZh": "同一段 32 帧循环的三个版本：Unity 中的素材包原片、我在 Maya 中重做的拍屏，以及重新导入 Unity 后的片段"
            },
            {
              "type": "video",
              "src": "assets/img/noWayOut/anim_pack_library.mp4",
              "poster": "assets/img/noWayOut/anim_pack_library_poster.jpg",
              "capEn": "Full locomotion & stalker animation clip library integrated into Unity",
              "capZh": "接入 Unity 状态机的待机、行走、奔跑与巡逻动画集"
            }
          ],
          "layout": "compare",
          "tocEn": "Animation · Walk Cycle",
          "tocZh": "动画 · 行走循环",
          "cats": [
            "art3d"
          ]
        },
        {
          "layout": "wide-3",
          "tocEn": "Environment · Interior Rooms",
          "tocZh": "环境美术 · 核心空间",
          "kickerEn": "05 · ENVIRONMENT ART · INTERIORS",
          "kickerZh": "05 · 环境美术 · 室内空间",
          "titleEn": "Lecture Hall 101, The Fishbowl & Game Lab 305",
          "titleZh": "101 阶梯教室、玻璃鱼缸会议室与 305 游戏实验室",
          "artEn": "USC Games students immediately recognize the quirks of the SCI building – the tiered lecture seating, the glass-walled fishbowl where pitches happen, and the glowing monitors of Lab 305. Recreating those lived-in rooms grounds the evacuation tension in a real place.",
          "artZh": "熟悉 USC 游戏系的人一眼就能认出 SCI 大楼的标志角落：阶梯教室、透明玻璃鱼缸会议室，以及 305 实验室亮着的屏幕。越是还原真实日常，火警响起时的紧迫感就越刺骨。",
          "mechEn": "In-Engine Unity 6 Captures · Three Interior Zones · Real-Time Practical Fixtures",
          "mechZh": "Unity 6 引擎内截图 · 三个室内区域 · 实时实用灯具布光",
          "media": [
            {
              "type": "image",
              "src": "assets/img/noWayOut/ae_101_lecture.jpg",
              "capEn": "SCI 101 tiered lecture hall",
              "capZh": "SCI 101 阶梯教室实机"
            },
            {
              "type": "image",
              "src": "assets/img/noWayOut/ae_205_fishbowl.jpg",
              "capEn": "Room 205 glass-walled Fishbowl",
              "capZh": "205 玻璃鱼缸会议室实机"
            },
            {
              "type": "image",
              "src": "assets/img/noWayOut/ae_305_gamelab.jpg",
              "capEn": "Room 305 Game Lab with active dev stations",
              "capZh": "305 游戏实验室实机"
            }
          ],
          "cats": [
            "art3d"
          ]
        },
        {
          "kickerEn": "06 · ENVIRONMENT ART · FOLIAGE & EXTERIOR",
          "kickerZh": "06 · 环境美术 · 植被与中庭",
          "titleEn": "Magnolias Framed by Arched Windows",
          "titleZh": "拱窗里的玉兰树",
          "artEn": "For the exterior courtyard and magnolia trees framed through SCI’s arched windows, I authored custom leaf cluster cards, iterated branch and canopy density for clean night silhouettes, and balanced dusk sky ambient against warm interior spill.",
          "artZh": "针对透过拱形窗框可见的外部中庭与校园玉兰树，我制作了自定义叶片簇贴片、反复迭代枝干与树冠疏密以优化夜间剪影，并平衡中庭暮色天光与室内暖色溢光。",
          "mechEn": "Custom Foliage Cluster Cards · Canopy Silhouette Iteration · Exterior Dusk Lighting & Interior Spill",
          "mechZh": "自定义植被叶簇贴片 · 树冠剪影迭代 · 中庭暮色天光与室内溢光平衡",
          "media": [
            {
              "type": "img",
              "src": "assets/img/noWayOut/fol_cluster_cards.jpg",
              "fit": "contain",
              "capEn": "Custom foliage leaf cluster cards authored for lightweight real-time canopy volume",
              "capZh": "兼顾轻量开销与蓬松体积感的自定义植被叶片簇贴片"
            },
            {
              "type": "img",
              "src": "assets/img/noWayOut/fol_r12_canopy.jpg",
              "capEn": "Tree canopy silhouette & branch density look-dev pass",
              "capZh": "树冠轮廓与枝叶疏密度的视觉开发迭代"
            },
            {
              "type": "img",
              "src": "assets/img/noWayOut/ae_fol_magnolia.jpg",
              "capEn": "In-engine campus magnolia foliage framed against night lighting",
              "capZh": "引擎内夜间灯光下的校园玉兰树实机效果"
            },
            {
              "type": "img",
              "src": "assets/img/noWayOut/ae_ext_court.jpg",
              "capEn": "Exterior SCI courtyard twilight staging and architectural depth",
              "capZh": "外部 SCI 中庭的暮色环境光与建筑空间层次"
            }
          ],
          "layout": "split",
          "tocEn": "Environment · Foliage & Court",
          "tocZh": "环境美术 · 植被与中庭",
          "cats": [
            "art3d"
          ]
        },
        {
          "kickerEn": "07 · 3D MODELING · PROPS (MAYA & BLENDER)",
          "kickerZh": "07 · 3D 建模 · 道具（Maya 与 Blender）",
          "titleEn": "Dressing Four Floors as One Artist",
          "titleZh": "一个人布置四层楼",
          "artEn": "To dress four playable campus floors as a solo artist, I modeled hero architectural and interactive props in Maya (arcade cabinets, mixing consoles, curved lobby sofas, VR showcases, fountains) and paired them with an AI-assisted Blender cleanup workflow for secondary clutter.",
          "artZh": "作为双人团队里唯一的美术，为填满四层可探索教学楼，我在 Maya 中精细制作街机、调音台、大厅弧形沙发、VR 展台与喷泉等核心道具，并用 AI 辅助 Blender 清理管线快速补齐次要环境陈设。",
          "mechEn": "Maya Hero Props & Turntables · AI-to-Blender Retopo & UV Cleanup · Modular SCI Kit",
          "mechZh": "Maya 核心道具与转盘展示 · AI 辅助 Blender 拓扑与 UV 清理 · 模块化 SCI 套件",
          "media": [
            {
              "type": "img",
              "src": "assets/img/noWayOut/maya_props_lineup.jpg",
              "fit": "contain",
              "capEn": "Hero campus & interactive props modeled cleanly in Maya",
              "capZh": "在 Maya 中精细建模的校园核心交互道具资产线"
            },
            {
              "type": "img",
              "src": "assets/img/noWayOut/ai_blender_lineup.jpg",
              "fit": "contain",
              "capEn": "Secondary set-dressing props processed through an AI-assisted Blender retopo & UV pipeline",
              "capZh": "通过 AI 辅助 Blender 拓扑与 UV 清理管线快速产出的次要摆景道具"
            },
            {
              "type": "video",
              "src": "assets/img/noWayOut/maya_turn_Sofa_Curved.mp4",
              "poster": "assets/img/noWayOut/maya_turn_Sofa_Curved_poster.jpg",
              "capEn": "Maya hero prop turntable – curved lobby sofa",
              "capZh": "Maya 核心道具转盘展示 — 大厅弧形沙发"
            },
            {
              "type": "video",
              "src": "assets/img/noWayOut/maya_turn_VR_Showcase.mp4",
              "poster": "assets/img/noWayOut/maya_turn_VR_Showcase_poster.jpg",
              "capEn": "Maya hero prop turntable – SCI VR showcase cabinet",
              "capZh": "Maya 核心道具转盘展示 — SCI 教学楼 VR 展柜"
            }
          ],
          "layout": "wide-2",
          "tocEn": "3D Modeling · Hero Props",
          "tocZh": "3D 建模 · 道具与布景",
          "cats": [
            "art3d"
          ]
        },
        {
          "kickerEn": "08 · PRE-PRODUCTION · SITE SURVEY & RECONSTRUCTION",
          "kickerZh": "08 · 前期制作 · 实地勘景与还原",
          "titleEn": "Rebuilding USC’s SCI Building From Site Photos",
          "titleZh": "从实景照片出发，1:1 还原教学楼空间尺度",
          "artEn": "Because players recognize a real campus building instantly, every proportion, ceiling grid, carpet tile, door frame, and corridor sightline was photographed on site and reconstructed in Maya and Unity – grounding the psychological horror in a place that feels unmistakably familiar.",
          "artZh": "为了让玩家在熟悉感中产生强烈的不安，我实地拍摄了教学楼的每一间教室、走廊与楼梯间，并在 Maya 与 Unity 中按真实比例还原吊顶网格、地毯纹理、门框尺度与视线纵深，让诡异事件建立在无可置疑的真实空间之上。",
          "mechEn": "On-Site Architectural Survey · 1:1 Maya Modular Kit · Ceiling Grid, Carpet & Sightline Calibration",
          "mechZh": "实地建筑采风测绘 · 1:1 Maya 模块化建筑套件 · 吊顶网格、地毯与走廊纵深校准",
          "media": [
            {
              "type": "img",
              "src": "assets/img/noWayOut/ref_photo_L114.jpg",
              "fit": "contain",
              "capEn": "On-site reference photo – Classroom L114 ceiling grid, screen, and table layout",
              "capZh": "实地参考照片 — L114 教室吊顶、幕布与桌椅布局"
            },
            {
              "type": "img",
              "src": "assets/img/noWayOut/ref_game_L114.jpg",
              "fit": "contain",
              "capEn": "In-engine 3D reconstruction – Classroom L114 modeled and lit in Unity",
              "capZh": "引擎内 3D 还原 — Unity 中的 L114 教室建模与实景布光"
            },
            {
              "type": "img",
              "src": "assets/img/noWayOut/ref_photo_corridor.jpg",
              "fit": "contain",
              "capEn": "On-site reference photo – Second-floor corridor doors, carpet pattern, and windows",
              "capZh": "实地参考照片 — 二楼走廊门框、地毯纹样与窗格"
            },
            {
              "type": "img",
              "src": "assets/img/noWayOut/ref_game_corridor.jpg",
              "fit": "contain",
              "capEn": "In-engine 3D reconstruction – Corridor matched with practical ceiling lights & alarm strobes",
              "capZh": "引擎内 3D 还原 — 匹配的走廊结构、顶灯与火警频闪器"
            }
          ],
          "layout": "compare",
          "tocEn": "Environment · Real vs. Game",
          "tocZh": "环境美术 · 实景还原",
          "cats": [
            "art3d"
          ]
        },
        {
          "layout": "wide-3",
          "tocEn": "UI / HUD & Escape Systems",
          "tocZh": "UI 与逃生交互系统",
          "kickerEn": "09 · UI · HUD & MAPS",
          "kickerZh": "09 · 界面 · HUD 与地图",
          "titleEn": "Finding the Exit When Smoke Fills the Stairwell",
          "titleZh": "浓烟灌满楼梯间时，如何找到出口",
          "artEn": "When smoke fills the stairwell, players need instant spatial orientation. I paired clean architectural floor maps and tactile evidence cards with an urgent L2 alarm state so every clue pushes players naturally toward the exit.",
          "artZh": "浓烟弥漫时，玩家必须在几秒内判断楼层方位。简洁的建筑疏散图、触感分明的线索卡片与二楼火警警示界面协同配合，让解谜与逃生节奏一气呵成。",
          "mechEn": "Unity UI Screens · Interactive Floor Map · Evidence Inspection · Level 2 Alarm State",
          "mechZh": "Unity UI 界面 · 可交互楼层地图 · 证物查看 · 二层警报状态",
          "media": [
            {
              "type": "image",
              "src": "assets/img/noWayOut/ae_ui_map.jpg",
              "capEn": "Interactive multi-floor SCI evacuation map",
              "capZh": "交互式 SCI 多楼层疏散地图"
            },
            {
              "type": "image",
              "src": "assets/img/noWayOut/ae_ui_evidence.jpg",
              "capEn": "Evidence dossier tracking key items and clues",
              "capZh": "线索与关键道具追踪档案"
            },
            {
              "type": "image",
              "src": "assets/img/noWayOut/ae_ui_alarm_L2.jpg",
              "capEn": "Level 2 emergency alarm state in action",
              "capZh": "二楼火警触发后的实机界面"
            }
          ],
          "cats": [
            "art2d",
            "design"
          ]
        }
      ],
      "docStack": "Unity 6 URP · Maya Rigging & Animation · Blender AI-Assisted Workflow · Real-Time Lighting & VFX",
      "viewdocUrl": "viewdoc/noWayOut.html"
    },
    "psAiToolkit": {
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
    },
    "gravitas": {
      "slug": "gravitas",
      "title": "Gravitas",
      "year": "2024",
      "roleEn": "Audio Designer & Narrative Designer (Team of 3)",
      "roleZh": "音频设计师与叙事设计师（三人团队）",
      "medium": "Original Score, SFX & Narrative · UCSD Triton Ware Featured Game · Unity",
      "finalImg": "assets/img/gravitas/cover.jpg",
      "studiesHeadEn": "State-Driven Audio & Narrative Context",
      "studiesHeadZh": "状态驱动音频与叙事节奏",
      "audioShowcase": {
        "tracks": [
          {
            "src": "assets/audio/gravitas_003_main_menu.mp3",
            "title": "Main Menu",
            "subEn": "Title theme",
            "subZh": "主菜单主题曲"
          },
          {
            "src": "assets/audio/gravitas_001_interlude.mp3",
            "title": "Interlude",
            "subEn": "Story beat between battles",
            "subZh": "战间叙事过场"
          },
          {
            "src": "assets/audio/gravitas_005_combat_1.mp3",
            "title": "Combat I",
            "subEn": "Opening battle",
            "subZh": "初战配乐"
          },
          {
            "src": "assets/audio/gravitas_007_combat_2.mp3",
            "title": "Combat II",
            "subEn": "Escalation",
            "subZh": "战局升温"
          },
          {
            "src": "assets/audio/gravitas_009_combat_4.mp3",
            "title": "Combat IV",
            "subEn": "Late-game battle",
            "subZh": "后期激战"
          },
          {
            "src": "assets/audio/gravitas_012_tarot.mp3",
            "title": "Tarot",
            "subEn": "Fate-reading scene",
            "subZh": "塔罗占卜场景"
          },
          {
            "src": "assets/audio/gravitas_010_magic_book.mp3",
            "title": "Magic Book",
            "subEn": "Wizard encounter",
            "subZh": "魔法书与法师遭遇"
          },
          {
            "src": "assets/audio/gravitas_017_dead.mp3",
            "title": "Defeat",
            "subEn": "Death cue",
            "subZh": "战败提示音"
          },
          {
            "src": "assets/audio/gravitas_002_game_end.mp3",
            "title": "Game End",
            "subEn": "Ending theme",
            "subZh": "终章片尾曲"
          }
        ],
        "sfx": [
          {
            "src": "assets/audio/gravitas_019_place_pawn.mp3",
            "labelEn": "Place pawn",
            "labelZh": "放置棋子"
          },
          {
            "src": "assets/audio/gravitas_011_melee.mp3",
            "labelEn": "Melee",
            "labelZh": "近战攻击"
          },
          {
            "src": "assets/audio/gravitas_008_archer.mp3",
            "labelEn": "Archer",
            "labelZh": "弓箭射击"
          },
          {
            "src": "assets/audio/gravitas_014_magica.mp3",
            "labelEn": "Magic",
            "labelZh": "魔法施放"
          },
          {
            "src": "assets/audio/gravitas_016_dragon_fire.mp3",
            "labelEn": "Dragon fire",
            "labelZh": "龙息火焰"
          },
          {
            "src": "assets/audio/gravitas_015_get_hit.mp3",
            "labelEn": "Get hit",
            "labelZh": "受击反馈"
          },
          {
            "src": "assets/audio/gravitas_004_stone.mp3",
            "labelEn": "Stone",
            "labelZh": "巨石机关"
          },
          {
            "src": "assets/audio/gravitas_020_klee.mp3",
            "labelEn": "Character voice",
            "labelZh": "角色人声"
          },
          {
            "src": "assets/audio/gravitas_013_click.mp3",
            "labelEn": "UI click",
            "labelZh": "界面点击"
          }
        ],
        "cats": [
          "stage"
        ]
      },
      "visionEn": "Gravitas is a pixel-art tower-defense game featured at UCSD Triton Ware, where a hero summons allies onto a gravity-shifting battlefield to restore balance between light and darkness. As the team’s Audio Designer and Narrative Designer, I composed the complete original soundtrack and combat SFX suite, and co-designed the narrative pacing between battles.",
      "visionZh": "《Gravitas》是入选 UCSD Triton Ware 精选的像素风塔防游戏：玩家扮演英雄，在重力翻转的战场上召唤伙伴，重建光明与黑暗的平衡。作为团队的音频设计与叙事设计，我独立创作了全套原创配乐与战斗音效，并共同设计了关卡间的叙事节奏。",
      "studies": [
        {
          "kickerEn": "01 · AUDIO · ADAPTIVE SCORE & SFX",
          "kickerZh": "01 · 音频 · 动态配乐与音效",
          "titleEn": "A Score That Escalates With the Battle",
          "titleZh": "随战局升级的配乐",
          "artEn": "Every cue maps to a distinct gameplay state – calm title and tarot themes, escalating combat layers (Combat I → IV), and punchy, non-fatiguing SFX that stay readable even when melee, archers, magic, and dragon fire overlap in dense waves.",
          "artZh": "每一段配乐都对应清晰的游戏状态：沉静的菜单与塔罗主题、逐级递进的战斗曲（Combat I → IV），以及在近战、弓箭、魔法与龙息同时爆发时依然清晰不刺耳的战斗音效。这段面向状态与触发器的声音设计经验，也直接影响了我后来设计灯光状态与节奏系统的方式。",
          "mechEn": "9 Original Soundtrack Cues · 9 Gameplay & UI SFX · State-Mapped Audio Pacing · Unity Audio Integration",
          "mechZh": "9 首原创配乐 · 9 组核心战斗与 UI 音效 · 状态映射节奏设计 · Unity 音频集成",
          "media": [
            {
              "type": "img",
              "src": "assets/img/gravitas/gameplay_01.jpg",
              "capEn": "Early wave deployment paired with Combat I and tactile pawn-placement SFX",
              "capZh": "初期兵种部署阶段：配合 Combat I 与清晰的落子音效"
            },
            {
              "type": "image",
              "src": "assets/img/gravitas/gameplay_02.jpg",
              "capEn": "Mid-wave escalation – percussion layers enter as enemy density rises",
              "capZh": "中段波次升温——随敌群密度提高，打击乐声部层层切入"
            },
            {
              "type": "img",
              "src": "assets/img/gravitas/gameplay_03.jpg",
              "capEn": "Late-game dense waves balancing Combat IV with layered melee, magic, and dragon-fire cues",
              "capZh": "后期高密度战局：在 Combat IV 中保持近战、魔法与龙息音效的清晰分层"
            }
          ],
          "layout": "wide-3",
          "tocEn": "Audio · Adaptive Combat States",
          "tocZh": "音频 · 动态战局配乐",
          "cats": [
            "stage"
          ]
        }
      ],
      "docStack": "Original Soundtrack Composition · SFX Design · Narrative Pacing · Unity Audio",
      "viewdocUrl": "viewdoc/gravitas.html"
    },
    "theVillage": {
      "slug": "theVillage",
      "title": "The Village",
      "year": "2025",
      "roleEn": "Costume & Makeup Head · NUS KE VII Chinese Drama",
      "roleZh": "服化道总设计 · 新加坡国立大学爱德华七世堂华语剧社",
      "medium": "Stage Production · 51-Person Theatre Cast",
      "finalImg": "assets/img/theVillage/cover.jpg",
      "videoType": "youtube",
      "videoUrl": "https://www.youtube-nocookie.com/embed/jYukGMt2NT4?rel=0",
      "studiesHeadEn": "Costume Direction & Physical Look-Dev Under Stage Light",
      "studiesHeadZh": "服化道总设计与舞台灯光下的物理质感把控",
      "visionEn": "Costume and makeup direction for The Village, a 51-person stage production by NUS King Edward VII Hall Chinese Drama. Leading a 9-person makeup team, I developed 29 period styling designs balancing historical silhouette, theatrical lighting readability, and rapid backstage quick-changes. Awarded the NUS Achievement Award (Commendation) for Arts Production of the Year.",
      "visionZh": "新加坡国立大学爱德华七世堂华语剧《The Village》（51 人大型舞台剧）服化道总负责。我带领 9 人化妆团队完成了 29 套年代角色造型设计，在历史轮廓、舞台强光下的可读性与后台快速换装之间找到平衡。该剧获颁 NUS 年度艺术制作嘉许奖。",
      "studies": [
        {
          "kickerEn": "01 · COSTUME DESIGN · LOOK-DEV UNDER STAGE LIGHT",
          "kickerZh": "01 · 服装设计 · 舞台光下的视觉开发",
          "titleEn": "Physical Look-Dev Under Gelled Stage Light",
          "titleZh": "在舞台色纸强光下成立的面料与妆容",
          "artEn": "Stage textiles and makeup are a physical look-dev problem: matte cotton absorbs gelled spotlights while sheen catches key light from the balcony. Coordinating 29 looks across 51 cast members trained the exact eye for fabric value, aging makeup, and silhouette contrast that I now bring to digital cloth and shaders.",
          "artZh": "舞台服化本质上是物理世界里的 Look-Dev：哑光棉麻会吃掉色纸追光，光泽面料则会在远距离抓住主光。统筹 51 位演员的 29 套造型，直接塑造了我如今看待着色器与数字布料的眼光。",
          "mechEn": "29 Period Styling Designs · 9-Person Makeup Team · NUS Achievement Award (Commendation)",
          "mechZh": "29 套年代造型设计 · 9 人化妆团队管理 · NUS 年度艺术制作嘉许奖",
          "media": [
            {
              "type": "img",
              "src": "assets/img/theVillage/poster.jpg",
              "fit": "contain",
              "capEn": "Official production poster for The Village (NUS KE VII Chinese Drama)",
              "capZh": "《The Village》官方演出海报（新加坡国立大学爱德华七世堂华语剧社）"
            },
            {
              "type": "img",
              "src": "assets/img/theVillage/village_01.jpg",
              "capEn": "Ensemble silhouette readability under warm theatrical wash",
              "capZh": "暖色舞台面光下的群像服装轮廓与层次"
            },
            {
              "type": "img",
              "src": "assets/img/theVillage/village_02.jpg",
              "capEn": "Period palette & natural fabric layering tuned for auditorium distance",
              "capZh": "面向剧场观演距离调校的年代色板与面料叠穿"
            },
            {
              "type": "img",
              "src": "assets/img/theVillage/village_03.jpg",
              "capEn": "Character aging makeup designed to read crisply under dramatic key lights",
              "capZh": "在强戏剧主光下依然清晰成立的角色年代妆容"
            }
          ],
          "layout": "wide-2",
          "tocEn": "Costume Design & Look-Dev",
          "tocZh": "服装设计与舞台光效",
          "cats": [
            "stage"
          ]
        },
        {
          "kickerEn": "02 · PRODUCTION · WARDROBE DIRECTION",
          "kickerZh": "02 · 制作统筹 · 服化管理",
          "titleEn": "Coordinating 51 Cast Members Across Multi-Act Shifts",
          "titleZh": "统筹 51 人跨幕次换装与视觉连戏",
          "artEn": "Across multi-decade act jumps, costumes had to signal passing years immediately while allowing backstage quick-changes under two minutes. Managing costume plots, fabric durability, and a 9-person makeup crew built the production discipline I bring to large game teams.",
          "artZh": "面对跨越数十年的幕次跳转，服化既要在观众一眼之间传递时间流逝，又必须满足后台两分钟内的极速抢装。统筹全剧服装清单与 9 人化妆组，也打下了我后来在大型游戏团队里推进管线协作的底子。",
          "mechEn": "51-Cast Costume Continuity · Backstage Quick-Change Scheduling · Multi-Act Palette Arc",
          "mechZh": "51 人全员连戏管理 · 后台极速抢装排程 · 跨幕次色彩弧线",
          "media": [
            {
              "type": "img",
              "src": "assets/img/theVillage/village_04.jpg",
              "capEn": "Multi-act costume continuity tracking decades of village history",
              "capZh": "跨越年代的跨幕次服装连戏与质感演变"
            },
            {
              "type": "img",
              "src": "assets/img/theVillage/village_05.jpg",
              "capEn": "Color-coded character groupings aiding readability in dense ensemble scenes",
              "capZh": "密集群戏中通过色彩分组提升人物关系可读性"
            },
            {
              "type": "img",
              "src": "assets/img/theVillage/village_06.jpg",
              "capEn": "Finale curtain staging across the full 51-person cast",
              "capZh": "51 人全员登台的终幕造型呈现"
            },
            {
              "type": "img",
              "src": "assets/img/theVillage/village_07.jpg",
              "capEn": "Backstage & on-stage close-up of period costume textures",
              "capZh": "年代戏服面料细节与舞台实景呈现"
            },
            {
              "type": "image",
              "src": "assets/img/theVillage/village_08.jpg",
              "capEn": "Ensemble curtain scene uniting three decades of palette evolution",
              "capZh": "群像终幕：串联三十年时代色板演变的舞台调度"
            }
          ],
          "layout": "wide-3",
          "tocEn": "Production · 51-Cast Shifts",
          "tocZh": "制片统筹 · 51 人变装",
          "cats": [
            "stage"
          ]
        }
      ],
      "docStack": "Costume Direction · Character Makeup · Production Design · Stage Lighting Readability",
      "viewdocUrl": "viewdoc/theVillage.html"
    },
    "riverOfForgetting": {
      "slug": "riverOfForgetting",
      "title": "River of Forgetting",
      "year": "2024",
      "roleEn": "Solo Developer, Designer & Environment Artist",
      "roleZh": "独立开发、系统设计与场景美术",
      "medium": "3D First-Person Narrative Game · Unity",
      "finalImg": "assets/img/riverOfForgetting/cover.jpg",
      "videoType": "youtube",
      "videoUrl": "https://www.youtube-nocookie.com/embed/PhgodEf7-8c?rel=0",
      "studiesHeadEn": "Solo Brewing Systems & Underworld Atmosphere",
      "studiesHeadZh": "独立熬药系统与幽冥孤灯氛围",
      "visionEn": "River of Forgetting (望乡渡) is a solo 3D first-person narrative game set in a mythic underworld. Playing as Meng Po’s apprentice after she vanishes, you follow her illustrated handbook of herbs and recipes to brew soups for wandering souls – each ingredient choice shaping their memories and unlocking branching endings.",
      "visionZh": "《望乡渡（River of Forgetting）》是一款独立开发的 3D 第一人称志怪叙事游戏。你扮演孟婆失踪后的学徒，翻阅她留下的草药手札，为滞留幽冥的亡魂熬制汤药——每一味草药的选择都会改变他们的执念，并导向不同结局。",
      "studies": [
        {
          "layout": "wide-3",
          "tocEn": "3D Modeling · Props & Temple",
          "tocZh": "3D 建模 · 道具与建筑",
          "kickerEn": "01 · 3D MODELING · PROPS & ARCHITECTURE",
          "kickerZh": "01 · 3D 建模 · 道具与建筑",
          "titleEn": "Apothecary Herb Drawers, Ferry Boat & Stilt Pavilion",
          "titleZh": "百草药匣、冥河渡船与吊脚茶亭",
          "artEn": "Every brew begins with reaching into wooden herb boxes and weighing memory-tinted ingredients. I modeled the ferry boat, riverside pavilion, and apothecary shelves with chunky stylized silhouettes so the underworld feels warm and handmade rather than bleak.",
          "artZh": "每一碗孟婆汤都始于拉开木质药匣、称量承载不同记忆的草药。我以温润厚实的风格化剪影搭建了渡船、河畔茶亭与药材柜，让冥河世界带着手工艺般的暖意，而非冰冷阴森。",
          "mechEn": "Stylized 3D Props · Ferry Boat, Riverside Pavilion & Apothecary Shelves · Built for Close-Up Inspection",
          "mechZh": "风格化 3D 道具 · 渡船、河畔亭阁与药柜 · 为近距离观看而建",
          "media": [
            {
              "type": "image",
              "src": "assets/img/riverOfForgetting/herb_boxes.jpg",
              "capEn": "Tactile wooden herb drawers on the brewing counter",
              "capZh": "煎药台上的木质百草药匣"
            },
            {
              "type": "image",
              "src": "assets/img/riverOfForgetting/mdl_boat.jpg",
              "capEn": "Ferry boat sculpted for arriving souls",
              "capZh": "接引亡魂的冥河渡船模型"
            },
            {
              "type": "image",
              "src": "assets/img/riverOfForgetting/mdl_temple.jpg",
              "capEn": "Riverside pavilion anchoring the bridge silhouette",
              "capZh": "撑起桥头剪影的河畔亭台建筑"
            }
          ],
          "cats": [
            "art3d"
          ]
        },
        {
          "kickerEn": "02 · ENVIRONMENT ART · LIGHTING",
          "kickerZh": "02 · 环境美术 · 灯光",
          "titleEn": "Lantern-Lit Underworld & Tactile Recipe Brewing",
          "titleZh": "孤灯渡口与由手札驱动的熬药循环",
          "artEn": "Built solo in Unity, the brewing loop pairs an illustrated herbal handbook with quiet moonlit staging – warm paper lanterns hovering over dark river reflections so every dialogue feels like a solitary night watch.",
          "artZh": "全作在 Unity 中独立完成：将图文并茂的草药配方手札与沉静的月夜渡口结合，暖色纸灯笼悬于深黑河面之上，让每一场与亡魂的对话都像一次孤寂的守夜。",
          "mechEn": "Unity C# · Recipe & Brewing State System · Custom Underworld Props & Lantern Lighting",
          "mechZh": "Unity C# · 配方与熬药状态系统 · 原创幽冥场景道具与灯笼布光",
          "media": [
            {
              "type": "img",
              "src": "assets/img/riverOfForgetting/bridge.jpg",
              "capEn": "Lantern-lit Naihe Bridge crossing under moonlight",
              "capZh": "月色与纸灯笼映照的奈何桥渡口"
            },
            {
              "type": "img",
              "src": "assets/img/riverOfForgetting/handbook.jpg",
              "capEn": "Meng Po’s illustrated herbal handbook guiding ingredient selection",
              "capZh": "指引药材配伍的孟婆手绘草药手札"
            },
            {
              "type": "image",
              "src": "assets/img/riverOfForgetting/scene_night.jpg",
              "capEn": "Nighttime riverside view bathed in warm paper-lantern bounce",
              "capZh": "暖色灯笼映照下的冥河夜景"
            }
          ],
          "layout": "wide-3",
          "tocEn": "Environment & Lighting",
          "tocZh": "环境美术与灯火氛围",
          "cats": [
            "render"
          ]
        },
        {
          "kickerEn": "03 · GAMEPLAY ENGINEERING · NARRATIVE SYSTEMS",
          "kickerZh": "03 · 玩法工程 · 叙事系统",
          "titleEn": "Ingredient Choices That Reshape Memory",
          "titleZh": "每一味药材改写亡魂归宿",
          "artEn": "Each soul’s fate hinges on what you steep into their bowl – letting them release past grief across the river or carry a single cherished memory forward.",
          "artZh": "亡魂的去向取决于你投入碗中的每一味药材——或放下执念渡河释怀，或留存一段不肯忘却的记忆。",
          "mechEn": "C# Branching Dialogue & State Flags · Multiple Illustrated Endings",
          "mechZh": "C# 分支对话与状态标记 · 多重结局演出",
          "media": [
            {
              "type": "img",
              "src": "assets/img/riverOfForgetting/end_1.jpg",
              "capEn": "Branching ending I – release across the river",
              "capZh": "分支结局一：渡河释怀"
            },
            {
              "type": "img",
              "src": "assets/img/riverOfForgetting/end_2.jpg",
              "capEn": "Branching ending II – memory preserved",
              "capZh": "分支结局二：留存执念"
            }
          ],
          "layout": "compare",
          "tocEn": "Narrative Systems & Endings",
          "tocZh": "叙事系统与分支结局",
          "cats": [
            "design"
          ]
        }
      ],
      "docStack": "Unity · C# Narrative & Brewing Systems · 3D Environment & Props · Lighting",
      "viewdocUrl": "viewdoc/riverOfForgetting.html"
    },
    "bubbleFactory": {
      "slug": "bubbleFactory",
      "title": "Bubble Factory",
      "year": "2025",
      "roleEn": "Lead Developer, Level Designer & Technical Artist",
      "roleZh": "主程序、关卡设计与技术美术",
      "medium": "3D Platformer · Global Game Jam 2025 (48h) · Unity URP",
      "finalImg": "assets/img/bubbleFactory/thumbnail.webp",
      "studiesHeadEn": "URP Shaders, Gameplay Systems & 48-Hour Design",
      "studiesHeadZh": "URP 着色器、玩法系统与 48 小时设计",
      "visionEn": "A candy-pink 3D platformer built in 48 hours for Global Game Jam 2025 (theme: Bubble). Playing a bubble-gum-loving character crossing a whimsical factory, players chew different gums to float, bounce, and traverse hazards – supported by custom translucent bubble and shimmering gum-lake shaders in Unity URP.",
      "visionZh": "2025 Global Game Jam（主题：Bubble）48 小时完成的糖果色 3D 平台跳跃游戏。玩家扮演热爱泡泡糖的小角色，在奇幻工厂中通过咀嚼不同口味的泡泡糖实现漂浮、弹跳与越障；我在 Unity URP 中独立完成了核心玩法、关卡设计与标志性的半透明泡泡与泡泡糖湖材质。",
      "studies": [
        {
          "kickerEn": "01 · SHADERS · TRANSLUCENT BUBBLE & SHIELD (SHADER GRAPH)",
          "kickerZh": "01 · 着色器 · 半透明泡泡与护盾（Shader Graph）",
          "titleEn": "Translucent Bubbles & the Bubble Shield",
          "titleZh": "虹彩通透泡泡与泡泡护盾",
          "artEn": "Under a 48-hour jam clock, readability and jump feel had to be the same job: a bubble has to tell you in half a second whether it bounces, floats or pops. It is a stylized translucent Shader Graph material – a Fresnel rim, transparency blending and normal distortion fake reflection and refraction, and environment reflections add the soap-film sheen. Drifting bubbles and the player’s shield share it, so the pickup and the power-up it grants speak one visual language. Overlapping translucent surfaces flicker or darken if they write depth, so the bubbles render in the transparent queue with ZWrite off and premultiplied alpha, which keeps the blending clean and the highlights bright.",
          "artZh": "在 48 小时的极限开发周期内，视觉可读性与跳跃手感必须合二为一。菲涅尔边缘光半透明泡泡与高光糖浆湖面让玩家一眼就能分辨哪些平台可弹跳、可漂浮或会破裂。泡泡是一个用 Shader Graph 制作的风格化半透明材质：菲涅尔边缘光、透明混合与法线扰动模拟反射和折射，环境反射带来皂膜般的光泽。漂浮的泡泡与玩家的护盾共用这一材质，让拾取物与它赋予的能力保持同一种视觉语言。半透明表面彼此重叠时若写入深度会闪烁或发暗，所以泡泡放在透明队列中渲染，关闭 ZWrite 并使用预乘 Alpha，改善混合并保留明亮的高光。",
          "mechEn": "Unity URP · Shader Graph · Fresnel Rim · Normal Distortion · Premultiplied Alpha · ZWrite Off · Transparent Queue (3000) · Environment / Cubemap Reflections",
          "mechZh": "Unity URP · Shader Graph · 菲涅尔边缘光 · 法线扰动 · 预乘 Alpha · 关闭 ZWrite · 透明队列（3000）· 环境 / Cubemap 反射",
          "media": [
            {
              "type": "video",
              "src": "assets/img/bubbleFactory/bubble_shader_demo.mp4",
              "poster": "assets/img/bubbleFactory/bubble_shader_demo_poster.jpg",
              "capEn": "Look-dev breakdown re-created in WebGL for this page (not an in-engine capture): 01 Fresnel rim, 02 plus normal-distortion refraction, 03 the full material with premultiplied-alpha blending, 04 the shield",
              "capZh": "为本页用 WebGL 重现的视觉开发拆解（非引擎内截取）：01 菲涅尔边缘光，02 加入法线扰动折射，03 含预乘 Alpha 混合的完整材质，04 护盾"
            }
          ],
          "layout": "wide-1",
          "tocEn": "Shaders · Bubble & Shield",
          "tocZh": "着色器 · 半透明泡泡与护盾（Shader Graph）",
          "cats": [
            "render"
          ]
        },
        {
          "kickerEn": "02 · LOOK-DEV · GUM LAKE & CANDY SKY",
          "kickerZh": "02 · 视觉开发 · 泡泡糖湖与糖果天空",
          "titleEn": "A Small Material Set That Builds the World",
          "titleZh": "用一小组材质撑起整个世界",
          "artEn": "There was no time to model and texture a detailed environment, so a few strong materials establish the pink factory over simple prototype geometry. The gum lake is a normal-mapped, specular water material retinted and re-tuned into glossy pink bubble gum that reads as sticky and soft; starting from an existing reflective, wavy surface and tuning it to the art direction saved hours. An emissive pink sky material and a stylized skybox set the warm, sugary palette, and every material stays in the same pink and coral family so the scene holds together even with placeholder geometry.",
          "artZh": "没有时间为环境做精细的建模与贴图，于是用少数几个有力的材质，在简单的原型几何体上建立起粉色工厂。泡泡糖湖由一个带法线贴图与高光的水面材质重新调色、调参而来，变成光亮的粉色泡泡糖，看起来黏稠而柔软；从现成的反射波动表面出发并贴合美术方向调整，省下了数小时。自发光的粉色天空材质与风格化天空盒奠定了温暖甜腻的色调，所有材质都保持在同一粉色与珊瑚色系内，即使是占位几何体，画面也能统一。",
          "mechEn": "Normal-Mapped Specular Water Retuned to Gum · Emissive Sky Material (Base ≈ #F57882, Red Emission) · Stylized Skybox · Shared Pink / Coral Palette",
          "mechZh": "法线高光水面改调为泡泡糖 · 自发光天空材质（基色 ≈ #F57882，红色自发光）· 风格化天空盒 · 统一的粉 / 珊瑚色系",
          "media": [
            {
              "type": "img",
              "src": "assets/img/bubbleFactory/gum_lake.jpg",
              "capEn": "Gum-lake surface: normal-mapped and re-tinted to bubble-gum pink",
              "capZh": "泡泡糖湖面：带法线贴图并重新调成泡泡糖粉色"
            },
            {
              "type": "img",
              "src": "assets/img/bubbleFactory/shot_lake.jpg",
              "capEn": "Crossing the gum lake",
              "capZh": "越过泡泡糖湖"
            }
          ],
          "layout": "wide-2",
          "tocEn": "Look-Dev · Gum Lake & Candy Sky",
          "tocZh": "视觉开发 · 泡泡糖湖与糖果天空",
          "cats": [
            "render"
          ]
        },
        {
          "kickerEn": "03 · GAMEPLAY FEEDBACK · HDR INTERACTION HIGHLIGHTS",
          "kickerZh": "03 · 玩法反馈 · HDR 交互高亮",
          "titleEn": "Showing Players What They Can Chew",
          "titleZh": "让玩家知道什么可以嚼",
          "artEn": "In a busy, uniformly pink level the gum pickups blended into the scene. Two HDR emissive materials solve it without extra UI: Highlight, in white, and Collect, in pink, are pushed past 1.0 so they bloom. GumInteraction.cs swaps in the highlight material when the camera looks at a gum, so players know what they can chew, and the collect material blooms on pickup.",
          "artZh": "在繁忙而通体粉色的关卡里，泡泡糖拾取物容易融进场景。两个 HDR 自发光材质在不增加 UI 的情况下解决了这一点：白色的 Highlight 与粉色的 Collect 亮度都推到 1.0 以上，从而产生泛光。当镜头看向某块泡泡糖时，GumInteraction.cs 会替换为高亮材质，让玩家知道什么可以嚼；拾取时则由收集材质泛光。",
          "mechEn": "HDR Emission ≈ 2.1 (Highlight) · HDR Emission ≈ 1.6 (Collect) · Bloom · GumInteraction.cs Look-At Material Swap",
          "mechZh": "HDR 自发光 ≈ 2.1（Highlight）· ≈ 1.6（Collect）· Bloom · GumInteraction.cs 注视时替换材质",
          "media": [
            {
              "type": "img",
              "src": "assets/img/bubbleFactory/shot_pickup.jpg",
              "capEn": "Gum pickup with interaction prompt",
              "capZh": "带交互提示的泡泡糖拾取"
            }
          ],
          "layout": "wide-1",
          "tocEn": "Gameplay Feedback · HDR Highlights",
          "tocZh": "玩法反馈 · HDR 交互高亮",
          "cats": [
            "render",
            "design"
          ]
        },
        {
          "kickerEn": "04 · GAMEPLAY ENGINEERING · POWER-UP SYSTEM (UNITY C#)",
          "kickerZh": "04 · 玩法工程 · 道具系统（Unity C#）",
          "titleEn": "One Abstract Gum, Many Power-Ups",
          "titleZh": "一个抽象泡泡糖类，多种能力",
          "artEn": "As lead developer I led programming across a three-person code team to ship a playable build in 48 hours. Every gum inherits from one abstract GumBase class and only implements ActivateEffect(), so adding a new power-up mid-jam was one small class: JumpGum unlocks the jump, TimeShieldGum grants a bubble shield on a 5-second timer. Around it sit shields with hit counts and timers, cannons, and drifting bubbles that ease between two points, respawn at random intervals and carry distance-attenuated audio.",
          "artZh": "作为主程序，我带领三人程序小组在 48 小时内交付可玩版本。所有泡泡糖都继承自同一个抽象类 GumBase，只需实现 ActivateEffect()，因此在 Jam 中途新增一种能力只是一个很小的类：JumpGum 解锁跳跃，TimeShieldGum 给予带 5 秒计时的泡泡护盾。围绕它的还有带受击次数与计时的护盾、加农炮，以及在两点间缓动漂移、随机间隔重生并带有距离衰减音效的泡泡。",
          "mechEn": "Unity URP · C# Character & Bubble-State Controller · Abstract GumBase Power-Up Class · Shield Hit Counts & Timers · Cannons · SmoothStep Bubble Drift · Distance-Attenuated Audio",
          "mechZh": "Unity URP · C# 角色与泡泡状态机 · GumBase 抽象道具类 · 护盾受击次数与计时 · 加农炮 · SmoothStep 泡泡漂移 · 距离衰减音效",
          "media": [
            {
              "type": "img",
              "src": "assets/img/bubbleFactory/shot_platforming.jpg",
              "capEn": "Platforming section",
              "capZh": "平台跳跃段落"
            },
            {
              "type": "img",
              "src": "assets/img/bubbleFactory/shot_corridor.jpg",
              "capEn": "Gum-lake corridor",
              "capZh": "泡泡糖湖走廊"
            }
          ],
          "layout": "wide-2",
          "tocEn": "Gameplay Engineering · Power-Up System",
          "tocZh": "玩法工程 · 道具系统（Unity C#）",
          "cats": [
            "design"
          ]
        },
        {
          "kickerEn": "05 · GAME DESIGN · NARRATIVE & LEVEL FLOW",
          "kickerZh": "05 · 游戏设计 · 叙事与关卡流程",
          "titleEn": "A Gum-Chewer's Route Through the Factory",
          "titleZh": "嚼着泡泡糖穿过工厂",
          "artEn": "Bubble Factory answers the Global Game Jam 2025 theme, Bubble, with a bubble-gum-loving character crossing a candy-pink factory: chew different gums to unlock jumps and bubble shields, dodge cannon fire, and cross a glossy gum lake. As one of the designers I wrote the narrative and worldbuilding and laid out the level, planning both as Figma flow diagrams so that progression and story beats line up.",
          "artZh": "《Bubble Factory》以一个热爱泡泡糖的角色回应 2025 Global Game Jam 的主题「Bubble」：穿过糖果粉色的工厂，咀嚼不同的泡泡糖解锁跳跃与泡泡护盾，躲避炮火，越过光亮的泡泡糖湖。作为设计者之一，我撰写了叙事与世界观并完成关卡布局，用 Figma 流程图同时规划两者，让流程推进与剧情节拍一一对应。",
          "mechEn": "Narrative & Worldbuilding · Level Layout · Figma Flow Diagrams · Global Game Jam 2025 (48h) · Team of 5",
          "mechZh": "叙事与世界观 · 关卡布局 · Figma 流程图 · Global Game Jam 2025（48 小时）· 5 人团队",
          "media": [
            {
              "type": "img",
              "src": "assets/img/bubbleFactory/cover.jpg",
              "capEn": "Title screen",
              "capZh": "标题画面"
            }
          ],
          "layout": "wide-1",
          "tocEn": "Game Design · Narrative & Level Flow",
          "tocZh": "游戏设计 · 叙事与关卡流程",
          "cats": [
            "design"
          ]
        }
      ],
      "docStack": "Unity URP · C# Gameplay Systems · Shader Graph · Level Design · Narrative",
      "viewdocUrl": "viewdoc/bubbleFactory.html",
      "externalLinks": [
        {
          "labelEn": "Play the Demo on itch.io (Windows) →",
          "labelZh": "在 itch.io 试玩 Demo（Windows）→",
          "url": "https://yollienarae.itch.io/bubble-factory"
        }
      ]
    },
    "siamBu": {
      "slug": "siamBu",
      "title": "SIAMBU",
      "year": "2024",
      "roleEn": "Director & Co-Editor · Team of 5 (NUS NM3230)",
      "roleZh": "导演与联合剪辑 · 五人团队（NUS NM3230）",
      "medium": "Short Documentary (4:51) · Digital Storytelling · NUS",
      "finalImg": "assets/img/siamBu/cover.jpg",
      "videoType": "youtube",
      "videoId": "JWYqKDQIlnA",
      "studiesHeadEn": "Directing Process & Chronological Documentary Arc",
      "studiesHeadZh": "导演创作流程与四幕纪实叙事拆解",
      "visionEn": "Why this film matters: in Singapore, the slang label ‘Siam Bu’ routinely reduces Thai disco entertainers to a punchline or a moral stereotype, erasing the real women behind the stage. Directed for NUS NM3230 (Digital Storytelling), SIAMBU profiles Khun Mew (25) – a half-Thai, half-Singaporean Chinese former singer and mother – giving her daylight, stillness, and authorship to confront real public prejudice and reclaim her story beyond a label.",
      "visionZh": "为什么选择这个选题：在新加坡的日常语境里，“Siam Bu（泰妹）”这个标签常常将泰式迪厅演艺女性简化为猎奇谈资与道德污名，抹去了舞台背后真实的个体处境。这部在新加坡国立大学 NM3230 课程执导的 4 分 51 秒纪录短片，记录了 25 岁泰华混血前驻唱歌手、如今的母亲 Khun Mew——把镜头从夜场偏见拉回明亮的居家日光，让她掌握讲述自己的主动权，回应真实社会歧视，呈现标签之外完整的人。",
      "studies": [
        {
          "layout": "wide-2",
          "tocEn": "Pre-Production · Research & Cinematography",
          "tocZh": "前期调研 · 从偏见到镜头语言",
          "kickerEn": "01 · PRE-PRODUCTION · RESEARCH & SHOT LANGUAGE",
          "kickerZh": "01 · 前期制作 · 调研与镜头语言",
          "titleEn": "How Forum Research Dictated Every Lens, Light & Camera Angle",
          "titleZh": "先看清偏见怎么被制造，再决定用怎样的镜头去回应",
          "artEn": "Before drafting a single interview question, I gathered Singapore forum threads and social comments around the Hokkien-Thai slang 'Siam Bu' (Siam สยาม = Thai; Bu 母 = female) – a term routinely flattened online into 'prostitute' or 'easy money'. That research directly shaped our visual counter-strategy: instead of shooting Mew under lurid nightlife lighting that would unconsciously reinforce tabloid stereotypes, we placed her at home on her brown sofa holding a pillow in soft, flat afternoon daylight. Every camera decision was built around dignity and emotional safety: a steady eye-level Front Camera for moments when she defines herself on her own terms, paired with an intimate 45° Side Camera that catches quiet reflection when she speaks about her grandmother's cancer or reads harsh online comments aloud.",
          "artZh": "在动笔写第一道采访提纲前，我系统整理了新加坡本地论坛与社交媒体上围绕「Siam Bu（暹罗妹）」的真实讨论——这个由泰语 Siam（泰国）与福建话 Bu（女性）拼成的词，长期在舆论里被直接等同于色情与「赚快钱」。正是这份前期调研，反向决定了整部片的视觉与镜头语法：我们刻意拒绝用猎奇的暗调霓虹去拍她，而是把访谈放在她自己家的客厅，让 25 岁的 Khun Mew 抱着抱枕坐在棕色沙发上，在克制、平坦的午后自然光下开口。机位设计也严格服务于信任与情绪层次：正机位平视镜头留给她坦然定义自我的时刻，而 45° 侧机位则像一位安静的旁听者，在她谈起外婆癌症或拆开网友恶评纸条时，不带压迫感地接住她的微表情与停顿。",
          "mechEn": "Directorial blueprint linking preliminary stigma research to three production rules: (1) Daylight domestic staging, (2) Front eye-level vs. 45° side dual-camera coverage, and (3) a tactile printed-comment prompt device that triggers authentic live reactions.",
          "mechZh": "前期导演法则：将网络污名调研直接转化为三项拍摄策略——① 自然光家居去奇观化布光；② 平视正机位 + 45° 侧机位双机情绪调度；③ 用实体折叠纸条递送真实网友评论，捕捉未经彩排的真实反应。",
          "media": [
            {
              "type": "image",
              "src": "assets/img/siamBu/interview_front.jpg",
              "capEn": "Front eye-level camera in flat afternoon daylight – framing Mew with directness and calm authority",
              "capZh": "平视正机位 + 午后自然光：不猎奇、不煽情，让受访者以平等视线直接对话观众"
            },
            {
              "type": "image",
              "src": "assets/img/siamBu/interview_side.jpg",
              "capEn": "45° side camera – giving breathing room during vulnerable memories and unscripted pauses",
              "capZh": "45° 侧机位：在触及脆弱回忆与沉默停顿时，留出尊重与呼吸的距离"
            }
          ],
          "cats": [
            "stage"
          ]
        },
        {
          "layout": "compare",
          "tocEn": "Act I · Introduction & Etymology",
          "tocZh": "第一幕 · 开场介绍与词源解构",
          "kickerEn": "02 · DIRECTING · ACT I: INTRODUCTION & BREAKING THE LABEL",
          "kickerZh": "02 · 导演 · 第一幕：开场建立日常与拆解「Siam Bu」标签",
          "titleEn": "Opening on an Ordinary HDB Corridor Before Naming the Stereotype",
          "titleZh": "从普通的组屋长廊开场，再用词源动画正面拆解偏见",
          "artEn": "The film opens not in a nightclub, but down a sunlit Singapore HDB corridor as the title 'SIAMBU' appears – grounding Mew in everyday neighborhood life before the audience hears her past. Her very first line draws a firm boundary: 'Prostitution and Thai disco entertainers are totally different.' Introducing herself as half-Thai, Singapore Chinese, and a former Thai disco singer, she unpacks how 'Siam' + 'Bu' literally just means 'Thai girl', yet carries an offensive double meaning in Singapore. Over upbeat Thai pop ('Your Heart For My Number' by Yinglee) and stage B-roll, she reclaims her own title: 'Call me a singer, a dancer, an entertainer.'",
          "artZh": "影片刻意没有从夜场开场，而是用一条沐浴在日光下的新加坡组屋长廊托起片名《SIAMBU》——先建立普通邻里的日常质感，再展开她的故事。Mew 的第一句台词便直截了当划清界线：「卖淫和泰式夜场演艺人员完全是两回事。」她坦然介绍自己是泰华混血、25 岁，曾长期担任泰式迪厅驻唱歌手，并借词源拆解指出「Siam + Bu」字面只是「泰国女孩」，却在本地语境中被扭曲成带冒犯性的代称。伴随轻快的泰国流行乐《Your Heart For My Number》与舞台旧影，她希望人们称呼她为「歌手、舞者、演艺者」。",
          "mechEn": "Chronological Beat 1 (0:00–1:15): HDB corridor title card → Front-camera self-introduction → Etymology motion graphic → Stage B-roll cut to Thai pop.",
          "mechZh": "叙事第一幕（开场）：组屋长廊片头 → 正机位自我介绍 → 词源动态文字拆解 → 舞台素材与泰语流行乐快节奏切入。",
          "media": [
            {
              "type": "image",
              "src": "assets/img/siamBu/opening_corridor.jpg",
              "capEn": "Opening HDB corridor establishing everyday dignity before introducing the nightlife chapter",
              "capZh": "开场组屋长廊空镜：在提及夜场经历前，先确立真实生活的尊严感"
            },
            {
              "type": "image",
              "src": "assets/img/siamBu/etymology_graphic.jpg",
              "capEn": "On-screen etymology breakdown contrasting literal meaning ('Thai female') with local stigma",
              "capZh": "银幕词源视觉拆解：对照「泰国女性」的字面本义与现实语境中的污名"
            }
          ],
          "cats": [
            "stage"
          ]
        },
        {
          "layout": "compare",
          "tocEn": "Act II · Nightlife & Leaving",
          "tocZh": "第二幕 · 踏入夜场与离开转折",
          "kickerEn": "03 · DIRECTING · ACT II: HOW SHE STARTED & LEAVING THE INDUSTRY",
          "kickerZh": "03 · 导演 · 第二幕：十七岁的抉择、三年困局与疫情停摆",
          "titleEn": "From a Family Medical Crisis at 17 to the Blur of Neon & Golden Mile",
          "titleZh": "十七岁为外婆筹款入行，到霓虹眩晕与黄金坊停摆",
          "artEn": "When Mew says customers can simply enjoy how she sings, the upbeat Thai pop fades to a complete pause – signaling the emotional shift into Arthur Vyncke's 'Until We Meet Again'. Flipping through her childhood photo album, she shares why she entered the industry at 17: her grandmother in Thailand was diagnosed with Stage 4 cancer and the family needed money immediately. A friend messaged about an audition, and because she loved singing, she took the leap. Three years later she wanted out, describing the routine as 'like taking drugs' – a line we underscored with shaky, out-of-focus street neon and a brief fading police siren – until COVID-19 shuttered Golden Mile Complex and finally forced the door closed.",
          "artZh": "当 Mew 说道「客人也可以只是单纯喜欢听我唱歌」时，轻快的泰语流行乐戛然而止，留出片刻空白后缓缓切入 Arthur Vyncke 的《Until We Meet Again》。镜头切向她翻动童年旧相册的双手，故事回到她 17 岁那年：泰国的外婆确诊癌症四期，家里急需医疗费，恰逢朋友介绍驻唱试镜，热爱唱歌的她就这样入了行。三年后她想抽身，却发现高收入与作息惯性像「上瘾」一样难以戒断——这里我用失焦摇晃的街头霓虹与隐约掠过的警笛声做听觉与视觉隐喻，直到新冠疫情让新加坡黄金坊（Golden Mile Complex）全面停业，才彻底推着她离开了那个行业。",
          "mechEn": "Chronological Beat 2: Music drop to silence → Childhood album B-roll (empathy anchor) → Shaky neon street metaphor + distant siren SFX → Closed Golden Mile Complex.",
          "mechZh": "叙事第二幕：音乐骤停转场 → 童年相册特写建立共情 → 摇晃霓虹与远景警笛声隐喻困局 → 黄金坊停业空镜收束夜场篇章。",
          "media": [
            {
              "type": "image",
              "src": "assets/img/siamBu/family_album.jpg",
              "capEn": "Archival childhood album B-roll bridging her nightlife career back to family responsibility at 17",
              "capZh": "童年家庭相册 B-Roll：将她的职业选择拉回 17 岁时为外婆治病的真实起点"
            },
            {
              "type": "image",
              "src": "assets/img/siamBu/neon_metaphor.jpg",
              "capEn": "Out-of-focus shaky street neon visualizing the disorienting pull of nightlife routine ('like taking drugs')",
              "capZh": "失焦摇晃的霓虹街景：外化她口中「像上瘾一样难以抽身」的夜场眩晕感"
            }
          ],
          "cats": [
            "stage"
          ]
        },
        {
          "layout": "wide-3",
          "tocEn": "Act III · Responding to Comments",
          "tocZh": "第三幕 · 直面网络偏见评论",
          "kickerEn": "04 · DIRECTING · ACT III: RESPONDING TO ONLINE COMMENTS",
          "kickerZh": "04 · 导演 · 第三幕：当面拆阅三条真实网友评论",
          "titleEn": "Three Folded Papers: From 'Easy Money' to 'Luan (Messy)'",
          "titleZh": "三张折叠纸条：从「赚快钱」到「感情混乱」的层层递进",
          "artEn": "To let Mew confront public judgment directly rather than in the abstract, we opened Act III with typing sounds, message pop-ups, and a montage of real forum comments before handing her three folded papers on camera – sequenced deliberately from cynical to empathetic to deeply personal. First, 'I kinda wanna try doing this, omg, easy money' – she answers calmly that without discipline you trade 'your time, your health, your pride and ego'. Second, 'Everyone just trying to survive and make a living' – she breaks into a warm laugh ('Oh I love this guy'). Third, the hardest blow: 'Don't look for girls from siam diu… one word, luan (messy).' We hold on her pause as the music shifts into Johnny Easton's soft piano, and she speaks about her husband – who already knew her past from an earlier MOSG interview and chose trust.",
          "artZh": "为了让受访者直接与舆论对话，第三幕先用键盘敲击声、消息提示音与真实论坛评论拼贴铺开压力，再把三张折叠纸条亲手递到她面前，按情绪梯度精心编排顺序：第一条「好想试试，赚快钱」——她冷静回应，若没有自律，你交换出去的是「时间、健康、自尊与骄傲」；第二条「大家都是为了生活，没什么不对」——她瞬间释怀大笑；第三条最刺耳：「别找夜场女生谈正常恋爱，一个字，乱（luan）」。镜头稳稳接住她的深呼吸与停顿，配乐随之转为 Johnny Easton 的轻柔钢琴曲，她娓娓道来丈夫早已通过此前的 MOSG 采访了解她的过去，却依然选择理解与陪伴。",
          "mechEn": "Chronological Beat 3: Typing/pop-up SFX + online comment montage → 3-tier emotional sequencing (Criticism → Empathy → Relationship Stigma) → Soft piano entry on her husband's story.",
          "mechZh": "叙事第三幕：打字音效与评论拼贴 → 三段递进式拆纸条互动（误解 → 善意 → 亲密关系偏见）→ 轻柔钢琴切入情感转折。",
          "media": [
            {
              "type": "image",
              "src": "assets/img/siamBu/comments_montage.jpg",
              "capEn": "Forum comment montage built from preliminary research, paired with typing and notification SFX",
              "capZh": "基于前期调研整理的真实网络评论拼贴，配合打字与弹窗音效营造舆论压迫感"
            },
            {
              "type": "image",
              "src": "assets/img/siamBu/comment_prompt.jpg",
              "capEn": "Physical folded-paper prompt device – putting anonymous online words directly into her hands",
              "capZh": "实体纸条交互装置：把匿名的网络评价具象化地交到她手中"
            },
            {
              "type": "image",
              "src": "assets/img/siamBu/comment_reaction.jpg",
              "capEn": "Holding on Mew's unscripted pause and candid reaction on the toughest relationship comment",
              "capZh": "面对最尖锐的情感偏见时，镜头克制留白，记录下她最真实的反应与坦然"
            }
          ],
          "cats": [
            "stage"
          ]
        },
        {
          "layout": "wide-3",
          "tocEn": "Act IV · Current Life & Closing",
          "tocZh": "第四幕 · 当下生活、家庭与收尾",
          "kickerEn": "05 · DIRECTING & EDIT · ACT IV: CURRENT LIFE, FAMILY & THREE-SONG RESOLUTION",
          "kickerZh": "05 · 导演与剪辑 · 第四幕：当下日常、家庭餐桌与首尾呼应",
          "titleEn": "Thai Custard Buns, Baby Rompers & a Sunrise Corridor",
          "titleZh": "泰式奶黄包、童装设计与晨光里的组屋长廊",
          "artEn": "Act IV opens up physically and emotionally: wider daylight framing, warm kitchen light, and the sound of her young son playing. Mew smiles as she describes stepping off the exhausting 'survival-mode' TikTok influencer treadmill into a 'healthy, long-lasting routine' – baking Thai custard buns (@maelookanom) for fun, designing her own bun-patterned baby zip romper pajamas, and sharing quiet meals with her mother at the kitchen table. In the closing beat, morning birdsong rises as she stands in the same HDB corridor looking out toward the sunrise sky, delivering the film's quiet thesis: 'It's still a job – whatever pays the bill, puts food on the table, and keeps the roof over your head.'",
          "artZh": "第四幕在景别与色温上彻底舒展开来：柔和的厨房暖光、孩子玩玩具车的笑声，与前两幕形成鲜明对照。Mew 笑着说起自己卸下了过去在 TikTok 上「像生存模式一样拼命博流量」的紧绷感，如今更偏爱这种「健康而长久的日常」——闲暇时做做泰式奶黄包（@maelookanom）、给儿子设计印满小包子的连体睡衣，和妈妈围坐在餐桌旁安稳吃饭。片尾，晨间鸟鸣渐起，她重新站在开场那条组屋长廊里望向日出天空，留下全片最平实也最有力的一句结语：「说到底这就是一份工作——只要能付清账单、让桌上有饭吃、头顶有片遮风挡雨的屋檐。」",
          "mechEn": "Chronological Beat 4: Soft piano + natural domestic audio → @maelookanom custard buns & baby romper designs → Family kitchen table → Sunrise corridor + birdsong mirroring Act I.",
          "mechZh": "叙事第四幕：钢琴配乐 + 家庭环境音 → 泰式奶黄包与童装设计 → 家庭餐桌日常 → 日出长廊与鸟鸣首尾呼应。",
          "media": [
            {
              "type": "image",
              "src": "assets/img/siamBu/custard_buns.jpg",
              "capEn": "Hands-on Thai custard buns (@maelookanom) – creative joy replacing 'survival-mode' hustle",
              "capZh": "亲手制作泰式奶黄包（@maelookanom）：从「求生模式」回归生活本身的手作乐趣"
            },
            {
              "type": "image",
              "src": "assets/img/siamBu/family_table.jpg",
              "capEn": "Sharing a quiet meal with her mother at the kitchen table – grounding Act IV in warmth and belonging",
              "capZh": "与母亲在餐桌旁共进晚餐：用平静的家庭归属感消解外界的片面标签"
            },
            {
              "type": "image",
              "src": "assets/img/siamBu/closing_balcony.jpg",
              "capEn": "Closing HDB corridor & sunrise motif – visually echoing Act I with hard-won calm",
              "capZh": "片尾长廊与晨光意象：与开场首尾呼应，落脚于笃定而自洽的当下"
            }
          ],
          "cats": [
            "stage"
          ]
        }
      ],
      "docStack": "Documentary Direction · Preliminary Stigma Research · Dual-Camera & Interview Design · Premiere Pro · Adobe Audition",
      "storyboardDeck": {
        "tocEn": "Pre-Production · 56-Panel Storyboards",
        "tocZh": "前期制作 · 56 格手绘分镜",
        "titleEn": "Original Hand-Drawn Pencil Storyboards (8 Pages · 56 Panels)",
        "titleZh": "导演手绘铅笔分镜稿（全 8 页 · 56 格）",
        "kickerEn": "PRE-PRODUCTION · STORYBOARDS · FLIP PAGES OR CLICK TO ENLARGE",
        "kickerZh": "前期制作 · 手绘分镜 · 翻页浏览或点击全屏检视",
        "pages": [
          {
            "src": "assets/img/siamBu/sb_01.jpg",
            "labelEn": "Page 01 · Panels 01–08 – Opening & Life as a Siam Bu",
            "labelZh": "第 01 页 · 镜号 01–08 — 开场与「暹罗妹」的日常",
            "noteEn": "Establishes the HDB corridor title card, morning rhythm, and quiet observational framing before introducing the stereotype.",
            "noteZh": "确立组屋长廊片头、晨间生活节奏与克制的观察式构图，在引入刻板印象前先让观众看见真实的人。"
          },
          {
            "src": "assets/img/siamBu/sb_02.jpg",
            "labelEn": "Page 02 · Panels 09–15 – How She Started",
            "labelZh": "第 02 页 · 镜号 09–15 — 踏入夜场工作的起点",
            "noteEn": "Intercuts close-ups of hands and archival memories with soft two-camera coverage as she recounts arriving in Singapore.",
            "noteZh": "以手部特写、旧相册与双机位访谈交叉剪辑，还原她初到新加坡的抉择与处境。"
          },
          {
            "src": "assets/img/siamBu/sb_03.jpg",
            "labelEn": "Page 03 · Panels 16–22 – Leaving That World Behind",
            "labelZh": "第 03 页 · 镜号 16–22 — 离开与转折",
            "noteEn": "Transitions from neon nightlife motifs into daylight domestic interiors, shifting color temperature as her chapter turns.",
            "noteZh": "从霓虹夜色意象过渡到自然光家居空间，以色温切换隐喻人生阶段的转折。"
          },
          {
            "src": "assets/img/siamBu/sb_04.jpg",
            "labelEn": "Page 04 · Panels 23–30 – Responding to Online Comments (Pt. 1)",
            "labelZh": "第 04 页 · 镜号 23–30 — 直面网络偏见评论（上）",
            "noteEn": "Plans the exact moment printed forum remarks enter her hands – holding on the 45° side camera to catch micro-expressions.",
            "noteZh": "精准设计将真实网络评论递到她手中的瞬间，依靠 45° 侧机位捕捉克制而真实的微表情。"
          },
          {
            "src": "assets/img/siamBu/sb_05.jpg",
            "labelEn": "Page 05 · Panels 31–38 – Responding to Online Comments (Pt. 2)",
            "labelZh": "第 05 页 · 镜号 31–38 — 直面网络偏见评论（下）",
            "noteEn": "Paces the emotional crest with unhurried pauses, letting silence carry the weight of prejudice without sensationalizing it.",
            "noteZh": "通过留白与停顿控制情绪峰值，不刻意煽情，让沉默本身说出偏见的重量。"
          },
          {
            "src": "assets/img/siamBu/sb_06.jpg",
            "labelEn": "Page 06 · Panels 39–46 – Current Life & Family Warmth (Pt. 1)",
            "labelZh": "第 06 页 · 镜号 39–46 — 当下生活与家庭日常（上）",
            "noteEn": "Opens up into wider, warmer framing around kitchen prep, shared meals, and everyday laughter with her family.",
            "noteZh": "景别逐渐放宽、光线转暖，记录厨房备菜、共进晚餐与家人的松弛笑声。"
          },
          {
            "src": "assets/img/siamBu/sb_07.jpg",
            "labelEn": "Page 07 · Panels 47–54 – Current Life & Closing Reflection (Pt. 2)",
            "labelZh": "第 07 页 · 镜号 47–54 — 当下生活与阳台收尾（下）",
            "noteEn": "Returns to natural breeze and balcony daylight, echoing the opening corridor with a calmer, self-defined stillness.",
            "noteZh": "回到自然微风与阳台天光，与开场长廊形成首尾呼应，落脚于笃定而自洽的平静。"
          },
          {
            "src": "assets/img/siamBu/sb_08.jpg",
            "labelEn": "Page 08 · Panels 55–56 – Credits & Final Beat",
            "labelZh": "第 08 页 · 镜号 55–56 — 尾声与片尾字幕",
            "noteEn": "Final breathing room and credits pacing, closing the three-song musical arc gently.",
            "noteZh": "留出呼吸空间与片尾字幕节奏，温柔收束三段式配乐弧线。"
          }
        ],
        "cats": [
          "stage"
        ]
      },
      "viewdocUrl": "viewdoc/siamBu.html"
    }
  },
  "STAGE_WORKS": [
    {
      "slug": "weatherWithin",
      "cats": [
        "art3d",
        "render",
        "tools"
      ],
      "shape": "wide",
      "name": "Weather Within",
      "kind": "Character TA, Garments & Vertical Slice · UE 5.9",
      "year": "2026",
      "statusEn": "Work in Progress",
      "statusZh": "制作中 · WIP",
      "img": "assets/img/weatherWithin/cover.png"
    },
    {
      "slug": "theFeeding",
      "cats": [
        "render",
        "art3d",
        "stage"
      ],
      "shape": "wide",
      "name": "The Feeding",
      "kind": "Solo Short Film · Gaea, PCG & Look-Dev",
      "year": "2025",
      "img": "assets/img/theFeeding/yt_cover.jpg"
    },
    {
      "slug": "sdMaterialTool",
      "cats": [
        "tools"
      ],
      "shape": "landscape",
      "name": "AI Tiling Material Generator",
      "kind": "Substance Designer AI Plugin · ONNX · Tencent",
      "year": "2026",
      "img": "assets/img/sdMaterialTool/thumbnail.webp"
    },
    {
      "slug": "headspace",
      "cats": [
        "tools",
        "render",
        "vfx",
        "art3d"
      ],
      "shape": "landscape",
      "name": "Headspace",
      "kind": "Substrate, Houdini, Video Mocap & Tools · UE 5.8",
      "year": "2026",
      "statusEn": "Work in Progress",
      "statusZh": "制作中 · WIP",
      "img": "assets/img/headspace/hs_hero_duet.jpg"
    },
    {
      "slug": "niceShift",
      "cats": [
        "tools",
        "design",
        "stage"
      ],
      "shape": "landscape",
      "name": "The Nice Shift",
      "kind": "Horror Game · Engineering, 3D Audio & Tools · Unity 6",
      "year": "2026",
      "img": "assets/img/niceShift/thumbnail.webp"
    },
    {
      "slug": "littleWorld",
      "cats": [
        "tools",
        "render",
        "vfx",
        "art3d"
      ],
      "shape": "landscape",
      "name": "Little World",
      "kind": "VR Shared Rig, Maya Hands & Look-Dev · UE 5.8",
      "year": "2026",
      "img": "assets/img/littleWorld/thumbnail.webp"
    },
    {
      "slug": "rhythmEcho",
      "cats": [
        "render",
        "art3d"
      ],
      "shape": "wide",
      "name": "Rhythm: Echo of the Disciple",
      "kind": "Audio-Reactive Lumen Lighting · UE 5.6 Quartz",
      "year": "2025",
      "img": "assets/img/rhythmEcho/thumbnail.webp"
    },
    {
      "slug": "lastCall",
      "cats": [
        "art2d",
        "design"
      ],
      "shape": "landscape",
      "name": "Last Call",
      "kind": "2D Tabletop Art, Python Balance Math & Online Table",
      "year": "2026",
      "img": "assets/img/lastCall/thumbnail.webp"
    },
    {
      "slug": "psAiToolkit",
      "cats": [
        "tools"
      ],
      "shape": "landscape",
      "name": "AI Creative Toolkit",
      "kind": "Photoshop 2D AI Extension · 11 Tools · Tencent",
      "year": "2026",
      "img": "assets/img/psAiToolkit/thumbnail.webp"
    },
    {
      "slug": "noWayOut",
      "cats": [
        "render",
        "vfx",
        "art3d",
        "art2d",
        "design"
      ],
      "shape": "landscape",
      "name": "No Way Out",
      "kind": "Campus Escape · Lighting, Fire VFX & Maya · Unity 6",
      "year": "2026",
      "img": "assets/img/noWayOut/thumbnail.webp"
    },
    {
      "slug": "siamBu",
      "cats": [
        "stage"
      ],
      "shape": "landscape",
      "name": "SIAMBU",
      "kind": "Short Documentary · Director & Co-Editor · NUS",
      "year": "2024",
      "img": "assets/img/siamBu/cover.jpg"
    },
    {
      "slug": "theVillage",
      "cats": [
        "stage"
      ],
      "shape": "portrait",
      "name": "The Village",
      "kind": "Costume & Makeup Direction · 51-Cast Theatre",
      "year": "2025",
      "img": "assets/img/theVillage/cover.jpg"
    },
    {
      "slug": "gravitas",
      "cats": [
        "stage"
      ],
      "shape": "landscape",
      "name": "Gravitas",
      "kind": "Original Score, SFX & Narrative · Unity",
      "year": "2024",
      "img": "assets/img/gravitas/cover.jpg"
    },
    {
      "slug": "riverOfForgetting",
      "cats": [
        "render",
        "art3d",
        "design"
      ],
      "shape": "landscape",
      "name": "River of Forgetting",
      "kind": "Solo Underworld Narrative · Unity",
      "year": "2024",
      "img": "assets/img/riverOfForgetting/thumbnail.webp"
    },
    {
      "slug": "bubbleFactory",
      "cats": [
        "render",
        "design"
      ],
      "shape": "landscape",
      "name": "Bubble Factory",
      "kind": "3D Platformer & URP Shaders · GGJ 48h",
      "year": "2025",
      "img": "assets/img/bubbleFactory/thumbnail.webp"
    }
  ]
};
