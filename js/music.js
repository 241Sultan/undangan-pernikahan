const Music=(function(){
  const START=(CONFIG.musicStart!=null?CONFIG.musicStart:30);   // detik awal & awal pengulangan
  const a=new Audio(CONFIG.music),btn=document.getElementById('musicBtn');
  a.preload='auto';a.volume=.6;
  btn.textContent='♪';                                           // ikon tidak pernah berubah
  const ui=on=>btn.classList.toggle('on',on);
  const seekStart=()=>{a.currentTime=(a.duration&&a.duration>START+1)?START:0};
  let ready=false;
  a.addEventListener('loadedmetadata',()=>{if(!ready){ready=true;seekStart()}});
  a.addEventListener('ended',()=>{seekStart();a.play().catch(()=>ui(false))});   // ulang dari detik 30
  a.addEventListener('error',()=>{ui(false);toast('File musik belum ada di assets/music/')});
  function play(){a.play().then(()=>ui(true)).catch(()=>{ui(false);toast('Ketuk tombol musik untuk memutar')})}
  btn.addEventListener('click',()=>a.paused?play():(a.pause(),ui(false)));   // jeda lalu lanjut dari posisi terakhir
  return{play};
})();