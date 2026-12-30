'use strict';
const paths={
 book:'M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21',
 stack:'M3 4h4v16H3zM10 4h3v16h-3zM15 6l4-1 3 14-4 1z',
 school:'M2 9l10-5 10 5-10 5zM6 11v6q6 4 12 0v-6M22 9v7',
 quiz:'M6 3h12q2 0 2 2v14q0 2-2 2H6q-2 0-2-2V5q0-2 2-2zM8 12l3 3 5-6',
 clock:'M21 12a9 9 0 1 0-18 0 9 9 0 0 0 18 0M12 7v5l3 2',
 text:'M3 5h18M3 10h12M3 15h18M3 20h9',
 bookmark:'M5 5q0-2 2-2h10q2 0 2 2v16l-7-5-7 5z',
 sound:'M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8M19 5q7 7 0 14',
 translate:'M2 5h12M8 2v3M5 8q2 6 7 8M12 5Q10 14 3 17M12 21l5-12 5 12M14 17h6',
 repeat:'M18 2l3 3-3 3M21 5H7q-4 0-4 4v2m3 11-3-3 3-3m-3 3h14q4 0 4-4v-2',
 next:'M5 5l10 7L5 19zM19 5v14',prev:'M19 5 9 12l10 7zM5 5v14',
 play:'M7 4l13 8-13 8z',pause:'M6 5h4v14H6zM14 5h4v14h-4z',close:'M6 6l12 12M6 18 18 6'
};
function icon(name,n=20){
 return '<svg aria-hidden="true" width="'+n+'" height="'+n+'" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="'+(['play','pause','next','prev'].includes(name)?'currentColor':'none')+'"><path d="'+paths[name]+'"/></svg>';
}
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];

const slug=document.body.dataset.story;
const book=catalog.find(b=>b.slug===slug);
const base=slug?'../':'./';
const pathTo=b=>base+b.slug+'/'+(location.protocol==='file:'?'index.html':'');
// The full texts use different paragraph numbers and quizzes than the short versions.
const progressKey=b=>'heo.cotic.'+b.slug+(b.edition?'.'+b.edition:'');
const cover=b=>b.image?'background-image:url('+base+b.image+');background-size:cover':'background-position:'+(b.tile%3)*50+'% '+Math.floor(b.tile/3)*100+'%';
document.body.insertAdjacentHTML('afterbegin',`<header><div class="wrap row">
<a class="brand" aria-label="Về trang chủ – Hôm nay học gì nhỉ?" href="${base}../${location.protocol==='file:'?'index.html':''}"><svg viewBox="0 0 54 48" width="47" aria-hidden="true">
<g stroke="#b33e6b" stroke-width="2.2" fill="#ffadbf" stroke-linejoin="round">
<path d="M6 23Q-1-5 17 8L23 14M48 23Q55-5 37 8L31 14"/>
<path d="M5 26C5 1 49 1 49 26Q50 43 27 43T5 26Z" fill="#ffccda"/>
<ellipse cx="27" cy="31" rx="10" ry="7" fill="#ff9db9"/></g>
<g fill="#692b48"><circle cx="18" cy="22" r="2.3"/><circle cx="36" cy="22" r="2.3"/><ellipse cx="23.5" cy="31" rx="1.4" ry="2.4"/><ellipse cx="30.5" cy="31" rx="1.4" ry="2.4"/></g>
<path d="M11 28h3m26 0h3" stroke="#ff82a6" stroke-width="4" stroke-linecap="round"/></svg>${document.body.dataset.brand||'Heo đọc truyện'}</a>
<div class="row actions"><button id="size" aria-label="Đổi cỡ chữ" title="Đổi cỡ chữ">Aa</button><button id="due" class="chip" hidden></button><button id="notes" class="pill" data-icon="bookmark">Sổ từ <b id="count">0</b></button></div>
</div></header>

<main class="wrap"></main>
<audio id="sounds" preload="none"></audio>
<div popover="auto" id="quick" role="dialog" aria-label="Tra từ"></div>
<dialog id="popup" aria-labelledby="heading"></dialog>
<div role="status" id="status"></div>`);
function icons(){
 $$('[data-icon]').forEach(el=>{
  el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon));
  delete el.dataset.icon;
 });
}
icons();
$('#size').hidden=!book;
const popup=$('#popup'), sounds=$('#sounds');
const storageKey=document.body.dataset.notebook||'heo.cotic.words.1';
// A lesson can use distinct keys for two senses of the same written word.
const wordLabel=w=>dictionary[w]?.[4] || (w==='i'?'I':w);
function read(key){
 try{return JSON.parse(localStorage.getItem(key))||{}}catch{return {}}
}
function write(key,value){
 try{localStorage.setItem(key,JSON.stringify(value))}
 catch{message('Trình duyệt đang chặn lưu trên máy.')}
}
let toastId;
function message(text){
 $('#status').textContent=text;
 clearTimeout(toastId);
 toastId=setTimeout(()=>$('#status').textContent='',2500);
}

