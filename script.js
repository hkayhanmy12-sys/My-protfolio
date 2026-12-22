const fileIds=[
'1YYF8BagZabMZ-XH9i35LTylZIHNPFXJ7',
'1TG6VolskuE95MsI-6jq0o6nhMBjMR4El',
'1Dmw_91T7Bl9q9zSR5QhNC8UfpfVdeR6d',
'15vfrhZ3diJcBYvzkK86hUETUDmrsej7l',
'1D1qPD6xDlE_jvG4FczBM31-hnPONnyxJ',
'1AGN40Fi0ozRRdaW7K970kBWdAjAi4TbZ',
'1hRLSU94toBbpOAw6AwUNaDtnSyWPuaKo',
'1RxPbphtNsNFX5vlgqC0BTmn1uCctaXsp'
];
const projects=document.querySelector('#projects');
fileIds.forEach((id,i)=>{const n=String(i+1).padStart(2,'0');const url=`https://drive.google.com/file/d/${id}/view`;const card=document.createElement('article');card.className='project';card.innerHTML=`<a href="${url}" target="_blank" rel="noopener"><div class="thumb"><img src="https://drive.google.com/thumbnail?id=${id}&sz=w800" alt="" loading="lazy" onerror="this.remove()"><span class="play">▶</span><small>PROJECT / ${n}</small></div></a><div class="project-info"><b>Creative Project ${n}</b><span>FEATURED WORK</span><a href="${url}" target="_blank" rel="noopener">Watch project</a></div>`;projects.appendChild(card)});
document.querySelector('.menu').addEventListener('click',()=>document.querySelector('nav').classList.toggle('open'));
document.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>document.querySelector('nav').classList.remove('open')));
document.querySelector('#year').textContent=new Date().getFullYear();

const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
// 3D ring: cards fly in, then spin; drag to control
const ring=document.querySelector('#ring'),step=360/fileIds.length;
fileIds.forEach((id,i)=>{const a=document.createElement('a');a.href=`https://drive.google.com/file/d/${id}/view`;a.target='_blank';a.rel='noopener';a.draggable=false;a.style.setProperty('--a',i*step+'deg');a.style.setProperty('--d',i*.12+'s');a.innerHTML=`<div><img src="https://drive.google.com/thumbnail?id=${id}&sz=w600" alt="" draggable="false" onerror="this.remove()"><b>${String(i+1).padStart(2,'0')}</b><span>&#9654; WATCH</span></div>`;ring.appendChild(a)});
let angle=0,speed=calm?0:.12,down=false,last=0,moved=0;
const stage=ring.parentElement;
stage.addEventListener('pointerdown',e=>{down=true;last=e.clientX;moved=0});
addEventListener('pointermove',e=>{if(!down)return;const dx=e.clientX-last;last=e.clientX;moved+=Math.abs(dx);angle+=dx*.3});
['pointerup','pointercancel'].forEach(t=>addEventListener(t,()=>down=false));
stage.addEventListener('click',e=>{if(moved>8)e.preventDefault()},true);
let hover=false;stage.addEventListener('mouseenter',()=>hover=matchMedia('(hover:hover)').matches);stage.addEventListener('mouseleave',()=>hover=false);
(function spin(){if(!down&&!hover)angle+=speed;ring.style.transform=`translateZ(calc(var(--r) * -1)) rotateY(${angle}deg)`;requestAnimationFrame(spin)})();
// cinematic scroll entrance
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.project,.heading,.card,.cta,.portrait,.about>div').forEach((el,i)=>{el.classList.add('reveal');el.style.setProperty('--d',(i%4)*.14+'s');io.observe(el)});
// tilt + light following the cursor
if(!calm&&matchMedia('(hover:hover)').matches)document.querySelectorAll('.project').forEach(c=>{const t=c.querySelector('.thumb');c.addEventListener('mousemove',e=>{const r=t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;t.style.transform=`rotateY(${(x-.5)*22}deg) rotateX(${(.5-y)*18}deg) scale(1.04)`;t.style.setProperty('--x',x*100+'%');t.style.setProperty('--y',y*100+'%')});c.addEventListener('mouseleave',()=>t.style.transform='')});

// highlight the current section in the navbar
const links=[...document.querySelectorAll('header nav a:not(.nav-cta), .dock a[href^="#"]')];
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('main section[id]').forEach(s=>spy.observe(s));

// motion: intro screen, scroll progress, spotlight, magnetic buttons
if(!calm){
const bar=document.createElement('div');bar.className='progress';document.body.append(bar);
const progress=()=>bar.style.transform=`scaleX(${scrollY/(document.documentElement.scrollHeight-innerHeight)||0})`;
addEventListener('scroll',progress,{passive:true});progress();
document.querySelectorAll('.card,.cta').forEach(el=>el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.setProperty('--mx',e.clientX-r.left+'px');el.style.setProperty('--my',e.clientY-r.top+'px')}));
if(matchMedia('(hover:hover)').matches)document.querySelectorAll('.button').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.translate=`${(e.clientX-r.left-r.width/2)*.2}px ${(e.clientY-r.top-r.height/2)*.3}px`});b.addEventListener('pointerleave',()=>b.style.translate='')});
}
