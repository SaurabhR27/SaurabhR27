const toggle = document.querySelector('.menu-toggle');
const links = document.querySelector('.nav-links');
if (toggle && links) {
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? '✕' : '☰';
  });
  links.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.textContent = '☰';
  }));
}

/* Pointer-driven 3D tilt for hero artwork and project cards */
(() => {
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const fine=window.matchMedia('(pointer: fine)').matches;
 if(reduced||!fine)return;
 const attach=(el,max)=>{
  el.addEventListener('pointermove',e=>{
   const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
   const p=el.classList.contains('hero-art')?'perspective(1100px)':'perspective(1000px)';
   el.style.transform=`${p} rotateX(${-y*max}deg) rotateY(${x*max}deg) translateZ(12px)`;
  });
  el.addEventListener('pointerleave',()=>{el.style.transform='';});
 };
 document.querySelectorAll('.hero-art').forEach(el=>attach(el,4));
 document.querySelectorAll('.project').forEach(el=>attach(el,3));
})();

/* Mouse-follow highlight and smooth 3D card movement */
(() => {
 const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const pointer=window.matchMedia('(pointer:fine)').matches;
 if(reduce||!pointer)return;
 const cards=document.querySelectorAll('.project,.tool,.data-card,.chart-card,.stat-strip,.hero-art');
 cards.forEach(card=>{
  card.addEventListener('pointermove',e=>{
   const r=card.getBoundingClientRect();
   const x=(e.clientX-r.left)/r.width, y=(e.clientY-r.top)/r.height;
   card.style.setProperty('--mx',(x*100)+'%');
   card.style.setProperty('--my',(y*100)+'%');
   const tilt=card.classList.contains('hero-art')?4:card.classList.contains('project')?5:3;
   const rx=(.5-y)*tilt, ry=(x-.5)*tilt;
   card.style.transform='perspective(1100px) rotateX('+rx+'deg) rotateY('+ry+'deg) translateY(-5px) translateZ(10px)';
  });
  card.addEventListener('pointerleave',()=>{
   card.style.transform='';
   card.style.removeProperty('--mx');card.style.removeProperty('--my');
  });
 });
})();


/* Scroll-triggered entrance transitions (respects reduced-motion preferences) */
(() => {
 const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const targets=document.querySelectorAll(
  '.section-kicker,.section-heading,.about-grid,.stat-strip,.tool-grid,.skill-cloud,.databricks-badges,.credential-grid,.project-grid,.contact-inner'
 );
 if(reduce||!('IntersectionObserver' in window)){
  targets.forEach(el=>el.classList.add('is-visible'));
  return;
 }
 targets.forEach(el=>el.classList.add('reveal-on-scroll'));
 const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
   if(entry.isIntersecting){
    entry.target.classList.add('is-visible');
    observer.unobserve(entry.target);
   }
  });
 },{threshold:.12,rootMargin:'0px 0px -35px 0px'});
 targets.forEach(el=>observer.observe(el));
})();
