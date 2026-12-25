'use strict';
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const icon=name=>`<svg aria-hidden="true" class="icon"><use href="#${name}"/></svg>`;
const modal=$('#dialog'), sheet=$('#sheet'), query=$('#query'), country=$('#country'), month=$('#month'), order=$('#order');
const dateText=(date,format={day:'numeric',month:'short',year:'numeric'})=>new Date(date+'T12:00:00').toLocaleDateString('id-ID',format);
const money=n=>'Rp'+n.toLocaleString('id-ID');
const lookup=id=>shows.find(s=>s.id===id);
const levels=[['Tribun',750000],['Festival',1250000],['VIP',2100000]];
const normalize=s=>s.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().replace(/[^\p{L}\d]/gu,'');
let limit=8, cart, toastTimer, ephemeral=false;
function read(key){
  try{const items=JSON.parse(localStorage.getItem('concerta:'+key));return Array.isArray(items)?items:[]}
  catch{return []}
}
function save(key,value){
  try{localStorage.setItem('concerta:'+key,JSON.stringify(value))}
  catch{ephemeral=true}
}
let collected=read('collection').length>0;
let favorites=new Set(read('favorites').filter(lookup));
let passes=read('passes').filter(p=>p && lookup(p.id) && Number.isInteger(p.level) && levels[p.level] && [1,2,3,4].includes(p.qty));
function announce(message){
  const toast=$('#toast');
  toast.textContent=message;
  toast.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>toast.classList.remove('on'),2400);
}

const nav=$('#mainNav'),menu=$('#menuBtn');
function openNav(open){
  nav.classList.toggle('openNav',open);
  menu.setAttribute('aria-expanded',open);
  menu.innerHTML=icon(open?'close':'menu');
}
menu.onclick=()=>openNav(!nav.classList.contains('openNav'));
document.addEventListener('keydown',e=>{if(e.key==='Escape' && nav.classList.contains('openNav')){openNav(false);menu.focus()}});
const concerts=$('#konser'),culture=$('#budaya');
let section='',ticking=false;
function scrollUpdate(){
  ticking=false;
  const y=scrollY+innerHeight*.35;
  const current=y>=culture.offsetTop || scrollY+innerHeight>=document.documentElement.scrollHeight-3?'budaya':y>=$('#xdinary').offsetTop?'xdinary':y>=concerts.offsetTop?'konser':'beranda';
  if(section!==current){
    section=current;
    $$('nav a').forEach(a=>a.hash==='#'+current?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  }
}
window.addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(scrollUpdate)}},{passive:true});
const unique=key=>[...new Set(shows.map(s=>s[key]))].sort();
unique('country').forEach(c=>country.add(new Option(c,c)));
[...new Set(unique('date').map(d=>d.slice(0,7)))].forEach(m=>month.add(new Option(dateText(m+'-01',{month:'long',year:'numeric'}),m)));
const slides=[lookup("ae2027-01-16"),lookup("ty2027-01-15"),lookup("bt2027-02-20"),
 {artist:'Xdinary Heroes',tour:'Break the Brake',venue:'The Kasablanka Hall',city:'Jakarta',date:'2024-03-02'}];
