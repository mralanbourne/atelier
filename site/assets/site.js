'use strict';
const $ = (selector,root=document)=>root.querySelector(selector);
const all = (selector,root=document)=>[...root.querySelectorAll(selector)];
const hero=$('.hero'), dialog=$('dialog'), viewer=$('.viewer'), ridge=$('.ridge');
const motion=matchMedia('(prefers-reduced-motion: no-preference)');
const launch=$('.launcher'), panel=$('#panel'), layout=$('#layout'), effect=$('.effect');
const clock=$('time'), topbar=$('.desktopbar'), menu=$('.mobile');
let opener, clean=false, visible=true;
const pressed=(button,on)=>button.setAttribute('aria-pressed',String(on));
const expanded=(button,on)=>button.setAttribute('aria-expanded',String(on));
function mobile(open){
  hero.classList.toggle('menu-open',open);
  expanded(menu,open);
}
menu.onclick=()=>{const open=!hero.classList.contains('menu-open'); dismiss(); mobile(open)};
function dismiss(restore=false){
  if(restore && opener?.isConnected) opener.focus({preventScroll:true});
  opener=null;
  launch.hidden=panel.hidden=true;
  all('[data-start],[data-settings],.theme').forEach(button=>expanded(button,false));
  mobile(false);
}
function showPanel(node,from){
  const opening=node.hidden;
  dismiss();
  if(!opening)return;
  node.hidden=false;
  opener=from;
  expanded(from,true);
  if(node===launch){
    search.value='';
    search.oninput();
    search.focus({preventScroll:true});
  }else $('.close',node).focus({preventScroll:true});
}
$('.theme').onclick=e=>showPanel(panel,e.currentTarget);
all('[data-settings]').forEach(button=>button.onclick=()=>showPanel(panel,button.closest('.launcher')?$('.theme'):button));
$('[data-start]').onclick=e=>showPanel(launch,e.currentTarget);
all('.panel .close').forEach(b=>b.onclick=()=>dismiss(true));
document.addEventListener('click',e=>{
  if(!e.target.closest('.panel,[data-settings],[data-start],.theme,.mobile,.try')) dismiss();
});
document.addEventListener('keydown',e=>{
  if(e.key!=='Escape'||dialog.open)return;
  if(!launch.hidden||!panel.hidden||hero.classList.contains('menu-open'))dismiss(true);
  else if(clean)preview(false);
});
function bar(){
  topbar.hidden=!clean||!$('#showbar').checked;
  clock.textContent=new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
}
setInterval(()=>{if(!topbar.hidden && !document.hidden)bar()},15000);
$('#showbar').onchange=()=>{ if(!clean) setPreview(true); else bar() };
function setPreview(on){
  if(on && hero.getBoundingClientRect().top<0) hero.scrollIntoView({behavior:'instant'});
  clean=on;
  hero.classList.toggle('clean',on);
  pressed($('.preview'),on);
  $('.leave').hidden=!on;
  bar();
}
function preview(on){
  dismiss();
  setPreview(on);
  (on?$('.leave'):$('.preview')).focus({preventScroll:true});
}
$('.preview').onclick=()=>preview(true);
$('.leave').onclick=()=>preview(false);
$('.try').onclick=()=>{
  hero.scrollIntoView({behavior:'instant'});
  preview(true);
  showPanel(panel,$('.theme'));
};
layout.onchange=()=>{
  hero.dataset.layout=layout.value;
  if(!clean)setPreview(true);
};
let reset;
$('#copy').onclick=async()=>{
  const url='https://atelier.foo.ng';
  try{
    await navigator.clipboard.writeText(url);
    clearTimeout(reset);
    $('#feedback').textContent='Address copied';
    reset=setTimeout(()=>$('#feedback').textContent='',1800);
  }catch{window.prompt('Copy the address',url)}
};
function show(node,title,media=false){
  dismiss(true);
  viewer.replaceChildren(node);
  dialog.classList.toggle('media',media);
  dialog.setAttribute('aria-label',title);
  dialog.showModal();
}
dialog.onclick=e=>{if(e.target===dialog||e.target.closest('.close'))dialog.close()};
dialog.onclose=()=>viewer.replaceChildren();
$('.shot').onclick=()=>show($('.shot img').cloneNode(),'Desktop setup',true);
const search=$('.launcher input');
const slots=all('.choices fieldset');
const defaults=slots.map(group=>$('.dock [data-app="'+group.dataset.slot+'"]'));
$('.startgrid').append(...defaults.concat(all('.library button'))
  .sort((a,b)=>a.dataset.app-b.dataset.app).map(b=>b.cloneNode(true)));
