'use strict';
document.body.classList.add('library');
$('main').innerHTML=`<div class="shelfHead"><div><div class="origin">TIẾNG ANH QUA TRUYỆN</div>
<h1>Góc cổ tích</h1></div><button data-remind class="chip">${icon('clock')} Nhắc ôn từ</button></div>
<div class="filters">${['Tất cả',...new Set(catalog.map(b=>b.level).sort()),'Đã đọc'].map((t,i)=>`<button aria-pressed="${i===0}">${t}</button>`).join('')}</div>
<section id="books" aria-live="polite"></section>`;
let filter='Tất cả';
function render(){
 const list=catalog.map(b=>({...b,progress:read('heo.cotic.'+b.slug)})).filter(b=>
  filter==='Tất cả'||filter===b.level||(filter==='Đã đọc'&&(b.progress.total||b.progress.result)));
 $('#books').innerHTML=list.map(b=>{
  const {current,total,result}=b.progress;
  return `<section class="bookCard"><a href="${pathTo(b)}">
   <span class="art" style="${cover(b)}"><b>${b.level}</b></span>
   <div class="label"><small>${b.origin} ${total?' · Câu '+(current+1)+'/'+total:''}</small>
   <h2 lang="en">${b.title}</h2><p>${b.vi}</p></div></a>
   <div class="links"><a href="${pathTo(b)}">${current?'Đọc tiếp':'Đọc truyện'} →</a>
   <a href="${pathTo(b)}#on-tap">Ôn tập ${result||''}</a></div></section>`;
 }).join('')||'<p>Bạn chưa đọc truyện nào. Chọn “Tất cả” để bắt đầu nhé.</p>';
}
$$('.filters button').forEach(b=>b.onclick=()=>{
 filter=b.textContent;
 $$('.filters button').forEach(btn=>btn.setAttribute('aria-pressed',btn===b));
 render();
});
render();
window.addEventListener('pageshow',render);
if(location.hash==='#on-tu')notebook();
