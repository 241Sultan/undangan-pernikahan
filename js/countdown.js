(function(){
  const target=new Date(CONFIG.weddingDate).getTime(),$=id=>document.getElementById(id),p=n=>String(n).padStart(2,'0');
  function tick(){
    const d=target-Date.now();
    if(d<=0){$('cd').hidden=true;$('cdMsg').textContent=(Date.now()-target<864e5)?'Acara sedang berlangsung. Terima kasih atas doa Anda.':'Acara telah dilaksanakan. Terima kasih atas doa dan restu Anda.';clearInterval(t);return}
    $('cdD').textContent=Math.floor(d/864e5);$('cdH').textContent=p(Math.floor(d/36e5%24));
    $('cdM').textContent=p(Math.floor(d/6e4%60));$('cdS').textContent=p(Math.floor(d/1e3%60));
  }
  const t=setInterval(tick,1000);tick();
})();