let selected=0;
$('#dots').innerHTML=slides.map((s,i)=>`<button data-action="slide" data-index="${i}" aria-label="Sorotan ${s.artist}"></button>`).join('');
function feature(i){
  selected=(i+slides.length)%slides.length;
  const s=slides[selected];
  $$('.backdrop img').forEach((x,n)=>x.classList.toggle('shown',n===selected));
  $$('#dots button').forEach((x,n)=>x.setAttribute('aria-pressed',n===selected));
  $('#headline').innerHTML=`<div class="featureText">
    <h1 class="${s.id?'':'long'}">${s.artist}</h1>
    <p class="tour">${s.tour}</p>
    <div class="facts"><span>${icon('calendar')}${dateText(s.date,{day:'numeric',month:'long',year:'numeric'})}</span>
    <span>${icon('pin')}${s.venue}, ${s.city}</span></div>
    <div class="actions">${s.id?`${action('detail',icon('ticket')+'Lihat tiket','hot',s.id)}${heart(s)}`:'<a class="btn hot" href="#xdinary">Buka arsip konser</a>'}</div>
    </div>`;
}
let startX=0,startY=0;
$('.hero').addEventListener('touchstart',e=>{
  startX=e.touches[0].clientX;startY=e.touches[0].clientY;
},{passive:true});
$('.hero').addEventListener('touchend',e=>{
  const x=e.changedTouches[0].clientX-startX,y=e.changedTouches[0].clientY-startY;
  if(Math.abs(x)>55&&Math.abs(x)>Math.abs(y)*1.8) feature(selected+(x<0?1:-1));
},{passive:true});
function creditItem([name,creator,url,license,code]){
  return `<p class="credit"><a target="_blank" rel="noopener" href="${url}">${name} · ${creator}</a> · <a target="_blank" rel="noopener" href="${license}">${code}</a></p>`;
}
function creditPage(){
  show(title('Kredit foto')+'<p>Foto arsip dari Wikimedia Commons. Ukuran dan format disesuaikan untuk web. Tampilan dapat terpotong mengikuti layar. Setiap foto mengikuti lisensi di samping kreditnya.</p>'+credits.map(creditItem).join(''),'credits');
}
function photo(s){
  const names=s.photo==='kai'?['kai','sehun']:[s.photo];
  return `<span class="photo pic-${s.photo}">${names.map(name=>`<img src="${photos[name]}" alt="" loading="lazy">`).join('')}</span>`;
}
const favLabel=s=>`${favorites.has(s.id)?'Hapus dari':'Tambahkan ke'} favorit, ${s.artist} ${s.city} ${dateText(s.date)}`;
const heart=s=>`<button class="round save" data-action="save" data-id="${s.id}" aria-pressed="${favorites.has(s.id)}" aria-label="${favLabel(s)}">${icon('heart')}</button>`;
function card(s,i){
  return `<article class="show" style="--delay:${(i%4)*45}ms">
    <button class="open" data-action="detail" data-id="${s.id}">
      ${photo(s)}<time class="date" datetime="${s.date}">${dateText(s.date)}</time>
      <span class="artist">${s.artist}</span>
      <span class="location">${icon('pin')}${s.city}${s.city!==s.country?', '+s.country:''}</span>
    </button>${heart(s)}</article>`;
}
function render(append=false){
  const q=normalize(query.value);
  const terms=query.value.trim().split(/\s+/).map(normalize);
  const filtered=shows.filter(s=>(!country.value||country.value===s.country)&&s.date.startsWith(month.value)&&
    terms.every(term=>normalize([s.artist,s.city,s.country,s.tour,s.venue].join(' ')).includes(term)));
  if(order.value==='date')filtered.sort((a,b)=>a.date.localeCompare(b.date));
  if(order.value==='name')filtered.sort((a,b)=>a.artist.localeCompare(b.artist)||a.date.localeCompare(b.date));
  const total=filtered.length;
  const archiveMatch=q.length>=2&&['xdinaryheroes','xdh','breakthebrake','villains'].some(alias=>alias.includes(q));
  $('.archiveHit').hidden=!archiveMatch;
  $('#count').textContent=`${total} konser${!q&&!country.value&&!month.value?' di '+unique('country').length+' negara/wilayah':''}`;
  $('#reset').hidden=!(query.value || country.value || month.value);
  const grid=$('#results');
  if(!append){limit=8;grid.innerHTML=''}
  const start=grid.children.length;
  grid.insertAdjacentHTML('beforeend',filtered.slice(start,limit).map(card).join(''));
  if(archiveMatch&&!total)$('#count').textContent='1 arsip · Belum ada jadwal baru di katalog';
  if(!total&&!archiveMatch)grid.innerHTML='<div class="empty"><p>Belum ada konser yang cocok. Coba kota atau bulan lain.</p><button class="btn" data-action="clear">Lihat semua konser</button></div>';
  $('#more').hidden=limit>=total;
  if(append)grid.children[start]?.querySelector('button')?.focus({preventScroll:true});
}
function reset(){
  country.value=month.value=query.value='';
  order.value='pick';
  render();
}
[query,month,country,order].forEach(el=>el.addEventListener('input',()=>render()));
$('#reset').onclick=reset;
$('#more').onclick=()=>{limit+=8;render(true)};
function updateFavorites(){
  $('#favCount').textContent=favorites.size;
  $('#favCount').hidden=!favorites.size;
  $$('.save').forEach(b=>{
    const s=lookup(b.dataset.id);
    b.setAttribute('aria-pressed',favorites.has(s.id));
    b.setAttribute('aria-label',favLabel(s));
  });
}
function show(content,view){
  sheet.innerHTML=content;
  sheet.dataset.view=view;
  if(!modal.open)modal.showModal();
  modal.scrollTop=0;
  $('#dialogTitle').focus({preventScroll:true});
}
const title=t=>`<h2 id="dialogTitle" tabindex="-1">${t}</h2>`;
const action=(a,label,css='',id='')=>`<button type="button" class="btn ${css}" data-action="${a}" data-id="${id}">${label}</button>`;
const external=(link,label)=>`<a class="btn black" target="_blank" rel="noopener noreferrer" href="${link}">${label}</a>`;
function detail(s){
  const provider=s.link.includes('weverse')?'Weverse':s.link.includes('ticketmaster')?'Ticketmaster':'Live Nation';
  show(`${photo(s)}<div class="row">${title(s.artist)}${heart(s)}</div>
    <h3>${s.tour}</h3>
    <div class="location">${icon('calendar')}${dateText(s.date,{dateStyle:'full'})}${s.time?' · '+s.time+' waktu setempat':''}</div>
    <div class="location">${icon('pin')}${s.venue} · ${s.city}, ${s.country}</div>
    <p class="sub">Cek jadwal, harga, dan ketersediaan terbaru lewat ${provider}. Cari tanggal dan kota di atas pada halaman resmi. Pembelian berlangsung di luar Concerta.</p>
    <div class="stack">${external(s.link,'Info tiket di '+provider)}${action('simulate',icon('ticket')+'Simulasi pesan tiket','',s.id)}</div>
    <p class="sub">Jadwal diperiksa 25 Desember 2026. Foto arsip.</p>
    ${credits.filter(c=>c[5]===s.photo||(s.photo==='kai'&&c[5]==='sehun')).map(creditItem).join('')}`,'detail');
}
function saved(){
  const list=[...favorites].reverse().map(lookup);
  show(title('Konser favorit')+(list.length?`<div>${list.map(s=>`<div class="row"><button class="mini" data-action="detail" data-id="${s.id}">${photo(s)}<span><b>${s.artist} · ${s.city}</b>${dateText(s.date)}</span></button>${heart(s)}</div>`).join('')}</div>`:
    `<p>Tekan ikon hati di kartu konser untuk menyimpan jadwal di sini.</p>`)+`<div class="stack">${action('browse','Cari konser','hot')}</div>`,'favorites');
}
function choose(){
  const {s,qty,level}=cart;
  show(`<span class="label">Simulasi</span>${title('Pilih tiket')}
    <h3>${s.artist} · ${s.city}</h3><p>${dateText(s.date)} · ${s.venue}</p>
    <p class="sub">Kategori, harga, dan batas jumlah hanya contoh. Tidak ada kursi yang dipesan atau uang yang ditagih.</p>
    <fieldset><legend>Kategori tiket</legend>${levels.map(([name,price],i)=>`
    <label class="option"><input name="level" type="radio" value="${i}" ${i===level?'checked':''}>${name}<b>${money(price)}</b></label>`).join('')}</fieldset>
    <div class="row"><b>Jumlah tiket</b><div class="qty"><button class="round" data-action="minus" aria-label="Kurangi">−</button><output id="qty">${qty}</output><button class="round" data-action="plus" aria-label="Tambah">+</button></div></div>
    <div class="row total"><b>Total simulasi</b><strong id="total" aria-live="polite"></strong></div>
    <div class="stack">${action('review','Cek pesanan','hot')}${action('detail','Kembali ke konser','',s.id)}</div>`,'select');
  updateTotal();
}
function updateTotal(){
  $('#qty').textContent=cart.qty;
  $('[data-action="minus"]').disabled=cart.qty===1;
  $('[data-action="plus"]').disabled=cart.qty===4;
  $('#total').textContent=money(levels[cart.level][1]*cart.qty);
}
sheet.onchange=e=>{if(e.target.name==='level'){cart.level=Number(e.target.value);updateTotal()}};
function passMarkup({id,qty,level},index){
  const s=lookup(id);
  return `<div class="pass"><span class="label">Demo · Tidak berlaku untuk masuk</span>
    <b class="artist">${s.artist}</b><b>${s.tour}</b>
    <p>${dateText(s.date)} · ${s.city}<br>${s.venue}</p>
    <div class="row"><b>${qty} × ${levels[level][0]}</b><b>${money(qty*levels[level][1])}</b></div>
    ${index===undefined?'':`<div class="row"><button class="plain" data-action="detail" data-id="${s.id}">Info konser</button><button class="plain" data-action="remove" data-index="${index}">Hapus</button></div>`}</div>`;
}
function review(){
  show(title('Cek pesanan')+passMarkup({id:cart.s.id,...cart})+
    `<p>Ini latihan pemesanan. Tiket contoh hanya tersimpan di browser ini.</p><div class="stack">${action('confirm','Simpan tiket demo','hot')}${action('edit','Ubah pilihan')}</div>`,'review');
}
function memory(){
  show(title('Kartu kenangan')+
    '<div class="souvenir"><img src="assets/band.webp" alt="Xdinary Heroes"><div><b class="artist">Xdinary Heroes</b><p>Break the Brake<br>Jakarta · 2 Mar 2024</p><small>Koleksi penggemar · Bukan tiket</small></div></div>'+
    creditItem(credits[0])+
    '<div class="stack">'+action('collect',collected?'Hapus dari Tiketku':'Simpan di Tiketku','hot')+external('https://xdinaryheroes.jype.com/schedule','Jadwal resmi Xdinary Heroes')+'</div>','memory');
}
function wallet(added=false){
  show(title(added?'Tiket demo tersimpan':'Tiketku')+
    (collected?'<button class="archiveHit" data-action="memory"><img src="assets/band.webp" alt=""><span><b>Xdinary Heroes</b><br>Kartu kenangan Jakarta 2024</span></button>':'')+
    (passes.length?`<p>${ephemeral?'Penyimpanan browser tidak tersedia. Tiket hanya ada sampai halaman dimuat ulang.':'Tiket simulasi di browser ini. Untuk tiket asli, buka akun penyedia tempat kamu membeli.'}</p>`+passes.map(passMarkup).join(''):
    '<p>Belum ada tiket demo. Pilih konser, lalu coba simulasi pemesanan tanpa pembayaran.</p>')+
    `<div class="stack">${action('browse','Cari konser','black')}</div>`,'wallet');
}
const storyImages=['lights','bunsik','hanbok'];
const picture=i=>`<span class="photo culturePic"><img src="${photos[storyImages[i]]}" alt="" loading="lazy"></span>`;
$('#stories').innerHTML=stories.map((s,i)=>`<button class="story" data-action="read" data-index="${i}">${picture(i)}<small>${s.tag}</small><strong>${s.title}</strong></button>`).join('');
modal.addEventListener('click',e=>{
  const b=modal.getBoundingClientRect();
  if(e.target===modal&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom))modal.close();
});
document.addEventListener('click',e=>{
  if(!menu.contains(e.target))openNav(false);
  const b=e.target.closest('[data-action]');
  if(!b)return;
  const {action:a,id,index}=b.dataset;
  switch(a){
    case 'next':feature(selected+1);break;
    case 'prev':feature(selected-1);break;
    case 'slide':feature(Number(index));break;
    case 'credits':creditPage();break;
    case 'close':modal.close();break;
    case 'browse':modal.close();reset();concerts.scrollIntoView();break;
    case 'clear':reset();break;
    case 'favorites':saved();break;
    case 'save':{
      if(favorites.has(id))favorites.delete(id);else favorites.add(id);
      save('favorites',[...favorites]);updateFavorites();
      if(modal.open&&sheet.dataset.view==='favorites')saved();
      if(!modal.open)announce(ephemeral?'Perubahan hanya berlaku selama halaman ini dibuka':favorites.has(id)?'Disimpan ke favorit':'Dihapus dari favorit');
      break;
    }
    case 'detail':detail(lookup(id));break;
    case 'simulate':cart={s:lookup(id),qty:1,level:0};choose();break;
    case 'plus':case 'minus':cart.qty=Math.max(1,Math.min(4,cart.qty+(a==='plus'?1:-1)));updateTotal();break;
    case 'review':review();break;
    case 'edit':choose();break;
    case 'confirm':
      passes.unshift({id:cart.s.id,qty:cart.qty,level:cart.level});
      save('passes',passes);cart=null;wallet(true);break;
    case 'passes':wallet();break;
    case 'memory':memory();break;
    case 'collect':collected=!collected;save('collection',collected?['xdinary-heroes']:[]);wallet();break;
    case 'remove':
      show(title('Hapus tiket demo?')+passMarkup(passes[index])+`<div class="stack"><button class="btn black" data-action="delete" data-index="${index}">Ya, hapus</button>${action('passes','Batal')}</div>`,'remove');break;
    case 'delete':passes.splice(Number(index),1);save('passes',passes);wallet();break;
    case 'read':{
      const s=stories[index];
      show(picture(Number(index))+title(s.title)+s.text.map(t=>`<p>${t}</p>`).join('')+external(s.url,s.source)+creditItem(credits.find(c=>c[5]===storyImages[index])),'article');break;
    }
    case 'about':
      show(title('Tentang Concerta')+'<p>Concerta menyatukan pilihan jadwal konser K-pop dan cerita budaya Korea untuk penggemar Indonesia. Kami memilih jadwal dari Live Nation, Ticketmaster, dan Weverse per 25 Desember 2026.</p><p>Jadwal belum diperbarui otomatis. Selalu cek pengumuman terbaru di sumber masing-masing. Concerta tidak menjual tiket. Foto dokumentasi grup dan penampilan terdahulu dapat dilihat di Kredit foto.</p><p>Favorit, kartu kenangan, dan tiket demo disimpan di browser ini. Kamu dapat menghapusnya dari menu favorit dan Tiketku.</p>','about');break;
  }
});
feature(0);render();updateFavorites();scrollUpdate();
