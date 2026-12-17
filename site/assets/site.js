'use strict';

const copy = document.querySelector('#copy');
const feedback = document.querySelector('#feedback');
let reset;
copy.addEventListener('click', async () => {
  const url = 'https://atelier.foo.ng';
  clearTimeout(reset);
  try {
    await navigator.clipboard.writeText(url);
    feedback.textContent = 'address copied';
    reset = setTimeout(() => { feedback.textContent = ''; }, 2000);
  } catch {
    window.prompt('copy the address', url);
  }
});

const expand = document.querySelector('#expand');
const list = document.querySelector('#app-list');
list.hidden = true;
expand.hidden = false;
expand.addEventListener('click', () => {
  list.hidden = !list.hidden;
  expand.setAttribute('aria-expanded', String(!list.hidden));
  expand.textContent = list.hidden ? 'show details +' : 'hide details ×';
});

const dialog = document.querySelector('dialog');
if (dialog.showModal) {
  document.querySelectorAll('.preview').forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      dialog.showModal();
    });
  });
  dialog.querySelector('button').onclick = () => dialog.close();
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
}

const links = [...document.querySelectorAll('header nav a')];
function highlight() {
  const atEnd = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const active = links.filter(a => document.querySelector(a.hash).getBoundingClientRect().top <= document.querySelector('header').offsetHeight + 20 || atEnd).pop();
  links.forEach(a => {
    if (a === active) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', highlight, {passive: true});
window.addEventListener('resize', highlight);
highlight();

const finish = document.querySelector('.finish');
const ridge = document.querySelector('.ridge');
const motion = matchMedia('(prefers-reduced-motion: no-preference)');
finish.hidden = false;
finish.querySelectorAll('[data-tone]').forEach(button => {
  button.onclick = () => {
    document.documentElement.dataset.finish = button.dataset.tone;
    finish.querySelectorAll('[data-tone]').forEach(option =>
      option.setAttribute('aria-pressed', String(option === button)));
    finish.querySelector('span').textContent = button.dataset.tone;
    if (motion.matches && !ridge.classList.contains('paused')) {
      ridge.querySelectorAll('path').forEach(path =>
        path.getAnimations().forEach(animation => { animation.currentTime = 0; animation.play(); }));
    }
  };
});
const hero = document.querySelector('.hero');
hero.onpointermove = event => {
  if (!motion.matches || ridge.classList.contains('paused') || event.pointerType !== 'mouse') return;
  const box = hero.getBoundingClientRect();
  ridge.style.setProperty('--x', ((event.clientX - box.left) / box.width - .5) * 22 + 'px');
  ridge.style.setProperty('--y', ((event.clientY - box.top) / box.height - .5) * 16 + 'px');
};
hero.onpointerleave = () => { ridge.style.removeProperty('--x'); ridge.style.removeProperty('--y'); };
document.querySelectorAll('dl, #app-list').forEach(group =>
  Array.from(group.children).forEach((row, i) => row.style.setProperty('--i', i)));
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.filter(entry => entry.isIntersecting).forEach(({target}) => {
      target.classList.add('in');
      observer.unobserve(target);
    });
  });
  document.querySelectorAll('.split,.companion').forEach(section => observer.observe(section));
}

const screenPreview = dialog.querySelector('.screen');
const modes = dialog.querySelectorAll('button[data-mode]');
modes.forEach(button => button.onclick = () => {
  const view = button.dataset.mode;
  if (view === screenPreview.dataset.mode) return;
  screenPreview.dataset.mode = view;
  modes.forEach(option => option.setAttribute('aria-pressed', String(option === button)));
  if (view === 'desktop') return;
  const panel = screenPreview.querySelector('.panel-image');
  const next = panel.cloneNode();
  next.src = 'assets/' + view + '.webp?v=6';
  next.alt = 'atelier ' + view + ' preview';
  panel.replaceWith(next);
});