let notebookData=read(storageKey);
let pauseStory=()=>{};
const dueWords=()=>Object.keys(notebookData).filter(w=>notebookData[w].due<=Date.now());
function updateNotes(){
 $('#count').textContent=Object.keys(notebookData).length;
 const n=dueWords().length;
 $('#due').hidden=!n;
 $('#due').textContent='Ôn '+n+' từ';
}
function speakWord(w){
 pauseStory();
 sounds.src=dictionary[w]?.[5] || base+'words/'+w+'.wav';
 sounds.play().catch(e=>{if(e.name!=='AbortError')message('Không mở được âm thanh của từ này.')});
}
function soundButton(w){return '<button class="icon" aria-label="Nghe '+wordLabel(w)+'" data-sound="'+w+'">'+icon('sound')+'</button>'}
function saveButton(w){return '<button data-save="'+w+'" class="chip">'+(notebookData[w]?'Đã lưu ✓':'Lưu từ')+'</button>'}
function showDialog(title,body){
 popup.innerHTML='<div class="row"><h2 id="heading">'+title+'</h2><button class="icon" aria-label="Đóng" data-close>'+icon('close')+'</button></div>'+body;
 if(!popup.open)popup.showModal();
 popup.scrollTop=0;
}

function wordDetails(w){
 const [ipa,type,meaning,example]=dictionary[w];
 return `<div class="phonetics">/${ipa}/ ${soundButton(w)} <small>${type}</small></div>
 <p class="meaning">${meaning}</p><small>Ví dụ</small>
 <p class="example" lang="en">${example.replace(new RegExp('\\b'+wordLabel(w)+'\\b','i'),'<b>$&</b>')}</p>`;
}
function wordInfo(w){
 showDialog(wordLabel(w),wordDetails(w)+'<div class="row">'+saveButton(w)+'<button class="chip" data-notes>Sổ từ →</button></div>');
 speakWord(w);
}
const quick=$('#quick');
function quickLookup(button,w){
 if(!quick.showPopover){wordInfo(w);return}
 quick.innerHTML=`<div class="row"><h2>${wordLabel(w)}</h2>
 <button class="icon" aria-label="Đóng" popovertarget="quick" popovertargetaction="hide">${icon('close')}</button></div>
 ${wordDetails(w)}${saveButton(w)}`;
 quick.showPopover();
 const anchor=button.getBoundingClientRect();
 const width=quick.offsetWidth;
 const height=quick.offsetHeight;
 const left=Math.min(innerWidth-width-10,Math.max(10,anchor.left+(anchor.width-width)/2));
 const top=anchor.top>height+15?anchor.top-height-10:Math.min(innerHeight-height-10,anchor.bottom+10);
 quick.style.left=left+'px';
 quick.style.top=Math.max(8,top)+'px';
 speakWord(w);
}
quick.addEventListener('toggle',()=>{
 if(!quick.matches(':popover-open')&&!popup.open)sounds.pause();
});
window.addEventListener('resize',()=>quick.hidePopover?.());
const dateText=ts=>new Date(ts).toLocaleDateString('vi-VN',{day:'numeric',month:'numeric',year:'numeric'});
function notebook(){
 pauseStory();
 sounds.pause();
 const list=Object.keys(notebookData).sort((a,b)=>notebookData[a].due-notebookData[b].due);
 const due=dueWords().length;
 showDialog('Sổ từ của mình',`
 <p class="hint">Ôn sau 1, 3, 7, 14 rồi 30 ngày. Nếu chưa nhớ, từ sẽ trở lại sau 10 phút.</p>
 <div class="row">
 ${due?'<button class="primary" data-review="due">Ôn '+due+' từ đến hạn</button>':''}
 ${list.length?'<button class="chip" data-review="all">Ôn tất cả</button>':''}
 <button class="chip" data-remind>Nhắc hằng ngày</button></div>
 ${list.map(w=>`<div class="row savedRow"><button data-entry="${w}">${wordLabel(w)}${dictionary[w]?.[6]||''}</button>
 <small>${notebookData[w].due<=Date.now()?'Đến hạn':dateText(notebookData[w].due)}</small>
 <button class="icon" title="Bỏ lưu" aria-label="Bỏ lưu ${wordLabel(w)}" data-remove="${w}">${icon('close')}</button></div>`).join('')||'<p class="hint">Chạm vào từ trong truyện rồi chọn “Lưu từ”.</p>'}`);
}
let queue=[],card=0;
function flash(reveal=false){
 const w=queue[card];
 sounds.pause();
 if(!w){
  showDialog('Ôn xong rồi!',`<p class="hint">Bạn đã ôn ${card} từ. Lần ôn tiếp theo của mỗi từ có trong sổ.</p><button class="chip" data-notes>Xem lịch ôn</button>`);
  return;
 }
 showDialog('Ôn từ · '+(card+1)+' / '+queue.length,`
 <h3 class="flash">${wordLabel(w)} ${soundButton(w)}</h3>
 ${reveal?wordDetails(w)+'<div class="row"><button class="chip" data-recall="0">Chưa nhớ</button><button class="primary" data-recall="1">Đã nhớ</button></div>':'<button class="primary" data-reveal>Xem nghĩa</button>'}`);
}
function grade(ok){
 const w=queue[card++],entry=notebookData[w];
 if(entry){
  const days=[1,3,7,14,30];
  const date=new Date();
  if(ok)date.setDate(date.getDate()+days[entry.level]);
  else date.setMinutes(date.getMinutes()+10);
  entry.level=ok?Math.min(4,entry.level+1):0;
  entry.due=date.getTime();
  write(storageKey,notebookData);
  updateNotes();
 }
 flash();
}
function reminder(){
 showDialog('Nhắc ôn từ',`<p class="hint">Chọn giờ, tải tệp lịch rồi mở và thêm vào ứng dụng Lịch. Lịch sẽ nhắc hằng ngày, kể cả khi bạn đóng web.</p>
 <div class="row"><label>Giờ ôn <input type="time" id="hour" value="20:00" required></label>
 <button class="primary" data-calendar>Tải lịch .ics</button></div><p class="hint">Bật thông báo trong ứng dụng Lịch. Xóa sự kiện trong Lịch khi bạn muốn dừng.</p><button class="chip" data-notes>← Sổ từ</button>`);
}
function calendar(){
 if(!$('#hour').reportValidity())return;
 const [h,m]=$('#hour').value.split(':').map(Number);
 const date=new Date();
 date.setHours(h,m,0,0);
 if(date.getTime()<=Date.now())date.setDate(date.getDate()+1);
 const two=n=>String(n).padStart(2,'0');
 const when=date.getFullYear()+two(date.getMonth()+1)+two(date.getDate())+'T'+two(h)+two(m)+'00';
 const stamp=new Date().toISOString().replace(/[-:]/g,'').split('.')[0]+'Z';
 const url=new URL(base+'#on-tu',location.href);
 const data=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Heo//CoTich//VI','BEGIN:VEVENT',
 'UID:ontu-'+when+'@heo.local','DTSTAMP:'+stamp,'DTSTART:'+when,'DURATION:PT10M','RRULE:FREQ=DAILY',
 'SUMMARY:Ôn từ cùng Heo',...(url.protocol==='https:'?['URL:'+url.href,'DESCRIPTION:'+url.href]:[]),
 'BEGIN:VALARM','ACTION:DISPLAY','TRIGGER:PT0S','DESCRIPTION:Đến giờ ôn từ rồi!','END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\\r\\n');
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([data],{type:'text/calendar;charset=utf-8'}));
 a.download='nhac-on-tu.ics';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
