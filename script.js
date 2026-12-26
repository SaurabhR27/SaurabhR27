/* Mobile navigation: native checkbox control with auto-close on scroll. */
(() => {
 const check = document.getElementById('mobile-nav-check');
 const links = document.querySelector('.nav-links');
 if (!check || !links) return;

 const closeMenu = () => {
   if (check.checked) check.checked = false;
 };

 links.addEventListener('click', event => {
   if (event.target.closest('a')) closeMenu();
 });

 window.addEventListener('scroll', closeMenu, { passive: true });
 window.addEventListener('touchmove', closeMenu, { passive: true });
 window.addEventListener('resize', () => {
   if (window.innerWidth > 760) closeMenu();
 }, { passive: true });

 document.addEventListener('keydown', event => {
   if (event.key === 'Escape') closeMenu();
 });
})();
