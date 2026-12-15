/* Hero companion: an ink cat sitting on the hairline. Its eyes follow the cursor;
   click the cat to toss it an opal fish. Purely decorative, no dependencies. */
(() => {
  'use strict';
  const host = document.getElementById('hero-cat');
  const hero = document.querySelector('.hero');
  if (!host || !hero) return;

  const INK = '#151822';
  host.innerHTML = `
    <svg class="cat-svg" viewBox="0 0 220 200" aria-hidden="true">
      <defs>
        <linearGradient id="catOpal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#cdd8f6"/>
          <stop offset=".75" stop-color="#e6cdee"/><stop offset="1" stop-color="#f7d9c4"/>
        </linearGradient>
      </defs>
      <g class="cat-tail"><path d="M150,150 C178,156 184,178 164,192" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round"/></g>
      <g class="cat-body">
        <path d="M68,160 C56,116 76,84 110,84 C144,84 164,116 152,160 Z" fill="${INK}"/>
        <ellipse cx="92" cy="157" rx="14" ry="6.5" fill="${INK}"/><ellipse cx="128" cy="157" rx="14" ry="6.5" fill="${INK}"/>
        <path d="M88,153 v7 M96,153 v7 M124,153 v7 M132,153 v7" stroke="#cdd8f6" stroke-opacity=".35" stroke-width="1" stroke-linecap="round"/>
      </g>
      <g class="cat-head">
        <g class="cat-chomp">
          <path d="M79,56 L71,18 L101,42 Z" fill="${INK}"/><path d="M141,56 L149,18 L119,42 Z" fill="${INK}"/>
          <path d="M80,46 L76,28 L92,41 Z" fill="#e6cdee" opacity=".55"/><path d="M140,46 L144,28 L128,41 Z" fill="#e6cdee" opacity=".55"/>
          <ellipse cx="110" cy="66" rx="37" ry="31" fill="${INK}"/>
          <g class="cat-eye"><ellipse cx="95" cy="63" rx="8.5" ry="9.5" fill="url(#catOpal)"/><ellipse class="cat-pupil" cx="95" cy="63" rx="2.8" ry="7.2" fill="${INK}"/></g>
          <g class="cat-eye"><ellipse cx="125" cy="63" rx="8.5" ry="9.5" fill="url(#catOpal)"/><ellipse class="cat-pupil" cx="125" cy="63" rx="2.8" ry="7.2" fill="${INK}"/></g>
          <path d="M106.5,76 h7 l-3.5,4.2 z" fill="#eab0b4"/>
          <path class="cat-mouth" d="M110,80.5 q-4,5 -8.5,2 M110,80.5 q4,5 8.5,2" fill="none" stroke="#cdd8f6" stroke-width="1.3" stroke-linecap="round"/>
          <path d="M86,77 L60,72 M86,80 L61,82 M134,77 L160,72 M134,80 L159,82" stroke="#cdd8f6" stroke-opacity=".75" stroke-width="1" stroke-linecap="round"/>
        </g>
      </g>
    </svg>`;

  const head = host.querySelector('.cat-head');
  const pupils = host.querySelectorAll('.cat-pupil');
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let fed = 0;
  try { fed = parseInt(localStorage.getItem('heroCatFed') || '0', 10) || 0; } catch (e) {}

  // Eyes and head follow the cursor
  window.addEventListener('pointermove', (e) => {
    const r = host.getBoundingClientRect();
    const cx = r.left + r.width * 0.5, cy = r.top + r.height * 0.33;
    const dx = e.clientX - cx, dy = e.clientY - cy;
    const len = Math.hypot(dx, dy) || 1;
    const k = Math.min(1, len / 260);
    pupils.forEach(p => { p.style.transform = `translate(${(dx / len) * 3.4 * k}px, ${(dy / len) * 2.2 * k}px)`; });
    head.style.transform = `rotate(${Math.max(-7, Math.min(7, dx / 90))}deg)`;
  }, { passive: true });

  // Blink now and then
  const blink = () => {
    host.classList.add('blink');
    setTimeout(() => host.classList.remove('blink'), 140);
    setTimeout(blink, 2600 + Math.random() * 3800);
  };
  if (!calm) setTimeout(blink, 1800);

  host.addEventListener('pointerenter', () => host.classList.add('happy'));
  host.addEventListener('pointerleave', () => host.classList.remove('happy'));

  const FISH = `<svg viewBox="0 0 40 22" width="38" height="21"><path d="M3,11 C9,2 22,1 29,11 C22,21 9,20 3,11 Z" fill="url(#catOpal)" stroke="${INK}" stroke-width="1.4"/><path d="M28,11 L38,3 L36,11 L38,19 Z" fill="url(#catOpal)" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/><circle cx="10" cy="9.5" r="1.5" fill="${INK}"/></svg>`;

  function swallow() {
    fed += 1;
    try { localStorage.setItem('heroCatFed', String(fed)); } catch (e) {}
    host.classList.remove('eating'); void host.offsetWidth; host.classList.add('eating');
    setTimeout(() => host.classList.remove('eating'), 1100);
    const heart = document.createElement('span');
    heart.className = 'hero-cat-heart';
    heart.textContent = fed % 5 === 0 ? '♥♥' : '♥';
    host.appendChild(heart);
    setTimeout(() => heart.remove(), 1300);
  }

  function feed(x, y) {
    const r = host.getBoundingClientRect();
    const tx = r.left + r.width * 0.5, ty = r.top + r.height * 0.41;
    const fish = document.createElement('div');
    fish.className = 'hero-cat-fish';
    fish.innerHTML = FISH;
    document.body.appendChild(fish);
    const flip = x < tx ? -1 : 1;                       // fish swims head-first toward the cat
    if (!fish.animate || calm) { fish.remove(); swallow(); return; }
    const midX = (x + tx) / 2, midY = Math.min(y, ty) - 70;
    const anim = fish.animate([
      { transform: `translate(${x}px, ${y}px) translate(-50%, -50%) scale(${flip}, 1) rotate(0deg)`, opacity: 0 },
      { transform: `translate(${x}px, ${y}px) translate(-50%, -50%) scale(${flip}, 1) rotate(0deg)`, opacity: 1, offset: 0.08 },
      { transform: `translate(${midX}px, ${midY}px) translate(-50%, -50%) scale(${flip}, 1) rotate(${-18}deg)`, opacity: 1, offset: 0.55 },
      { transform: `translate(${tx}px, ${ty}px) translate(-50%, -50%) scale(${flip * 0.35}, 0.35) rotate(20deg)`, opacity: 0.9 }
    ], { duration: 760, easing: 'cubic-bezier(0.3, 0, 0.5, 1)' });
    anim.onfinish = () => { fish.remove(); swallow(); };
  }

  // Only the cat itself is the trigger: the fish is tossed in from up and to the left of it
  host.addEventListener('click', () => {
    const r = host.getBoundingClientRect();
    feed(r.left - 150, r.top - 40);
  });
})();
