const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const lowEnd = (navigator.hardwareConcurrency || 4) < 4 || (navigator.deviceMemory || 4) < 4 || (navigator.connection && navigator.connection.saveData);
const desktop = matchMedia('(min-width: 761px) and (hover: hover)').matches;
const idle = f => ('requestIdleCallback' in window) ? requestIdleCallback(f, {timeout: 2500}) : setTimeout(f, 800);
const load = src => new Promise(ok => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = ok; document.head.appendChild(s); });

/* 1. Lottie sun: light build, loaded after the page is ready */
const tr = () => ({ty:'tr',p:{a:0,k:[0,0]},a:{a:0,k:[0,0]},s:{a:0,k:[100,100]},r:{a:0,k:0},o:{a:0,k:100}});
const ks = (r,s) => ({o:{a:0,k:100},r,p:{a:0,k:[50,50,0]},a:{a:0,k:[0,0,0]},s});
const ease = {i:{x:[.5],y:[1]},o:{x:[.5],y:[0]}};
const sun = {v:'5.7.0',fr:30,ip:0,op:120,w:100,h:100,ddd:0,layers:[
  {ddd:0,ind:1,ty:4,nm:'rays',sr:1,ip:0,op:120,st:0,
   ks:ks({a:1,k:[{t:0,s:[0],i:{x:[1],y:[1]},o:{x:[0],y:[0]}},{t:120,s:[360]}]},{a:0,k:[100,100,100]}),
   shapes:[{ty:'gr',it:[{ty:'sr',sy:1,pt:{a:0,k:10},p:{a:0,k:[0,0]},r:{a:0,k:0},or:{a:0,k:48},os:{a:0,k:0},ir:{a:0,k:34},is:{a:0,k:0}},
     {ty:'fl',c:{a:0,k:[.9,.55,.1,1]},o:{a:0,k:100}},tr()]}]},
  {ddd:0,ind:2,ty:4,nm:'core',sr:1,ip:0,op:120,st:0,
   ks:ks({a:0,k:0},{a:1,k:[{t:0,s:[100,100,100],...ease},{t:60,s:[112,112,100],...ease},{t:120,s:[100,100,100]}]}),
   shapes:[{ty:'gr',it:[{ty:'el',p:{a:0,k:[0,0]},s:{a:0,k:[48,48]}},{ty:'fl',c:{a:0,k:[1,.77,.24,1]},o:{a:0,k:100}},tr()]}]}]};
window.addEventListener('load', () => idle(() => load('https://cdnjs.cloudflare.com/ajax/libs/lottie-web/5.12.2/lottie_light.min.js').then(() => {
  document.querySelectorAll('[data-lottie]').forEach(el => { try { lottie.loadAnimation({container:el,renderer:'svg',loop:true,autoplay:!reduce,animationData:sun}); } catch (e) {} });
})));

/* 2. Vanta fog: loaded only on capable desktops (phones get the plain gradient) */
if (desktop && !reduce && !lowEnd) window.addEventListener('load', () => idle(async () => {
  await load('https://cdnjs.cloudflare.com/ajax/libs/three.js/r134/three.min.js');
  await load('https://cdnjs.cloudflare.com/ajax/libs/vanta/0.5.24/vanta.fog.min.js');
  try { VANTA.FOG({el:'#vanta',mouseControls:false,touchControls:false,highlightColor:0xffd36b,midtoneColor:0xffeaa8,lowlightColor:0xfff3d6,baseColor:0xfff3d6,blurFactor:.7,speed:.8,zoom:.9}); } catch (e) {}
}));

/* 3. Mobile menu */
const nav = document.getElementById('nav'), burger = document.getElementById('burger');
const setNav = o => { nav.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); };
burger.addEventListener('click', () => setNav(!nav.classList.contains('open')));
nav.querySelectorAll('nav a, .pill').forEach(a => a.addEventListener('click', () => setNav(false)));

/* 4. Category tiles scroll to the matching card */
document.querySelectorAll('.tile').forEach(t => t.addEventListener('click', () => {
  document.querySelectorAll('.tile').forEach(b => b.classList.toggle('on', b === t));
  const c = document.getElementById(t.dataset.go);
  c.scrollIntoView({behavior: reduce ? 'auto' : 'smooth', block:'center'});
  c.classList.remove('pulse'); void c.offsetWidth; c.classList.add('pulse');
}));

/* 5. Spinning bowls only run while on screen (saves battery and avoids lag) */
const spinIO = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('off', !e.isIntersecting)), {rootMargin:'80px'});
document.querySelectorAll('.spin').forEach(el => { el.classList.add('off'); spinIO.observe(el); });

/* 6. Soft parallax: desktop only, only for elements near the screen */
if (desktop && !reduce) {
  const els = [...document.querySelectorAll('[data-s]')]; let tick = 0;
  addEventListener('scroll', () => { if (tick) return; tick = requestAnimationFrame(() => { tick = 0;
    els.forEach(el => { const r = el.getBoundingClientRect(); if (r.bottom < -200 || r.top > innerHeight + 200) return;
      el.style.translate = '0 ' + ((r.top + r.height/2 - innerHeight/2) * el.dataset.s) + 'px'; });
  }); }, {passive:true});
}

/* 7. Placeholder pages for social buttons (#instagram, #tiktok, #grabfood, #gofood) */
const NAMES = {instagram:'Instagram', tiktok:'TikTok', grabfood:'GrabFood', gofood:'GoFood'};
const pg = document.getElementById('pg');
function route() {
  const h = location.hash.slice(1);
  if (NAMES[h]) { document.getElementById('pgt').textContent = 'Soleil Salade on ' + NAMES[h]; pg.classList.add('on'); }
  else pg.classList.remove('on');
}
addEventListener('hashchange', route); route();
