/* Lightweight navigation: remove pointer-follow and repeated 3D handlers. */
(() => {
 const toggle=document.querySelector('.menu-toggle');
 const links=document.querySelector('.nav-links');
 if(!toggle||!links)return;
 const closeMenu=()=>{
  links.classList.remove('open');
  toggle.setAttribute('aria-expanded','false');
  toggle.setAttribute('aria-label','Open navigation');
 };
 const openMenu=()=>{
  links.classList.add('open');
  toggle.setAttribute('aria-expanded','true');
  toggle.setAttribute('aria-label','Close navigation');
 };
 toggle.addEventListener('click',()=>{
  toggle.getAttribute('aria-expanded')==='true'?closeMenu():openMenu();
 });
 links.addEventListener('click',event=>{if(event.target.closest('a'))closeMenu();});
 document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu();});
 window.addEventListener('resize',()=>{if(window.innerWidth>760)closeMenu();},{passive:true});
})();
