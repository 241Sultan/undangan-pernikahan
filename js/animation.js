/* Scroll reveal, parallax halus, transisi buka undangan */
const io = new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
const observe = () => document.querySelectorAll('.rv:not(.in)').forEach(el=>io.observe(el));
const px = document.querySelectorAll('.px'); let tick=false;
addEventListener('scroll',()=>{ if(tick)return; tick=true; requestAnimationFrame(()=>{ px.forEach(el=>el.style.translate=`0 ${scrollY*.06}px`); tick=false }) },{passive:true});
function openInvitation(){
  document.getElementById('main').hidden=false; observe();
  const cv=document.getElementById('cover'); cv.classList.add('open');
  document.body.classList.remove('locked');
  document.getElementById('nav').hidden=false;
  document.getElementById('musicBtn').hidden=false;
  scrollTo(0,0);
  setTimeout(()=>cv.style.display='none',1400);
  if(window.Music) Music.play();
}
document.getElementById('openBtn').addEventListener('click',openInvitation);
