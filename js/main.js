const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('show'),2500)}
const C = CONFIG, names = `${C.bride.name} & ${C.groom.name}`;
const corners = '<i class="corner tl"></i><i class="corner tr"></i><i class="corner bl"></i><i class="corner br"></i>';
const fallback = n => e => { e.target.onerror=null; e.target.src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800"><rect width="600" height="800" fill="#D8C2A5"/><text x="300" y="400" text-anchor="middle" font-size="28" fill="#60483D">${n}</text></svg>`) };

function render(){
  document.title = `The Wedding of ${names}`;
  const ini = C.initials.split('&').map(s=>s.trim());
  $('#mono').innerHTML = `<b>${esc(ini[0])}</b><i>&amp;</i><b>${esc(ini[1]||'')}</b>`;
  [['#coverImg',C.images.cover],['#heroImg',C.images.couple],['#closeImg',C.images.closing]].forEach(([s,u])=>{const i=$(s);i.onerror=fallback('Ganti foto');i.src=u});
  ['#coverNames','#heroNames','#closeNames'].forEach(s=>$(s).textContent=names);
  $('#heroDate').textContent = C.dateText;
  const g = new URLSearchParams(location.search); $('#guestName').textContent = g.get('to')||g.get('nama')||'Tamu Undangan';
  $('#ayatArab').textContent=C.ayat.arab; $('#ayatTerj').textContent=`“${C.ayat.terjemah}”`; $('#ayatSrc').textContent=C.ayat.sumber;
  $('#gName').textContent=C.groom.full; $('#gPar').textContent=C.groom.parents; $('#bName').textContent=C.bride.full; $('#bPar').textContent=C.bride.parents;
  $('#events').innerHTML = C.events.map(e=>`<article class="card rv">${corners}<h3>${esc(e.title)}</h3><p><b>${esc(e.date)}</b></p>${e.time?`<p>${esc(e.time)}</p>`:''}<p><b>${esc(e.place)}</b></p><p>${esc(e.address)}</p><a class="btn" target="_blank" rel="noopener" href="${esc(e.maps)}">Google Maps</a></article>`).join('');
  $('#story').innerHTML = C.story.map(s=>`<div class="tl-item rv"><b>${esc(s.year)}</b><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p>${s.photo?`<img src="${esc(s.photo)}" alt="${esc(s.title)}" loading="lazy">`:''}</div>`).join('');
  $('#gallery').innerHTML = C.images.gallery.map((u,i)=>`<figure class="rv" data-i="${i}"><img src="${esc(u)}" alt="Galeri ${i+1}" loading="lazy"></figure>`).join('');
  document.querySelectorAll('#gallery img').forEach(i=>i.onerror=fallback('Galeri'));
  $('#gifts').innerHTML = C.gifts.map((b,i)=>`<div class="atm rv"><span class="atm-bank">${esc(b.bank)}</span><div class="chip"></div>${b.logo?`<img class="atm-logo" src="${esc(b.logo)}" alt="${esc(b.bank)}" onerror="this.remove()">`:''}<button class="atm-no" data-copy="${i}" title="Ketuk untuk menyalin">${esc(b.number)}</button><p class="atm-name">${esc(b.name)}</p></div>`).join('');
  $('#giftAddr').innerHTML = `<h3>Kirim Hadiah</h3><p>${esc(C.giftAddress)}</p>`;
  $('#duaText').textContent = C.dua; $('#yr').textContent = new Date().getFullYear();
}

document.addEventListener('click', async e=>{
  const b=e.target.closest('[data-copy]'); if(!b) return;
  const n=C.gifts[b.dataset.copy].number;
  try{await navigator.clipboard.writeText(n)}catch{const t=document.createElement('textarea');t.value=n;document.body.appendChild(t);t.select();document.execCommand('copy');t.remove()}
  toast('Nomor rekening berhasil disalin ✓');
});

let cur=0; const lb=$('#lb');
function show(i){const l=C.images.gallery;cur=(i+l.length)%l.length;const im=$('#lbImg');im.onerror=fallback('Galeri');im.src=l[cur]}
document.addEventListener('click',e=>{const f=e.target.closest('#gallery figure');if(f){show(+f.dataset.i);lb.hidden=false}});
$('#lbX').onclick=()=>lb.hidden=true;$('#lbP').onclick=()=>show(cur-1);$('#lbN').onclick=()=>show(cur+1);
lb.addEventListener('click',e=>{if(e.target===lb)lb.hidden=true});
document.addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')lb.hidden=true;if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});

/* ===== UCAPAN / RSVP =====
   Jika CONFIG.supabase.url terisi -> ucapan tersimpan di database (tampil ke semua tamu, setelah disetujui admin).
   Jika kosong -> mode demo (localStorage, hanya di perangkat ini). */
const SB = CONFIG.supabase || {}, REMOTE = !!(SB.url && SB.key);
const SBH = {apikey: SB.key, 'Content-Type': 'application/json'};
const WishStore = REMOTE ? {
  async list(){const r=await fetch(`${SB.url}/rest/v1/wishes?select=name,msg,status,count&approved=eq.true&order=created_at.desc&limit=100`,{headers:SBH});if(!r.ok)throw new Error('load');return r.json()},
  async add(w){const r=await fetch(`${SB.url}/rest/v1/wishes`,{method:'POST',headers:{...SBH,Prefer:'return=minimal'},body:JSON.stringify({name:w.name,msg:w.msg,status:w.status,count:+w.count})});if(!r.ok)throw new Error('save')}
} : {
  key:'wishes-v1',
  async list(){try{return JSON.parse(localStorage.getItem(this.key))||[]}catch{return []}},
  async add(w){const l=await this.list();l.unshift(w);localStorage.setItem(this.key,JSON.stringify(l.slice(0,100)))}
};
const hasLink = t => /(https?:\/\/|www\.|\b[\w-]+\.(com|net|org|id|xyz|top|ru|cn|info|link|site|online|shop|app|me|co)\b)/i.test(t);
const hasBad = t => (CONFIG.blockedWords||[]).some(w => new RegExp('\\b'+w+'\\b','i').test(t));
const note = $('#rsvpForm small'); if(note) note.textContent = REMOTE ? 'Ucapan Anda akan langsung tampil di daftar.' : 'Mode demo: data hanya tersimpan di browser ini.';

async function renderWishes(){
  const box=$('#wishes'), top=box.scrollTop;
  try{
    const l=await WishStore.list();
    box.innerHTML = l.length ? l.map(w=>`<div class="wish"><b>${esc(w.name)}</b><em>${esc(w.status)} · ${esc(w.count)} orang</em><p>${esc(w.msg)}</p></div>`).join('') : '<p>Belum ada ucapan. Jadilah yang pertama.</p>';
    box.scrollTop=top;
  }catch{ box.innerHTML='<p>Ucapan belum dapat dimuat. Coba muat ulang halaman.</p>' }
}
$('#rsvpForm').addEventListener('submit',async e=>{
  e.preventDefault();
  const name=$('#fName').value.trim(),msg=$('#fMsg').value.trim(),err=$('#fErr'),btn=e.target.querySelector('button[type=submit]');
  if(name.length<2) return err.textContent='Nama minimal 2 huruf.';
  if(msg.length<3) return err.textContent='Tulis ucapan minimal 3 huruf.';
  if(hasLink(name+' '+msg)) return err.textContent='Ucapan tidak boleh berisi tautan.';
  if(hasBad(name+' '+msg)) return err.textContent='Ucapan mengandung kata yang tidak pantas.';
  if(Date.now()-(+localStorage.getItem('lastWish')||0)<30000) return err.textContent='Mohon tunggu sebentar sebelum mengirim lagi.';
  err.textContent='';btn.disabled=true;
  try{
    await WishStore.add({name,msg,status:$('#fStatus').value,count:$('#fCount').value,time:Date.now()});
    localStorage.setItem('lastWish',Date.now());
    e.target.reset();renderWishes();
    toast(REMOTE?'Terima kasih! Ucapan Anda sudah tampil ✓':'Konfirmasi tersimpan di perangkat ini ✓');
  }catch{err.textContent='Gagal mengirim. Coba lagi.'}
  btn.disabled=false;
});

$('#topBtn').onclick=()=>scrollTo({top:0,behavior:'smooth'});
addEventListener('scroll',()=>$('#topBtn').classList.toggle('show',scrollY>600),{passive:true});
render(); renderWishes();
setInterval(()=>{ if(!document.hidden) renderWishes() }, 30000);