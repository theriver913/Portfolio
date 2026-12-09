// Bold editorial interactions: scroll reveals, progress, magnetic cursor and smooth anchors.

/* Subtle custom cursor for desktop */
const cursorDot=document.querySelector('.cursor-dot');
const cursorRing=document.querySelector('.cursor-ring');
if(cursorDot&&cursorRing&&matchMedia('(hover:hover) and (pointer:fine)').matches){
  let cursorX=0,cursorY=0,ringX=0,ringY=0;
  addEventListener('mousemove',e=>{
    cursorX=e.clientX;cursorY=e.clientY;
    cursorDot.style.left=cursorX+'px';cursorDot.style.top=cursorY+'px';
  },{passive:true});
  const moveRing=()=>{
    ringX+=(cursorX-ringX)*.22;ringY+=(cursorY-ringY)*.22;
    cursorRing.style.left=ringX+'px';cursorRing.style.top=ringY+'px';
    requestAnimationFrame(moveRing);
  };
  requestAnimationFrame(moveRing);
  document.querySelectorAll('a,button,[role="button"]').forEach(el=>{
    el.addEventListener('mouseenter',()=>cursorRing.classList.add('is-hover'));
    el.addEventListener('mouseleave',()=>cursorRing.classList.remove('is-hover'));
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
