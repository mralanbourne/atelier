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

// The wallpaper provides the highlight mask. Rebuild only when the image or viewport changes.
function animateWallpaper(canvas) {
  const ctx=canvas.getContext('2d');
  if (!ctx) return;
  const image=ridge.querySelector('img');
  const mask=document.createElement('canvas');
  const selector=finish.querySelector('.effect'), pause=finish.querySelector('.pause');
  let visible=true, frame, last=0, time=0;
  const {sin,cos}=Math;
  function resize() {
    const w=Math.min(1280,Math.round(canvas.clientWidth*devicePixelRatio));
    if (!w) return;
    canvas.width=mask.width=w;
    canvas.height=mask.height=Math.round(w*9/16);
    ctx.setTransform(w/768,0,0,canvas.height/432,0,0);
    if (image.naturalWidth) {
      const m=mask.getContext('2d');
      m.drawImage(image,0,0,w,mask.height);
      const pixels=m.getImageData(0,0,w,mask.height), d=pixels.data;
      for (let i=0;i<d.length;i+=4) d[i+3]=Math.max(0,2*Math.max(d[i],d[i+1],d[i+2])-16);
      m.putImageData(pixels,0,0);
    }
    draw(time);
  }
  function glow(x,y,rx,ry,color,opacity,slope=0) {
    ctx.save();
    ctx.transform(rx,0,ry*slope,ry,x,y);
    const gradient=ctx.createRadialGradient(0,0,0,0,0,1);
    gradient.addColorStop(0,color);
    gradient.addColorStop(1,color+'00');
    ctx.fillStyle=gradient;
    ctx.globalAlpha=opacity;
    ctx.fillRect(-1,-1,2,2);
    ctx.restore();
  }
  function draw(t) {
    ctx.clearRect(0,0,768,432);
    const style=selector.value;
    if (style==='Still') return;
    ctx.save();
    ctx.globalCompositeOperation='lighter';
    if (style==='Reflex') {
      const x=382+310*sin(.31*t+.15),y=403-.49*x;
      glow(x,y,209,196,'#bafa46',.72);
      glow(x,y,38,254,'#ffffff',.72,-.45);
      glow(590+156*cos(t*.44),256,65,278,'#ffffff',.55,.55);
      glow(494+101*sin(.36*t),184,176,81,'#bafa46',.4,-.75);
      ctx.globalCompositeOperation='destination-in';
      ctx.drawImage(mask,0,0,768,432);
    } else if (style==='Aurora') {
      for (let j=0;j<3;j++) {
        const phase=.26*t+j*2.095;
        ctx.strokeStyle=j===1?'#ffffff':'#bafa46';
        ctx.lineWidth=5;
        for (let k=0;k<36;k++) {
          const v=k/36;
          ctx.beginPath();
          for (let x=0;x<=768;x+=6) {
            const u=x/768;
            ctx.lineTo(x,432*(.68-.34*u+.18*sin(5*u+phase)+.055*cos(9*u-phase*1.5)+v*(.16+.09*cos(4*u-phase))));
          }
          ctx.globalAlpha=.066*(1-v*v)**2;
          ctx.stroke();
        }
      }
    } else {
      for (let i=0;i<76;i++) {
        const z=.5+.5*cos(i*71),x=(i*323.7+23*sin(t*.16+i)+800)%800;
        const y=451-((i*149+t*(2.4+6.7*z))%485);
        const a=(.5+.5*sin(i*7.9+t*(.42+.2*z)))*Math.min(1,Math.max(0,Math.min(y,432-y)/52));
        const r=1+z*1.6,color=i%3?'#bafa46':'#ffffff';
        glow(x,y,6*r,6*r,color,.19*a);
        glow(x,y,r,r,color,a);
      }
    }
    ctx.restore();
  }
  function loop(now) {
    if (!last || now-last>=15) {
      if (last) time+=Math.min(.065,(now-last)/1000);
      last=now;
      draw(time);
    }
    frame=requestAnimationFrame(loop);
  }
  function sync() {
    cancelAnimationFrame(frame);
    last=0;
    const still=selector.value==='Still';
    pause.hidden=!motion.matches || still;
    const stopped=still || pause.getAttribute('aria-label')==='play animation';
    ridge.classList.toggle('paused',stopped);
    if (motion.matches && !stopped && visible && !document.hidden && !dialog.open) frame=requestAnimationFrame(loop);
  }
  function setPaused(stopped) {
    pause.setAttribute('aria-label',stopped?'play animation':'pause animation');
    pause.querySelector('path').setAttribute('d',stopped?'M4 2l10 6-10 6z':'M3 2h3v12H3zm7 0h3v12h-3z');
    sync();
  }
  selector.onchange=()=>{ draw(time); setPaused(false); };
  pause.onclick=()=>setPaused(!ridge.classList.contains('paused'));
  motion.addEventListener('change',sync);
  document.addEventListener('visibilitychange',sync);
  new MutationObserver(sync).observe(dialog,{attributes:true,attributeFilter:['open']});
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry])=>{visible=entry.isIntersecting; sync();}).observe(hero);
  }
  image.addEventListener('load',resize);
  window.addEventListener('resize',resize);
  resize();
  sync();
}
animateWallpaper(ridge.querySelector('.silk'));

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