popup.onclose=()=>sounds.pause();
popup.onclick=e=>{if(e.target===popup)popup.close()};
$('#notes').onclick=notebook;
$('#due').dataset.review='due';
document.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(!b)return;
 const d=b.dataset;
 if('entry' in d)wordInfo(d.entry);
 else if('sound' in d)speakWord(d.sound);
 else if('close' in d)popup.close();
 else if('notes' in d)notebook();
 else if('review' in d){
  pauseStory();card=0;queue=d.review==='due'?dueWords():Object.keys(notebookData);
  if(queue.length)flash();else notebook();
 }else if('reveal' in d)flash(true);
 else if('recall' in d)grade(d.recall==='1');
 else if('remind' in d)reminder();
 else if('calendar' in d)calendar();
 else if('save' in d||'remove' in d){
  const w=d.save||d.remove;
  if(notebookData[w])delete notebookData[w];
  else notebookData[w]={level:0,due:Date.now(),slug};
  write(storageKey,notebookData);updateNotes();
  $$('[data-save="'+w+'"]').forEach(btn=>btn.outerHTML=saveButton(w));
  if(d.remove)notebook();
 }
});
window.addEventListener('storage',e=>{
 if(e.key===storageKey){notebookData=read(storageKey);updateNotes()}
});
window.addEventListener('pageshow',()=>{notebookData=read(storageKey);updateNotes()});
setInterval(updateNotes,30000);
updateNotes();
