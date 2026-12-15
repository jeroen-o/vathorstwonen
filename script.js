const nav = document.getElementById('nav');
const onScroll = () => {
  if(window.scrollY > 30) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');
};
window.addEventListener('scroll', onScroll, { passive:true });
onScroll();

const toggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
toggle.setAttribute('aria-expanded', 'false');
toggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { navLinks.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }));

document.getElementById('year').textContent = new Date().getFullYear();
