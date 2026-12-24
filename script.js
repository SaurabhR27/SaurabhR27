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
