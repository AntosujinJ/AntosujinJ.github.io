/* year */
document.getElementById('year').textContent = new Date().getFullYear();

/* nav scroll + progress */
const nav = document.getElementById('nav');
const progress = document.getElementById('scrollProgress');
function onScroll(){
  const y = window.scrollY;
  nav.classList.toggle('scrolled', y > 40);
  const h = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
}
window.addEventListener('scroll', onScroll, {passive:true});
onScroll();

/* mobile menu */
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');
burger.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => navLinks.classList.remove('open')));

/* reveal on scroll */
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting){
      e.target.style.transitionDelay = (e.target.dataset.delay || 0) + 'ms';
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  });
}, {threshold:.12, rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('.skills-grid,.projects,.edu-grid,.timeline').forEach(group=>{
  [...group.children].forEach((c,i)=>{ if(c.classList.contains('reveal')) c.dataset.delay = i*90; });
});
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* hero parallax — figure & name drift on scroll + mouse */
const fig = document.querySelector('.hero-figure');
const big = document.querySelector('.bigname');
let mx = 0, my = 0;
window.addEventListener('mousemove', e=>{
  mx = (e.clientX / innerWidth - .5);
  my = (e.clientY / innerHeight - .5);
});
function tick(){
  const sy = window.scrollY;
  if (fig) fig.style.transform = `translate(${mx*14}px, ${sy*0.12 + my*8}px)`;
  if (big) big.style.transform = `translateX(calc(-50% + ${mx*-26}px)) translateY(${sy*0.22}px)`;
  requestAnimationFrame(tick);
}
tick();
