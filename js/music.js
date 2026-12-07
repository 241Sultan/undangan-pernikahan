const Music=(function(){
  const START=(CONFIG.musicStart!=null?CONFIG.musicStart:30);
  const a=new Audio(CONFIG.music),btn=document.getElementById('musicBtn');
  a.preload='auto';a.volume=.6;
  btn.textContent='♪';
  const ui=on=>btn.classList.toggle('on',on);
  const seekStart=()=>{a.currentTime=(a.duration&&a.duration>START+1)?START:0};
  let ready=false;
  a.addEventListener('loadedmetadata',()=>{if(!ready){ready=true;seekStart()}});
  a.addEventListener('ended',()=>{seekStart();a.play().catch(()=>ui(false))});
  a.addEventListener('error',()=>{ui(false);toast('File musik belum ada di assets/music/')});
  function play(){a.play().then(()=>ui(true)).catch(()=>{ui(false);toast('Ketuk tombol musik untuk memutar')})}
  btn.addEventListener('click',()=>a.paused?play():(a.pause(),ui(false)));
  document.getElementById('openBtn').addEventListener('click',play);   // musik otomatis menyala saat Buka Undangan diklik
  return{play};
})();