'use strict';
document.body.classList.add('library');
const levels=['Tất cả',...new Set(catalog.map(b=>b.level).sort()),'Đã đọc'];
$('main').innerHTML=`<div class="shelfHead"><div>
<div class="origin">TIẾNG ANH QUA TRUYỆN</div><h1>Góc cổ tích</h1>
</div><button data-remind class="chip">${icon('clock')} Nhắc ôn từ</button></div>
<div class="tools">
<div class="filters" role="group" aria-label="Trình độ">${levels.map(t=>`<button>${t}</button>`).join('')}</div>
<label class="search"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
<input type="search" aria-label="Tìm truyện" placeholder="Tìm tên tiếng Anh hoặc Việt"></label></div>
<div class="order"><strong role="status" id="results"></strong>
<select aria-label="Sắp xếp"><option value="new">Mới thêm</option><option value="az">Tên A–Z</option><option value="level">Dễ đến khó</option></select></div>
<section id="books"></section>`;
const search=$('.search input'), sort=$('.order select');
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/[^a-z0-9]/g,'');
const params=new URLSearchParams(location.search);
let filter=levels.includes(params.get('level'))?params.get('level'):levels[0];
search.value=params.get('q')||'';
if(['az','level'].includes(params.get('sort')))sort.value=params.get('sort');
// Add new stories at the top of catalog.js to show them first.
function render(){
 const term=normalize(search.value);
 const list=catalog.filter(b=>normalize([b.title,b.vi,b.origin,b.alias].join(' ')).includes(term))
 .map(b=>({...b,progress:read(progressKey(b))})).filter(b=>
  filter==='Tất cả'||filter===b.level||(filter==='Đã đọc'&&(b.progress.total||b.progress.result)));
 if(sort.value==='az')list.sort((a,b)=>a.title.localeCompare(b.title,'en'));
 if(sort.value==='level')list.sort((a,b)=>a.level.localeCompare(b.level));
 $$('.filters button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===filter));
 $('#results').textContent=(list.length===catalog.length?list.length:list.length+' / '+catalog.length)+' truyện';
 $('#books').innerHTML=list.map((b,i)=>{
  const {current,total,result}=b.progress;
  const art=b.image?`<img src="${base+b.image}" alt="" width="360" height="360" loading="${i<8?'eager':'lazy'}">`:'';
  return `<section class="bookCard"><a href="${pathTo(b)}">
   <span class="art" style="${b.image?'background:none':cover(b)}">${art}<b>${b.level}</b></span>
   <div class="label"><small>${b.origin} ${total?' · Đoạn '+(current+1)+'/'+total:''}</small>
   <h2 lang="en">${b.title}</h2><p>${b.vi}</p></div></a>
   <div class="links"><a href="${pathTo(b)}">${current?'Đọc tiếp':'Đọc truyện'} →</a>
   <a href="${pathTo(b)}#on-tap">Ôn tập ${result||''}</a></div></section>`;
 }).join('')||'<div class="empty"><p>'+(filter==='Đã đọc'&&!term?'Bạn chưa đọc truyện nào.':'Không tìm thấy truyện phù hợp.')+'</p><button class="chip" id="clear">Xem tất cả</button></div>';
 if($('#clear'))$('#clear').onclick=()=>{filter=levels[0];search.value='';refresh()};
}
function refresh(){
 const url=new URL(location.href);
 url.search='';
 if(filter!==levels[0])url.searchParams.set('level',filter);
 if(search.value)url.searchParams.set('q',search.value);
 if(sort.value!=='new')url.searchParams.set('sort',sort.value);
 if(location.protocol!=='file:')history.replaceState(null,'',url);
 render();
}
$$('.filters button').forEach(b=>b.onclick=()=>{filter=b.textContent;refresh()});
search.oninput=sort.onchange=refresh;
render();
window.addEventListener('pageshow',e=>{if(e.persisted)render()});
if(location.hash==='#on-tu')notebook();