search.onkeydown=e=>{
  if(e.key==='Enter')$('.startgrid button:not([hidden])')?.click();
};
search.oninput=()=>{
  const query=search.value.toLowerCase().trim();
  all('.startgrid button').forEach(b=>b.hidden=!b.textContent.toLowerCase().includes(query));
  $('.launcher p').hidden=!!$('.startgrid button:not([hidden])');
};
for(const group of slots){
  const sync=()=>{
    const option=$('input:checked',group);
    for(const tile of all('[data-app="'+group.dataset.slot+'"]')){
      $('img',tile).src=$('img',option.parentElement).src;
      $('span',tile).textContent=option.value;
      tile.setAttribute('aria-label',option.value);
    }
    search.oninput();
  };
  group.onchange=sync;
  sync();
}
$('.see-apps').onclick=()=>{
  hero.scrollIntoView({behavior:'instant'});
  preview(true);
  if(layout.value==='off')showPanel(launch,$('[data-start]'));
};
all('.steps button').forEach(button=>button.onclick=()=>{
  for(const step of all('.steps button')){
    pressed(step,step===button);
    $('#'+step.getAttribute('aria-controls')).hidden=step!==button;
  }
});
all('.walk-shot').forEach(button=>button.onclick=()=>{
  show($('.annotated',button).cloneNode(true),$('img',button).alt,true);
});
all('[data-app]').forEach(btn=>btn.onclick=()=>{
  const info=document.createElement('div'),name=document.createElement('h2');
  info.className='info';
  name.textContent=btn.textContent;
  info.append($('img',btn).cloneNode(),name,$('#descriptions').content.children[+btn.dataset.app].cloneNode(true));
  show(info,name.textContent);
});
function deepLink(){
  if(['#file-picker','#layout-guide'].includes(location.hash)) $(location.hash).open=true;
}
deepLink();
window.addEventListener('hashchange',deepLink);

