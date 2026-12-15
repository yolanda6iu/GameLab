/* Interactive Zero-Code WebGL Shader Lab & Material Study
 * Uses window.SHADER_TOY_DATA (presets + real-time GLSL fragment shaders).
 * Clean museum-grade Material Study (Free Study + Match Game) and 4 Interactive GLSL Studies
 * (Mountain Mist, Water Ripples, Iridescent Soap Bubble, Ember Dissolve) with live click/drag
 * physics (u_click, u_pulse), 3 real-time physical sliders, presets, and Zen Fullscreen.
 */
(() => {
  'use strict';

  const DATA = window.SHADER_TOY_DATA;
  if (!DATA || !DATA.presets || !DATA.shaders) return;

  function getLang() {
    try { return localStorage.getItem('yolanda_lang') === 'zh' ? 'zh' : 'en'; }
    catch (e) { return 'en'; }
  }

  function parseVec3(str, fallback = [0.5, 0.5, 0.5]) {
    if (Array.isArray(str)) return str.slice(0, 3);
    if (!str) return fallback.slice();
    const parts = String(str).split(',').map(Number);
    return parts.length === 3 && parts.every(isFinite) ? parts : fallback.slice();
  }

  function parsePreset(p) {
    return {
      name: p.name || 'Material',
      base: parseVec3(p.base, [0.5, 0.5, 0.5]),
      rough: parseFloat(p.rough ?? 0.3),
      metal: parseFloat(p.metal ?? 0.0),
      detail: parseFloat(p.detail ?? 0.01),
      dscale: parseFloat(p.dscale ?? 8.0),
      aniso: parseFloat(p.aniso ?? 0.0),
      coat: parseFloat(p.coat ?? 0.0),
      trans: parseFloat(p.trans ?? 0.0),
      sss: parseVec3(p.sss, [0, 0, 0]),
      thick: parseFloat(p.thick ?? 0.0),
      vein: parseFloat(p.vein ?? 0.0),
      oxide: parseFloat(p.oxide ?? 0.0),
      oxcol: parseVec3(p.oxcol, [0.2, 0.4, 0.3])
    };
  }

  const MATS = DATA.presets.map(parsePreset);

  const VERT = `
    attribute vec2 a_pos;
    void main() {
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  `;

  function createShader(gl, type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.error('Shader compile error:', gl.getShaderInfoLog(sh));
      return null;
    }
    return sh;
  }

  function createProgram(gl, fragSrc) {
    const vs = createShader(gl, gl.VERTEX_SHADER, VERT);
    const fs = createShader(gl, gl.FRAGMENT_SHADER, fragSrc);
    if (!vs || !fs) return null;
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.error('Program link error:', gl.getProgramInfoLog(prog));
      return null;
    }
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return prog;
  }

  function setupQuad(gl, prog) {
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, -1,1, 1,-1, 1,1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    return buf;
  }

  function lerp(a, b, t) { return a + (b - a) * t; }
  function lerp3(a, b, t) { return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)]; }

  const LIGHT_RIGS = [
    { id: 'neutral', en: 'Neutral', zh: '自然白', tint: [1.0, 1.0, 1.0] },
    { id: 'warm',    en: 'Warm',    zh: '暖光',   tint: [1.16, 0.93, 0.74] },
    { id: 'cool',    en: 'Cool',    zh: '冷月',   tint: [0.78, 0.94, 1.16] },
    { id: 'prism',   en: 'Opal',    zh: '虹彩',   tint: [1.08, 0.90, 1.14] }
  ];

  const CHALLENGE_IDX = [1, 0, 3, 2, 4].filter(i => i < MATS.length);
  const NAMES_ZH = {
    'Jade': '青玉',
    'Brushed steel': '拉丝钢',
    'Porcelain': '白瓷',
    'Red lacquer': '红漆',
    'Terracotta': '红陶',
    'Weathered stone': '风化石'
  };

  /* ==================== 1. MATERIAL STUDY (材质练习) ==================== */
  function mountMaterialAtelier(rootEl) {
    if (!rootEl || !MATS.length) return;

    let mode = 'free';
    let baseIdx = Math.min(1, MATS.length - 1); // Jade
    let fuseIdx = 0; // Brushed steel
    let fuseAmt = 0;
    let rigIdx = 0;

    let state = Object.assign({}, MATS[baseIdx], {
      base: MATS[baseIdx].base.slice(),
      sss: MATS[baseIdx].sss.slice(),
      oxcol: MATS[baseIdx].oxcol.slice()
    });

    let chPos = 0, chScore = 0, chStreak = 0, chMatched = false, hintText = '';
    let lightX = 0.36, lightY = 0.70, isDraggingLight = false, pulseAmp = 0;

    function getTargetMat() {
      return MATS[CHALLENGE_IDX[chPos % CHALLENGE_IDX.length]];
    }

    function applyBlend() {
      const a = MATS[baseIdx], b = MATS[fuseIdx], t = fuseAmt;
      state = {
        name: t > 0.05 ? `${a.name} × ${b.name}` : a.name,
        base: lerp3(a.base, b.base, t),
        rough: lerp(a.rough, b.rough, t),
        metal: lerp(a.metal, b.metal, t),
        detail: lerp(a.detail, b.detail, t),
        dscale: lerp(a.dscale, b.dscale, t),
        aniso: lerp(a.aniso, b.aniso, t),
        coat: lerp(a.coat, b.coat, t),
        trans: lerp(a.trans, b.trans, t),
        sss: lerp3(a.sss, b.sss, t),
        thick: lerp(a.thick, b.thick, t),
        vein: lerp(a.vein, b.vein, t),
        oxide: lerp(a.oxide, b.oxide, t),
        oxcol: lerp3(a.oxcol, b.oxcol, t)
      };
    }

    function startChallengeRound() {
      const tgt = getTargetMat();
      chMatched = false;
      hintText = '';
      state = Object.assign({}, tgt, {
        base: tgt.base.slice(),
        sss: tgt.sss.slice(),
        oxcol: tgt.oxcol.slice(),
        rough: 0.50,
        metal: 0.45,
        coat: 0.45,
        trans: 0.35
      });
    }

    function computeMatchPct() {
      const tgt = getTargetMat();
      const avg = (
        Math.abs(state.rough - tgt.rough) +
        Math.abs(state.metal - tgt.metal) +
        Math.abs(state.coat - tgt.coat) +
        Math.abs(state.trans - tgt.trans)
      ) / 4;
      return Math.max(0, Math.min(100, Math.round((1 - avg * 1.4) * 100)));
    }

    function getHint(lang) {
      const tgt = getTargetMat();
      const diffs = [
        { en: 'Roughness', zh: '粗糙度', d: tgt.rough - state.rough },
        { en: 'Metallic', zh: '金属度', d: tgt.metal - state.metal },
        { en: 'Clearcoat', zh: '清漆', d: tgt.coat - state.coat },
        { en: 'Subsurface', zh: '次表面透光', d: tgt.trans - state.trans }
      ].sort((a, b) => Math.abs(b.d) - Math.abs(a.d));
      const top = diffs[0];
      if (Math.abs(top.d) < 0.06) {
        return lang === 'zh' ? '已经非常接近，微调任意一项即可通过。' : 'Very close—nudge any slider slightly to match.';
      }
      return lang === 'zh'
        ? `建议把「${top.zh}」再${top.d > 0 ? '调高' : '调低'}一些。`
        : `Try adjusting ${top.en} ${top.d > 0 ? 'higher' : 'lower'}.`;
    }

    let rafId = null;
    function stopGL() { if (rafId) { cancelAnimationFrame(rafId); rafId = null; } }

    function formatLightReadout() {
      const az = Math.round((lightX - 0.5) * 180);
      const el = Math.round((lightY - 0.5) * 140);
      return `GLSL · PBR · L(${az >= 0 ? '+' : ''}${az}°, ${el >= 0 ? '+' : ''}${el}°)`;
    }

    function displayMatName(name, lang) {
      if (lang !== 'zh') return name;
      if (name.includes(' × ')) {
        return name.split(' × ').map(n => NAMES_ZH[n] || n).join(' × ');
      }
      return NAMES_ZH[name] || name;
    }

    function renderUI() {
      const lang = getLang();
      const tgt = getTargetMat();
      const tgtName = displayMatName(tgt.name, lang);
      const matchPct = computeMatchPct();

      const t = {
        kicker: lang === 'zh' ? '实时 GLSL · PBR 与次表面散射' : 'REAL-TIME GLSL · PBR & SUBSURFACE',
        title: lang === 'zh' ? '材质练习' : 'Material Study',
        freeTab: lang === 'zh' ? '自由调参' : 'Free Study',
        chTab: lang === 'zh' ? '复刻游戏' : 'Match Game',
        presetLbl: lang === 'zh' ? '基础材质' : 'Base Material',
        fuseLbl: lang === 'zh' ? '混合材质' : 'Blend Material',
        rigLbl: lang === 'zh' ? '环境光色' : 'Lighting',
        paramsLbl: lang === 'zh' ? '物理参数' : 'Surface Parameters',
        rLbl: lang === 'zh' ? '粗糙度' : 'Roughness',
        mLbl: lang === 'zh' ? '金属度' : 'Metallic',
        cLbl: lang === 'zh' ? '清漆' : 'Clearcoat',
        tLbl: lang === 'zh' ? '次表面透光' : 'Subsurface',
        random: lang === 'zh' ? '随机组合' : 'Randomize',
        hint: lang === 'zh' ? '提示' : 'Hint',
        next: lang === 'zh' ? '下一题 →' : 'Next →',
        dragTip: lang === 'zh' ? '在材质球上拖拽，移动太阳（主光）· 双击复位' : 'Drag across the sphere to move the sun (key light) · Double-click to reset',
        targetLbl: lang === 'zh' ? '参考' : 'Reference',
        yoursLbl: lang === 'zh' ? '当前' : 'Yours',
        matched: lang === 'zh' ? '匹配完成' : 'Matched'
      };

      rootEl.innerHTML = `
        <div class="atelier-card is-luxe">
          <div class="atelier-top">
            <div>
              <div class="atelier-kicker">${t.kicker}</div>
              <h2 class="atelier-title">${t.title}</h2>
            </div>
            <div class="atelier-mode-tabs" role="tablist">
              <button class="atelier-mode-btn ${mode === 'free' ? 'active' : ''}" data-mode="free" type="button">${t.freeTab}</button>
              <button class="atelier-mode-btn ${mode === 'challenge' ? 'active' : ''}" data-mode="challenge" type="button">${t.chTab}</button>
            </div>
          </div>

          <div class="atelier-body ${mode === 'challenge' ? 'is-challenge' : ''}">
            <div class="atelier-stage-col">
              ${mode === 'challenge' ? `
                <div class="atelier-dual-orbs">
                  <div class="atelier-vitrine">
                    <span class="vitrine-badge">${t.targetLbl} · ${tgtName}</span>
                    <canvas class="atelier-canvas" id="atelier-target-canvas"></canvas>
                  </div>
                  <div class="atelier-vitrine">
                    <span class="vitrine-badge live">${t.yoursLbl} · <strong id="atelier-match-pct">${matchPct}%</strong></span>
                    <canvas class="atelier-canvas is-playable" id="atelier-main-canvas"></canvas>
                    <div class="atelier-stamp ${chMatched ? 'show' : ''}" id="atelier-stamp">${t.matched}</div>
                  </div>
                </div>
                <div class="atelier-match-bar"><div class="atelier-match-fill" id="atelier-match-fill" style="width:${matchPct}%;"></div></div>
                <div class="atelier-ch-bar">
                  <span class="atelier-score">${(chPos % CHALLENGE_IDX.length) + 1} / ${CHALLENGE_IDX.length} · SCORE <strong id="atelier-score-val">${chScore}</strong></span>
                  <div class="atelier-ch-actions">
                    <button class="atelier-pill-btn" id="atelier-hint-btn" type="button">${t.hint}</button>
                    <button class="atelier-pill-btn primary" id="atelier-next-btn" type="button">${t.next}</button>
                  </div>
                </div>
                <div class="atelier-hint-note" id="atelier-hint-note" style="display:${hintText ? 'block' : 'none'};">${hintText}</div>
              ` : `
                <div class="atelier-vitrine single">
                  <span class="vitrine-badge" id="atelier-telemetry">${formatLightReadout()}</span>
                  <span class="vitrine-spec-name" id="atelier-spec-name">${displayMatName(state.name, lang)}</span>
                  <canvas class="atelier-canvas is-playable" id="atelier-main-canvas"></canvas>
                  <div class="atelier-light-dot" id="atelier-light-dot"></div>
                </div>
                <div class="atelier-drag-tip">${t.dragTip}</div>
              `}
            </div>

            <div class="atelier-ctrl-col">
              ${mode === 'free' ? `
                <div class="atelier-ctrl-group">
                  <div class="atelier-ctrl-lbl">${t.presetLbl}</div>
                  <div class="atelier-swatches">
                    ${MATS.map((m, i) => `
                      <button class="atelier-swatch ${i === baseIdx ? 'active' : ''}" data-base="${i}" type="button">
                        <span class="sw-dot" style="background:rgb(${Math.round(Math.min(1, m.base[0]*1.35)*255)},${Math.round(Math.min(1, m.base[1]*1.35)*255)},${Math.round(Math.min(1, m.base[2]*1.35)*255)})"></span>
                        <span>${displayMatName(m.name, lang)}</span>
                      </button>
                    `).join('')}
                  </div>
                </div>

                <div class="atelier-ctrl-group">
                  <div class="atelier-ctrl-lbl-row">
                    <span class="atelier-ctrl-lbl">${t.fuseLbl}</span>
                    <span class="atelier-ctrl-val" id="fuse-pct-lbl">${Math.round(fuseAmt * 100)}%</span>
                  </div>
                  <div class="atelier-fuse-row">
                    <select class="atelier-select" id="atelier-fuse-sel">
                      ${MATS.map((m, i) => `<option value="${i}" ${i === fuseIdx ? 'selected' : ''}>${displayMatName(m.name, lang)}</option>`).join('')}
                    </select>
                    <input class="luxe-range" type="range" id="atelier-fuse-rng" min="0" max="1" step="0.01" value="${fuseAmt}">
                  </div>
                </div>

                <div class="atelier-ctrl-group">
                  <div class="atelier-ctrl-lbl">${t.rigLbl}</div>
                  <div class="atelier-rigs">
                    ${LIGHT_RIGS.map((rg, i) => `
                      <button class="atelier-rig-btn ${i === rigIdx ? 'active' : ''}" data-rig="${i}" type="button">${lang === 'zh' ? rg.zh : rg.en}</button>
                    `).join('')}
                  </div>
                </div>
              ` : ''}

              <div class="atelier-ctrl-group">
                <div class="atelier-ctrl-lbl">${t.paramsLbl}</div>
                <div class="atelier-sliders">
                  <label class="atelier-slider-row">
                    <div class="atelier-slider-meta"><span>${t.rLbl}</span><b id="val-rough">${state.rough.toFixed(2)}</b></div>
                    <input class="luxe-range" type="range" data-k="rough" min="0.04" max="0.95" step="0.01" value="${state.rough}">
                  </label>
                  <label class="atelier-slider-row">
                    <div class="atelier-slider-meta"><span>${t.mLbl}</span><b id="val-metal">${state.metal.toFixed(2)}</b></div>
                    <input class="luxe-range" type="range" data-k="metal" min="0.00" max="1.00" step="0.01" value="${state.metal}">
                  </label>
                  <label class="atelier-slider-row">
                    <div class="atelier-slider-meta"><span>${t.cLbl}</span><b id="val-coat">${state.coat.toFixed(2)}</b></div>
                    <input class="luxe-range" type="range" data-k="coat" min="0.00" max="1.00" step="0.01" value="${state.coat}">
                  </label>
                  <label class="atelier-slider-row">
                    <div class="atelier-slider-meta"><span>${t.tLbl}</span><b id="val-trans">${state.trans.toFixed(2)}</b></div>
                    <input class="luxe-range" type="range" data-k="trans" min="0.00" max="1.00" step="0.01" value="${state.trans}">
                  </label>
                </div>
              </div>

              ${mode === 'free' ? `
                <div class="atelier-footer-row">
                  <button class="atelier-pill-btn" id="atelier-surprise-btn" type="button">${t.random}</button>
                </div>
              ` : ''}
            </div>
          </div>
        </div>
      `;

      wireUI();
      initGL();
    }

    function syncSliders() {
      ['rough', 'metal', 'coat', 'trans'].forEach(k => {
        const inp = rootEl.querySelector(`.atelier-sliders input[data-k="${k}"]`);
        const vEl = rootEl.querySelector(`#val-${k}`);
        if (inp) inp.value = String(state[k]);
        if (vEl) vEl.textContent = state[k].toFixed(2);
      });
      const specEl = rootEl.querySelector('#atelier-spec-name');
      if (specEl) specEl.textContent = displayMatName(state.name, getLang());
    }

    function checkChallenge() {
      const pct = computeMatchPct();
      const pctEl = rootEl.querySelector('#atelier-match-pct');
      const fillEl = rootEl.querySelector('#atelier-match-fill');
      if (pctEl) pctEl.textContent = `${pct}%`;
      if (fillEl) fillEl.style.width = `${pct}%`;
      if (pct >= 88 && !chMatched) {
        chMatched = true;
        chScore += 100;
        chStreak += 1;
        pulseAmp = 1.0;
        const st = rootEl.querySelector('#atelier-stamp');
        if (st) st.classList.add('show');
        const sc = rootEl.querySelector('#atelier-score-val');
        if (sc) sc.textContent = String(chScore);
      }
    }

    function wireUI() {
      rootEl.querySelectorAll('.atelier-mode-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const nextMode = btn.dataset.mode;
          if (nextMode === mode) return;
          mode = nextMode;
          if (mode === 'challenge') startChallengeRound();
          else applyBlend();
          renderUI();
        });
      });

      rootEl.querySelectorAll('[data-base]').forEach(btn => {
        btn.addEventListener('click', () => {
          baseIdx = Number(btn.dataset.base);
          fuseAmt = 0;
          applyBlend();
          pulseAmp = 0.8;
          renderUI();
        });
      });

      const fuseSel = rootEl.querySelector('#atelier-fuse-sel');
      const fuseRng = rootEl.querySelector('#atelier-fuse-rng');
      const fusePct = rootEl.querySelector('#fuse-pct-lbl');
      if (fuseSel) {
        fuseSel.addEventListener('change', () => {
          fuseIdx = Number(fuseSel.value);
          if (fuseAmt < 0.15) { fuseAmt = 0.5; if (fuseRng) fuseRng.value = '0.5'; }
          if (fusePct) fusePct.textContent = `${Math.round(fuseAmt * 100)}%`;
          applyBlend();
          syncSliders();
        });
      }
      if (fuseRng) {
        fuseRng.addEventListener('input', () => {
          fuseAmt = parseFloat(fuseRng.value);
          if (fusePct) fusePct.textContent = `${Math.round(fuseAmt * 100)}%`;
          applyBlend();
          syncSliders();
        });
      }

      rootEl.querySelectorAll('[data-rig]').forEach(btn => {
        btn.addEventListener('click', () => {
          rigIdx = Number(btn.dataset.rig);
          rootEl.querySelectorAll('[data-rig]').forEach(b => b.classList.toggle('active', b === btn));
        });
      });

      rootEl.querySelectorAll('.atelier-sliders input[type="range"]').forEach(inp => {
        inp.addEventListener('input', () => {
          const k = inp.dataset.k;
          state[k] = parseFloat(inp.value);
          if (k === 'trans' && state.sss[0] + state.sss[1] + state.sss[2] < 0.05) {
            state.sss = [0.21, 0.56, 0.375];
            state.thick = Math.max(state.thick, 2.2);
          }
          const vEl = rootEl.querySelector(`#val-${k}`);
          if (vEl) vEl.textContent = state[k].toFixed(2);
          if (mode === 'challenge') checkChallenge();
        });
      });

      const surp = rootEl.querySelector('#atelier-surprise-btn');
      if (surp) {
        surp.addEventListener('click', () => {
          baseIdx = Math.floor(Math.random() * MATS.length);
          fuseIdx = (baseIdx + 1 + Math.floor(Math.random() * (MATS.length - 1))) % MATS.length;
          fuseAmt = +(0.25 + Math.random() * 0.55).toFixed(2);
          rigIdx = Math.floor(Math.random() * LIGHT_RIGS.length);
          applyBlend();
          pulseAmp = 0.8;
          renderUI();
        });
      }

      const hintBtn = rootEl.querySelector('#atelier-hint-btn');
      if (hintBtn) {
        hintBtn.addEventListener('click', () => {
          hintText = getHint(getLang());
          const hn = rootEl.querySelector('#atelier-hint-note');
          if (hn) { hn.textContent = hintText; hn.style.display = 'block'; }
        });
      }

      const nextBtn = rootEl.querySelector('#atelier-next-btn');
      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          chPos = (chPos + 1) % CHALLENGE_IDX.length;
          startChallengeRound();
          renderUI();
        });
      }

      const mainC = rootEl.querySelector('#atelier-main-canvas');
      const dotEl = rootEl.querySelector('#atelier-light-dot');
      const telEl = rootEl.querySelector('#atelier-telemetry');
      if (mainC) {
        const updateDot = () => {
          if (dotEl) {
            dotEl.style.left = `${(lightX * 100).toFixed(1)}%`;
            dotEl.style.top = `${((1 - lightY) * 100).toFixed(1)}%`;
          }
          if (telEl) telEl.textContent = formatLightReadout();
        };
        updateDot();
        const setFromEvt = (e) => {
          const r = mainC.getBoundingClientRect();
          lightX = Math.min(0.95, Math.max(0.05, (e.clientX - r.left) / r.width));
          lightY = Math.min(0.95, Math.max(0.05, 1 - (e.clientY - r.top) / r.height));
          updateDot();
        };
        mainC.addEventListener('pointerdown', (e) => {
          isDraggingLight = true;
          mainC.setPointerCapture(e.pointerId);
          setFromEvt(e);
        });
        mainC.addEventListener('pointermove', (e) => { if (isDraggingLight) setFromEvt(e); });
        mainC.addEventListener('pointerup', () => { isDraggingLight = false; });
        mainC.addEventListener('pointercancel', () => { isDraggingLight = false; });
        mainC.addEventListener('dblclick', () => { lightX = 0.36; lightY = 0.70; updateDot(); });
      }
    }

    function setupOrbCanvas(cv) {
      if (!cv) return null;
      const gl = cv.getContext('webgl', { alpha: true, antialias: true });
      if (!gl) return null;
      const prog = createProgram(gl, DATA.shaders['frag-orb']);
      if (!prog) return null;
      setupQuad(gl, prog);
      gl.useProgram(prog);
      const locs = {};
      ['u_resolution', 'u_time', 'u_mouse', 'u_base', 'u_rough', 'u_metal', 'u_detail', 'u_dscale', 'u_aniso', 'u_coat', 'u_trans', 'u_sss', 'u_thick', 'u_vein', 'u_oxide', 'u_oxcol'].forEach(u => {
        locs[u] = gl.getUniformLocation(prog, u);
      });
      return { cv, gl, prog, locs };
    }

    function drawOrb(ctx, t, mat, mx, my, rig) {
      if (!ctx) return;
      const { cv, gl, prog, locs } = ctx;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.8);
      const w = Math.max(1, Math.round(cv.clientWidth * dpr));
      const h = Math.max(1, Math.round(cv.clientHeight * dpr));
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
      gl.viewport(0, 0, w, h);
      gl.useProgram(prog);
      gl.uniform2f(locs.u_resolution, w, h);
      gl.uniform1f(locs.u_time, t);
      gl.uniform2f(locs.u_mouse, mx, my);
      const tinted = [
        Math.min(1, mat.base[0] * rig.tint[0] + pulseAmp * 0.04),
        Math.min(1, mat.base[1] * rig.tint[1] + pulseAmp * 0.04),
        Math.min(1, mat.base[2] * rig.tint[2] + pulseAmp * 0.05)
      ];
      gl.uniform3fv(locs.u_base, tinted);
      gl.uniform1f(locs.u_rough, Math.max(0.04, mat.rough - pulseAmp * 0.03));
      gl.uniform1f(locs.u_metal, mat.metal);
      gl.uniform1f(locs.u_detail, mat.detail);
      gl.uniform1f(locs.u_dscale, mat.dscale);
      gl.uniform1f(locs.u_aniso, mat.aniso);
      gl.uniform1f(locs.u_coat, Math.min(1, mat.coat + pulseAmp * 0.08));
      gl.uniform1f(locs.u_trans, mat.trans);
      gl.uniform3fv(locs.u_sss, mat.sss);
      gl.uniform1f(locs.u_thick, mat.thick);
      gl.uniform1f(locs.u_vein, mat.vein);
      gl.uniform1f(locs.u_oxide, mat.oxide);
      gl.uniform3fv(locs.u_oxcol, mat.oxcol);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }

    function initGL() {
      stopGL();
      const mainCtx = setupOrbCanvas(rootEl.querySelector('#atelier-main-canvas'));
      const tgtCtx = setupOrbCanvas(rootEl.querySelector('#atelier-target-canvas'));
      const start = performance.now();
      function loop(now) {
        rafId = requestAnimationFrame(loop);
        if (document.hidden) return;
        const t = (now - start) * 0.001;
        pulseAmp *= 0.92;
        const rig = mode === 'challenge' ? LIGHT_RIGS[0] : LIGHT_RIGS[rigIdx];
        drawOrb(mainCtx, t, state, lightX, lightY, rig);
        if (tgtCtx && mode === 'challenge') {
          drawOrb(tgtCtx, t, getTargetMat(), 0.36, 0.70, LIGHT_RIGS[0]);
        }
      }
      rafId = requestAnimationFrame(loop);
    }

    renderUI();
    window.addEventListener('yolanda-lang-change', () => renderUI());
  }

  /* ==================== 2. FOUR INTERACTIVE GLSL STUDIES (2x2 GALLERY + ZEN FULLSCREEN) ==================== */
  const OPTICAL_TOYS = [
    {
      id: 'frag-mist',
      tag: '01 · GLSL · BLUE-HOUR KARST, WARPED MIST & LAKE REFLECTION',
      uniforms: ['u_density', 'u_wind', 'u_glow'],
      decay: 0.990,
      sliders: [
        { en: 'Density', zh: '雾气浓度' },
        { en: 'Wind',    zh: '山风流速' },
        { en: 'Lantern', zh: '暖光强度' }
      ],
      titleEn: 'Mountain Mist', titleZh: '湘西山雾',
      subEn: 'Carry the lantern through the valley to light and part the mist above the lake · Click to send a long wind gust across the ridges',
      subZh: '提着灯笼穿过山谷，照亮并拨开雾气 · 点击触发掠过山脊的阵风',
      actionEn: 'Wind Gust', actionZh: '阵风',
      presets: [
        { en: 'Dawn Haze',   zh: '晨雾', p: [0.38, 0.25, 0.90] },
        { en: 'Deep Valley', zh: '深谷', p: [1.00, 0.03, 0.30] },
        { en: 'Storm Drift', zh: '疾风', p: [0.72, 1.00, 0.08] }
      ]
    },
    {
      id: 'frag-water',
      tag: '02 · GLSL · RAIN RINGS, REFRACTION & CAUSTICS',
      uniforms: ['u_speed', 'u_rough', 'u_absorb'],
      decay: 0.982,
      sliders: [
        { en: 'Rain',   zh: '雨势快慢' },
        { en: 'Chop',   zh: '水面起伏' },
        { en: 'Depth',  zh: '水体吸收' }
      ],
      titleEn: 'Rain on a Koi Pond', titleZh: '锦鲤池雨',
      subEn: 'Click anywhere to drop a pebble · Move to trail a fingertip through the surface and steer the moonlight',
      subZh: '点击任意位置投入石子 · 移动光标以指尖划过水面，并牵动月光',
      actionEn: 'Drop Pebble', actionZh: '落石激波',
      presets: [
        { en: 'Calm Pond',   zh: '静池', p: [0.42, 0.22, 0.45] },
        { en: 'Rainy Dusk',  zh: '微雨', p: [0.85, 0.52, 0.55] },
        { en: 'Jade Spring', zh: '碧泉', p: [0.50, 0.14, 0.25] }
      ]
    },
    {
      id: 'frag-bubble',
      tag: '03 · GLSL · THIN-FILM INTERFERENCE',
      uniforms: ['u_fresnel', 'u_film', 'u_refract'],
      decay: 0.972,
      sliders: [
        { en: 'Fresnel',  zh: '菲涅尔边缘' },
        { en: 'Spectrum', zh: '薄膜虹彩' },
        { en: 'Refract',  zh: '折射弯曲' }
      ],
      titleEn: 'Iridescent Soap Bubble', titleZh: '虹彩肥皂泡',
      subEn: 'Move cursor to tilt specular & film interference · Click to trigger elastic surface wobble',
      subZh: '移动光标倾斜薄膜干涉光谱 · 点击触发真实的弹性形变晃动',
      actionEn: 'Wobble', actionZh: '轻弹晃动',
      presets: [
        { en: 'Pearl Film',   zh: '珍珠膜', p: [0.48, 0.48, 0.42] },
        { en: 'Oil Prism',    zh: '强虹彩', p: [0.32, 0.95, 0.65] },
        { en: 'Glass Sphere', zh: '水晶球', p: [0.78, 0.22, 0.95] }
      ]
    },
    {
      id: 'frag-dissolve',
      tag: '04 · GLSL · BURN-TO-REVEAL DISSOLVE',
      uniforms: ['u_edge', 'u_heat', 'u_scale'],
      decay: 0.990,
      sliders: [
        { en: 'Burn Edge', zh: '灼烧边宽' },
        { en: 'Heat',      zh: '余烬炽度' },
        { en: 'Grain',     zh: '噪波颗粒' }
      ],
      titleEn: 'Burning Scroll', titleZh: '焚画',
      subEn: 'Click anywhere to set the scroll alight · The fire spreads from that point, reveals the gold nocturne beneath, then the paper returns',
      subZh: '点击任意位置点燃画卷 · 火从那一点向外蔓延，显出其下的描金夜景，随后纸面慢慢复原',
      actionEn: 'Ignite', actionZh: '局部点燃',
      presets: [
        { en: 'Smolder',  zh: '阴燃', p: [0.55, 0.10, 0.30] },
        { en: 'Wildfire', zh: '烈焰', p: [0.95, 1.00, 0.10] },
        { en: 'Fine Ash', zh: '细灰', p: [0.12, 0.42, 1.00] }
      ]
    }
  ];

  function mountShaderToybox(rootEl) {
    if (!rootEl) return;
    let rafId = null;
    let zenState = null;

    function closeZen() {
      if (!zenState) return;
      if (zenState.raf) cancelAnimationFrame(zenState.raf);
      if (zenState.overlay && zenState.overlay.parentNode) zenState.overlay.parentNode.removeChild(zenState.overlay);
      zenState = null;
      document.body.style.overflow = '';
    }

    function openZen(st) {
      closeZen();
      const lang = getLang();
      const overlay = document.createElement('div');
      overlay.className = 'zen-shader-overlay';
      overlay.innerHTML = `
        <canvas class="zen-shader-canvas" id="zen-cv"></canvas>
        <div class="zen-hud-top">
          <div>
            <div class="zen-tag">${st.toy.tag}</div>
            <div class="zen-title">${lang === 'zh' ? st.toy.titleZh : st.toy.titleEn}</div>
          </div>
          <button class="zen-close-btn" id="zen-close" type="button">× ${lang === 'zh' ? '退出全屏' : 'Exit'}</button>
        </div>
        <div class="zen-hud-bottom">
          <button class="atelier-pill-btn primary" id="zen-action" type="button">${lang === 'zh' ? st.toy.actionZh : st.toy.actionEn}</button>
          <span class="zen-hint">${lang === 'zh' ? st.toy.subZh : st.toy.subEn}</span>
        </div>
      `;
      document.body.appendChild(overlay);
      document.body.style.overflow = 'hidden';

      const cv = overlay.querySelector('#zen-cv');
      const gl = cv.getContext('webgl', { alpha: false, antialias: true });
      const prog = gl ? createProgram(gl, DATA.shaders[st.toy.id]) : null;
      if (!gl || !prog) { closeZen(); return; }
      setupQuad(gl, prog);
      const locs = {
        u_resolution: gl.getUniformLocation(prog, 'u_resolution'),
        u_time: gl.getUniformLocation(prog, 'u_time'),
        u_mouse: gl.getUniformLocation(prog, 'u_mouse'),
        u_click: gl.getUniformLocation(prog, 'u_click'),
        u_pulse: gl.getUniformLocation(prog, 'u_pulse'),
        p: st.toy.uniforms.map(name => gl.getUniformLocation(prog, name))
      };

      const z = {
        overlay, raf: null,
        mx: st.mx, my: st.my, tmx: st.mx, tmy: st.my,
        cx: 0.5, cy: 0.35, pulse: 0.95
      };
      zenState = z;

      cv.addEventListener('pointermove', (e) => {
        z.tmx = Math.min(1, Math.max(0, e.clientX / window.innerWidth));
        z.tmy = Math.min(1, Math.max(0, 1 - e.clientY / window.innerHeight));
      });
      cv.addEventListener('pointerdown', (e) => {
        z.cx = e.clientX / window.innerWidth;
        z.cy = 1 - e.clientY / window.innerHeight;
        z.tmx = z.cx; z.tmy = z.cy;
        z.pulse = 1.0;
      });
      overlay.querySelector('#zen-action').addEventListener('click', () => {
        z.cx = 0.28 + Math.random() * 0.44;
        z.cy = 0.30 + Math.random() * 0.40;
        z.pulse = 1.0;
      });
      overlay.querySelector('#zen-close').addEventListener('click', closeZen);

      const start = performance.now();
      function zLoop(now) {
        if (!zenState) return;
        z.raf = requestAnimationFrame(zLoop);
        const t = (now - start) * 0.001;
        z.pulse *= st.toy.decay;
        if (z.pulse < 0.002) z.pulse = 0;
        z.mx += (z.tmx - z.mx) * 0.14;
        z.my += (z.tmy - z.my) * 0.14;
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        const w = Math.round(window.innerWidth * dpr);
        const h = Math.round(window.innerHeight * dpr);
        if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
        gl.viewport(0, 0, w, h);
        gl.useProgram(prog);
        gl.uniform2f(locs.u_resolution, w, h);
        gl.uniform1f(locs.u_time, t);
        gl.uniform2f(locs.u_mouse, z.mx, z.my);
        if (locs.u_click) gl.uniform2f(locs.u_click, z.cx, z.cy);
        if (locs.u_pulse) gl.uniform1f(locs.u_pulse, z.pulse);
        gl.uniform1f(locs.p[0], st.p[0]);
        gl.uniform1f(locs.p[1], st.p[1]);
        gl.uniform1f(locs.p[2], st.p[2]);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }
      z.raf = requestAnimationFrame(zLoop);
    }

    window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeZen(); });

    function build() {
      if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
      const lang = getLang();
      rootEl.classList.add('is-2x2');
      rootEl.innerHTML = OPTICAL_TOYS.map((toy, idx) => `
        <article class="toy-card is-luxe" data-toy-idx="${idx}">
          <div class="toy-canvas-wrap">
            <span class="vitrine-badge">${toy.tag}</span>
            <button class="toy-zen-btn" data-zen-idx="${idx}" type="button" title="${lang === 'zh' ? '全屏查看' : 'Expand Fullscreen'}">⛶</button>
            <canvas class="toy-canvas" id="toy-cv-${idx}"></canvas>
            <button class="toy-action-fab" data-action-idx="${idx}" type="button">${lang === 'zh' ? toy.actionZh : toy.actionEn}</button>
          </div>
          <div class="toy-body">
            <div class="toy-head">
              <h3 class="toy-title">${lang === 'zh' ? toy.titleZh : toy.titleEn}</h3>
              <div class="toy-presets">
                ${toy.presets.map((pr, pi) => `
                  <button class="toy-preset-btn ${pi === 0 ? 'active' : ''}" data-pidx="${pi}" type="button">${lang === 'zh' ? pr.zh : pr.en}</button>
                `).join('')}
              </div>
            </div>
            <p class="toy-sub">${lang === 'zh' ? toy.subZh : toy.subEn}</p>
            <div class="toy-sliders">
              ${toy.sliders.map((sl, si) => `
                <label class="toy-slider-item">
                  <span>${lang === 'zh' ? sl.zh : sl.en}</span>
                  <input class="luxe-range" type="range" data-sidx="${si}" min="0.05" max="1.00" step="0.01" value="${toy.presets[0].p[si]}">
                </label>
              `).join('')}
            </div>
          </div>
        </article>
      `).join('');

      const instances = [];
      OPTICAL_TOYS.forEach((toy, idx) => {
        const cv = rootEl.querySelector(`#toy-cv-${idx}`);
        const card = rootEl.querySelector(`.toy-card[data-toy-idx="${idx}"]`);
        const frag = DATA.shaders[toy.id];
        if (!cv || !frag) return;
        const gl = cv.getContext('webgl', { alpha: false, antialias: true });
        if (!gl) return;
        const prog = createProgram(gl, frag);
        if (!prog) return;
        setupQuad(gl, prog);

        const locs = {
          u_resolution: gl.getUniformLocation(prog, 'u_resolution'),
          u_time: gl.getUniformLocation(prog, 'u_time'),
          u_mouse: gl.getUniformLocation(prog, 'u_mouse'),
          u_click: gl.getUniformLocation(prog, 'u_click'),
          u_pulse: gl.getUniformLocation(prog, 'u_pulse'),
          p: toy.uniforms.map(name => gl.getUniformLocation(prog, name))
        };

        const st = {
          toy, cv, gl, prog, locs,
          mx: 0.48, my: 0.45, targetMx: 0.48, targetMy: 0.45,
          cx: 0.5, cy: 0.5,
          p: toy.presets[0].p.slice(),
          targetP: toy.presets[0].p.slice(),
          pulse: 0
        };

        const triggerPulse = (cx, cy) => {
          if (typeof cx === 'number') { st.cx = cx; st.cy = cy; }
          st.pulse = 1.0;
        };

        cv.addEventListener('pointermove', (e) => {
          const r = cv.getBoundingClientRect();
          st.targetMx = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
          st.targetMy = Math.min(1, Math.max(0, 1 - (e.clientY - r.top) / r.height));
        });
        cv.addEventListener('pointerdown', (e) => {
          const r = cv.getBoundingClientRect();
          const x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
          const y = Math.min(1, Math.max(0, 1 - (e.clientY - r.top) / r.height));
          st.targetMx = x; st.targetMy = y;
          triggerPulse(x, y);
        });

        card.querySelector(`[data-action-idx="${idx}"]`).addEventListener('click', () => {
          const rx = 0.28 + Math.random() * 0.44;
          const ry = 0.30 + Math.random() * 0.40;
          triggerPulse(rx, ry);
        });
        card.querySelector(`[data-zen-idx="${idx}"]`).addEventListener('click', () => openZen(st));

        const sliderEls = Array.from(card.querySelectorAll('.toy-sliders input[type="range"]'));
        sliderEls.forEach(inp => {
          inp.addEventListener('input', () => {
            const si = Number(inp.dataset.sidx);
            st.targetP[si] = parseFloat(inp.value);
          });
        });

        card.querySelectorAll('.toy-preset-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            const pi = Number(btn.dataset.pidx);
            card.querySelectorAll('.toy-preset-btn').forEach(b => b.classList.toggle('active', b === btn));
            st.targetP = toy.presets[pi].p.slice();
            sliderEls.forEach((inp, si) => { inp.value = String(st.targetP[si]); });
            st.pulse = 0.72;
          });
        });

        instances.push(st);
      });

      const start = performance.now();
      function frame(now) {
        rafId = requestAnimationFrame(frame);
        if (document.hidden || zenState) return;
        const t = (now - start) * 0.001;
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        instances.forEach(st => {
          const r = st.cv.getBoundingClientRect();
          if (r.bottom < -80 || r.top > window.innerHeight + 80) return;
          st.pulse *= st.toy.decay;
          if (st.pulse < 0.002) st.pulse = 0;
          st.mx += (st.targetMx - st.mx) * 0.16;
          st.my += (st.targetMy - st.my) * 0.16;
          for (let i = 0; i < 3; i++) st.p[i] += (st.targetP[i] - st.p[i]) * 0.14;

          const w = Math.max(1, Math.round(r.width * dpr));
          const h = Math.max(1, Math.round(r.height * dpr));
          if (st.cv.width !== w || st.cv.height !== h) { st.cv.width = w; st.cv.height = h; }
          const { gl, prog, locs } = st;
          gl.viewport(0, 0, w, h);
          gl.useProgram(prog);
          gl.uniform2f(locs.u_resolution, w, h);
          gl.uniform1f(locs.u_time, t);
          gl.uniform2f(locs.u_mouse, st.mx, st.my);
          if (locs.u_click) gl.uniform2f(locs.u_click, st.cx, st.cy);
          if (locs.u_pulse) gl.uniform1f(locs.u_pulse, st.pulse);
          gl.uniform1f(locs.p[0], st.p[0]);
          gl.uniform1f(locs.p[1], st.p[1]);
          gl.uniform1f(locs.p[2], st.p[2]);
          gl.drawArrays(gl.TRIANGLES, 0, 6);
        });
      }
      rafId = requestAnimationFrame(frame);
    }

    build();
    window.addEventListener('yolanda-lang-change', () => build());
  }

  window.ShaderToy = { mountMaterialAtelier, mountShaderToybox };
})();
