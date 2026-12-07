const Music=(function(){
  const a=new Audio(CONFIG.music),btn=document.getElementById('musicBtn');a.loop=true;a.volume=.6;
  const ui=on=>{btn.classList.toggle('on',on);btn.textContent=on?'♪':'✕'};
  function play(){a.play().then(()=>ui(true)).catch(()=>{ui(false);toast('File musik belum ada di assets/music/')})}
  btn.addEventListener('click',()=>a.paused?play():(a.pause(),ui(false)));
  return{play};
})();