// A bundle of flowing curves. Each cross section twists around a shared spine.
function animateSilk(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  let visible = true, frame, last, time = 0, pulse = 0;
  let aimX = .72, aimY = .45, x = aimX, y = aimY, strength = 0, hover = 0;
  const pause = finish.querySelector('.pause');
  const {sin, cos, exp} = Math;
  const width = 1600, height = 900;
  const compact = matchMedia('(max-width: 800px)');
  const points = 80;
  const spine = new Float32Array(points + 1);
  const twist = new Float32Array(points + 1);
  const depth = new Float32Array(points + 1);
  function resize() {
    const w = Math.min(compact.matches ? 800 : 1280, Math.round(canvas.clientWidth * devicePixelRatio));
    if (!w || canvas.width === w) return;
    canvas.width = w;
    canvas.height = Math.round(w * 9 / 16);
    ctx.setTransform(w / width, 0, 0, canvas.height / height, 0, 0);
    if (ridge.classList.contains("paused")) draw(time);
  }
  function draw(t) {
    ctx.clearRect(0, 0, width, height);
    ctx.globalCompositeOperation = 'lighter';
    const crest = .72 + .075 * sin(.81*t) + .1 * strength * (x-.72);
    for (let i=0; i<=points; i++) {
      const u = .17 + .85*i/points;
      const bend = exp(-65*(u-crest)**2);
      const touch = strength * exp(-85*(u-x)**2);
      spine[i] = 1.28 - 1.02*u - .235*bend + .095*sin(11*u-1.6*t)
        + .055*cos(18*u+1.23*t) + touch*(y-.46)*.43 + pulse*.09*sin(24*u-4*t);
      twist[i] = .15*sin(10*u+1.44*t) + .082*cos(19*u-1.12*t) + .06*touch;
      depth[i] = .12*cos(13*u-1.32*t) + .058*sin(21*u+1.53*t);
    }
    function strand(v) {
      ctx.beginPath();
      for (let i=0; i<=points; i++) {
        const u = .17 + .85*i/points;
        const h = spine[i] + v*twist[i] + v*v*depth[i];
        ctx.lineTo(width*u, height*h);
      }
    }
    const hot = .72 + .17*sin(t*1.29);
    const color = ctx.createLinearGradient(0,0,width,0);
    color.addColorStop(.31,'#000000');
    color.addColorStop(.49,'#48680a');
    color.addColorStop(hot,'#d7ff70');
    color.addColorStop(.95,'#85bd19');
    color.addColorStop(1,'#456c06');
    ctx.strokeStyle = color;
    // Broad soft light under the filaments, rendered at the same curve positions.
    for (let i=0; i<5; i++) {
      strand(.05*sin(t+i*.3));
      ctx.lineWidth = 8 + i*i*9;
      ctx.globalAlpha = .070 - i*.012;
      ctx.stroke();
    }
    const count = compact.matches ? 32 : 54;
    for (let i=0; i<=count; i++) {
      const v = 2*i/count-1;
      strand(v);
      ctx.strokeStyle = v < -.38 ? '#d9e8ff' : color;
      ctx.lineWidth = i===count/2 ? 2 : 1;
      ctx.globalAlpha = (.086 + .65*exp(-52*v*v) + .18*exp(-12*(v+.59)**2))
        * (1-v*v) * (.8+.18*cos(22*v+t)+pulse*.45);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  function loop(now) {
    // Limit drawing independently of display refresh rate.
    const interval = 1000 / (compact.matches ? 24 : 30);
    if (last && now-last < interval-1) {
      frame = requestAnimationFrame(loop);
      return;
    }
    const dt = last ? Math.min((now-last)/1000,.065) : 0;
    last = now;
    const ease = 1-exp(-6*dt);
    x += (aimX-x)*ease;
    y += (aimY-y)*ease;
    strength += (hover-strength)*ease;
    pulse *= exp(-2*dt);
    time += dt*(1+pulse);
    draw(time);
    frame = requestAnimationFrame(loop);
  }
  function sync() {
    cancelAnimationFrame(frame);
    last = 0;
    pause.hidden = !motion.matches;
    if (motion.matches && !ridge.classList.contains('paused') && visible && !document.hidden && !dialog.open) frame = requestAnimationFrame(loop);
  }
  hero.addEventListener('pointermove', e => {
    if (!motion.matches || ridge.classList.contains("paused")) return;
    const box = canvas.getBoundingClientRect();
    aimX = (e.clientX-box.left)/box.width;
    aimY = (e.clientY-box.top)/box.height;
    hover = 1;
  });
  hero.addEventListener('pointerleave', () => { hover = 0; });
  finish.addEventListener('click', e => { if (e.target.closest('[data-tone]')) pulse = 1; });
  pause.onclick = () => {
    const stopped = ridge.classList.toggle('paused');
    pause.setAttribute('aria-label', stopped ? 'play animation' : 'pause animation');
    pause.querySelector('path').setAttribute('d', stopped ? 'M4 2l10 6-10 6z' : 'M3 2h3v12H3zm7 0h3v12h-3z');
    sync();
  };
  motion.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  new MutationObserver(sync).observe(dialog,{attributes:true,attributeFilter:['open']});
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; ridge.classList.toggle("offscreen", !visible); sync(); }).observe(hero);
  }
  window.addEventListener('resize',resize);
  resize();
  sync();
}
animateSilk(ridge.querySelector('.silk'));

// Keep the player local until the visitor chooses to play.
async function installationVideo() {
  const response = await fetch('youtube.txt', {cache:'no-cache'});
  if (!response.ok) return;
  const text = (await response.text()).trim();
  if (!text) return;
  const url = new URL(/^https?:\/\//i.test(text) ? text : 'https://' + text);
  const parts = url.pathname.split('/').filter(Boolean);
  let id;
  if (['youtu.be','www.youtu.be'].includes(url.hostname)) id = parts[0];
  if (['youtube.com','www.youtube.com','m.youtube.com','www.youtube-nocookie.com'].includes(url.hostname)) {
    if (parts[0] === 'watch') id = url.searchParams.get('v');
    if (['shorts','live','embed'].includes(parts[0])) id = parts[1];
  }
  if (!id || !/^[a-zA-Z0-9_-]{11}$/.test(id)) return;
  const holder = document.querySelector('#tutorial');
  const watch = document.querySelector('#watch');
  watch.href = 'https://www.youtube.com/watch?v=' + id;
  watch.hidden = false;
  const play = document.createElement('button');
  play.type = 'button';
  play.textContent = '▶ play installation guide';
  play.onclick = () => {
    const frame = document.createElement('iframe');
    frame.title = 'Atelier Installation Guide';
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1';
    holder.replaceChildren(frame);
    frame.focus();
  };
  holder.querySelector('p').replaceWith(play);
}
installationVideo().catch(() => console.warn('Check the installation video link.'));
