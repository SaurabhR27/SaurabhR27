/* Mobile menu: close immediately on page movement or interaction outside the menu. */
(() => {
 const check = document.getElementById('mobile-nav-check');
 const nav = document.querySelector('.nav');
 const links = document.querySelector('.nav-links');
 if (!check || !nav || !links) return;

 const closeMenu = () => {
   if (check.checked) {
     check.checked = false;
     check.dispatchEvent(new Event('change', { bubbles: true }));
   }
 };
 const isMenuControl = target =>
   target instanceof Element &&
   (target.closest('.menu-toggle') || target.closest('.nav-links'));

 // Capture scrolling from the document as well as the window, including nested scrollers.
 document.addEventListener('scroll', closeMenu, { capture: true, passive: true });
 window.addEventListener('scroll', closeMenu, { passive: true });
 document.addEventListener('wheel', closeMenu, { capture: true, passive: true });
 document.addEventListener('touchmove', closeMenu, { capture: true, passive: true });

 // Any tap/click outside the open navigation dismisses it.
 document.addEventListener('pointerdown', event => {
   if (check.checked && !isMenuControl(event.target)) closeMenu();
 }, true);
 document.addEventListener('touchstart', event => {
   if (check.checked && !isMenuControl(event.target)) closeMenu();
 }, { capture: true, passive: true });

 links.addEventListener('click', event => {
   if (event.target.closest('a')) closeMenu();
 });
 document.addEventListener('keydown', event => {
   if (event.key === 'Escape') closeMenu();
 });
 window.addEventListener('resize', () => {
   if (window.innerWidth > 760) closeMenu();
 }, { passive: true });
})();
