// Replay the three recorded Maya exports. No editor connection or model call.
(() => {
  'use strict';
  // Each triple is the maximum sampled hand-to-control distance (cm).
  // Columns: initial, shoulder follow, pose adjustment. Frames 0..62, stride 2.
  const groups=[
    ['High',false,[[6.76,4.13,0],[6.76,4.13,0],[6.76,4.13,0]]],
    ['Low',false,[[.52,15.39,5.65],[.52,15.39,5.65],[1.42,15.39,5.65]]],
    ['High',true,[[0,0,0],[0,0,0],[0,0,0]]],
    ['Low',true,[[.08,.08,0],[.07,.07,0],[1.42,1.42,1.12]]]
  ];
  const grips=['Wrap','Pinch','Tray'];
  const clips=groups.flatMap(([shelf,carry,values])=>values.map((v,i)=>({
    id:'A_CS_Take'+shelf+grips[i]+(carry?'Carry':''),shelf,carry,grip:grips[i],v
  })));
  function compare(pass,protectCarry,held){
    return clips.map(({v,...clip})=>{
      const before=v[0],after=v[pass];
      const decision=protectCarry&&clip.carry?'locked':after>before?'revise':
        after===before?'keep':held.has(clip.id)?'held':'review';
      return {...clip,before,after,decision};
    });
  }
  function mount(host,t,previous){
    const state=previous||{pass:1,grip:0,step:2,protect:true,held:[new Set(),new Set(),new Set()]};
    const $=sel=>host.querySelector(sel);
    const steps=[
      [t('Pin contacts','锁定接触'),t('Artist brief · “Relax the free arm when reaching up. Keep the other hand on the product.” In Maya I would let the artist pin contacts in the viewport, then find sibling takes that share the rig.','美术指令示例：“往高处拿东西时，让空着的胳膊放松，另一只手别松开商品。”设计上，美术在视口钉住接触点，工具根据绑定关系找出可能受影响的其他动作。')],
      [t('Plan the edit','限定修改'),t('The agent would propose editable controls, frames and a reason for each change. A local check would reject any plan touching a pinned channel. Compare the shoulder pass with the later pose adjustment below.','Agent 先列出要改的控制器、帧段和理由。计划碰到锁定通道就拦截，通过后才在副本上试改。下方可以比较肩部跟随和姿势调整两轮实测结果。')],
      [t('Catch regressions','排查退步'),t('Compare both hands against their controls every other frame. Any increase sends that clip back for revision. A smaller gap earns a visual review, with the original still available.','每隔两帧测量双手关节到控制器的距离。只要最大偏差增大，就保留原版并退回该条。偏差缩小的动作仍要由美术看过回放。')],
      [t('Review & hand off','逐条送审'),t('Choose takes for review and export the plan. In Unreal I would replay matched cameras at contact and release, then allow only artist-approved clips to replace a matching source version. A stale source would require a new comparison.','选出要送审的动作，导出清单。接入 UE 后，用同机位回放接触和松手时刻。只替换美术逐条确认的版本。如果源文件已变，就先重新比较。')]
    ];
    const box=document.createElement('div');box.className='db-batch';
    host.append(box);
    box.innerHTML=`
      <div class="db-stages" role="group" aria-label="${t('Artist workflow','美术操作流程')}">${steps.map(([name],i)=>`<button type="button"><small>0${i+1}</small>${name}</button>`).join('')}</div>
      <p class="db-stage-text" aria-live="polite"></p>
      <div class="db-batch-controls">
        <label>${t('Recorded edit','实测版本')}<select class="db-pass"><option value="1">${t('01 · Shoulder follow','01 · 手随肩移动')}</option><option value="2">${t('02 · Pose adjustment','02 · 调整取物姿势')}</option></select></label>
        <label>${t('Grip','抓握方式')}<select class="db-grip">${[t('Wrap','包握'),t('Pinch','捏取'),t('Tray','托举')].map((name,i)=>`<option value="${i}">${name}</option>`).join('')}</select></label>
        <label class="db-lock"><input type="checkbox">${t('Protect carry poses','锁定持物变体')}</label>
      </div>
      <div class="db-score" aria-live="polite"></div>
      <table><caption>${t('Peak reach error · cm · Lower is better','手部最大偏差 · 厘米 · 越低越好')}</caption>
      <thead><tr><th>${t('Shelf','货架')}</th><th>${t('Original','原版')}</th><th>${t('Edit','修改后')}</th><th>${t('Decision','处理方式')}</th></tr></thead><tbody></tbody></table>
      <p class="db-batch-note">${t('Select a grip to inspect four clips. Uncheck a candidate to keep the original. The counts cover all 12 clips.','切换抓握方式查看对应的四条动作。取消勾选可保留原版。上方统计覆盖全部 12 条。')}</p>
      <details class="db-brief db-packet"><summary>${t('Inspect the agent handoff','查看给 Agent 的返修单')}</summary>
        <p>${t('Only failed takes and the protected scope go into the next request. The full measurements stay local.','下一轮只传异常动作和保护范围，完整测量数据留在本地。')}</p>
        <pre lang="en"></pre>
        <button class="db-action" type="button">${t('Download review plan · JSON','导出复查清单 · JSON')}</button>
      </details>`;
    const menu=$('.db-pass'),grip=$('.db-grip'),lock=$('.db-lock input');
    const stepButtons=[...box.querySelectorAll('.db-stages button')];
    const label={
      locked:t('Locked','已锁定'),revise:t('Revise','需返修'),keep:t('No change','无变化'),
      held:t('Keep original','保留原版'),review:t('Review','送审')
    };
    let manifest;
    function select(i){
      state.step=i;
      stepButtons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
      $('.db-stage-text').textContent=steps[i][1];
    }
    function render(focusId){
      const list=compare(state.pass,state.protect,state.held[state.pass]);
      const ids=d=>list.filter(r=>r.decision===d).map(r=>r.id);
      const count=d=>ids(d).length;
      const review=ids('review');
      $('.db-score').textContent=t(
        '12 clips  /  '+review.length+' to review  ·  '+count('revise')+' to revise  ·  '+(12-review.length-count('revise'))+' unchanged or protected',
        '12 条动作  /  '+review.length+' 条送审  ·  '+count('revise')+' 条返修  ·  '+(12-review.length-count('revise'))+' 条保留原版');
      const body=$('tbody');body.replaceChildren();
      for(const r of list.filter(row=>row.grip===grips[state.grip])){
        const tr=body.insertRow();tr.dataset.decision=r.decision;
        const shelf=(r.shelf==='High'?t('High','高层'):t('Low','低层'))+(r.carry?t(' · Carry',' · 持物'):'');
        const th=document.createElement('th');th.scope='row';th.textContent=shelf;tr.append(th);
        for(const num of [r.before,r.after]){
          const cell=tr.insertCell();cell.textContent=num.toFixed(2);
          cell.style.setProperty('--reach',num/16*100+'%');
        }
        const cell=tr.insertCell();
        if(r.decision==='review'||r.decision==='held'){
          const choice=document.createElement('label'),cb=document.createElement('input');
          cb.type='checkbox';cb.checked=r.decision==='review';cb.setAttribute('aria-label',t('Queue for review · ','送审 · ')+shelf);
          cb.onchange=()=>{
            const held=state.held[state.pass];
            if(cb.checked)held.delete(r.id);else held.add(r.id);
            render(r.id);
          };
          choice.append(cb,document.createTextNode(label[r.decision]));cell.append(choice);
          if(focusId===r.id)cb.focus({preventScroll:true});
        }else cell.textContent=label[r.decision];
      }
      const brief={edit:state.pass===1?'shoulder_follow':'pose_adjustment',scope:'failed takes only',protect_carry:state.protect,
        action:'Propose a targeted correction. Preserve grip and timing. Return a plan for review.',
        blocked_changes:['rig definition','prop contact timing','takes outside failure list'],
        return_fields:['take','control','channel','frames','reason'],
        metric:'max hand-to-control distance (cm)',sample_frames:[0,62],stride:2,
        failures:list.filter(r=>r.decision==='revise').map(r=>({take:r.id,baseline:r.before,candidate:r.after}))};
      manifest={mode:'offline_review_only',write_assets:false,source:'archived Maya export comparison',review_checks:['source revision match','same-camera contact and release','artist sign-off'],review,retain_original:list.filter(r=>r.decision!=='review').map(r=>r.id),revision_brief:brief};
      $('.db-packet pre').textContent=JSON.stringify(brief,null,2);
    }
    stepButtons.forEach((b,i)=>b.onclick=()=>select(i));
    menu.value=state.pass;grip.value=state.grip;lock.checked=state.protect;
    menu.onchange=()=>{state.pass=+menu.value;render()};
    grip.onchange=()=>{state.grip=+grip.value;render()};
    lock.onchange=()=>{state.protect=lock.checked;render()};
    $('.db-packet button').onclick=()=>{
      const url=URL.createObjectURL(new Blob([JSON.stringify(manifest,null,2)],{type:'application/json'}));
      const a=document.createElement('a');a.href=url;a.download='WeatherWithin-Review.json';a.click();
      setTimeout(()=>URL.revokeObjectURL(url),1000);
    };
    select(state.step);render();
    return state;
  }
  window.DalbitBatch={compare,mount};
})();
