(() => {
  'use strict';
  const {sections:studies,base,film:movieData} = window.DALBIT;
  const asset=f=>base+f+(f.startsWith('00-teaser/')?'?v=final':'?v=4');
  const category = ['tools','vfx render','vfx render','render','render art3d','design','art3d','design','art3d','stage','design art2d','art3d','art3d','stage'];
  const clean = t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
  const num = i=>String(i+1).padStart(2,'0');
  const make = (tag,cls,txt='')=>{const e=document.createElement(tag);e.className=cls;e.textContent=txt;return e};
  const btn = (title,fn)=>{const b=make('button','db-action',title);b.type='button';b.onclick=fn;return b};
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const quickEn = [
    'At checkout, the shoulder pulled back while the hand stayed at the reader. The wrist angle looked fine in isolation. I used AI to trace the take, Python to flag sudden changes, and Maya to retime four hand keys.',
    'A swinging toe can skim the snow long before the foot lands. My C++ contact check uses both sole height and horizontal slip speed. Once the foot settles, I write the impression and raised rim into a height map shared across the lane.',
    'I weight the bend by height to keep the roots still and offset the phase by world position. A faster ripple moves the leaf tips. Watch the pharmacy light flicker through the gaps.',
    'With the final coat and streetlamps in place, I returned to two fixed cameras. I looked for rain against the sky, separation between pools of light and a visible source for each reflection.',
    'I varied normal, roughness and opacity to catch light along the hood without obscuring the eyes. As Haneul climbs, the rain trails fade and snow catches on upward-facing folds.',
    'The index finger broke through the receipt. Lowering the hand made contact worse from the side, so I redirected the withdrawal sideways at keypad height and checked when the paper cleared the slot.',
    'A two-link solve guides each arm. One gripper lifts the glass while the other tips the bottles. The stream shortens as the fill level rises.',
    'The clerk holds the bag open with one hand and grips each item with the other. A bottle needs a pinch at the neck. A carton needs support along its sides.',
    'I checked how Haneul held the card, split the shell and lifted the noodles. A second camera below the reader showed what the front view hid.',
    'Frequency bands from the song drive the room lights. I used reflections on the microphone to judge the changes while keeping the keypad readable.',
    'I wanted the flash to light Haneul’s hand without washing out her portrait. The booth saves each image just before the lights pulse, so the print keeps its original exposure.',
    'Scrub the Maya controls and the MetaHuman mesh together. Watch the blink curve rise, then follow the displacement around the eyelids.',
    'I rotated the simulated trench and the Maya game mesh together to check the silhouette at the shoulder, the sleeve seam and the vent at the back.',
    'Two cups by the coffee machine hint at the next morning. I gave the citrus peel a rougher finish to soften the lamplight on the fruit. The framed landscape above the sofa is AI-generated.'
  ];
  let cleanup=()=>{};
  const toc=lang=>studies.map((s,i)=>({id:s.id,label:lang==='zh'?s.zh.toc:['AI workflow','Snow','Wind','Lighting & GPU','Rain shell','ATM','Afterglow','Night Shift','Ramyeon','Karaoke','Four Cuts','Face','Clothing','No. 32'][i],cats:category[i].split(' ')}));
  function mount(root,lang='en'){
    const zh=lang==='zh', t=(en,cn)=>zh?cn:en;
    const localize=item=>zh?{...item,...item.zh}:item;
    const sections=studies.map(s=>({...localize(s),media:s.media.map(localize)}));
    const film=localize(movieData);
    document.documentElement.lang=zh?'zh-CN':'en-US';
    const previous=cleanup();
    const ac=new AbortController(), signal=ac.signal, disposers=[];
    const watch=(el,name,fn)=>el.addEventListener(name,fn,{signal});
    const hero=document.querySelector('.proj-hero-still');
    const movie=make('video','db-movie'), track=make('track','');
    movie.playsInline=true;movie.preload='none';movie.poster=asset(film.poster);
    movie.setAttribute('aria-label',t('Dalbit, after rain. Contains a brief camera flash. ','雨后的月光。含短暂闪光。')+film.alt);
    const fileMode=location.protocol==='file:';
    // The full-resolution master stays in the local checkout. Ship the matching web encode.
    const local=fileMode||['localhost','127.0.0.1','[::1]'].includes(location.hostname);
    for(const file of local?[film.master,film.video]:[film.video]){
      const source=document.createElement('source');
      source.type='video/mp4';source.src=asset(file);movie.append(source);
    }
    track.kind='captions';track.srclang=t('en','zh-CN');track.label=t('English','简体中文');track.default=zh;
    track.src=fileMode?URL.createObjectURL(new Blob([film.offlineVtt],{type:'text/vtt'})):asset(film.captions);
    movie.append(track);
    const play=btn('',()=>{movie.controls=true;movie.play().catch(()=>play.hidden=true)});
    play.className='db-film';play.setAttribute('aria-label',t('Play Dalbit, after rain with sound. Contains a brief camera flash.','有声播放《雨后的月光》，含短暂闪光。'));
    play.innerHTML='<span class="db-film-title"><small>'+t('Project film · 01:15 · CC · Brief flash','作品短片 · 01:15 · 中文字幕 · 含闪光')+'</small>'+t('Dalbit, after rain','雨后的月光')+'</span><span class="db-play" aria-hidden="true">▶</span>';
    hero.replaceChildren(movie,play);
    movie.onplay=()=>{play.hidden=true;movie.focus({preventScroll:true})};
    movie.onended=()=>{movie.controls=false;play.hidden=false};
    watch(signal,'abort',()=>{movie.pause();if(fileMode)URL.revokeObjectURL(track.src)});
    root.lang=document.documentElement.lang;
    const rail=document.querySelector('.proj-toc');
    rail.setAttribute('aria-label',t('Section navigation','章节导航'));
    rail.querySelectorAll('.proj-toc-num').forEach((n,i)=>n.textContent=num(i-1));
    const menu=make('select','db-jump');
    menu.setAttribute('aria-label',t('Jump to a study','跳转至章节'));
    menu.add(new Option(t('Explore the project','作品概览'),'sec-overview'));
    toc(lang).forEach((s,i)=>menu.add(new Option(num(i)+' / '+s.label,s.id)));
    root.before(menu);
    const paths=make('nav','db-paths');
    paths.setAttribute('aria-label',t('Technical highlights','技术亮点'));
    for(const [id,name] of [
      ['01-ai-workflow',t('AI tools demo','AI 工具原型')],
      ['agent-map',t('Agent workflow','Agent 分工图')],
      ['maya-case',t('Maya MCP case','Maya MCP 实例')],
      ['02-snow',t('C++ snow system','C++ · 交互积雪')],
      ['04-lighting',t('GPU profiling','渲染 · GPU 对照')]
    ]){
      const a=make('a','',name+' ↘');a.href='#'+id;a.dataset.chapter='';paths.append(a);
    }
    root.append(paths);
    const active=new Map();
    const visibility=new IntersectionObserver(entries=>entries.forEach(e=>active.get(e.target)?.(e.isIntersecting)),{threshold:0});
    const observe=(el,fn)=>{active.set(el,fn);visibility.observe(el)};
    function media(host,m){
      const box=make('figure','db-panel');
      host.append(box);
      if(m.image){
        const still=new Image(m.width,m.height);
        still.alt=m.alt;still.loading='lazy';still.src=asset(m.image);
        const caption=make('figcaption','db-caption',m.caption);
        if(m.credit)caption.append(make('small','db-credit',m.credit));
        box.append(still,caption);
        return box;
      }
      if(m.gif){
        const play=btn('',()=>{running=!running;update()});
        play.className='db-loop';
        const image=new Image(),label=make('span','db-note');
        image.alt=m.alt;image.loading='lazy';image.width=480;image.height=270;
        play.append(image,label);box.append(play);
        let visible=false,running=!reduced.matches;
        function update(){
          const active=visible&&running&&!document.hidden;
          image.src=asset(active?m.gif:m.poster);
          label.textContent=active?t('Pause loop','暂停循环'):t('Play loop','循环播放');
          play.setAttribute('aria-label',label.textContent+' · '+m.alt);
        }
        observe(box,v=>{visible=v;update()});
        watch(reduced,'change',()=>{running=!reduced.matches;update()});
        watch(document,'visibilitychange',update);
        update();
        return;
      }
      const clip=make('video','db-clip');
      clip.controls=true;clip.muted=true;clip.playsInline=true;clip.preload='none';
      clip.style.aspectRatio=m.width+' / '+m.height;
      clip.poster=asset(m.poster);clip.src=asset(m.video);
      clip.setAttribute('aria-label',m.alt);
      if(m.warning){
        const warning=make('p','db-warning',m.warning+t(' · Play manually',' · 点击播放'));
        warning.id=m.video.split('/').pop().split('.')[0]+'-warning';
        clip.setAttribute('aria-describedby',warning.id);
        box.append(warning);
      }
      box.append(clip);
      if(m.caption)box.append(make('figcaption','db-caption',m.caption));
      observe(box,visible=>{if(!visible)clip.pause()});
      disposers.push(()=>clip.pause());
      return box;
    }
    function views(host,s){
      const picker=make('fieldset','db-views');
      picker.append(make('legend','',s.label+t(' views','视角')));
      host.append(picker);
      const panels=s.media.map((m,i)=>{
        const panel=media(host,m);
        panel.id=s.id+'-view-'+i;
        panel.hidden=i!==0;
        const option=make('label',''),input=document.createElement('input');
        input.type='radio';input.name=s.id+'-view';input.checked=i===0;
        if(m.id)input.id=m.id;
        input.setAttribute('aria-controls',panel.id);
        option.append(input,make('span','',m.label));picker.append(option);
        input.onchange=()=>panels.forEach((item,j)=>{
          if(i!==j)item.querySelector('video')?.pause();
          item.hidden=i!==j;
        });
        return panel;
      });
      const selected=previous?.views[s.id];
      if(selected>0)picker.querySelectorAll('input')[selected]?.click();
    }
    function requestDemo(article){
      const {cases,check,collarTargets}=window.DalbitRequests;
      const original=cases.filter(([, ,want,old])=>want===old).length;
      const revised=cases.filter(([name,line,want])=>(check(name,line)==='accept')===want).length;
      const messages={
        duplicate:t('Two targets. The old parser kept the last value, so a coat edit could replace a rain shell edit. Remove one PART.','同一参数出现两次。旧解析器会保留最后的值，原本针对雨衣的操作可能落到风衣上。请只保留一个 PART。'),
        format:t('Each argument needs a name and a value joined by one equals sign.','参数必须用一个等号连接名称和值。'),
        step:t('The first word already sets the action. Remove the second instruction.','第一个词已经指定操作，请删除第二条 STEP 指令。'),
        operation:t('This tool does not support that action.','这个工具不支持该操作。'),
        key:t('This argument belongs to a different tool.','参数名与当前工具不匹配。'),
        missing:t('Choose a target before requesting an edit.','请先指定操作对象。'),
        value:t('The target is outside the allowed list.','指定对象不在允许列表内。'),
        fixed:t('This script has a fixed action. An override would not take effect.','脚本内部已固定操作，外部指令无法覆盖。'),
        accept:t('The request matches the tool definition. Asset state and visual review are separate checks.','请求符合工具定义。资产状态和画面效果仍需单独检查。')
      };
      const demo=make('details','db-brief db-validation');
      demo.id='request-check';
      demo.innerHTML=`
        <summary>${t('Try the request validator','试用请求校验器')} · ${original}/${cases.length} → ${revised}/${cases.length} ${t('expected decisions','项符合预期')}</summary>
        <p>${t('A malformed request could change the wrong garment. I replayed five valid and eleven invalid requests offline. The original parser missed three errors. Edit a request to see the stricter check run locally. Nothing is sent to Unreal.','一条含糊的请求可能改错衣服。我离线回放了 5 条有效和 11 条无效请求，原解析器漏过了 3 条。你可以修改下方参数，看看浏览器里的新规则如何判断。输入不会发往虚幻引擎。')}</p>
        <div class="db-test">
          <label>${t('Recorded test','回放用例')}<select></select></label>
          <label>${t('Editable arguments','可编辑参数')}<input type="text" lang="en" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="160" aria-describedby="db-schema"></label>
          <small id="db-schema" lang="en"></small>
          <output role="status" aria-live="polite"></output>
        </div>
        <p class="db-scope">${t('The score measures syntax on the 16 development cases. The separate target count uses the archived collar job list. This demo cannot apply or save changes.','分数只统计设计语法规则时使用的 16 条用例。目标数量根据存档中的领口任务清单另算。演示无法执行或保存修改。')}</p>`;
      const menu=demo.querySelector('select'),field=demo.querySelector('input'),out=demo.querySelector('output');
      const presets=make('div','db-presets');
      const examples=[
        [0,t('Duplicate target','重复参数')],
        [3,t('No matching job','空操作')],
        [4,t('Inspect coat','检查风衣')]
      ];
      examples.forEach(([index,label])=>{
        const button=btn(label,()=>{menu.selectedIndex=index;select()});
        button.type='button';presets.append(button);
      });
      demo.querySelector('.db-test').prepend(presets);
      const label=ok=>ok?t('Accept','通过'):t('Reject','拦截');
      cases.forEach(([script,args],i)=>menu.add(new Option(String(i+1).padStart(2,'0')+' · '+script+' · '+args,i)));
      const update=()=>{
        const [name]=cases[menu.selectedIndex];
        const code=check(name,field.value);
        const match=cases.find(([tool,args])=>name===tool&&args===field.value.trim());
        const before=match?t('Original','原规则')+' · '+label(match[3]):t('Custom input','自定义输入');
        const jobs=collarTargets(name,field.value);
        const result=jobs===0?t('0 targets · Stop. The rain shell is a valid option, but this version of the collar script lists only a coat material. I would stop here before opening the editor.','0 个目标 · 停止。雨衣是合法选项，但这版领口脚本的任务清单里只有风衣材质。工具应在进入编辑器前提示没有匹配对象。'):
          jobs===1?t('1 target · Coat material. Next, check the loaded shader against the expected version before allowing a change.','1 个目标 · 风衣材质。下一步先核对当前加载的着色器代码和预期版本，再决定能否修改。'):messages[code];
        out.replaceChildren(make('span','',before),make('strong','',t('Revised syntax','新语法校验')+' · '+label(code==='accept')),make('span','',result));
        examples.forEach(([i],j)=>presets.children[j].setAttribute('aria-pressed',String(cases[i]===match)));
      };
      const select=()=>{
        const [name,line]=cases[menu.selectedIndex];
        field.value=line;
        demo.querySelector('small').textContent=name==='coatcollar'?'check | put | undo   ·   PART=coat | rain | all':
          name==='clothfix'?'check | apply | save | undo   ·   SET=coat | trousers':'STEP=check';
        update();
      };
      menu.onchange=select;field.oninput=update;
      menu.selectedIndex=previous?.test?.index??0;select();
      if(previous?.test){field.value=previous.test.value;update()}
      article.append(demo);
    }
    let batchState;
    function overview(article){
      const figure=make('figure','db-map');
      const header=make('div','study-wide-head');
      header.innerHTML=`<div><div class="study-kicker">01 &nbsp; / &nbsp; ${t('AI tools · Interactive prototype','AI 工具 · 交互原型')}</div>
        <h2 class="study-title">${t('One rig change, twelve takes','一套绑定，十二条取物动作')}</h2></div>
        <p class="study-art">${t('A shoulder fix improved a high reach and broke a low one. I built this browser prototype so artists can compare recorded Maya exports, protect finished clips and send only regressions back to an agent. It never writes to Maya or Unreal.','一次肩部修正让高层取物更准，却让低层取物偏得更远。我用真实的 Maya 导出记录做了这个网页原型。美术可以锁定已完成的动作、挑选送审版本，只把退步的动作交回 Agent。演示不会写入 Maya 或 UE。')}</p>`;
      const replay=make('details','db-brief db-maya-case');
      replay.id='maya-case';
      replay.innerHTML=`<summary>${t('Production case · My brief, three Maya MCP calls and the failed low reach','实战记录 · 我的指令、三次 Maya MCP 调用和一次低层取物失准')}</summary>
        <h3>${t('A lower error on one shelf hid a larger failure','高层的改善掩盖了低层的问题')}</h3>
        <ol class="db-evidence">
          <li><strong>${t('My direction','我的指令')}</strong><p>${t('After testing the store I asked the assistant to rework the stiff reaches and check hand contact, clothing and bag deformation. I told it Maya MCP was connected.','试玩后我要求助手重做便利店僵硬的取物动作，重点看手指接触、衣服穿插和购物袋形变，并告诉它 Maya MCP 已接入。')}</p></li>
          <li><strong>${t('MCP inspection','用 MCP 检查环境')}</strong><p>${t('The health check reported offline. The scene query still returned a 24 fps scene with no file path. The script list reported no configured directories. None of these calls edited animation.','连接检查返回离线。场景查询返回了 24 fps、0–31 帧，没有文件路径。脚本列表为空，返回信息显示未配置目录。三次调用都用于检查环境。')}</p>
            <pre lang="en">health_check()  →  offline
scene_info()    →  24 fps · 0–31 · Y up · no file path
script_list()   →  0 scripts · no configured directories</pre></li>
          <li><strong>${t('Maya batch edit','用 Maya 批处理修改')}</strong><p>${t('The assistant ran Python through Maya’s standalone interpreter, mayapy. The resting hand target followed 100% of the shoulder’s vertical displacement and 85% horizontally. A later pass adjusted the pelvis and spine for low shelves and the elbow target for high shelves.','助手通过 Maya 自带的 mayapy 运行 Python。第一轮让自然垂下的手跟随肩部移动，竖直方向跟随全部位移，水平方向跟随 85%。后续调整了低层取物时的骨盆和脊柱姿势，以及高层取物时的肘部目标。')}</p>
            <pre lang="en">mayapy build_rigs.py
mayapy clips_player.py "A_CS_TakeHigh*" "A_CS_TakeLow*"</pre></li>
          <li><strong>${t('Check both hands','两只手一起测')}</strong><p>${t('On frames 0–62, the export script measured the world-space gap between each hand joint and its IK control every other frame. It kept the largest of 64 distances per clip. For the wrap grip, the first edit improved the high reach from 6.76 to 4.13 cm but pushed the low reach from 0.52 to 15.39 cm.','导出脚本从第 0 帧测到第 62 帧，步长为 2。每帧测双手关节到各自 IK 控制器的世界空间距离，每条动作取 64 个距离中的最大值。以包握为例，首轮高层误差从 6.76 降至 4.13 厘米，低层却从 0.52 升至 15.39 厘米。')}</p></li>
          <li><strong>${t('Keep the better take','按动作取舍')}</strong><p>${t('The later export reported 0.00 cm high and 5.65 cm low. I would keep the original low take and send the high one for visual review. Unreal later listed both wrap clips as 2.07-second animation sequences. That confirms import. A contact check still needs a replay.','后一次导出中，高层读数为 0.00 厘米，低层仍有 5.65 厘米。因此原型建议保留低层原版，将高层送审。UE 后续读到了两条时长均为 2.07 秒的包握动画，证明资源已导入。是否穿模还要看实机回放。')}</p></li>
        </ol>
        <p class="db-scope">${t('These are selected development passes. Distances are rounded to 0.01 cm. The browser compares logged results and builds a review plan locally.','这里选取了制作过程中的三轮记录，读数保留两位小数。0.00 仅指采样精度内的偏差。网页在本地比较已有结果并生成复查清单。')}</p>`;
      const agents=make('details','db-brief db-agents');agents.id='agent-map';
      agents.innerHTML=`<summary>${t('Production workflow · Coordination across 12 AI sessions','制作流程图 · 12 份 AI 会话中的分工与交接')}</summary>
        <p>${t('I assign separate scene, art review and engineering tasks. The agents prepare changes in parallel and take turns in the shared Unreal editor. I make the final visual decision.','我把场景制作、美术审核和工程审核分给不同的 Agent。各自并行准备，轮流进同一个 UE 编辑器。最后由我看回放，决定是否保留。')}</p>`;
      const stages={
        brief:[t('My brief','我定目标'),t('What must stay fixed','明确不变量'),
          t('Lock the shot before asking for a fix','先定下哪些东西不能改'),
          t('The final walk had a small upward bump. I asked for a review cut that fixed only that motion. Framing, gait, speed and duration stayed fixed. The new starting mark kept the character short of the first stair.','回家镜头末尾有一次上抬。我要求先交审看版，只修这一下，保留构图、步态、速度和时长。调整起点和行进方向后，角色恰好在第一阶台阶前结束动作。'),
          'retake-brief',t('Compare 126 samples','对比 126 组采样')],
        builder:[t('Scene agents','场景 Agent'),t('Prepare changes','分场景制作'),
          t('Parallel preparation, one editor at a time','并行准备，轮流进编辑器'),
          t('I split work by location. The ramen agent prepared seven changes offline while the bar and store agents had the editor. At handoff, the next agent needed the loaded trial, the saved version and the next camera to check.','我按场景拆分任务。酒吧和便利店先后占用编辑器时，拉面店 Agent 在本地准备好七项修改。轮到它时，交接只需说明当前加载的试改版、磁盘上的已保存版本，以及下一个检查机位。'),
          '09-ramen',t('See the ramen scene','查看拉面店')],
        art:[t('Art lead','美术审核'),t('Compare captures','对照原画与实机'),
          t('Turn a visual mismatch into specific changes','把画面差距拆成修改项'),
          t('I asked the art lead to compare playtest captures with the concept. The late-night store looked like a showroom. The review singled out even lighting, opaque windows and empty displays, then sent those issues back to the store agent.','我让美术审核 Agent 对照原画和试玩截图。凌晨的便利店看上去像展厅，问题具体落在照明过平、玻璃看不见街景、货架太空。场景 Agent 按这三项返修，再交同机位截图。'),
          '08-store',t('See the store','查看便利店')],
        engineer:[t('Engineering lead','工程审核'),t('Check code & state','代码与保存状态'),
          t('Separate what is loaded from what is saved','分开核对已加载和已保存的版本'),
          t('I asked for a separate code review. The engineering lead flagged animations that were visible in Unreal but missing on disk. I track the active trial and the saved asset separately so the next agent knows which version a capture shows.','我把代码复查单独交给工程审核 Agent。它发现便利店和照相亭的部分动画在编辑器中可见，却还没有保存到磁盘。我把试改状态和已保存版本分两行交接，让接手的人知道截图对应哪一版。'),
          'request-check',t('Try the request check','试用请求校验器')],
        ue:['Unreal MCP',t('Trial & readback','试改与回读'),
          t('One editor action per request','一次请求只执行一个编辑器操作'),
          t('For a collar edit, I give the agent a prepared Python script, one step and a target. The runner checks the arguments before MCP calls execute_python. The script compares the loaded shader with its expected version. An unknown version stops the edit. I check the returned step and target before reviewing the trial.','修风衣领口时，我给 Agent 指定准备好的 Python 脚本、一个操作和目标部件。运行器先校验参数，再通过 MCP 调用 execute_python。脚本核对当前着色器代码，版本不符就停止。回读实际执行的步骤和部件后，我再看试改画面。'),
          'request-check',t('Test a garment request','试一条服装指令')],
        maya:['Maya MCP',t('Inspect the scene','查询场景'),
          t('Check the live scene before choosing a tool','先看现场，再选择修改方式'),
          t('For store pickups, MCP reported an empty scene path and no configured script directories. The assistant used mayapy to build and export the clips. I compare two shelf heights because a fix for one can break the other.','便利店取物这次，MCP 查询到的场景路径为空，也没有配置脚本目录。助手用 mayapy 制作并导出动画。必须对比不同层高，因为改善一处动作可能让另一处退步。'),
          'maya-case',t('Follow the actual calls','查看真实调用')],
        approve:[t('My review','我来验收'),t('Keep or revise','保留或返修'),
          t('A passing pose can hide a regression','换一个姿势再决定'),
          t('Lowering the belt ends fixed the seated pose but left a line in all three standing views. I rejected that version and limited the correction to poses with both thighs raised. I checked the saved material separately.','压低腰带末端改善了坐姿，三张站姿对照图却都出现了暗线。我退回这一版，只在双腿同时抬起时启用修正，最后单独核对保存下来的材质。'),
          '13-clothing',t('See the garment review','查看服装复查')],
        context:[t('Context · one walk log','上下文精简 · 单次路线日志'),'151,522 → 49 tokens',
          t('9,299 samples → 49 tokens','9,299 条采样 → 49 个 token'),
          t('I keep the full CSV local. Local scripts check the data before I ask for a diagnosis. For this walk, the script preserves the mean, p95, worst interval and frame 28,001. I add nearby frames only if the summary leaves a question open. The comparison measures the attachment alone.','我把完整 CSV 留在本地，先用脚本筛选，再请模型分析。这次路线的摘要只保留样本数、均值、P95、最长间隔和对应的第 28,001 帧。仍无法判断时，才追加前后帧。这里仅比较输入附件的大小。'),
          'route-brief',t('Inspect the JSON','查看 JSON 摘要')]
      };
      const graph=make('div','db-network');
      const wire=document.createElementNS('http://www.w3.org/2000/svg','svg');
      wire.setAttribute('aria-hidden','true');
      graph.append(wire);
      const panel=make('figcaption','db-map-info');
      panel.id='workflow-example';
      const hint=make('div','db-map-hint',t('Select a step to see a project example','点选节点，查看实际案例'));
      const nodes={};
      const show=key=>{
        const [, ,title,body,target,label]=stages[key];
        for(const [name,button] of Object.entries(nodes))button.setAttribute('aria-pressed',String(name===key));
        figure.dataset.stage=key;
        const heading=make('h3','',title);
        const link=make('a','',label+' →');link.href='#'+target;link.dataset.chapter='';
        const copy=make('p','',body);
        const sample={
          ue:'check PART=coat → execute_python → STEP / PART',
          maya:'health_check()  ·  scene_info()  ·  script_list()',
          context:'9,299 → { n, mean, p95, max, frame, question }'
        }[key];
        if(sample)copy.append(make('code','',sample));
        panel.replaceChildren(heading,copy,link);
      };
      for(const [key,[name,caption]] of Object.entries(stages)){
        const b=btn('',()=>{
          show(key);
          if(panel.getBoundingClientRect().bottom>innerHeight && graph.clientWidth<=720)
            panel.scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'nearest'});
        });
        b.type='button';b.className='db-node db-node-'+key;
        b.setAttribute('aria-controls',panel.id);
        b.append(make('span','',name),make('small','',caption));
        nodes[key]=b;graph.append(b);
      }
      show(previous?.stage||'ue');
      panel.setAttribute('aria-live','polite');
      figure.append(hint,graph,panel);
      const handoff=make('details','db-brief db-transfer');
      handoff.innerHTML=`<summary>${t('What I pass to the next agent · One editor handoff','换 Agent 时如何保留上下文 · 一次实际交接')}</summary>
        <p>${t('From 12 Claude Code sessions and the editor handoff notes, this is how I condense a change of owner. In one sequence the store agent handed Unreal to wardrobe, then the next scene agent, then engineering. I separate three things in the handoff.','我从 12 份 Claude Code 会话和编辑器交接笔记中整理了这个例子。一次轮转的顺序是便利店、服装、下一组场景，最后交给工程审核。我把接手所需的信息分成三项。')}</p>
        <dl>
          <div><dt>${t('Loaded','当前加载')}</dt><dd>${t('Identify the active raincoat or collar trial before anyone records it.','标明当前加载的是哪版雨衣袖口或风衣领口，避免把试改版录成定稿。')}</dd></div>
          <div><dt>${t('Saved','磁盘版本')}</dt><dd>${t('List the saved material and its file hash separately. Recheck it before editing.','另列已保存的材质和文件哈希。动手前重新核对，避免覆盖别人的修改。')}</dd></div>
          <div><dt>${t('Next check','下次检查')}</dt><dd>${t('Capture the rear hem while running. Compare shader instruction counts. Hold the final cut until standing height is fixed.','拍摄跑动时的后衣摆，对比改动前后的着色器指令数。站立高度修好前只录测试片。')}</dd></div>
        </dl>
        <p>${t('For long traces I keep the full data local and send the failing frames, the measured change and one question. If that is inconclusive, I add the neighboring frames or a reverse view. <a href="#route-brief" data-chapter>Inspect a 49-token input →</a>','长日志留在本地。先给模型异常帧、变化量和一个待判断的问题。如果仍然无法定位，再补前后帧或反向机位。<a href="#route-brief" data-chapter>查看 49 个 token 的实际输入 →</a>')}</p>`;
      const lab=make('div','db-lab');
      batchState=window.DalbitBatch.mount(lab,t,previous?.batchState);
      agents.append(figure,handoff);
      article.prepend(header,lab,replay,agents);
      // Route the lines between the rendered buttons so font and language changes stay aligned.
      function draw(){
        const box=graph.getBoundingClientRect();
        if(!box.width)return;
        const vertical=getComputedStyle(graph).getPropertyValue('--stack').trim()==='1';
        const coords=(key,end)=>{
          const b=nodes[key].getBoundingClientRect();
          const x=b.left-box.left,y=b.top-box.top;
          return vertical?[x+b.width/2,y+(end?b.height:0)]:[x+(end?b.width:0),y+b.height/2];
        };
        const lines=[];
        const group=(sources,targets)=>{
          const start=sources.map(k=>coords(k,true)),end=targets.map(k=>coords(k,false));
          const axis=vertical?1:0,cross=1-axis;
          const mid=(Math.max(...start.map(p=>p[axis]))+Math.min(...end.map(p=>p[axis])))/2;
          const values=[...start,...end].map(p=>p[cross]);
          const junction=v=>vertical?[v,mid]:[mid,v];
          lines.push('M'+junction(Math.min(...values))+' L'+junction(Math.max(...values)));
          for(const p of start)lines.push('M'+p+' L'+junction(p[cross]));
          for(const p of end)lines.push('M'+junction(p[cross])+' L'+p+(vertical?' m-3,-4 l3,4 3,-4':' m-4,-3 l4,3 -4,3'));
        };
        const team=['builder','art','engineer'],tools=['ue','maya'];
        group(['brief'],team);group(team,tools);group(tools,['approve']);
        const bottom=key=>{const r=nodes[key].getBoundingClientRect();return [r.left-box.left+r.width/2,r.bottom-box.top]};
        const [ax,ay]=bottom('approve'),[bx,by]=bottom('brief');
        const context=nodes.context.getBoundingClientRect(),cy=context.top-box.top+context.height/2;
        const brief=nodes.brief.getBoundingClientRect();
        const route=vertical?
          'M'+ax+','+ay+' V'+(ay+10)+' H'+(box.width-5)+' V'+cy+' H5 V'+(by-brief.height/2)+' H'+(brief.left-box.left)+' m-4,-3 l4,3 -4,3':
          'M'+ax+','+ay+' V'+cy+' H'+bx+' V'+by+' m-3,4 l3,-4 3,4';
        wire.innerHTML='<path d="'+lines.join(' ')+'"/><path stroke-dasharray="4 4" d="'+route+'"/>';
      }
      const size=new ResizeObserver(draw);size.observe(graph);
      Object.values(nodes).forEach(node=>size.observe(node));
      signal.addEventListener('abort',()=>size.disconnect(),{once:true});
    }
    function processNotes(article){
      article.insertAdjacentHTML('beforeend',`
        <div class="db-method">
          <h3>${t('From a playtest note to a Maya edit','从一次试玩反馈到四个关键帧')}</h3>
          <div class="db-flow">
            <section><small>01 &nbsp; / &nbsp; ${t('AI assistant · MCP','AI 助手 · MCP')}</small><h4>${t('Match the take','找对源动画')}</h4>
              <p>${t('I asked the assistant to trace the clip loaded in Unreal back to Maya. The first scene ended at frame 85. The imported FBX had 100 frames. Matching the take came before any edit.','我让助手通过 MCP 核对引擎实际加载的动画，再追溯到 Maya。最初找到的场景只有 85 帧，导入的 FBX 却有 100 帧。先确认版本一致，再动关键帧。')}</p></section>
            <section><small>02 &nbsp; / &nbsp; Python · 30 Hz</small><h4>${t('Measure the jump','把突跳变成检查项')}</h4>
              <p>${t('I sampled frames 54–76. I flagged a step if the elbow moved over 5 cm or wrist bend changed over 10° in one frame. Frames 60 and 64 crossed those limits.','我对第 54–76 帧逐帧采样。相邻帧之间，只要手肘移动超过 5 厘米，或腕部弯曲角度变化超过 10°，就标记这一段。原动作在第 60、64 帧触发检查。')}</p></section>
            <section><small>03 &nbsp; / &nbsp; Maya → Unreal</small><h4>${t('Keep the grip','保留握卡接触')}</h4>
              <p>${t('I adjusted the right hand’s Y translation at frames 59, 61, 64 and 67, blending back to the existing key at 70. The same replay cleared both flags. I checked the card grip at full speed.','我调整了右手控制器在第 59、61、64 和 67 帧的 Y 轴位移，到第 70 帧接回原曲线。重放同一次付款，两个异常都消失了。我再按原速检查握卡接触。')}</p></section>
          </div>
          <p class="db-approval"><small>${t('Why edit the source?','为什么改源动画？')}</small>${t('The hand held its position as the shoulder moved away. Fixing the timing in Maya let me remove the experimental elbow correction at runtime. The thresholds are specific to this shot.','手停在读卡器上时，肩膀已经后撤，肘部几乎伸直。修正源动画的时序后，我撤掉了运行时临时加上的肘部修正。这组阈值只用于本镜头。')}</p>
        </div>`);
      requestDemo(article);
      article.insertAdjacentHTML('beforeend',`
        <p class="db-count">${t('Input size · o200k_base · CSV file vs. JSON summary only. Prompts, images, tool calls and replies are excluded.','输入量 · o200k_base 分词器 · 仅比较 CSV 原文件与 JSON 摘要，不含提示词、图片、工具调用和回复。')}</p>
        <details class="db-brief" id="route-brief"><summary>${t('Route profiling · Shrink the input · 151,522 → 49 tokens','路线分析 · 精简输入 · 151,522 → 49 个 token')}</summary>
          <p>${t('Which frame deserves a profiler trace? My local script checks sample order, calculates the 95th percentile and keeps the worst interval. The 9,299 samples take 287,652 bytes. The summary takes 147.','哪一帧值得打开性能分析器追查？脚本在本地核对采样顺序、计算第 95 百分位数，再保留最慢的一次回调间隔。9,299 条记录共 287,652 字节，用于提问的摘要只有 147 字节。')}</p>
          <pre lang="en">{"metric":"callback interval (ms)","n":9299,"mean":17.19,"p95":20.59,"max":3174.861,"frame":28001,"question":"What trace would explain the spike?"}</pre>
          <p>${t('The first walk recorded a 3.17-second callback gap at frame 28,001 near No. 32. All four repeats showed shorter hitches on the same approach. That gives me a location to trace before deciding what to change.','第一轮走到 32 号住宅附近时，第 28,001 帧的回调间隔达到 3.17 秒。后四轮在同一路段也出现了较短的卡顿，下一次抓取性能时间线就能集中在这段路上。')}</p>
        </details>
        <details class="db-brief" id="retake-brief"><summary>${t('Trace a retake · 1,657 → 51 tokens','跟踪一次补拍 · 1,657 → 51 个 token')}</summary>
          <p>${t('The closing walk had a small vertical bump. I compared 126 samples from two takes with a local script. It returns the first change in capsule height and the largest deviation from the starting height.','回家镜头的末尾有一次轻微的上抬。我用本地脚本对齐两次拍摄的 126 组采样，找出角色胶囊体高度第一次变化的帧，以及相对起点的最大偏移。')}</p>
          <pre lang="en">{"metric":"capsule Z","n":126,"frames":[1713,1838],"original":{"firstFrame":1822,"maxDriftCm":9.835},"retake":{"firstFrame":null,"maxDriftCm":0}}</pre>
          <p>${t('I asked to review the fix before replacing the master. At frame 1,822 the character had reached the first stair. I shifted the starting mark and direction so the shot ended just before the step, keeping the framing, gait, speed and duration fixed.','我要求先审看修订版，再替换成片。第 1,822 帧，角色正好踏上第一阶楼梯。补拍时只调整起点和行进方向，让镜头在台阶前结束，构图、步态、速度和时长都保持不变。')}</p>
        </details>`);
    }
    function workflow(article){
      article.insertAdjacentHTML('beforeend',`
        <dl class="db-stats"><div><dt>${t('Peak elbow travel / frame','肘部最大帧间位移')}</dt><dd>22.76 → 2.97 cm</dd></div><div><dt>${t('Peak wrist change / frame','腕部最大帧间角度变化')}</dt><dd>29.88° → 6.78°</dd></div><div><dt>${t('Flagged intervals','异常区间')}</dt><dd>2 → 0 <small>${t('of 22','共 22 段')}</small></dd></div></dl>
        <div class="db-compare"><span>${t('Original · ⅓ speed','原始动作 · ⅓ 倍速')}</span><span>${t('Maya revision · ⅓ speed','Maya 修订 · ⅓ 倍速')}</span></div>`);
    }
    const toolLinks={
      hand:'https://developers.google.com/edge/mediapipe/solutions/vision/hand_landmarker',
      sam:'https://github.com/facebookresearch/sam2',
      comfy:'https://docs.comfy.org/basic-concepts/workflow'
    };
    // Draw only the saved inference results that correspond to the visible video frame.
    function addReview(article,note,clip,r){
      const wrap=make('div','db-review-player'), layer=make('canvas','db-layer');
      clip.before(wrap);
      wrap.append(clip,layer);
      layer.width=r.prints?1280:960;
      layer.height=r.prints?544:540;
      layer.setAttribute('aria-hidden','true');
      const ctx=layer.getContext('2d'), controls=make('div','db-review-controls');
      note.append(controls);
      const resume=btn('▶',()=>clip.play().catch(()=>select(-1)));
      resume.className='db-review-resume';
      resume.setAttribute('aria-label',t('Resume video','继续播放'));
      resume.hidden=true;
      wrap.append(resume);
      const images=new Map(), actions=[];
      let active=-1, tick=0;
      function showStill(inspecting){
        if(resume.hidden!==inspecting)return;
        resume.hidden=!inspecting;
        clip.controls=!inspecting;
      }
      const draw=(time=clip.currentTime)=>{
        ctx.clearRect(0,0,layer.width,layer.height);
        if(active<0)showStill(false);
        if(active<0||clip.seeking||clip.readyState<2)return;
        const frame=Math.floor(time*r.fps+0.001);
        if(r.points){
          const pair=r.points[frame-r.start];
          if(!pair){showStill(false);return}
          showStill(clip.paused);
          for(let i=0;i<2;i++){
            const x=pair[i*2]/2,y=pair[i*2+1]/2;
            ctx.beginPath();ctx.arc(x,y,10,0,Math.PI*2);
            ctx.lineWidth=3;ctx.strokeStyle='#122240';ctx.stroke();
            ctx.fillStyle=i?'#ffd76d':'#73fcff';ctx.fill();
          }
          return;
        }
        const img=images.get(r.atlas||r.prints[active]);
        if(!img?.naturalWidth)return;
        if(r.prints){
          if(frame===r.frame){showStill(clip.paused);ctx.drawImage(img,657,56)}
          return;
        }
        const part=r.ranges.find(([a,b])=>frame>=a&&frame<=b);
        if(!part){showStill(false);return}
        showStill(clip.paused);
        if(r.ranges.length>1){
          const current=r.ranges.indexOf(part);
          actions.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===current)));
          active=current;
        }
        const index=part[2]+frame-part[0];
        ctx.drawImage(img,index%r.columns*480,Math.floor(index/r.columns)*270,480,270,0,0,960,540);
      };
      function onFrame(_,meta){
        tick=0;
        if(active<0||clip.paused)return;
        draw(meta.mediaTime);
        tick=clip.requestVideoFrameCallback(onFrame);
      }
      function select(index){
        active=index;
        actions.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===active)));
        if(tick)clip.cancelVideoFrameCallback(tick);
        tick=0;
        draw();
      }
      watch(clip,'play',()=>{
        showStill(false);
        if(r.prints)select(-1);
        if(active>=0 && clip.requestVideoFrameCallback && !tick)tick=clip.requestVideoFrameCallback(onFrame);
      });
      watch(clip,'seeking',()=>draw());
      watch(clip,'seeked',()=>{
        if(r.prints && Math.floor(clip.currentTime*r.fps)!==r.frame)select(-1);
        draw();
      });
      watch(clip,'loadeddata',()=>draw());
      watch(clip,'pause',()=>draw());
      if(!clip.requestVideoFrameCallback)watch(clip,'timeupdate',()=>draw());
      watch(signal,'abort',()=>select(-1));
      const options=r.prints?[[r.frame,t('Blend 25%','混合 25%')],[r.frame,t('Blend 65%','混合 65%')]]:
        r.ranges?.length===2?[[58,t('First pour','第一杯遮罩')],[r.frame,t('Second pour','第二杯遮罩')]]:
        [[r.frame,r.points?t('Show fingertips','查看指尖'):t('Show masks','查看遮罩')]];
      for(const [i,[frame,label]] of options.entries()){
        const action=btn(label,()=>{
          if(active===i && !resume.hidden){select(-1);return}
          if(clip.closest('figure').hidden)article.querySelector('.db-views input').click();
          const url=r.atlas||r.prints?.[i];
          if(url&&!images.has(url)){
            const img=new Image();
            images.set(url,img);
            img.onload=()=>draw();
            img.onerror=()=>{images.delete(url);select(-1)};
            img.src=asset(url);
          }
          clip.pause();clip.preload='auto';
          clip.currentTime=(frame+0.5)/r.fps;
          select(i);
          wrap.scrollIntoView({block:'center',behavior:reduced.matches?'instant':'smooth'});
        });
        action.setAttribute('aria-pressed','false');
        controls.append(action);actions.push(action);
      }
    }
    function assistance(article,s){
      const info=localize(s.assist);
      const note=make('aside','db-assist');
      const title=make(info.tool?'a':'span','db-assist-label',info.label);
      if(info.tool){
        title.href=toolLinks[info.tool];title.target='_blank';title.rel='noopener noreferrer';
        title.textContent+=' ↗';
      }
      note.append(title,make('p','',info.body));
      const clip=article.querySelector('video.db-clip');
      if(info.review && clip)addReview(article,note,clip,info.review);
      if(info.at && clip){
        const jump=btn(t('View at ','定位至 ')+'0:'+info.at.toFixed(1).padStart(4,'0'),()=>{
          clip.pause();
          clip.preload='auto';
          clip.currentTime=info.at;
          clip.scrollIntoView({block:'center',behavior:reduced.matches?'instant':'smooth'});
          clip.focus({preventScroll:true});
        });
        note.append(jump);
      }
      if(s.id==='12-face'){
        const slider=article.querySelector('input[type=range]');
        const jumps=make('div','db-frame-jumps');
        for(const n of [27,83])jumps.append(btn(t('Frame '+n,'第 '+n+' 帧'),()=>{
          slider.value=n;
          slider.dispatchEvent(new Event('input'));
        }));
        note.append(jumps);
      }
      if(s.id==='13-clothing')article.querySelector('.db-garment').before(note);
      else (s.media[0].gif?article.querySelector('.study-wide-head'):article).append(note);
    }
    function snowNotes(article){
      article.insertAdjacentHTML('beforeend',`
        <details class="db-brief"><summary>${t('C++ · Updating 576 bytes of snow at a time','C++ · 每次只更新 576 字节的积雪高度数据')}</summary>
          <p>${t('I give the lane tiles one shared 4,096 × 1,536 G8 texture. One texel covers 2 cm. At foot contact I project the sole onto the ground, map the position to texels and upload a 24 × 24 patch through UpdateTextureRegions. A print can straddle two tiles without splitting the update.','整条巷子的地块共用一张 4,096 × 1,536 的 G8 纹理，每个纹素对应 2 厘米。脚落稳后，我把鞋底投影到地面，换算成纹素坐标，用 UpdateTextureRegions 上传 24 × 24 的局部区域。脚印即使横跨两块地面，也只需写一次。')}</p>
          <pre lang="en">// 128 = untouched snow
Old = (Old &lt; 128 || Value &lt; 128)
    ? FMath::Min(Old, Value)
    : FMath::Max(Old, Value);</pre>
          <p>${t('If either sample is compressed, the deeper impression wins. Otherwise the higher rim wins. A later step can crush an old rim without a new rim filling an old print. The 576 bytes count the patch pixels only.','新旧采样只要有一处下陷，就保留更深的压痕，否则保留更高的雪边。下一步能踩平原来的雪边，新雪边却不会把旧脚印填回去。576 字节只计算局部像素数据。')}</p>
        </details>`);
    }
    function measurements(article){
      article.insertAdjacentHTML('beforeend',`
        <div class="db-readings">
          <section><small>${t('Final lighting &nbsp; / &nbsp; 1080p','最终灯光 &nbsp; / &nbsp; 1080p')}</small>
            <h3>${t('Keeping detail in the shadows','暗部还剩多少细节？')}</h3>
            <p>${t('Both views passed my 20% limit for near-black pixels. An earlier pass had cleared it too, yet the puddles looked self-lit. I adjusted the light pools and checked each reflection against the lamp or window above it.','两个机位的近黑像素都低于我设定的 20% 上限。早期版本也曾达标，积水却像在自己发光。我重新调整了光斑间距，再逐一对照路灯、橱窗和它们在水面的倒影。')}</p>
            <table><caption>${t('All three RGB channels ≤ 5 or ≥ 250 on a 0–255 scale','RGB 三通道均 ≤ 5 或均 ≥ 250，取值范围 0–255')}</caption>
            <thead><tr><th>${t('Camera','机位')}</th><th>${t('Near black','近黑')}</th><th>${t('Near white','近白')}</th></tr></thead>
            <tbody><tr><th>${t('Mid-street','街道中段')}</th><td>10.21%</td><td>0.00%</td></tr>
            <tr><th>${t('Uphill','上坡')}</th><td>2.47%</td><td>0.51%</td></tr></tbody></table>
          </section>
          <section><small>${t('Store camera &nbsp; / &nbsp; RTX 4060 Laptop','便利店固定机位 &nbsp; / &nbsp; RTX 4060 Laptop')}</small>
            <h3>${t('What changed GPU time most?','哪项设置对 GPU 耗时影响最大？')}</h3>
            <p>${t('I changed one setting at a time and reversed the test order on the second pass. TSR history size made the largest difference at this camera, 1.21 ms at the same output resolution. The shadow result was close to the variation between controls.','每次只改一项设置，第二轮反向测试。这个机位差异最大的是 TSR 历史缓冲区，输出分辨率不变，GPU 耗时相差 1.21 毫秒。阴影的差异接近对照组本身的波动。')}</p>
            <table><caption>${t('Mean GPU time in ms · 300 frames per block · Independent tests','GPU 平均耗时（毫秒）· 每组 300 帧 · 各项独立测试')}</caption>
            <thead><tr><th>${t('Setting · Test → Final','设置 · 测试 → 最终')}</th><th>${t('Test','测试')}</th><th>${t('Final','最终')}</th></tr></thead>
            <tbody><tr><th>${t('TSR history','TSR 历史缓冲')} 200% → 100%</th><td>16.88</td><td>15.67</td></tr>
            <tr><th>${t('Lumen reflection downsample','Lumen 反射降采样')} 1 → 2</th><td>16.65</td><td>15.58</td></tr>
            <tr><th>${t('Local shadow rays','局部阴影射线数')} 8 → 4</th><td>16.03</td><td>15.74</td></tr></tbody></table>
          </section>
        </div>
        <details class="db-brief"><summary>${t('C++ · Trading Lumen stability for a cleaner camera turn','C++ · 快速转向时如何减少 Lumen 拖影')}</summary>
          <p>${t('Near the storefront, a long screen probe history left a trail when the camera turned. I compare camera yaw across frames. Above 2° per frame I cap the history at two frames. At 1° or less, or on leaving the area, I remove the override and let the previous setting take over.','在店门口快速转向时，Lumen 屏幕探针的历史累积会留下拖影。我比较前后两帧的相机偏航角。单帧变化超过 2° 就把历史累积上限降到两帧，回落至 1° 及以下或离开该区域时撤销覆盖，恢复原设置。')}</p>
          <p>${t('Two thresholds prevent rapid toggling. A shorter history can add noise, so I keep the change local and respect higher-priority overrides. The trigger uses degrees per frame, which makes its response depend on frame rate.','两个不同的切换阈值可以防止设置反复跳变。缩短历史可能引入噪点，所以我只在局部启用，并保留更高优先级的覆盖设置。阈值按每帧角度计算，触发时机会受帧率影响。')}</p>
        </details>
        <details class="db-brief db-route"><summary>${t('Walking the route · Why I kept two of five runs','路线实测 · 五轮里为什么只保留两轮？')}</summary>
          <p>${t('UE 5.9 Standalone Development · 1080p · RTX 4060 Laptop. After 11,000 warm-up frames, I recorded 9,299 movement intervals per run, excluding planned stops. Three runs exceeded my 5% GPU clock drop limit between the first and last five telemetry samples.','UE 5.9 独立运行开发版 · 1080p · RTX 4060 Laptop。每轮预热 11,000 帧，扣除计划内停留后记录 9,299 次移动回调间隔。对比首尾各五次 GPU 频率采样的中位数，有三轮降幅超过 5%，因此排除。')}</p>
          <p>${t('Run 1 averaged 17.19 ms with a p95 of 20.59 ms. Run 2 averaged 15.66 ms with a p95 of 17.79 ms. Both exceeded the 16.67 ms budget at p95. The walk measures elapsed time between callbacks. I would trace the recurring hitch near No. 32 before attributing it to the GPU.','第一轮平均 17.19 毫秒，P95 为 20.59 毫秒。第二轮平均 15.66 毫秒，P95 为 17.79 毫秒。两轮 P95 都超过了 16.67 毫秒的帧预算。这里测的是脚本回调间隔，靠近 32 号住宅时反复出现的卡顿，还需要结合 CPU 和 GPU 时间线定位。')}</p>
          <p>${t('For the store tests above, I averaged the final settings immediately before and after each variant. GPU clocks varied more in the first TSR and Lumen tests, but the reverse pass showed the same direction. The three differences cannot be added.','上表每项测试前后各跑一次最终设置，取两次均值作对照。首轮 TSR 和 Lumen 测试时频率波动较大，逆序复测时变化方向一致。三项差值不能相加。')}</p>
        </details>`);
    }
    function faces(host,s){
      const pair=make('div','db-pair'), line=make('div','db-timeline');
      host.append(pair,line);
      const vids=s.media.map((m,i)=>{
        const fig=make('figure',''),v=make('video','');
        v.muted=true;v.playsInline=true;v.preload='none';v.poster=base+m.poster;v.src=base+m.video;
        v.setAttribute('aria-label',m.alt);
        fig.append(v,make('figcaption','db-note',i?t('Vertex displacement','顶点位移'):t('Maya controls','Maya 控制器')));pair.append(fig);return v;
      });
      const slider=make('input',''),out=make('output','db-note');
      Object.assign(slider,{type:'range',min:'1',max:'145',value:'1',step:'1'});
      slider.setAttribute('aria-label',t('Shared frame at 24 fps','同步帧位置，每秒 24 帧'));
      let playing=false,frame=1,raf,request=0;
      const display=n=>{frame=n;out.value=String(n).padStart(3,'0')+' / 145';slider.value=n};
      const seek=n=>{
        display(n);
        for(const v of vids){v.preload='auto';v.currentTime=(n-0.5)/24}
      };
      const stop=()=>{
        request++;cancelAnimationFrame(raf);toggle.textContent=t('▶ Play both','▶ 同步播放');
        if(!playing)return;
        playing=false;vids.forEach(v=>v.pause());seek(frame);
      };
      const step=()=>{
        if(!playing)return;
        const [main,other]=vids;
        display(Math.min(145,Math.floor(main.currentTime*24)+1));
        if(main.ended)return stop();
        if(!other.seeking && Math.abs(main.currentTime-other.currentTime)>1/48)
          other.currentTime=main.currentTime;
        raf=requestAnimationFrame(step);
      };
      const toggle=btn(t('▶ Play both','▶ 同步播放'),async()=>{
        if(playing)return stop();
        const ticket=++request;
        playing=true;toggle.textContent=t('Ⅱ Pause','Ⅱ 暂停');seek(frame===145?1:frame);
        try{
          await Promise.all(vids.map(v=>v.play()));
          if(ticket===request)step();
        }catch{if(ticket===request)stop()}
      });
      vids[0].onended=()=>{display(145);stop()};
      slider.oninput=()=>{stop();seek(+slider.value)};
      out.value='001 / 145';line.append(toggle,slider,out,make('span','db-note','24 fps'));
      observe(pair,v=>{if(!v)stop()});disposers.push(stop);
    }
    sections.forEach((s,i)=>{
      const article=make('article','study-block proj-anchor db-study');article.id=s.id;article.tabIndex=-1;
      article.innerHTML='<div class="study-wide-head"><div><div class="study-kicker">'+num(i)+' &nbsp; / &nbsp; '+clean(s.label)+'</div><h2 class="study-title">'+clean(s.title)+'</h2></div><p class="study-art">'+clean(s.quick||quickEn[i])+'</p></div>';
      root.append(article);
      if(i===0){
        const study=article.firstElementChild;
        study.id='checkout-case';study.tabIndex=-1;
        study.querySelector('.study-kicker').textContent=t('Motion check · Maya → Unreal','动作检查 · Maya → Unreal');
        study.querySelector('h2').outerHTML='<h3 class="study-title">'+clean(s.title)+'</h3>';
        overview(article);workflow(article);
      }
      if(i===11)faces(article,s);
      else if(s.media.length>1)views(article,s);
      else media(article,s.media[0]);
      if(s.media[0].gif)article.classList.add('db-short');
      if(i===0)processNotes(article);
      if(i===1)snowNotes(article);
      if(i===2)article.insertAdjacentHTML('beforeend','<div class="db-compare"><span>'+t('Wind off','关闭风场')+'</span><span>'+t('Wind on','开启风场')+'</span></div>');
      if(i===3)measurements(article);
      if(s.id==='13-clothing')article.insertAdjacentHTML('beforeend',`
        <div class="db-case db-garment"><small>${t('Material review · Seated and standing','材质复查 · 坐姿与站姿')}</small>
          <h3>${t('A dark line that moved with the belt','那条暗线跟着腰带走')}</h3>
          <p>${t('I first blamed the overlapping coat panels. Matching the camera and bones to the paused game showed that the belt ends floated above the lap. Lowering them cleared the seated view but left a new line in all three standing checks. I limited the correction to poses with both thighs raised. The saved material contains that revision.','我起初怀疑是风衣前襟重叠。把相机和骨骼对齐到游戏暂停时的姿势后，才发现两截腰带悬在衣料上方。把腰带压低后，坐姿改善了，三张站姿对照图里却都多出了一条暗线。最后我只在双腿同时抬起时启用修正，并核对了保存下来的材质代码。')}</p>
        </div>`);
      if(s.assist)assistance(article,s);
    });
    const go=id=>{
      const target=document.getElementById(id);if(!target)return;
      if(target.matches('details')){target.open=true;target.querySelector('summary').focus({preventScroll:true})}
      target.scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'start'});
      if(target.matches('article,#checkout-case'))target.focus({preventScroll:true});
      if(location.hash!=='#'+id)history.pushState(null,'','#'+id);
      menu.value=target.closest('article')?.id||id;
    };
    menu.onchange=()=>go(menu.value);
    watch(root,'click',e=>{
      const link=e.target.closest('a[data-view],a[data-chapter]');
      if(!link)return;
      if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
      e.preventDefault();
      if(link.dataset.view)document.getElementById(link.dataset.view)?.click();
      go(link.hash.slice(1));
    });
    rail.querySelectorAll('a').forEach(a=>a.addEventListener('click',e=>{
      if(e.ctrlKey||e.metaKey)return;
      e.stopImmediatePropagation();e.preventDefault();go(a.dataset.tocTarget);
    },{capture:true,signal}));
    const hash=previous?.chapter||location.hash.slice(1);
    if(previous)root.querySelectorAll('.db-brief').forEach((item,i)=>item.open=previous.open[i]);
    const direct=document.getElementById(hash);
    if(direct?.matches('details.db-brief'))direct.open=true;
    if(direct)requestAnimationFrame(()=>{if(root.isConnected){direct.scrollIntoView({behavior:'instant'});menu.value=direct.closest('article')?.id||hash}});
    watch(document,'visibilitychange',()=>{if(document.hidden)disposers.forEach(fn=>fn())});
    cleanup=()=>{
      ac.abort();visibility.disconnect();disposers.forEach(fn=>fn());
      const views={};
      root.querySelectorAll('.db-views').forEach(group=>{
        views[group.closest('article').id]=Array.from(group.querySelectorAll('input')).findIndex(input=>input.checked);
      });
      const test={index:root.querySelector('.db-test select').selectedIndex,value:root.querySelector('.db-test input').value};
      const detail=Array.from(root.querySelectorAll('details[open][id],#checkout-case')).find(d=>'#'+d.id===location.hash);
      return {views,test,batchState,stage:root.querySelector('.db-map').dataset.stage,chapter:detail?.id||(menu.value==='sec-overview'?'':menu.value),open:Array.from(root.querySelectorAll('.db-brief'),d=>d.open)};
    };
  }
  window.Dalbit={toc,mount};
})();
