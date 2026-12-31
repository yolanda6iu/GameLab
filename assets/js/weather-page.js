/* Weather Within, public page. Replaces the Dalbit module on this page only.
   Copy lives in the two lists below, English first, Chinese second. */
(() => {
  'use strict';
  const base = (window.WEATHER_BASE ?? '../') + 'assets/img/';
  const project = window.EXHIBITION_DATA.PROJECTS.weatherWithin;
  Object.assign(project, {
    module: 'WeatherPage',
    statusEn: 'Work in Progress',
    statusZh: '制作中 · WIP',
    visionEn: 'A solo Unreal Engine 5.9 slice set on a rainy Korean hillside walk as rain turns to snow. Built with a structured AI harness—native Unreal MCP, tiered models, and deterministic Python verification—alongside hand-authored character assets, C++ snow deformation, and Houdini VAT.',
    visionZh: '一部设定在韩国夜雨坡道上的 UE 5.9 单人垂直切片，归途之中，雨渐渐化作雪。项目以自建的 AI 工程框架驱动——结合 UE 5.9 原生 MCP、分级多模型协作与确定性 Python 校验，串联起手制角色服装、C++ 雪地脚印形变与 Houdini VAT 等实时管线。',
    docStack: 'Unreal Engine 5.9 · Unreal MCP · Claude Opus 5.6 · Claude Fable 5.2 · Codex Astra · Python · C++ · Maya 2026 · MetaHuman · Marvelous Designer · Houdini · Blender'
  });

  const sections = [
    {
      id: 'workflow', cats: ['tools'], tight: true,
      toc: ['Workflow', '工作流'],
      title: ['From brief to verified asset', '从需求到通过验证的资产'],
      text: ['I built the production around a structured agent harness. Audited passes are measured before I review them.',
        '整个制作围绕一套结构化的 Agent Harness 展开。需要检查的改动先经过测量，再由我审看。'],
      flow: [
        [['Human brief and concept sheet', '需求与概念图'], ['A technical brief, a visual anchor and an acceptance budget.', '技术需求、视觉参考和验收标准。']],
        [['Model router', '模型路由'], ['Each task goes to the model that suits it.', '每项任务交给合适的模型。']],
        [['MCP and Python layer', 'MCP 与 Python'], ['Prepared scripts run in the open Unreal editor and in Maya.', '准备好的脚本在打开的 Unreal 编辑器和 Maya 中运行。']],
        [['Deterministic verification gate', '确定性验证'], ['Python measures the result. A failed check goes back to the model with the numbers.', '用 Python 测量结果。没通过就带着数据退回给模型。']]
      ]
    },

    {
      id: 'harness', cats: ['tools'], cols: 3, tight: true,
      toc: ['Agent harness', 'Agent Harness'],
      title: ['The agent harness', 'Agent Harness 的构成'],
      list: [
        [['AGENTS.md', 'AGENTS.md'],
          ['One vendor-agnostic specification for naming, art direction, Nanite and Lumen use, and what counts as finished. Claude and Codex Astra work from the same copy.',
            '一份不绑定厂商的规范，写明命名、美术方向、Nanite 与 Lumen 的使用和验收标准。Claude 和 Codex Astra 共用同一份。']],
        [['Native Unreal Engine 5.9 MCP', '虚幻引擎 5.9 原生 MCP'],
          ['Agents query and edit the open level through Unreal’s own MCP server, one prepared script at a time, so every scene change can be read and repeated.',
            'Agent 通过虚幻引擎自带的 MCP 服务查询和修改打开的关卡，每次执行一个准备好的脚本，场景改动可以阅读，也可以重复。']],
        [['Deterministic guardrails', '确定性护栏'],
          ['Unreal and Maya scripts hold audited passes to hard art and tech budgets: coat seams, belt clearance, facial deformation and arm swing.',
            '用 Unreal 和 Maya 脚本检查硬性的美术与技术标准，包括风衣后缝、腰带间隙、面部形变和摆臂幅度。']]
      ]
    },

    {
      id: 'routing', cats: ['tools'], cols: 4, tight: true,
      toc: ['Who does what', '分工'],
      title: ['Human ownership, tiered models', '由人负责，模型分级'],
      list: [
        [['Me', '我'], ['Art direction and spec owner. I wrote the briefs, provided the storefront and rainy-night references, set the budgets and gave the final sign-off in the engine.',
          '负责美术方向和技术规格。我撰写需求，提供店面和雨夜参考，设定标准，并在引擎里做最终签收。']],
        [['Claude Opus 5.6', 'Claude Opus 5.6'], ['The primary workhorse for MCP execution and Maya and Python scripting, with about 90% of the responses in the archived Claude sessions.',
          '主力模型，负责 MCP 操作以及 Maya 和 Python 脚本，约占存档 Claude 会话回复数的 90%。']],
        [['Claude Fable 5.2', 'Claude Fable 5.2'], ['The escalation tier for heavier, open-ended Unreal Engine passes.',
          '升级使用的模型，负责更繁重、更开放的虚幻引擎工作。']],
        [['Codex Astra', 'Codex Astra'], ['Weather and atmosphere look-dev, including the snow pass, and independent art-direction review of viewport captures.',
          '参与天气与氛围的 Look-Dev，包括雪景，并对视口截图做独立的美术评审。']]
      ],
      after: ['Generative image tools stay in 2D, for concept references and set dressing such as the photo wall portraits. Hero topology, rigging, deformation and engine assembly stay in deterministic DCC and MCP pipelines with measurable checks.',
        '生成式图像工具只用于二维内容，例如概念参考和照片墙上的人像。主角的拓扑、绑定、形变和引擎组装都留在确定性的 DCC 与 MCP 流程中，并且有可测量的检查。']
    },

    {
      id: 'context', cats: ['tools'],
      toc: ['Token budget', 'Token 预算'],
      title: ['Spending tokens on decisions', '把 token 用在决策上'],
      text: ['Local scripts read the recordings and pass on only the question. One agent script builds a complete fixture instead of placing objects one command at a time. Shared project notes let the next agent start where the last one stopped.',
        '本地脚本读取测试记录，只把问题交给模型。Agent 用一个脚本搭好整件陈设，不必逐条下指令摆放。项目笔记共享，下一个 Agent 可以接着上一个的进度做。'],
      metric: ['151,522 → 49', ['Input tokens for one profiling log after a local script reduced it to the frame that needed attention. Attached data only, o200k_base tokenizer.', '一份性能日志经本地脚本精简后的输入 token 数，只保留需要关注的那一帧。仅统计附件数据，使用 o200k_base 分词器。']]
    },
    {
      id: 'environment', cats: ['art3d', 'stage', 'tools'],
      toc: ['Storefront', '店面与街道'],
      title: ['Storefront and street, from concept to engine', '从概念图到店面与街道'],
      text: ['The concept image fixed the slope, the lit store on the left and the wet road. Python scripts then assembled the store through Unreal MCP, with the cooler, hot food case and storefront as separate parts. I could send one back without disturbing the rest.',
        '概念图确定了坡道、左侧亮着灯的便利店和湿润的路面。随后由 Python 脚本通过 Unreal MCP 搭建店面。饮料柜、热食柜和门面各自独立，退回其中一处不会影响其他部分。'],
      tools: 'Unreal MCP · Python · Maya · Lumen',
      metric: ['871', ['Product facings placed on the store shelves by script.', '由脚本摆上货架的商品陈列面。']],
      media: [
        {image: 'weatherWithin/page/concept-street.webp', w: 1039, h: 478, pos: '100% 50%',
          alt: ['Concept image of a rainy uphill street with a lit convenience store on the left and callouts for the awning, road marking and streetlight.', '雨夜上坡街道概念图，左侧是亮着灯的便利店，标注了雨棚、路面文字和路灯。'], cap: ['The 2D concept reference.', '二维概念参考。']},
        {image: 'dalbit/04-lighting/Uphill.png', w: 1920, h: 1080,
          alt: ['A bright green storefront to the left of Haneul casts a cool reflection across the uphill road.', '左侧明亮的绿色店招在上坡路面投下冷色倒影。'], cap: ['The street in Unreal.', 'Unreal 中的街道。']}
      ]
    },
    {
      id: 'character', cats: ['art3d'],
      toc: ['Character and groom', '角色与毛发'],
      title: ['Character and groom', '角色与毛发'],
      text: ['I made Haneul’s face by hand and kept her short bob soft at portrait distance. Fuller roots close the gaps at the part. A thin layer of geometry sits under the strands at the temples, where the groom looked sparse.',
        'Haneul 的面部由我手工制作。近景里，短发需要保持柔和。我加粗了发根，填补分缝处的空隙，又在发量偏少的鬓角下方垫了一层很薄的模型。'],
      tools: 'MetaHuman · Unreal Groom',
      metric: ['3,440', ['Triangles in the temple underlayer, both sides together. It casts no shadow and is culled past 6.5 meters.', '两侧鬓角垫层的三角面总数。垫层不投射阴影，超过 6.5 米不再绘制。']],
      media: [
        {image: 'weatherWithin/page/front.webp', w: 1000, h: 1000, crop: true, square: true, alt: ['Front portrait of Haneul with a short dark bob and a cream sweater.', 'Haneul 正面肖像，深色短发，米色毛衣。'], cap: ['Front view, with fuller roots at the part.', '正面，分缝处的发根更饱满。']},
        {image: 'weatherWithin/page/three-quarter.webp', w: 1000, h: 1000, crop: true, square: true, alt: ['Three-quarter portrait showing tapered hair at the cheek and nape.', 'Haneul 四分之三侧面，发尾在脸颊和后颈处收细。'], cap: ['Three-quarter view, with tapered ends at the cheek.', '四分之三侧面，发尾在脸颊处收细。']}
      ]
    },
    {
      id: 'facial', cats: ['art3d', 'tools'],
      toc: ['Rigging and facial', '绑定与面部'],
      title: ['Rigging and facial animation', '绑定与面部动画'],
      text: ['MetaHuman gave me a first rig, which I edited in Maya. I keyed the two sides of the face separately. A script then compares the mesh with the controls on and off, so I can see how far the skin moves during each blink.',
        'MetaHuman 提供了初始绑定，我在 Maya 里做了修改。左右脸分开设置关键帧，再由脚本对比控制器开启和关闭时的网格，看清每次眨眼时皮肤移动了多少。'],
      tools: 'Maya 2026 · MetaHuman DNA · Python',
      metric: ['11,977', ['Head vertices measured in the deformation heatmap. The peak is 10.85 mm, on the first blink.', '形变热力图测量的头部顶点数。峰值 10.85 毫米，出现在第一次眨眼。']],
      media: [
        {video: 'weatherWithin/Hero_refinedhair.mp4', poster: 'weatherWithin/page/facial-beats.webp', w: 1280, h: 720, wide: true,
          alt: ['Close view of Haneul in the engine as she observes, listens, exhales and reaches out.', '引擎内近景，Haneul 依次观察、倾听、呼气、伸手。'], cap: ['Four facial beats in Unreal Engine 5.9: observe, listen, exhale, reach.', '虚幻引擎 5.9 中的四段面部表演：观察、倾听、呼气、伸手。']},
        {video: 'dalbit/12-face/Face.mp4', poster: 'dalbit/12-face/Face.jpg', w: 1280, h: 720,
          alt: ['A clay head beside the same head colored by how far each vertex moves.', '左侧为素模头部，右侧按顶点位移着色。'], cap: ['Deformation heatmap.', '形变热力图。']},
        {image: 'weatherWithin/page/maya-rig.webp', w: 1280, h: 720, crop: true,
          alt: ['Maya joint hierarchy beside Haneul raising an arm, with joints and controls visible.', 'Maya 关节层级，旁边是抬起手臂的 Haneul，显示关节与控制器。'], cap: ['The body rig in Maya.', 'Maya 中的身体绑定。']}
      ]
    },
    {
      id: 'locomotion', cats: ['art3d', 'tools'], half: true,
      toc: ['Locomotion', '移动动画'],
      title: ['Locomotion under a coat', '穿着风衣跑起来'],
      text: ['At a jog, the arms swung too wide for a long coat. I reduced the swing at the shoulder and elbow. A Python check then confirmed that the hips, legs and feet had not changed.',
        '慢跑时，手臂摆幅过大，和长风衣不协调。我收小了肩部和肘部的摆动，再用 Python 检查确认髋部、腿部和双脚的动作没有改变。'],
      tools: 'Maya · Unreal Python',
      metric: ['−36%', ['Upper-arm swing at a forward jog, on both sides. Left 137.7° to 88.1°, right 124.3° to 79.5°.', '向前慢跑时双侧上臂的摆动幅度。左臂从 137.7° 降到 88.1°，右臂从 124.3° 降到 79.5°。']],
      media: [{video: 'weatherWithin/Stride.mp4', poster: 'weatherWithin/Run.png', w: 1280, h: 720,
        alt: ['Haneul moves from a walk to a jog on a wet street, seen from behind.', '从背后看，Haneul 在湿润的街道上由走转跑。'], cap: ['Walk to jog.', '由走转跑。']}]
    },
    {
      id: 'garments', cats: ['art3d', 'render'],
      toc: ['Garments', '服装'],
      title: ['Three layers of clothing', '三层服装'],
      text: ['The trench coat began as sewing patterns in Marvelous Designer and was refitted in Maya. A clear raincoat goes over it, so the belt underneath stays in view. A script measures the space between the two layers.',
        '风衣先在 Marvelous Designer 里打版，再到 Maya 里调整版型。外面是一件透明雨衣，里面的腰带始终看得见。两层之间的距离由脚本测量。'],
      tools: 'Marvelous Designer · Maya · Python · Unreal materials',
      metric: ['1.18 cm', ['Smallest sampled clearance between the belt and the rain shell, in the bind pose.', '绑定姿势下，腰带与雨衣之间采样到的最小间隙。']],
      media: [
        {video: 'weatherWithin/GarmentPipeline_refinedhair.mp4', poster: 'weatherWithin/GarmentPipeline_refinedhair.png', w: 1280, h: 720, wide: true,
          alt: ['The trench coat rotates in three stages, simulated, tailored and worn in game.', '风衣三个阶段并排旋转：模拟、裁剪和游戏内穿着。'], cap: ['Marvelous Designer, Maya and Unreal.', 'Marvelous Designer、Maya 和 Unreal。']},
        {image: 'weatherWithin/page/belt.webp', w: 1280, h: 720, crop: true,
          alt: ['A cream trench coat tied at the waist with a soft two-loop belt.', '米色风衣腰间系着柔软的双环腰带。'], cap: ['The belt, tied in two loops.', '双环腰带。']},
        {video: 'dalbit/05-rain-shell/RainShell.mp4', poster: 'dalbit/05-rain-shell/RainShell.jpg', w: 1920, h: 1080,
          alt: ['Streetlight catches the rim of a transparent hood over a trench coat.', '风衣外的透明兜帽边缘映出路灯的光。'], cap: ['The clear raincoat.', '透明雨衣。']}
      ]
    },
    {
      id: 'snow', cats: ['vfx', 'render'],
      toc: ['Rain to snow', '从雨到雪'],
      title: ['Rain turns to snow', '雨变成雪'],
      text: ['The weather changes as Haneul climbs. Each step presses a print with a raised rim into the snow. The whole lane shares one height map, so her trail continues across the joins in the road.',
        '越往坡上走，天气越冷。每一步都会在雪里压出脚印，边缘微微隆起。整条巷子共用一张高度图，脚印跨过路面接缝时也不会断开。'],
      tools: 'C++ · Unreal materials',
      metric: ['576 bytes', ['Height data uploaded for each footprint, a 24 × 24 patch.', '每个脚印上传的高度数据，即一块 24 × 24 的区域。']],
      media: [{video: 'dalbit/02-snow/crossing.mp4', poster: 'dalbit/02-snow/crossing.jpg', w: 1920, h: 1080,
        alt: ['Haneul walks uphill from wet asphalt into snow, leaving a trail of footprints.', 'Haneul 从湿润的柏油路走上雪坡，留下一串脚印。']}]
    },
    {
      id: 'light', cats: ['render'], half: true,
      toc: ['Lighting', '灯光'],
      title: ['Lighting a street at night', '夜晚的街道灯光'],
      text: ['I left dark road between the street lamps so each pool of light stays separate. Every reflection on the wet asphalt belongs to a lamp or a window above it. I then tested render settings one at a time on an RTX 4060 laptop.',
        '我在路灯之间保留了暗部，让每一片光各自分明。湿路面上的每处倒影，都能对应到上方的路灯或橱窗。随后在 RTX 4060 笔记本上逐项测试渲染设置。'],
      tools: 'Lumen · Unreal materials · GPU profiling',
      metric: ['1.21 ms', ['GPU time saved at the store camera by one setting: TSR history size at 100% instead of 200%.', '便利店机位上，仅将 TSR 历史缓冲尺寸从 200% 降到 100% 节省的 GPU 时间。']],
      media: [{image: 'dalbit/04-lighting/MidStreet.png', w: 1920, h: 1080,
        alt: ['Haneul in a tan coat beneath an amber streetlight, facing a wet road lined with shops.', '暖黄色路灯照亮了身穿风衣的主角，前方是雨后湿润的商业街。']}]
    },
    {
      id: 'ramyeon', cats: ['tools', 'art3d', 'vfx'],
      toc: ['Ramyeon', '拉面'],
      title: ['A bowl of noodles across four programs', '一碗面，四个软件'],
      text: ['The noodles are simulated in Houdini, prepared in Blender and baked into a vertex animation texture (VAT) that plays back in an Unreal material. Haneul’s hand and the noodle packet share one motion track, which poses the hand in Maya and moves the packet in Unreal.',
        '面条先在 Houdini 里解算，经 Blender 处理后烘焙成顶点动画贴图（VAT），由 Unreal 材质播放。Haneul 的手和面袋共用一条运动轨迹，在 Maya 里驱动手部姿势，在 Unreal 里带动面袋。'],
      tools: 'Houdini · Blender · Maya · Unreal · Python',
      metric: ['36', ['Simulated strands played back from the VAT, with no simulation running in the game.', '根面条由 VAT 播放，游戏运行时无需解算。']],
      media: [
        {video: 'dalbit/09-ramen/Counter.mp4', poster: 'dalbit/09-ramen/Shell.jpg', w: 1280, h: 544,
          alt: ['Haneul taps her card, fills the bowl, cracks an egg with both hands and lifts the noodles.', 'Haneul 刷卡后往碗里注水，双手打入一颗蛋，再用筷子挑起面条。'],
          cap: ['Paying, filling the bowl and adding an egg.', '刷卡、注水、打蛋。']},
        {video: 'dalbit/09-ramen/Seated.mp4', poster: 'dalbit/09-ramen/Seated.jpg', w: 1920, h: 1080,
          alt: ['Seated by a rain-streaked window, Haneul lifts noodles from her bowl and takes a bite.', 'Haneul 坐在挂满雨滴的窗边，夹起面条吃了一口。'],
          cap: ['The first bite, by the window.', '坐在窗边吃第一口。']}
      ]
    },
    {
      id: 'stops', cats: ['design', 'stage', 'art3d'], three: true,
      toc: ['Along the way', '沿途停留'],
      title: ['Along the way home', '回家路上'],
      text: ['The stops on the street are optional and based on real places in Korea. The walk ends in Haneul’s bedroom.', '街上的每一站都可以路过不进，设计参考了韩国的真实场所。这段路的终点是 Haneul 的卧室。'],
      media: [
        {gif: 'dalbit/08-store/Night_Shift.gif', poster: 'dalbit/08-store/Night_Shift.jpg', w: 480, h: 270,
          alt: ['A clerk in a green vest moves a yellow cup toward an open bag.', '穿绿马甲的店员把黄色杯装商品移向撑开的购物袋。'], cap: ['Convenience store. The clerk’s grip suits each item.', '便利店。店员按商品的形状换用不同的抓握方式。']},
        {video: 'dalbit/07-afterglow/Afterglow.mp4', poster: 'dalbit/07-afterglow/Afterglow.jpg', w: 1920, h: 1080,
          alt: ['A mechanical arm pours a drink at the bar and presents the glass for pickup.', '酒吧里的机械臂倒好饮品，把杯子送到顾客面前。'], cap: ['Bar. Two robot arms mix and serve the drink.', '酒吧。两条机械臂负责调酒和递杯。']},
        {video: 'dalbit/06-atm/receipt.mp4', poster: 'dalbit/06-atm/receipt.jpg', w: 1920, h: 1080,
          alt: ['A hand takes a printed receipt from the ATM.', '手指从取款机出纸口抽走收据。'], cap: ['ATM. Haneul draws the receipt out to the side.', '取款机。Haneul 从侧面抽走收据。']},
        {video: 'weatherWithin/page/photo-wall.mp4', poster: 'dalbit/11-four-cuts/Wall.jpg', w: 1920, h: 816,
          alt: ['Photo strips of different visitors pinned to a red wall.', '红墙上贴着不同访客的四格照片。'], cap: ['Photo booth. A script pinned up 300 prints of AI-generated visitors.', '照相亭。脚本贴出了 300 张由 AI 生成的访客照片。']},
        {gif: 'dalbit/10-karaoke/microphone.gif', poster: 'dalbit/10-karaoke/microphone.jpg', w: 480, h: 270,
          alt: ['A handheld microphone catches changing light in a Korean karaoke room.', '练歌房里，手持麦克风映出变化的灯光。'], cap: ['Karaoke. The room lights follow the song.', '练歌房。灯光跟着歌曲变化。']},
        {video: 'dalbit/14-home/Home.mp4', poster: 'dalbit/14-home/Home.jpg', w: 1920, h: 816, pos: '30% 50%',
          alt: ['The snowy approach to No. 32 cuts to a warm bedroom and a bedside lamp.', '镜头从通往 32 号住宅的雪路切到温暖的卧室和床头灯。'], cap: ['Home. The porch light matches the bedside lamp.', '家。门廊灯和床头灯是同一种颜色。']}
      ]
    }
  ];

  const el = (tag, cls = '', text = '') => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    node.textContent = text;
    return node;
  };
  const pick = (pair, zh) => pair[zh ? 1 : 0];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let cleanup = () => {};

  function film(zh, signal) {
    const hero = document.querySelector('.proj-hero-still');
    const video = el('video', 'db-movie');
    const dir = base + 'dalbit/00-teaser/';
    video.playsInline = true;
    video.preload = 'none';
    video.poster = dir + 'Teaser.jpg';
    video.src = dir + 'Teaser.mp4';
    video.setAttribute('aria-label', zh ? '作品短片《雨后的月光》，含一次短暂闪光' : 'Project film, Dalbit, after rain. Contains one brief flash.');
    const track = el('track');
    Object.assign(track, {kind: 'captions', srclang: zh ? 'zh-CN' : 'en', label: zh ? '简体中文' : 'English', default: zh, src: dir + (zh ? 'Teaser.zh.vtt' : 'Teaser.en.vtt')});
    video.append(track);
    const play = el('button', 'db-film');
    play.type = 'button';
    const title = el('span', 'db-film-title');
    title.append(el('small', '', zh ? '作品短片 · 01:15 · 闪光警告' : 'Project film · 01:15 · Flash warning'), zh ? '雨后的月光' : 'Dalbit, after rain');
    const icon = el('span', 'db-play', '▶');
    icon.setAttribute('aria-hidden', 'true');
    play.append(title, icon);
    play.onclick = () => { video.controls = true; video.play().catch(() => { play.hidden = true; }); };
    video.onplay = () => { play.hidden = true; };
    video.onended = () => { video.controls = false; play.hidden = false; };
    signal.addEventListener('abort', () => video.pause());
    hero.replaceChildren(video, play);
  }

  function figure(m, zh, observer) {
    const box = el('figure', 'ww-figure' + (m.wide ? ' ww-wide' : '') + (m.crop ? ' ww-crop' : '') + (m.square ? ' ww-square' : ''));
    const alt = pick(m.alt, zh);
    let node;
    if (m.video) {
      node = el('video');
      // Plays like a silent GIF. The file is fetched when the clip first comes into view.
      Object.assign(node, {muted: true, defaultMuted: true, loop: true, playsInline: true, disablePictureInPicture: true, preload: 'none', poster: base + m.poster});
      node.dataset.src = base + m.video;
      node.setAttribute('role', 'img');
      node.setAttribute('aria-label', alt);
      observer.observe(node);
    } else {
      node = new Image(m.w, m.h);
      node.loading = 'lazy';
      node.alt = alt;
      node.src = base + (m.image || (reduced.matches ? m.poster : m.gif));
    }
    if (m.pos) node.style.objectPosition = m.pos;
    box.append(node);
    if (m.cap) box.append(el('figcaption', '', pick(m.cap, zh)));
    return box;
  }

  function mount(root, lang) {
    cleanup();
    const zh = lang === 'zh';
    const stop = new AbortController();
    // Clips play while on screen and pause once they leave it. With reduced motion they stay on the still.
    const observer = new IntersectionObserver(items => items.forEach(({isIntersecting, target: v}) => {
      if (!isIntersecting) return v.pause();
      if (reduced.matches) return;
      if (!v.src) v.src = v.dataset.src;
      v.play().catch(() => {});
    }), {threshold: 0.2});
    document.documentElement.lang = root.lang = zh ? 'zh-CN' : 'en';
    film(zh, stop.signal);

    for (const s of sections) {
      const block = el('section', 'study-block proj-anchor ww-block' + (s.half ? ' ww-half' : '') + (s.tight ? ' ww-tight' : ''));
      block.id = s.id;
      const head = el('div', 'ww-head');
      head.append(el('h2', 'study-title', pick(s.title, zh)));
      const copy = el('div');
      if (s.text) copy.append(el('p', 'study-art', pick(s.text, zh)));
      if (s.tools) copy.append(el('p', 'ww-tools', s.tools));
      if (s.metric) {
        const metric = el('p', 'ww-metric');
        metric.append(el('strong', '', s.metric[0]), el('span', '', pick(s.metric[1], zh)));
        copy.append(metric);
      }
      if (copy.childElementCount) head.append(copy);
      block.append(head);

      if (s.flow || s.list) {
        const list = el(s.flow ? 'ol' : 'ul', s.flow ? 'ww-flow' : 'ww-list' + (s.cols ? ' ww-list-' + s.cols : ''));
        for (const [name, body] of s.flow || s.list) {
          const item = el('li');
          item.append(el('h3', '', pick(name, zh)), el('p', '', pick(body, zh)));
          list.append(item);
        }
        block.append(list);
      }
      if (s.after) block.append(el('p', 'study-art ww-after', pick(s.after, zh)));
      if (s.media) {
        const grid = el('div', 'ww-media ww-media-' + (s.three ? 3 : Math.min(s.media.length, 2)));
        grid.append(...s.media.map(m => figure(m, zh, observer)));
        block.append(grid);
      }
      root.append(block);
    }
    const target = document.getElementById(location.hash.slice(1));
    if (target && root.contains(target)) requestAnimationFrame(() => target.scrollIntoView({behavior: 'instant'}));
    cleanup = () => { stop.abort(); observer.disconnect(); root.querySelectorAll('.ww-figure video').forEach(v => v.pause()); };
  }

  window.WeatherPage = {mount, toc: lang => sections.map(s => ({id: s.id, cats: s.cats, label: pick(s.toc, lang === 'zh')}))};
})();