const palettes={Pacific:['#ffcca3','#ffad60'],Titanium:['#bafa46','#bafa46'],Graphite:['#e6e9ef','#e6e9ef'],Frost:['#90dbff','#90dbff']};
let theme='Pacific',ticket=0;
all('[data-theme]').forEach(button=>button.onclick=async()=>{
  const id=++ticket, next=button.dataset.theme;
  if(theme===next)return;
  const pic=new Image();
  pic.alt='';
  pic.src='assets/themes/'+(next==='Pacific'&&innerWidth<=800?'Compact':next)+'.webp';
  try{await pic.decode()}catch{return}
  if(id!==ticket)return;
  const previous=$('img',ridge);
  theme=next;
  document.documentElement.style.setProperty('--accent',palettes[next][0]);
  $('.theme img').src=$('img',button).src;
  $('.theme span').textContent=theme;
  all('[data-theme]').forEach(b=>pressed(b,b===button));
  ridge.prepend(pic);
  previous.style.opacity=0;
  setTimeout(()=>previous.remove(),600);
  resize();
});
const canvas=$('.silk'),ctx=canvas.getContext('2d'),mask=document.createElement('canvas');
let frame,last=0,time=0;
const {sin,cos}=Math;
function resize(){
  const image=$('img',ridge);
  if(!ctx||!image.naturalWidth)return;
  const w=Math.min(1280,Math.round(canvas.clientWidth*devicePixelRatio));
  if(!w)return;
  canvas.width=mask.width=w;
  canvas.height=mask.height=Math.round(w*9/16);
  ctx.setTransform(w/768,0,0,canvas.height/432,0,0);
  const m=mask.getContext('2d');
  m.drawImage(image,0,0,w,mask.height);
  try{
    const pixels=m.getImageData(0,0,w,mask.height),d=pixels.data;
    for(let i=0;i<d.length;i+=4)d[i+3]=Math.max(0,2*Math.max(d[i],d[i+1],d[i+2])-16);
    m.putImageData(pixels,0,0);
  }catch{m.fillStyle="#fff";m.fillRect(0,0,w,mask.height)}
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
  const style=effect.value;
  if (style==='Still') return;
  ctx.save();
  ctx.globalCompositeOperation='lighter';
  if (style==='Reflex' && theme==='Pacific') {
    for(let i=0;i<45;i++){
      const x=268+176*sin(.22*t+i*.013)+140*sin(i*77.1+t*.15);
      glow(x,279+i*2.7+1.6*sin(i+.9*t),68+29*cos(i*22),1.6+i*.05,'#fff2dc',.11+.08*sin(t*1.6+i*.94));
    }
    ctx.globalCompositeOperation='destination-in';
    ctx.drawImage(mask,0,0,768,432);
  } else if (style==='Reflex') {
    const x=382+310*sin(.31*t+.15),y=403-.49*x;
    glow(x,y,209,196,palettes[theme][1],.72);
    glow(x,y,38,254,'#ffffff',.72,-.45);
    glow(590+156*cos(t*.44),256,65,278,'#ffffff',.55,.55);
    glow(494+101*sin(.36*t),184,176,81,palettes[theme][1],.4,-.75);
    ctx.globalCompositeOperation='destination-in';
    ctx.drawImage(mask,0,0,768,432);
  } else if (style==='Aurora') {
    for (let j=0;j<3;j++) {
      const phase=.26*t+j*2.095;
      ctx.strokeStyle=j===1?'#ffffff':palettes[theme][1];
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
      const r=1+z*1.6,color=i%3?palettes[theme][1]:'#ffffff';
      glow(x,y,6*r,6*r,color,.19*a);
      glow(x,y,r,r,color,a);
    }
  }
  ctx.restore();
}
// Project the same three strokes and timing as the rotating session mark.
const logo=$('.emblem');
const strokes=[[12,0,-4,0,30,16,0,24,0,9,30],[30,.36,4,20,8,24,0,40,30,31,30],[18,.18,0,13,30,20,17,24,24,21,30]];
const faces=[[0,1,2,3],[7,6,5,4],[4,5,1,0],[5,6,2,1],[6,7,3,2],[7,4,0,3]];
let resting=false;
function rotate(seconds){
  const phase=(seconds+.12)%5.2-.52;
  const still=phase<0||phase>2.21;
  if(still&&resting)return;
  resting=still;
  const paths=[];
  for(const [pivot,delay,spread,...points] of strokes){
    const t=still?0:Math.min(1,Math.max(0,(phase-delay)/1.85));
    const a=t*t*t*(10+t*(-15+6*t))*Math.PI;
    const verts=Array.from({length:8},(_,i)=>{
      const x=points[i%4*2]-pivot,z=i<4?1.12:-1.12;
      const depth=-x*sin(2*a)+z*cos(2*a),scale=125/(125-depth);
      return [20+(x*cos(2*a)+z*sin(2*a)+pivot-20+sin(a)*spread)*scale,15+(points[i%4*2+1]-15)*scale,depth];
    });
    faces.forEach((face,i)=>{
      const v=face.map(k=>verts[k]),[p,q,r]=v;
      if((q[0]-p[0])*(r[1]-q[1])<=(q[1]-p[1])*(r[0]-q[0]))return;
      const l=i<2?255-57*sin(2*a)**2:[0,0,160,197,144,177][i];
      const node=document.createElementNS('http://www.w3.org/2000/svg','polygon');
      node.setAttribute('points',v.map(([x,y])=>x+','+y).join(' '));
      node.setAttribute('fill','rgb('+l+','+Math.min(l+5,255)+','+Math.min(l+13,255)+')');
      paths.push([v.reduce((sum,p)=>sum+p[2],0),node]);
    });
  }
  logo.replaceChildren(...paths.sort((a,b)=>a[0]-b[0]).map(p=>p[1]));
}
function loop(now){
  if(!last||now-last>=15){
    if(last)time+=Math.min(.065,(now-last)/1000);
    last=now;
    if(ctx)draw(time);
    if(!clean && launch.hidden && panel.hidden)rotate(time+2.3);
  }
  frame=requestAnimationFrame(loop);
}
function sync(){
  canvas.classList.toggle('aurora',effect.value==='Aurora');
  cancelAnimationFrame(frame);
  last=0;
  if(ctx)draw(time);
  if(effect.value==='Still'){rotate(0);return}
  if(visible&&!document.hidden&&!dialog.open)frame=requestAnimationFrame(loop);
}
function preference(){if(!motion.matches)effect.value='Still';sync()}
effect.onchange=sync;
motion.addEventListener('change',preference);
document.addEventListener('visibilitychange',sync);
new MutationObserver(sync).observe(dialog,{attributes:true,attributeFilter:['open']});
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(hero);
$('img',ridge).addEventListener('load',resize);
window.addEventListener('resize',resize);
resize();
preference();
let videoId=new URL($('#watch').href).pathname.slice(1);
all('.watch').forEach(button=>button.onclick=e=>{
  e.preventDefault();
  // A local file cannot provide the HTTP referrer required by YouTube (error 153).
  if(location.protocol==='file:'){
    $('#watch').click();
    return;
  }
  const player=$('#guide-video');
  if(player.hidden){
    player.src='https://www.youtube-nocookie.com/embed/'+videoId+'?autoplay=1&playsinline=1';
    $('.film').hidden=true;
    player.hidden=false;
  }
  player.scrollIntoView({block:'center'});
  player.focus({preventScroll:true});
});
async function installationVideo() {
  if(location.protocol==='file:')return;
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
  videoId=id;
  $('#watch').href='https://www.youtube.com/watch?v='+id;
}
installationVideo().catch(()=>console.warn('Using the bundled guide URL.'));
