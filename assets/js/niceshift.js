(() => {
  'use strict';

  const BASE = document.body.dataset.project ? '../' : '';
  const IMG = BASE + 'assets/img/niceShift/';
  const AUDIO = BASE + 'assets/audio/niceShift/';
  const ZONE_COLOR = { front: '#ff7a6d', left: '#6cbcff', right: '#f2a541', back: '#b796ff', global: '#7ee0a1' };
  const FACE = { front: 0, right: 1, back: 2, left: 3 };
  const PLAYER = [450, 360];

  const TEXT = {
    en: {
      parts: ['Game Design and Gameplay', 'Audio'],
      toc: [['ns-part-1', 'Game Design and Gameplay', [['ns-play', 'Game Design: Four-Station Core Loop'], ['ns-levels', 'Level Design: Five-Shift Progression'], ['ns-eng', 'Gameplay: Threat Timers and CSV Tuning (Unity C#)']]], ['ns-part-2', 'Audio', [['ns-sound', 'Audio: Spatial Sound Cues and SFX Map'], ['ns-midi', 'Audio: Layered SFX Composition (MIDI)']]], ['ns-tools', 'Tools: Art Swap Plugin (Unity Editor)', [['ns-how', 'Tools: Slot Setup and Model Replacement']]]],
      playTitle: 'Game Design: Four-Station Core Loop',
      playLede: 'You never leave the desk. You turn left, right or behind you, and every turn is a choice about what to stop watching.',
      lead: ['What You Stop Watching, Moves', 'A corrupted toy changes pose only while you face another wall. Look back and it has tilted its head. Look away again and its eyes are red. Miss the last warning and it runs off the belt and into your office.'],
      walls: [
        ['inspect', 'Front', 'Inspect the Toy', 'Compare it with the reference, run the two tests, then pull the green chain to approve it. If something is wrong, file a defect report and burn it.'],
        ['power', 'Left', 'Keep the Lights On', 'The whole station runs on a hand crank. At zero the room goes dark, and the only way back is to repeat a four-note melody.'],
        ['gears', 'Right', 'Guard the Gears', 'A gear bot grips a gear for eight seconds, then tears it out. Flip the lever on its head in time, or order a replacement and fit it yourself.'],
        ['warehouse', 'Behind You', 'Hold the Light', 'The warehouse door opens by itself on later nights. Something stitched together from all three toys comes closer in the dark. Hold the beam on it and it backs away.']
      ],
      phone: ['Home Calls at the Worst Time', 'Your partner and daughter ring in the middle of a shift. While you talk, every threat moves 1.5× faster. Answering costs you attention, and hanging up costs you your family.'],
      levelsTitle: 'Level Design: Five-Shift Progression',
      levelsLede: 'The week is five shifts. Day 1 teaches every station in daylight with nothing hunting you. Each night after that adds one new threat, runs a little longer and puts another family call in the way.',
      shiftNew: 'New this shift', shiftCall: 'Family', shiftLen: 'Real-time length',
      shifts: [
        ['Day 1 · 10 AM', 'Orientation', 'Learn every station', 'A guided practice run with 15 toys, no shift timer and no threats. The supervisor walks you through the two tests, defect reports, the approval chain and the generator.', 'No call', 'Untimed', 0],
        ['Night 2 · 6 PM', 'The Gear Bot', 'Gear wall under attack', 'The first real night. After the first power dip the gear bot climbs onto the gear wall, and it starts by 8 PM even if the power never dips.', 'Partner, 6:30 PM', '6 min', 1],
        ['Night 3 · 6 PM', 'The Toys Move', 'Corrupted toys', 'Corrupted toys change pose while you look away and can break into the office. A corrupted toy you approve now walks in too.', 'Partner and Mia, 8:30 PM', '6 min 54 s', 2],
        ['Night 4 · 6 PM', 'The Warehouse', 'The door behind you', 'The warehouse door can open, and the creature stitched from all three toys comes closer in the dark.', 'Partner, 10:30 PM', '7 min 48 s', 3],
        ['Night 5 · 6 PM', 'All at Once', 'No breathing room', 'The warehouse is open from the first minute and every threat is live at once.', 'Mia calls at 9 PM, too late to pick up; her voicemail plays', '9 min', 4]
      ],
      carryTitle: 'What carries over',
      carry: 'Pay, reports and family choices carry over until Friday. Every shift pays $20, and the week ends at the dining table: whether the paycheck covers the $120 household bill, and how the family feels after your calls, decide which ending you get.',
      engTitle: 'Gameplay: Threat Timers and CSV Tuning (Unity C#)',
      eng: [
        ['The look-away rule', 'Four pose stages on a timer that runs only while the player faces another wall or has the console open. Watching the window is always safe, so the fear comes from choosing to turn.'],
        ['Tuned from a spreadsheet', '216 values and 132 text entries load from CSV files. The designer can rebalance a night or rewrite a prompt without opening a script.'],
        ['One factory scene, four nights', 'Nights 2 to 5 reuse one factory scene. Each threat switches on from a “first night” value in the tuning spreadsheet, so moving a mechanic to another night is a one-cell change. Progress is saved at the start of every night, which unlocks a level select that replays any night with the pay and calls you had when it began.']
      ],
      soundTitle: 'Audio: Spatial Sound Cues and SFX Map',
      soundLede: 'You can face only one wall, so your ears have to watch the other three. Every sound plays from the wall it belongs to, and the player turns toward a problem before seeing it. Headphones on.',
      mode: { day: 'Orientation · Day', night: 'Night Shift' },
      modeLede: {
        day: 'Orientation is a daytime practice run with no threats. Each sound is learned in safety before the night shift turns it into a warning.',
        night: 'Click a dot to hear that cue from the player’s chair. Sounds on the left wall play in your left ear.'
      },
      tour: '▶ Play the guided minute', stop: '■ Stop', ambOn: 'Ambience on', ambOff: 'Ambience off',
      pick: 'Pick a cue on the map', none: 'Nothing playing', stopped: 'Stopped',
      when: 'Plays when', from: 'Heard from', ask: 'Tells the player',
      zone: { front: 'Front · conveyor and desk', left: 'Left · generator', right: 'Right · gear wall', back: 'Back · warehouse', global: 'Whole room' },
      map: { belt: 'CONVEYOR → INCINERATOR', desk: 'FRONT DESK', gen: 'GENERATOR', gear: 'GEAR WALL', store: 'WAREHOUSE ↓', phone: 'PHONE', player: 'PLAYER', closed: 'shutter closed', steps: ['doorway', 'near', 'middle', 'far · 24 m'], duck: 'EVERY OTHER SOUND DUCKS TO 35%' },
      mapLabel: 'Top-down map of the inspection office with sound cues',
      rules: [
        ['Place it', 'Station sounds are 3D sources on that station. A sound behind you sounds behind you.'],
        ['Start or stop it', 'The gear loop dies the moment a gear is ripped out. Silence on the right means “go fix it”.'],
        ['Escalate it', 'The power alarm repeats every 4 s under 20%. Warehouse footsteps rise from half to full volume.'],
        ['Make room for it', 'During family calls the factory drops to 35%, quiet enough for a voice, loud enough to worry you.']
      ],
      midiTitle: 'Audio: Layered SFX Composition (MIDI)', midiKicker: 'Click a Sound',
      midiLede: 'Each layer of a sound sits on its own sampler pad, and MIDI notes decide when it hits, how hard and at what pitch. A hit can be re-timed or swapped and the whole effect bounced again in seconds.',
      play: '▶ Play', lanes: n => `${n} lane${n > 1 ? 's' : ''}`, notes: n => `${n} note${n > 1 ? 's' : ''}`, melody: 'Blackout melody',
      stats: [['42', 'sound effects'], ['169', 'mixed stems'], ['79', 'MIDI lanes'], ['660', 'notes']],
      toolTitle: 'Tools: Art Swap Plugin (Unity Editor)',
      toolLede: 'On a five-person team, gameplay cannot wait for final models. Art Swap gives every prop a named slot that starts with a placeholder. When the artist drops an FBX with the same name into one folder, a single menu click swaps it in across the scene, and one more click swaps it back.',
      before: 'One-level prototype', after: 'Final five-night build', drag: 'Drag to compare · same seat, same camera',
      views: { front: 'Front desk', right: 'Gear wall', left: 'Generator' },
      cmds: [
        ['Use Artist Versions', 'Finds every slot, including hidden ones, loads the model that matches its name and reports how many are still waiting.'],
        ['Use Placeholders', 'Returns the whole scene to placeholders, so a broken import never blocks a playtest.'],
        ['Refresh Bunny / Robot / Bear', 'Rebuilds a toy prefab from its model: fits it to belt height, sorts its meshes into normal and defective parts, and leaves finished rigs alone.']
      ],
      toolFacts: [['50', 'art slots in the factory scene'], ['1', 'click each way'], ['0', 'scene references to re-link']],
      cmdLabel: 'Menu command', compareNote: 'Both shots are taken from the player’s seat in the game’s own scenes: the one-level prototype the team playtested, and the final five-night build after the art arrived.',
      howTitle: 'Tools: Slot Setup and Model Replacement',
      how: [
        ['Give every prop a slot', 'Each prop sits in a named slot that starts with a placeholder, so the room is playable from the first day of production.'],
        ['Drop in the art', 'The artist exports the finished model under the same name into one folder. Nothing in the scene has to be re-linked.'],
        ['Gameplay never notices', 'Gameplay asks the slot for its model, so it never needs to know which version is showing, and an unfinished room is always ready to playtest.']
      ],
      credits: 'Made With', creditText: 'Luna Lin (producer), Jack Fisher (designer), Lauren Maring (artist) and Erica Lin (QA). Voices: Luna Lin, Jack Fisher, Cris Cerda and MaryAnne Murray. The trailer is all in-engine footage, and its score is built only from the game’s own sound stems.'
    },
    zh: {
      parts: ['游戏设计与玩法', '音频'],
      toc: [['ns-part-1', '游戏设计与玩法', [['ns-play', '游戏设计：四工位核心循环'], ['ns-levels', '关卡设计：五个班次的推进'], ['ns-eng', '玩法：威胁计时与 CSV 调参（Unity C#）']]], ['ns-part-2', '音频', [['ns-sound', '音频：空间音效提示与音效地图'], ['ns-midi', '音频：分层音效编排（MIDI）']]], ['ns-tools', '工具：Art Swap 美术替换插件（Unity Editor）', [['ns-how', '工具：插槽设置与模型替换']]]],
      playTitle: '游戏设计：四工位核心循环',
      playLede: '你始终坐在桌前，只能左转、右转或回头。每一次转身，都是在决定放弃盯住什么。',
      lead: ['你不看的东西，会动', '异常玩偶只在你面向别处时改变姿势。回头，它歪了脑袋；再回头，它的眼睛已经发红。错过最后一次警告，它就会跳下传送带，钻进你的办公室。'],
      walls: [
        ['inspect', '正面', '检查玩偶', '对照样品，做完两项测试，拉下绿色链条放行；发现问题，就提交缺陷报告，然后烧掉它。'],
        ['power', '左侧', '别让灯灭', '整个工位靠一只手摇发电机供电。电量归零，房间陷入黑暗，只有重复一段四个音的旋律才能恢复。'],
        ['gears', '右侧', '守住齿轮', '齿轮机器人会抓住一只齿轮，八秒后把它扯下来。及时扳动它头顶的拉杆，否则就得订购新齿轮亲手装回去。'],
        ['warehouse', '身后', '用光盯住它', '到了后几夜，仓库门会自己打开。一个由三种玩偶拼成的东西在黑暗里逐步靠近。用光束照住它，它才会后退。']
      ],
      phone: ['家里总在最糟的时候来电', '伴侣和女儿会在值班途中打来电话。通话期间，所有威胁的速度变为 1.5 倍。接听要分心，挂断则会失去家人。'],
      levelsTitle: '关卡设计：五个班次的推进',
      levelsLede: '一周共五个班次。第一天在白天教会玩家每一个工位，没有任何威胁。此后每一夜都加入一个新威胁，时长更长一点，并多一通家里的电话。',
      shiftNew: '本班新增', shiftCall: '家人来电', shiftLen: '实际时长',
      shifts: [
        ['第 1 天 · 上午 10 点', '入职培训', '熟悉每个工位', '有引导的练习：15 只玩偶，不计班次时间，也没有威胁。主管带你走一遍两项测试、缺陷报告、放行链条和发电机。', '无来电', '不限时', 0],
        ['第 2 夜 · 晚上 6 点', '齿轮机器人', '齿轮墙遇袭', '第一个真正的夜班。第一次电量下跌后，齿轮机器人爬上齿轮墙；即使电量从未下跌，它也会在晚上 8 点前出现。', '伴侣 · 晚上 6:30', '6 分钟', 1],
        ['第 3 夜 · 晚上 6 点', '玩偶会动', '异常玩偶', '异常玩偶会在你移开视线时改变姿势，并可能闯进办公室。被你放行的异常玩偶也会走进来。', '伴侣与 Mia · 晚上 8:30', '6 分 54 秒', 2],
        ['第 4 夜 · 晚上 6 点', '仓库', '身后的门', '仓库门可能打开，由三种玩偶拼成的怪物会在黑暗中逼近。', '伴侣 · 晚上 10:30', '7 分 48 秒', 3],
        ['第 5 夜 · 晚上 6 点', '同时来袭', '没有喘息', '仓库从第一分钟起就敞开，所有威胁同时存在。', 'Mia 晚上 9 点来电，来不及接听，只剩语音留言', '9 分钟', 4]
      ],
      carryTitle: '会延续的东西',
      carry: '工资、报告与家庭选择会一直延续到周五。每个班次工资 20 美元，一周在餐桌前结束：薪水能否付清 120 美元的家庭账单，以及家人在一通通电话之后的感受，共同决定你得到哪种结局。',
      engTitle: '玩法：威胁计时与 CSV 调参（Unity C#）',
      eng: [
        ['“移开视线”规则', '四个姿势阶段由计时器推进，而计时器只在玩家面向别处或打开控制台时运行。盯着窗口永远安全，恐惧来自你主动转身的那一刻。'],
        ['用表格调平衡', '216 个数值与 132 条文本都从 CSV 读取。设计师不必打开脚本，就能重新平衡一夜的难度或改写一句提示。'],
        ['一个工厂场景，四个夜晚', '第 2 到第 5 夜共用同一个工厂场景。每个威胁从调参表里的“首次出现夜晚”开启，把某个机制挪到另一夜只需改一个单元格。每一夜开始时都会存档，并解锁关卡选择，可以带着当晚开始时的工资与通话记录重玩任意一夜。']
      ],
      soundTitle: '音频：空间音效提示与音效地图',
      soundLede: '你只能面对一面墙，另外三面要靠耳朵来看守。每个声音都从它所属的墙面发出，让玩家在看见问题之前就先转过身去。建议佩戴耳机。',
      mode: { day: '入职培训 · 白天', night: '夜班' },
      modeLede: {
        day: '入职培训是没有威胁的白天练习。玩家先在安全中记住每个声音，到了夜班，它们才变成警告。',
        night: '点击圆点，从玩家的座位上听到对应音效。左墙的声音会出现在左耳。'
      },
      tour: '▶ 播放一分钟导览', stop: '■ 停止', ambOn: '环境音 开', ambOff: '环境音 关',
      pick: '在地图上选择一个音效', none: '尚未播放', stopped: '已停止',
      when: '触发时机', from: '声源位置', ask: '告诉玩家',
      zone: { front: '正面 · 传送带与桌面', left: '左侧 · 发电机', right: '右侧 · 齿轮墙', back: '身后 · 仓库', global: '整个房间' },
      map: { belt: '传送带 → 焚化炉', desk: '工作台', gen: '发电机', gear: '齿轮墙', store: '仓库 ↓', phone: '手机', player: '玩家', closed: '卷帘门关闭', steps: ['门口', '近', '中', '远 · 24 米'], duck: '其余声音压低至 35%' },
      mapLabel: '检查室俯视图与音效位置',
      rules: [
        ['放对位置', '工位的声音是挂在该工位上的 3D 声源。身后的声音，听起来就在身后。'],
        ['开始，或停下', '齿轮被扯下的瞬间，齿轮循环声立刻消失。右侧安静了，就该去修。'],
        ['逐级加压', '电量低于 20% 时警报每 4 秒响一次；仓库脚步声从一半音量升到最大。'],
        ['让出空间', '家人来电时，工厂声压低到 35%：足够听清人声，也足够让你不安。']
      ],
      midiTitle: '音频：分层音效编排（MIDI）', midiKicker: '点击任意音效',
      midiLede: '声音的每一层都放在独立的采样打击垫上，由 MIDI 音符决定何时触发、力度多大、音高多少。任何一击都能重新定时或替换，几秒内就能重新导出。',
      play: '▶ 播放', lanes: n => `${n} 条音轨`, notes: n => `${n} 个音符`, melody: '停电旋律',
      stats: [['42', '个音效'], ['169', '条混音分轨'], ['79', '条 MIDI 音轨'], ['660', '个音符']],
      toolTitle: '工具：Art Swap 美术替换插件（Unity Editor）',
      toolLede: '五个人的团队里，玩法不能等最终模型。Art Swap 为每件道具设置一个带名字的插槽，先放占位模型。美术把同名 FBX 放进指定文件夹，点一次菜单，整个场景就换上新模型；再点一次，即可换回。',
      before: '单关原型', after: '五夜最终版', drag: '拖动对比 · 同一座位，同一机位',
      views: { front: '正面工作台', right: '齿轮墙', left: '发电机' },
      cmds: [
        ['Use Artist Versions', '找到所有插槽（包括隐藏的），载入同名模型，并报告还有多少件在等待美术。'],
        ['Use Placeholders', '让整个场景回到占位模型，即使导入出错，也不会耽误试玩。'],
        ['Refresh Bunny / Robot / Bear', '从模型重建玩偶预制体：适配传送带高度，把网格归类为正常与缺陷部件，已完成绑定的预制体则保持不动。']
      ],
      toolFacts: [['50', '个场景美术插槽'], ['1', '次点击即可切换'], ['0', '处引用需要重新连接']],
      cmdLabel: '菜单命令', compareNote: '两张图都取自游戏场景中的玩家座位：一张是团队试玩用的单关原型，一张是美术到位后的五夜最终版。',
      howTitle: '工具：插槽设置与模型替换',
      how: [
        ['每件道具一个插槽', '每件道具都放在一个有名字的插槽里，先用占位模型，所以从制作第一天起房间就能试玩。'],
        ['放入美术资源', '美术把完成的模型以同样的名字导出到同一个文件夹。场景里的任何引用都不需要重新连接。'],
        ['玩法完全无感', '玩法只向插槽索取模型，不需要知道当前显示的是哪个版本，因此未完成的房间随时可以试玩。']
      ],
      credits: '共同制作', creditText: 'Luna Lin（制作人）、Jack Fisher（设计）、Lauren Maring（美术）、Erica Lin（QA）。配音：Luna Lin、Jack Fisher、Cris Cerda、MaryAnne Murray。预告片全部为引擎内实机画面，配乐全部取自游戏自身的音效分轨。'
    }
  };

  const SHOTS = {
    day: { front: 'st_day', left: 'art_left_artist', right: 'art_right_artist', global: 'loop_inspect_poster' },
    night: { front: 'st_bunny', left: 'st_melody', right: 'st_gearbot', back: 'st_creature', global: 'st_phone' }
  };

  const cue = (id, zone, x, y, file, en, zh, extra = {}) => ({ id, zone, x, y, file: [].concat(file), en, zh, ...extra });
  const CUES = [
    cue('motor', 'front', 330, 78, 'ConveyorMotor', ['Conveyor motor', 'A toy rides in, or rides to the incinerator.', '3D speaker on the conveyor', 'A new toy is at the window.'], ['传送带马达', '玩偶被送入，或被送往焚化炉。', '传送带上的 3D 声源', '窗口来了新玩偶。'], { both: true }),
    cue('shift', 'front', 450, 98, 'ToyShift', ['Toy shifts pose', 'A corrupted toy moves while you face another wall.', '3D, at the toy', 'Turn back to the front, now.'], ['玩偶移位', '你面向别处时，异常玩偶动了。', '3D，玩偶处', '立刻回头看正面。']),
    cue('shock', 'front', 265, 170, ['PullLever', 'ElectricShock'], ['Shock lever', 'You pull the lever. It costs 20% power.', '3D, at the lever grip', 'The shock landed. The toy resets.'], ['电击拉杆', '你拉下拉杆，消耗 20% 电量。', '3D，拉杆握把处', '电击生效，玩偶复位。']),
    cue('tests', 'front', 380, 208, ['ConsoleProcessing', 'RedButton'], ['Toy test buttons', 'You hold the orange greeting button or the pink special button.', '2D progress, then 3D click', 'Keep holding until it clicks.'], ['玩偶测试按钮', '按住橙色问候或粉色特殊功能按钮。', '2D 进度声，随后 3D 按键声', '按住，直到咔哒一声。'], { both: true, gap: [0, 1550] }),
    cue('chain', 'front', 640, 160, ['ChainPull', 'Vent', 'Approve'], ['Approval chain', 'You pull the chain down and the claw takes the toy.', '3D chain, then 2D vent and bell', 'Approved. The bell means a correct call.'], ['放行链条', '拉下链条，机械爪取走玩偶。', '3D 链条，随后 2D 通风口与铃声', '已放行。铃声代表判断正确。'], { both: true, gap: [0, 450, 1300] }),
    cue('burn', 'front', 280, 208, ['GlassCover', 'RedButton', 'WarningBeep', 'Burn'], ['Glass cover, red button, fire', 'You lift the cover, press the button, and the belt runs to the fire.', '3D button, 2D fire', 'A deliberate decision with weight.'], ['玻璃罩、红按钮、火焰', '掀开玻璃罩，按下按钮，传送带驶向火焰。', '3D 按钮，2D 火焰', '一个有分量的决定。'], { both: true, gap: [0, 500, 800, 1200] }),
    cue('console', 'front', 560, 208, ['ConsoleFlip', 'KeyClick', 'KeyClick', 'ConsoleProcessing'], ['Console', 'Tab opens it, keys click, commands take 1.5 s.', '2D interface', 'Your input was received.'], ['控制台', 'Tab 打开，按键作响，指令处理 1.5 秒。', '2D 界面', '输入已收到。'], { both: true, gap: [0, 450, 620, 900] }),
    cue('wind', 'left', 200, 330, 'GeneratorWinding', ['Generator crank', 'You hold and circle the crank.', '3D, at the crank', 'Power is going up.'], ['手摇发电机', '按住并转动摇柄。', '3D，摇柄处', '电量正在上升。'], { both: true }),
    cue('lowpower', 'left', 180, 420, 'LowPowerAlarm', ['Low-power alarm', 'Every 4 s while power is under 20%.', '3D, at the generator', 'Turn left before the blackout.'], ['低电量警报', '电量低于 20% 时，每 4 秒一次。', '3D，发电机处', '停电之前，向左转。'], { repeat: 3, every: 900 }),
    cue('full', 'left', 225, 300, 'PowerDrain', ['Battery full', 'The battery reaches 100%.', '3D, at the generator', 'Stop cranking, go back to work.'], ['电池充满', '电量到达 100%。', '3D，发电机处', '别摇了，回去干活。']),
    cue('blackout', 'left', 212, 376, ['Blackout', 'PowerNote1', 'PowerNote3', 'PowerNote2', 'PowerNote4'], ['Blackout melody', 'Power hits 0%. Four music-box notes play from four glowing buttons.', '2D breaker, then 3D per button', 'Repeat the melody to restore power.'], ['停电旋律', '电量归零，四个发光按钮依次奏出八音盒音符。', '2D 断路声，随后各按钮 3D 发声', '重复旋律，恢复供电。'], { gap: [0, 1500, 2000, 2500, 3000] }),
    cue('gearfall', 'right', 735, 400, 'GearFall', ['Gear ripped out', 'A gear bot finishes its 8 s grip. The gear loop stops at the same moment.', '3D, on the gear wall', 'Silence on the right: order and fit a gear.'], ['齿轮被扯下', '机器人抓握 8 秒后扯下齿轮，循环声同时停止。', '3D，齿轮墙', '右侧安静了：订购并装上齿轮。']),
    cue('gears', 'right', 735, 330, 'GearsRunning', ['Gears running', 'Always, while every gear is in place.', '3D loop on the gear wall', 'Nothing. Its absence is the cue.'], ['齿轮运转', '所有齿轮都在时持续播放。', '齿轮墙上的 3D 循环', '什么也不说。它消失才是信号。'], { both: true }),
    cue('pickup', 'right', 690, 450, 'GearPickup', ['Gear pickup and install', 'You take a gear or fit it in a socket.', '3D, on the gear wall', 'Repair step confirmed.'], ['拿取与安装齿轮', '拿起齿轮或装入插槽。', '3D，齿轮墙', '修理步骤完成。']),
    cue('door', 'back', 430, 548, 'WarehouseDoor', ['Warehouse shutter', 'From Night 4, the shutter rolls up on its own over 6.5 s.', '3D at the door, fading out over 18 m', 'The wall behind you is open now.'], ['仓库卷帘门', '从第四夜起，卷帘门会在 6.5 秒内自行升起。', '门口 3D 声源，18 米外消失', '你身后的墙，现在是开着的。']),
    cue('scream', 'back', 470, 675, 'StorageScream', ['Warehouse scream', 'The creature appears at the far end of the warehouse.', '2D, always audible', 'You are not alone in there.'], ['仓库尖叫', '怪物出现在仓库尽头。', '2D，始终可闻', '里面不止你一个。']),
    cue('steps', 'back', 450, 640, 'StorageFootstep', ['Warehouse footsteps', 'It steps closer: far, middle, near, doorway.', '2D, volume 50% → 100%', 'Something is coming. Turn around.'], ['仓库脚步声', '它逐步靠近：远、中、近、门口。', '2D，音量 50% → 100%', '有东西来了，回头。'], { repeat: 4, every: 650, ramp: true }),
    cue('flicker', 'back', 420, 606, 'FlashlightFlicker', ['Flashlight flicker', 'It changes hiding place while you watch.', '2D, with a real beam flicker', 'You lost it. Find it again.'], ['手电闪烁', '它在你眼前换了藏身处。', '2D，光束同步闪烁', '你跟丢了，再找一次。']),
    cue('shake', 'back', 450, 578, 'StorageHeadShake', ['Head shake', 'Your beam holds on it for 0.65 s.', '2D', 'It worked. It retreats into the dark.'], ['摇头', '光束照住它 0.65 秒。', '2D', '奏效了，它退回黑暗。']),
    cue('phone', 'global', 825, 600, 'PhoneRing', ['Phone ring', 'One call a night: 6:30, 8:30 or 10:30 PM.', '2D. A call ducks the factory to 35%', 'Choose: family or the job.'], ['手机铃声', '每晚一通：6:30、8:30 或 10:30。', '2D，通话时工厂声压低至 35%', '选择：家人，还是工作。'], { duck: true }),
    cue('hangup', 'global', 825, 640, 'PhoneHangup', ['Phone hang-up', 'You decline, or the caller hangs up.', '2D, kept quiet', 'The call is over. Back to work.'], ['挂断', '你拒接，或对方挂断。', '2D，刻意放轻', '通话结束，回去工作。']),
    cue('throw', 'global', 540, 470, 'NuisanceThrow', ['Escaped toy thrown', 'You drag a jamming toy off a station.', '3D, at the toy', 'Station unjammed.'], ['甩开逃跑玩偶', '把卡住工位的玩偶拽走。', '3D，玩偶处', '工位恢复正常。']),
    cue('alarm', 'front', 470, 168, 'AlarmClock', ['Desk alarm clock', 'On the hour from 7 to 11 PM, and at midnight.', '3D loop, on the desk clock', 'Slam it. While it rings, threats move 1.2× faster.'], ['桌上闹钟', '晚上 7 点到 11 点整点，以及午夜。', '桌面闹钟处的 3D 循环', '拍掉它。响铃时威胁加速 1.2 倍。'], { repeat: 3, every: 1000 }),
    cue('tapeon', 'global', 540, 470, ['Orientation_RecordOn', 'Orientation_CupDown'], ['Orientation tape starts', 'The supervisor’s tape clicks on and a mug lands on the desk.', '2D', 'Listen: training is starting.'], ['培训录音开始', '主管的录音带启动，马克杯落在桌上。', '2D', '听好，培训开始了。'], { day: true, gap: [0, 1000] }),
    cue('tapeoff', 'global', 360, 470, 'Orientation_RecordOff', ['Orientation tape stops', 'After the closing lines, the tape clicks off.', '2D', 'Training is over. Night is next.'], ['培训录音结束', '结束语之后，录音带停下。', '2D', '培训结束，接下来是夜班。'], { day: true }),
    cue('scare', 'global', 330, 470, 'Jumpscare', ['Jumpscare', 'It reached you.', '2D, loud', 'Game over.'], ['惊吓', '它抓到你了。', '2D，大音量', '游戏结束。'])
  ];

  const TOURS = {
    day: [
      [0, 'tapeon', 'The supervisor’s tape starts.', '主管的录音开始播放。'],
      [2800, 'motor', 'The practice toy rides in.', '练习用玩偶驶来。'],
      [5000, 'tests', 'Hold the test buttons until each one clicks.', '按住测试按钮，直到咔哒一声。'],
      [8200, 'chain', 'Pull the chain to approve it.', '拉下链条放行。'],
      [11000, 'console', 'Report the defect on the console.', '在控制台提交缺陷。'],
      [13600, 'burn', 'Cover up, red button, into the fire.', '掀开罩子，按下红钮，送进火里。'],
      [17400, 'wind', 'Turn left and crank the generator.', '左转，摇动发电机。'],
      [19600, 'gears', 'The gear loop is the healthy baseline.', '齿轮循环声就是“一切正常”。'],
      [22000, 'tapeoff', 'The tape clicks off. Night is next.', '录音停下，接下来是夜班。'],
      [23400, null, 'End of orientation.', '培训结束。']
    ],
    night: [
      [0, 'motor', 'A toy rides in at the front.', '正面驶来一个玩偶。'],
      [2600, 'wind', 'You turn left to crank the generator…', '你左转去摇发电机……'],
      [4300, 'shift', '…and the toy shifts. The thump comes from the front.', '……玩偶动了，闷响来自正面。'],
      [6200, 'lowpower', 'Power drops under 20%. The alarm repeats from the left.', '电量低于 20%，左侧警报反复响起。'],
      [9300, 'gearfall', 'A gear bot rips a gear. The right wall crashes, then goes quiet.', '齿轮被扯下，右墙一声巨响，随后安静。'],
      [12000, 'phone', 'The phone rings. The factory makes room for a voice.', '手机响起，工厂声为人声让路。'],
      [15200, 'door', 'The warehouse shutter rolls up behind you.', '身后的仓库卷帘门升起。'],
      [21200, 'scream', 'Something wakes up at the far end.', '尽头有东西醒了。'],
      [22900, 'steps', 'Footsteps grow louder.', '脚步声越来越响。'],
      [26200, 'shake', 'Beam held on it. It shakes its head and retreats.', '光束照住它，它摇着头退去。'],
      [27800, null, 'End of the guided minute.', '导览结束。']
    ]
  };

  const WHY = {
    PowerNote1: ['The four generator buttons are four notes of an A minor chord. A melody you can hum is easier to repeat in a blackout than random beeps.', '四个按钮对应 A 小调和弦的四个音。能哼出来的旋律，比随机蜂鸣更容易在停电中重复。'],
    LowPowerAlarm: ['A rising fourth, G4 to C5. It sounds like a question, which suits a warning that asks you to act.', '上行四度，G4 到 C5，听起来像一句提问，正适合催促玩家行动的警告。'],
    PowerDrain: ['The battery-full beep is the alarm’s interval an octave up: same family, but bright, so it reads as “done”.', '充满提示音是警报音程高八度：同属一族，却更明亮，听起来就是“完成”。'],
    GearsRunning: ['164 hits at 150 bpm across three pads. The steady rhythm makes it obvious the moment it stops.', '三个打击垫上以 150 bpm 打出 164 次。节奏越稳定，停下的瞬间就越明显。'],
    Burn: ['68 crackles on one pad in two seconds. Varying the velocity makes a fire that never repeats exactly.', '两秒内同一个打击垫触发 68 次爆裂声，力度各异，火焰从不重复。'],
    ChainPull: ['23 link clicks with falling velocity, one ratchet clunk, then six settle clicks: the chain has weight.', '23 次力度渐弱的链节声、一次棘轮闷响，再加六次回落声：链条有了重量。'],
    StorageHeadShake: ['Left and right rattles alternate on two lanes, so the shake reads as side-to-side motion.', '左右晃动声在两条音轨上交替，听起来就是来回摇头。'],
    PhoneRing: ['A ringtone melody plus a vibration lane, so it reads as a phone even under factory noise.', '铃声旋律加上一条震动音轨，即使在工厂噪声里也听得出是手机。'],
    WarehouseDoor: ['48 slat clatters and 22 chain rattles build over 6.5 s and land on one clank. You hear the door long before you see it.', '48 次门片碰撞与 22 次链条声在 6.5 秒内累积，以一声闷响收尾。未见其门，先闻其声。'],
    MenuJingle: ['The only fully musical cue: marimba and glockenspiel at 144 bpm, cheerful on purpose against the horror.', '唯一完整的音乐片段：144 bpm 的马林巴与钟琴，用刻意的欢快衬托恐怖。'],
    ConveyorMotor: ['Three roller pads at uneven timing over a motor bed, so the belt sounds mechanical, not looped.', '三个滚轮打击垫以不均匀的间隔叠在马达底噪上，听起来是机械，而不是循环。'],
    AlarmClock: ['Four piezo beeps on a high G6 per second, pitched far above the factory drone so it cuts through.', '每秒四声高音 G6 蜂鸣，远高于工厂低鸣，因此能穿透出来。']
  };
  const ROLL_ORDER = ['PowerNote1', 'LowPowerAlarm', 'GearsRunning', 'Burn', 'ChainPull', 'WarehouseDoor', 'StorageHeadShake', 'PhoneRing', 'ConveyorMotor', 'AlarmClock', 'PowerDrain', 'MenuJingle'];
  const LANES = ['#4E5E91', '#A8412A', '#B8862F', '#6B4FA0', '#3A7B5C', '#2F7F9A', '#8a5a7a', '#5b6b2f', '#9a6b4a', '#44506e', '#7a3f3f'];

  let ctx = null, master = null, useElement = location.protocol === 'file:';
  let timers = [], run = 0, gearLoop = null, ambience = null, rollFrame = 0;
  const buffers = {}, active = new Set();

  const halt = node => { try { node.stop ? node.stop() : node.pause(); } catch (e) {} };

  function ensureAudio() {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain();
      master.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume();
  }

  async function load(name) {
    if (useElement) return null;
    if (!buffers[name]) {
      try {
        const response = await fetch(`${AUDIO}SFX_${name}.mp3`);
        if (!response.ok) return null;
        buffers[name] = await ctx.decodeAudioData(await response.arrayBuffer());
      } catch (e) {
        return null;
      }
    }
    return buffers[name];
  }

  async function playFile(name, { pan = 0, volume = 1, delay = 0, loop = false, keep = false } = {}) {
    ensureAudio();
    const current = run;
    const buffer = await load(name);
    if (!keep && current !== run) return null;
    if (!buffer) {
      const audio = new Audio(`${AUDIO}SFX_${name}.mp3`);
      audio.volume = volume;
      audio.loop = loop;
      if (!keep) active.add(audio);
      timers.push(setTimeout(() => audio.play().catch(() => {}), delay));
      return audio;
    }
    const source = ctx.createBufferSource(), gain = ctx.createGain(), panner = ctx.createStereoPanner();
    source.buffer = buffer;
    source.loop = loop;
    gain.gain.value = volume;
    panner.pan.value = pan;
    source.connect(gain).connect(panner).connect(master);
    source.start(ctx.currentTime + delay / 1000);
    if (!keep) {
      active.add(source);
      source.onended = () => active.delete(source);
    }
    return source;
  }

  function silence() {
    run++;
    timers.forEach(clearTimeout);
    timers = [];
    active.forEach(halt);
    active.clear();
    if (gearLoop) halt(gearLoop);
    gearLoop = null;
    cancelAnimationFrame(rollFrame);
  }

  function stop() {
    silence();
    if (ambience) halt(ambience);
    ambience = null;
  }

  const head = (title, kicker, id = '') => `
    <div class="monograph-section-head"${id ? ` id="${id}"` : ''}>
      <h2 class="monograph-section-title">${title}</h2>
      ${kicker ? `<span class="monograph-section-kicker">${kicker}</span>` : ''}
    </div>`;

  // Same markup as the shared part heading in exhibition.js
  const partHead = (title, id, kicker = '') => `
    <div class="proj-part-head" id="${id}">
      <h2 class="proj-part-title">${title}</h2>
      ${kicker ? `<span class="monograph-section-kicker">${kicker}</span>` : ''}
    </div>`;

  const clip = name => `<video src="${IMG}loop_${name}.mp4" poster="${IMG}loop_${name}_poster.jpg" muted loop playsinline controls preload="metadata" data-autoplay></video>`;

  const facts = list => `<div class="ns-facts">${list.map(([n, l]) => `<div><b>${n}</b><span>${l}</span></div>`).join('')}</div>`;

  function gameplay(t) {
    return `
      ${partHead(t.parts[0], 'ns-part-1')}
      ${head(t.playTitle, t.playKicker, 'ns-play')}
      <p class="ns-lede">${t.playLede}</p>
      <div class="ns-lead">
        <div class="ns-frame">${clip('toys')}</div>
        <div><h3>${t.lead[0]}</h3><p>${t.lead[1]}</p></div>
      </div>
      <div class="ns-walls">
        ${t.walls.map(([id, wall, title, body]) => `
          <article>
            <div class="ns-frame">${clip(id)}</div>
            <div class="ns-wall-name">${wall}</div>
            <h3>${title}</h3>
            <p>${body}</p>
          </article>`).join('')}
      </div>
      <div class="ns-lead reverse">
        <div class="ns-frame">${clip('phone')}</div>
        <div><h3>${t.phone[0]}</h3><p>${t.phone[1]}</p></div>
      </div>
      ${head(t.levelsTitle, t.levelsKicker, 'ns-levels')}
      <p class="ns-lede">${t.levelsLede}</p>
      <ol class="ns-shifts">
        ${t.shifts.map(([when, name, fresh, body, call, len, level]) => `
          <li style="--lvl:${level}">
            <div class="ns-shift-when">${when}</div>
            <h3>${name}</h3>
            <div class="ns-shift-meter" aria-hidden="true">${[1, 2, 3, 4].map(i => `<i class="${i <= level ? 'on' : ''}"></i>`).join('')}</div>
            <dl>
              <dt>${t.shiftNew}</dt><dd>${fresh}</dd>
            </dl>
            <p>${body}</p>
            <dl class="ns-shift-foot">
              <dt>${t.shiftCall}</dt><dd>${call}</dd>
              <dt>${t.shiftLen}</dt><dd>${len}</dd>
            </dl>
          </li>`).join('')}
      </ol>
      <div class="ns-carry"><h3>${t.carryTitle}</h3><p>${t.carry}</p></div>
      ${head(t.engTitle, t.engKicker, 'ns-eng')}
      <div class="ns-notes">${t.eng.map(([title, body]) => `<div><h3>${title}</h3><p>${body}</p></div>`).join('')}</div>`;
  }

  function mapSvg(t) {
    const m = t.map, steps = [566, 606, 646, 686];
    return `
      <svg class="ns-map" viewBox="0 0 900 712" role="group" aria-label="${t.mapLabel}">
        <defs>
          <radialGradient id="ns-beam" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="scale(230)">
            <stop offset="0" stop-color="#fff3c4" stop-opacity=".5"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/>
          </radialGradient>
          <pattern id="ns-belt" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#1d212c"/><rect width="2" height="14" fill="#353b4b"/></pattern>
        </defs>
        <rect x="70" y="50" width="760" height="56" fill="url(#ns-belt)" stroke="#c8a12b" stroke-width="2"/>
        <text x="72" y="38">${m.belt}</text>
        <rect class="ns-office" x="150" y="120" width="600" height="420"/>
        <rect class="ns-hall" x="400" y="540" width="100" height="160"/>
        <text class="day-only" x="512" y="566">${m.closed}</text>
        ${m.steps.map((s, i) => `<text class="night-only" x="512" y="${steps[i]}">${s}</text>`).join('')}
        <text x="388" y="600" text-anchor="end">${m.store}</text>
        <rect class="ns-prop" x="230" y="140" width="440" height="88" rx="4"/>
        <text x="236" y="248">${m.desk}</text>
        <rect class="ns-prop" x="165" y="290" width="70" height="170" rx="4"/>
        <text x="165" y="480">${m.gen}</text>
        <rect class="ns-prop" x="722" y="290" width="26" height="160"/>
        <text x="746" y="475" text-anchor="end">${m.gear}</text>
        <g class="night-only"><rect x="790" y="560" width="70" height="120" rx="12" fill="#1c2a44" stroke="#5a7fb0"/><text x="825" y="700" text-anchor="middle">${m.phone}</text></g>
        <g class="ns-duck"><rect x="150" y="120" width="600" height="420"/><text x="450" y="290" text-anchor="middle">${m.duck}</text></g>
        <g transform="translate(450 360)">
          <g class="ns-cone"><path d="M0 0 L-120 -230 A260 260 0 0 1 120 -230 Z" fill="url(#ns-beam)"/></g>
          <circle r="13" fill="#f0eee8"/><circle r="5" fill="#101218"/>
        </g>
        <text x="450" y="396" text-anchor="middle">${m.player}</text>
        <g class="ns-cues"></g>
      </svg>`;
  }

  function sound(t) {
    return `
      ${partHead(t.parts[1], 'ns-part-2')}
      ${head(t.soundTitle, t.soundKicker, 'ns-sound')}
      <p class="ns-lede">${t.soundLede}</p>
      ${facts(t.stats)}
      <div class="ns-desk">
        <div class="ns-desk-bar">
          <div class="ns-modes">
            ${['night', 'day'].map(m => `<button type="button" data-mode="${m}">${t.mode[m]}</button>`).join('')}
          </div>
          <div class="ns-controls">
            <button type="button" class="primary" data-act="tour">${t.tour}</button>
            <button type="button" data-act="stop">${t.stop}</button>
            <button type="button" data-act="amb" aria-pressed="false">${t.ambOff}</button>
          </div>
        </div>
        <p class="ns-mode-lede"></p>
        <div class="ns-mapgrid">
          <div>
            ${mapSvg(t)}
            <div class="ns-legend">${Object.keys(ZONE_COLOR).map(z => `<span><i style="background:${ZONE_COLOR[z]}"></i>${t.zone[z]}</span>`).join('')}</div>
          </div>
          <aside class="ns-detail" aria-live="polite">
            <div class="ns-step">${t.pick}</div>
            <img alt="">
            <div class="ns-zone"></div>
            <h3>${t.none}</h3>
            <dl><dt>${t.when}</dt><dd data-f="when">–</dd><dt>${t.from}</dt><dd data-f="from">–</dd><dt>${t.ask}</dt><dd data-f="ask">–</dd></dl>
          </aside>
        </div>
        <div class="ns-cuelist"></div>
      </div>
      <div class="ns-notes four">${t.rules.map(([title, body]) => `<div><h3>${title}</h3><p>${body}</p></div>`).join('')}</div>
      ${head(t.midiTitle, t.midiKicker, 'ns-midi')}
      <p class="ns-lede">${t.midiLede}</p>
      <div class="ns-midi">
        <div class="ns-sfxlist"></div>
        <div class="ns-roll">
          <div class="ns-roll-top"><div><h3></h3><span></span></div><button type="button" data-act="roll">${t.play}</button></div>
          <svg></svg>
          <p></p>
        </div>
      </div>`;
  }

  function tools(t) {
    return `
      ${partHead(t.toolTitle, 'ns-tools', t.toolKicker)}
      <p class="ns-lede">${t.toolLede}</p>
      <div class="ns-compare-bar">
        <div class="mat-tabs">${Object.keys(t.views).map((v, i) => `<button class="mat-tab${i ? '' : ' active'}" type="button" data-view="${v}">${t.views[v]}</button>`).join('')}</div>
        <span class="stage-hint">${t.drag}</span>
      </div>
      <div class="ns-compare" style="--x:50%">
        <img class="ns-after" src="${IMG}swap_front_after.jpg" alt="${t.after}" draggable="false">
        <img class="ns-before" src="${IMG}swap_front_before.jpg" alt="${t.before}" draggable="false">
        <span class="split-label l">${t.before}</span><span class="split-label r">${t.after}</span>
        <input type="range" min="0" max="100" value="50" aria-label="${t.drag}">
      </div>
      <p class="ns-compare-note">${t.compareNote}</p>
      ${facts(t.toolFacts)}
      <div class="ns-tool">
        <div class="ns-how" id="ns-how">
          <h3>${t.howTitle}</h3>
          <ol>${t.how.map(([title, body]) => `<li><h4>${title}</h4><p>${body}</p></li>`).join('')}</ol>
        </div>
        <div class="ns-cmds">${t.cmds.map(([name, body]) => `<div><span class="ns-cmd-label">${t.cmdLabel}</span><h4>${name}</h4><p>${body}</p></div>`).join('')}</div>
      </div>`;
  }

  const NOTE_NAMES = ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'G♭', 'G', 'A♭', 'A', 'B♭', 'B'];
  const noteName = n => NOTE_NAMES[n % 12] + (Math.floor(n / 12) - 2);

  function midiParts() {
    const parts = {};
    for (const [key, value] of Object.entries(window.NICE_SHIFT_MIDI)) parts[key.replace('SFX_', '')] = value;
    const melody = [1, 2, 3, 4].map((n, i) => {
      const [start, end, pitch, velocity] = parts[`PowerNote${n}`].tracks[0].notes[0];
      return [i * 0.5, i * 0.5 + end - start, pitch, velocity];
    });
    parts.PowerNote1 = { bpm: 120, tracks: [{ name: 'Music Box', notes: melody }] };
    ['PowerNote2', 'PowerNote3', 'PowerNote4'].forEach(k => delete parts[k]);
    return parts;
  }

  function mount(root, lang) {
    stop();
    const t = TEXT[lang];
    const pickLang = (en, zh) => lang === 'zh' ? zh : en;
    root.innerHTML = `
      ${gameplay(t)}${sound(t)}${tools(t)}
      <div class="editorial-grid ns-credits"><div class="ed-label">${t.credits}</div><div class="ed-craft">${t.creditText}</div></div>`;
    const $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];


    const watcher = new IntersectionObserver(entries => entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) target.play().catch(() => {});
      else target.pause();
    }), { threshold: 0.25 });
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) $$('video[data-autoplay]').forEach(v => { v.controls = true; });
    else $$('video[data-autoplay]').forEach(v => watcher.observe(v));

    let mode = 'night', facing = 0;
    const step = $('.ns-step'), tourButton = $('[data-act="tour"]'), ambButton = $('[data-act="amb"]');
    const visible = c => c.both || (mode === 'day') === Boolean(c.day);

    const panFor = c => {
      if (c.zone === 'global' || ['steps', 'shake', 'flicker', 'scream'].includes(c.id)) return 0;
      const angle = Math.atan2(c.x - PLAYER[0], PLAYER[1] - c.y) - facing * Math.PI / 2;
      return Math.max(-1, Math.min(1, Math.sin(angle)));
    };

    const turnTo = zone => {
      if (!(zone in FACE)) return;
      const turn = ((FACE[zone] - facing) % 4 + 4) % 4;
      facing += turn === 3 ? -1 : turn;
      $('.ns-cone').style.transform = `rotate(${facing * 90}deg)`;
    };

    const ripple = (c, delay) => timers.push(setTimeout(() => {
      const ring = root.querySelector(`.ns-cue[data-id="${c.id}"] .ring`);
      if (!ring) return;
      ring.classList.remove('go');
      ring.getBoundingClientRect();
      ring.classList.add('go');
    }, delay));

    const trigger = c => {
      ensureAudio();
      $$('[data-id]').forEach(e => e.classList.toggle('on', e.dataset.id === c.id));
      const pan = panFor(c);
      if (c.repeat) {
        for (let i = 0; i < c.repeat; i++) {
          playFile(c.file[0], { pan, volume: c.ramp ? 0.5 + 0.5 * i / (c.repeat - 1) : 1, delay: i * c.every });
          ripple(c, i * c.every);
        }
      } else {
        c.file.forEach((f, i) => playFile(f, { pan, delay: c.gap ? c.gap[i] : 0 }));
        ripple(c, 0);
      }
      if (c.duck) {
        $('.ns-duck').classList.add('on');
        timers.push(setTimeout(() => $('.ns-duck').classList.remove('on'), 3200));
      }
      turnTo(c.zone);
      const [name, when, from, ask] = pickLang(c.en, c.zh);
      $('.ns-zone').textContent = t.zone[c.zone];
      $('.ns-zone').style.color = ZONE_COLOR[c.zone];
      $('.ns-detail h3').textContent = name;
      $('[data-f="when"]').textContent = when;
      $('[data-f="from"]').textContent = from;
      $('[data-f="ask"]').textContent = ask;
      const image = $('.ns-detail img');
      image.src = `${IMG}${SHOTS[mode][c.zone]}.jpg`;
      image.alt = t.zone[c.zone];
    };

    const reset = text => {
      silence();
      $('.ns-duck').classList.remove('on');
      tourButton.disabled = false;
      step.textContent = text;
    };

    const choose = c => { reset(''); trigger(c); };

    const setMode = next => {
      mode = next;
      reset(t.pick);
      $$('[data-mode]').forEach(b => {
        b.classList.toggle('on', b.dataset.mode === mode);
        b.setAttribute('aria-pressed', b.dataset.mode === mode);
      });
      $('.ns-map').classList.toggle('day', mode === 'day');
      $('.ns-mode-lede').textContent = t.modeLede[mode];
      $('.ns-detail img').src = `${IMG}${SHOTS[mode].front}.jpg`;
      $('.ns-zone').textContent = '';
      $('.ns-detail h3').textContent = t.none;
      $$('.ns-detail dd').forEach(d => { d.textContent = '–'; });
      facing = 0;
      $('.ns-cone').style.transform = 'rotate(0deg)';
      const cues = CUES.filter(visible);
      $('.ns-cues').innerHTML = cues.map(c => `
        <g class="ns-cue" data-id="${c.id}" tabindex="0" role="button" aria-label="${pickLang(c.en, c.zh)[0]}">
          <circle class="ring" cx="${c.x}" cy="${c.y}" r="8" stroke="${ZONE_COLOR[c.zone]}"/>
          <circle class="hit" cx="${c.x}" cy="${c.y}" r="17"/>
          <circle class="dot" cx="${c.x}" cy="${c.y}" r="9" fill="${ZONE_COLOR[c.zone]}"/>
          <title>${pickLang(c.en, c.zh)[0]}</title>
        </g>`).join('');
      $('.ns-cuelist').innerHTML = cues.map(c => `<button type="button" data-id="${c.id}"><i style="background:${ZONE_COLOR[c.zone]}"></i>${pickLang(c.en, c.zh)[0]}</button>`).join('');
      $$('[data-id]').forEach(e => {
        const c = cues.find(x => x.id === e.dataset.id);
        e.addEventListener('click', () => choose(c));
        if (e.tagName !== 'BUTTON') e.addEventListener('keydown', k => {
          if (k.key !== 'Enter' && k.key !== ' ') return;
          k.preventDefault();
          k.stopPropagation();
          choose(c);
        });
      });
    };

    $$('[data-mode]').forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));
    $('[data-act="stop"]').addEventListener('click', () => reset(t.stopped));

    tourButton.addEventListener('click', async () => {
      reset('');
      tourButton.disabled = true;
      ensureAudio();
      const current = run;
      await Promise.all(TOURS[mode].filter(s => s[1]).flatMap(s => CUES.find(c => c.id === s[1]).file).concat('GearsRunning').map(load));
      if (current !== run) return;
      gearLoop = await playFile('GearsRunning', { pan: 0.9, volume: 0.35, loop: true });
      TOURS[mode].forEach(([at, id, en, zh]) => timers.push(setTimeout(() => {
        if (id === 'gearfall' && gearLoop) { halt(gearLoop); gearLoop = null; }
        if (id) trigger(CUES.find(c => c.id === id));
        else reset('');
        step.textContent = pickLang(en, zh);
      }, at)));
    });

    ambButton.addEventListener('click', async () => {
      if (ambience) {
        halt(ambience);
        ambience = null;
      } else {
        ambience = await playFile('FactoryAmbience', { volume: 0.35, loop: true, keep: true });
      }
      ambButton.textContent = ambience ? t.ambOn : t.ambOff;
      ambButton.setAttribute('aria-pressed', Boolean(ambience));
    });

    setMode('night');

    const parts = midiParts();
    const label = key => key === 'PowerNote1' ? t.melody : key.replace(/_/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2');
    const count = key => parts[key].tracks.reduce((n, track) => n + track.notes.length, 0);
    const keys = ROLL_ORDER.concat(Object.keys(parts).filter(k => !ROLL_ORDER.includes(k)));
    const roll = $('.ns-roll svg');
    const L = 116, W = 774;
    let selected, span;

    const drawRoll = key => {
      selected = key;
      const part = parts[key];
      $$('[data-k]').forEach(b => b.classList.toggle('on', b.dataset.k === key));
      const notes = part.tracks.flatMap((track, lane) => track.notes.map(([s, e, p, v]) => ({ s, e, p, v, lane })));
      const end = Math.max(...notes.map(n => n.e)) * 1.05;
      const melodic = part.tracks.length === 1 && new Set(notes.map(n => n.p)).size > 1;
      const high = Math.max(...notes.map(n => n.p)), low = Math.min(...notes.map(n => n.p));
      const rows = melodic ? Array.from({ length: high - low + 1 }, (_, i) => high - i) : part.tracks.map((_, i) => i);
      const rowHeight = Math.min(36, 270 / rows.length), bottom = 10 + rowHeight * rows.length;
      const grid = rows.map((r, i) => `<rect x="${L}" y="${10 + i * rowHeight}" width="${W}" height="${rowHeight - 1}" class="row${i % 2}"/>
        <text x="${L - 10}" y="${14 + (i + 0.5) * rowHeight}" text-anchor="end" font-size="${rowHeight < 16 ? 9 : 11}">${melodic ? noteName(r) : part.tracks[r].name}</text>`).join('');
      const beats = Array.from({ length: Math.ceil(end * part.bpm / 60) }, (_, i) => L + i * 60 / part.bpm / end * W).map(x => `<line x1="${x}" y1="10" x2="${x}" y2="${bottom}" class="beat"/>`).join('');
      const bars = notes.map(n => {
        const row = melodic ? rows.indexOf(n.p) : n.lane;
        return `<rect x="${L + n.s / end * W}" y="${12 + row * rowHeight}" width="${Math.max(3, (n.e - n.s) / end * W)}" height="${rowHeight - 5}" rx="2" fill="${LANES[n.lane % LANES.length]}" opacity="${0.35 + 0.65 * n.v / 127}"/>`;
      }).join('');
      roll.setAttribute('viewBox', `0 0 900 ${bottom + 24}`);
      roll.innerHTML = `${grid}${beats}${bars}<line class="playhead" x1="${L}" x2="${L}" y1="10" y2="${bottom}"/>
        <text x="${L}" y="${bottom + 17}" font-size="11">0 s</text><text x="${L + W}" y="${bottom + 17}" text-anchor="end" font-size="11">${end.toFixed(2)} s</text>`;
      span = end;
      $('.ns-roll h3').textContent = label(key);
      $('.ns-roll-top span').textContent = `${part.bpm} bpm · ${t.lanes(part.tracks.length)} · ${t.notes(notes.length)}`;
      $('.ns-roll > p').textContent = WHY[key] ? pickLang(...WHY[key]) : '';
    };

    const playRoll = () => {
      reset(t.pick);
      const files = selected === 'PowerNote1' ? ['PowerNote1', 'PowerNote2', 'PowerNote3', 'PowerNote4'] : [selected];
      files.forEach((f, i) => playFile(f, { delay: i * 500 }));
      const playhead = $('.playhead'), began = performance.now();
      const advance = now => {
        const elapsed = (now - began) / 1000;
        const x = L + Math.min(1, Math.max(0, elapsed / span)) * W;
        playhead.setAttribute('x1', x);
        playhead.setAttribute('x2', x);
        playhead.classList.toggle('on', elapsed < span);
        if (elapsed < span) rollFrame = requestAnimationFrame(advance);
      };
      rollFrame = requestAnimationFrame(advance);
    };

    $('.ns-sfxlist').innerHTML = keys.map(k => `<button type="button" data-k="${k}"><span>${label(k)}</span><small>${count(k)}</small></button>`).join('');
    $$('[data-k]').forEach(b => b.addEventListener('click', () => { drawRoll(b.dataset.k); playRoll(); }));
    $('[data-act="roll"]').addEventListener('click', playRoll);
    drawRoll(keys[0]);

    const compare = $('.ns-compare');
    $('.ns-compare input').addEventListener('input', e => compare.style.setProperty('--x', `${e.target.value}%`));
    $$('[data-view]').forEach(b => b.addEventListener('click', () => {
      $$('[data-view]').forEach(x => x.classList.toggle('active', x === b));
      $('.ns-after').src = `${IMG}swap_${b.dataset.view}_after.jpg`;
      $('.ns-before').src = `${IMG}swap_${b.dataset.view}_before.jpg`;
    }));
  }

  /* Sections for the project page's Contents rail, one entry per production track */
  const TOC_CATS = { 'ns-play': ['design'], 'ns-levels': ['design'], 'ns-eng': ['design'], 'ns-sound': ['stage'], 'ns-midi': ['stage'], 'ns-tools': ['tools'], 'ns-how': ['tools'] };
  const tocItem = ([id, label, sub]) => ({ id, label, cats: TOC_CATS[id], ...(sub && { sub: sub.map(tocItem) }) });
  const toc = lang => (TEXT[lang] || TEXT.en).toc.map(tocItem);

  window.NiceShift = { mount, stop, toc };
})();
