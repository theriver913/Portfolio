// Bold editorial interactions: scroll reveals, progress, magnetic cursor and smooth anchors.

/* Custom cursor — pointer event driven, no animation loop */
const cursorDot=document.querySelector('.cursor-dot');
const cursorRing=document.querySelector('.cursor-ring');
if(cursorDot&&cursorRing){
  document.addEventListener('pointermove',event=>{
    const x=event.clientX+'px',y=event.clientY+'px';
    cursorDot.style.left=x;cursorDot.style.top=y;
    cursorRing.style.left=x;cursorRing.style.top=y;
  },{passive:true});
  document.querySelectorAll('a,button,[role="button"]').forEach(el=>{
    el.addEventListener('pointerenter',()=>cursorRing.classList.add('is-hover'));
    el.addEventListener('pointerleave',()=>cursorRing.classList.remove('is-hover'));
  });
}

const progress=document.querySelector('.reading-progress');
const updateProgress=()=>{const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+'%';};
addEventListener('scroll',updateProgress,{passive:true});updateProgress();

const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target);}}),{threshold:.12,rootMargin:'0px 0px -35px 0px'});
document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));

document.querySelectorAll('a[href^="#"]').forEach(link=>link.addEventListener('click',event=>{
  const target=document.querySelector(link.getAttribute('href'));
  if(target){event.preventDefault();target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}
}));

document.querySelectorAll('.magnetic').forEach(el=>{el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect();const dx=(e.clientX-r.left-r.width/2)*.12,dy=(e.clientY-r.top-r.height/2)*.12;el.style.transform=`translate(${dx}px,${dy}px)`;});el.addEventListener('mouseleave',()=>el.style.transform='');});
