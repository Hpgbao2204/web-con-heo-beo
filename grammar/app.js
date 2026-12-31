'use strict';
const $=id=>document.getElementById(id);
const key='heo.grammar.essential';
const readState=()=>{
  try{return JSON.parse(localStorage.getItem(key))||{}}catch{return {}}
};
let state=readState(),noticeTimer;
const pad=n=>String(n).padStart(2,'0');
const part=n=>state.lessons?.[n]||{};
const doneCount=()=>units.filter((_,i)=>part(i+1).done).length;
function toast(text){
  $('notice').textContent=text;
  clearTimeout(noticeTimer);
  noticeTimer=setTimeout(()=>$('notice').textContent='',3000);
}
function save(){
  try{localStorage.setItem(key,JSON.stringify(state))}
  catch{toast('Không lưu được. Kiểm tra dung lượng và quyền lưu trên máy.')}
}
function update(n,values){
  state.lessons??={};
  state.lessons[n]={...part(n),...values};
  save();
}
const topics=[
  [1,'Hiện tại','Present simple continuous'],[10,'Quá khứ','Past simple continuous'],
  [15,'Hiện tại hoàn thành','Present perfect'],[21,'Bị động','Passive'],
  [23,'Dạng động từ','Verb forms'],[25,'Tương lai','Future'],
  [29,'Động từ khuyết thiếu và mệnh lệnh','Modals imperative'],[37,'There và it','There it'],
  [40,'Trợ động từ','Auxiliary verbs'],[44,'Câu hỏi','Questions'],
  [50,'Câu tường thuật','Reported speech'],[51,'V-ing và to V','Infinitive'],
  [55,'Go, get, do, make, have',''],[59,'Đại từ và sở hữu','Pronouns possessives'],
  [65,'Danh từ và mạo từ','Articles nouns'],[74,'Từ hạn định và đại từ','Determiners'],
  [85,'Tính từ và trạng từ','Adjectives adverbs'],[93,'Trật tự từ','Word order'],
  [97,'Liên từ và mệnh đề','Conjunctions clauses'],[103,'Giới từ','Prepositions'],
  [114,'Cụm động từ','Phrasal verbs']
];
const topic=n=>topics.slice().reverse().find(([first])=>n>=first);
const pageFor=n=>9+2*n;
// PDF numbering includes the cover. Some keys continue on the next page.
const answerFor=n=>281+[4,8,12,17,20,24,29,33,38,43,47,51,55,60,64,69,73,78,82,87,91,94,98,102,106,111,115].findIndex(end=>n<=end);
const unitLink=n=>'#essential/'+n;
const sourceBtn=(page,title)=>'<button class="soft" data-page="'+page+'">'+title+'</button>';
const navLink=(url,text,cls='pill')=>'<a class="'+cls+'" href="'+url+'">'+text+'</a>';
const progress=()=>'<progress value="'+doneCount()+'" max="115"></progress><small>'+doneCount()+' / 115 bài đã xong</small>';
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’']/g,'').replaceAll('đ','d').trim();
const heroTitle=(top,title)=>'<div class="eyebrow">'+top+'</div><h1>'+title+'</h1>';
const app=$('app');
const last=()=>units[state.last-1]?state.last:1;
const nextStudy=()=>part(last()).done?units.findIndex((_,i)=>!part(i+1).done)+1||last():last();
function library(){
  document.title='Ngữ pháp tiếng Anh · Web con heo béo';
  app.innerHTML=heroTitle('Tủ sách của Heo','Ngữ pháp tiếng Anh')+
    '<article class="featured"><a class="cover" href="#essential"><img src="cover.svg" alt="Essential Grammar in Use"></a>'+
    '<div class="about"><span class="tag">Trình độ sơ cấp</span><h2><a href="#essential">Essential Grammar in Use</a></h2>'+
    '<div class="muted">Raymond Murphy · Ấn bản thứ tư, có đáp án</div>'+
    '<p>Từ cách giới thiệu bản thân đến cách kể chuyện, mỗi bài tập trung vào một điểm ngữ pháp. Đọc ví dụ, thử đặt câu rồi đối chiếu với sách.</p>'+
    progress()+'<div class="row actions">'+navLink('#essential','Mở sách →','primary')+
    navLink(unitLink(nextStudy()),state.last?'Học tiếp bài '+pad(nextStudy()):'Học bài đầu tiên')+'</div></div></article>';
}
let search='',filter='all',group=0;
const filters={all:'Tất cả',started:'Đang học',review:'Cần ôn',saved:'Đã ghim',done:'Đã xong'};
const resources=[
 [242,'Chủ động và bị động'],[243,'Động từ bất quy tắc'],[244,'Nhóm động từ bất quy tắc'],
 [245,'Dạng viết tắt'],[247,'Quy tắc chính tả'],[249,'Cụm động từ'],[250,'Cụm động từ có tân ngữ'],
 [251,'35 bài tập bổ sung'],[270,'Tự đánh giá và chọn bài'],[281,'Đáp án theo bài'],[308,'Đáp án bài bổ sung'],
 [311,'Đáp án tự đánh giá'],[313,'Chỉ mục cuối sách']
];
function book(){
  document.title='Essential Grammar in Use · Mục lục';
  app.innerHTML=navLink('#','← Tủ sách','back')+
    '<div class="between heading"><div>'+heroTitle('Raymond Murphy · 115 bài','Essential Grammar in Use')+'</div>'+
    navLink(unitLink(nextStudy()),(state.last?'Học tiếp bài ':'Bắt đầu bài ')+pad(nextStudy())+' →','primary')+'</div>'+
    '<div class="meter">'+progress()+'</div>'+
    '<details class="resources"><summary>Phụ lục, bài bổ sung và tự đánh giá</summary><p>Chưa biết học từ đâu? Làm phần tự đánh giá rồi tra số bài bên cạnh câu sai.</p><div class="row">'+
    resources.map(([p,t])=>sourceBtn(p,t)).join('')+'</div></details>'+
    '<div class="between finder"><input id="search" type="search" placeholder="Tìm bài, ví dụ: hiện tại, have, 24" aria-label="Tìm bài">'+
    '<select id="topic" aria-label="Chủ điểm"><option value="0">Tất cả chủ điểm</option>'+topics.map(([n,t])=>'<option value="'+n+'">'+t+'</option>').join('')+'</select></div>'+
    '<div id="filters" class="row">'+Object.entries(filters).map(([id,name])=>'<button class="pill" data-filter="'+id+'">'+name+'</button>').join('')+'</div>'+
    '<div id="list"></div>';
  $('search').value=search;
  $('topic').value=group;
  $('search').oninput=e=>{search=e.target.value;list()};
  $('topic').onchange=e=>{group=+e.target.value;list()};
  $('filters').onclick=e=>{if(e.target.dataset.filter){filter=e.target.dataset.filter;list()}};
  list();
}
function list(){
  for(const b of $('filters').children)b.setAttribute('aria-pressed',b.dataset.filter===filter);
  let html='',heading=0;
  const term=normalize(search);
  units.forEach(([title,pattern,explanation],i)=>{
    const n=i+1,s=part(n),[id,section,en]=topic(n);
    if(group&&group!==id)return;
    if(filter==='started'&&(!s.started||s.done))return;
    if(!['all','started'].includes(filter)&&!s[filter])return;
    if(term&&(/^\d+$/.test(term)?Number(term)!==n:!normalize([title,pattern,explanation,units[i][3],units[i][7],section,en,'bài '+n,'unit '+n].join(' ')).includes(term)))return;
    if(id!==heading){
      if(heading)html+='</div>';
      html+='<h2>'+section+'</h2><div class="unitList">';
      heading=id;
    }
    html+='<a class="unit" href="'+unitLink(n)+'"><b class="num">'+pad(n)+'</b><div><strong>'+title+'</strong><small>'+pattern+'</small></div>'+
      '<span class="flags">'+(s.saved?'★ ':'')+(s.review?'Ôn':s.done?'✓':s.started?'Tiếp':'→')+'</span></a>';
  });
  $('list').innerHTML=html?html+'</div>':'<p class="empty">'+(filter==='review'?'Bài làm sai sẽ xuất hiện ở đây cho đến khi bạn làm lại đúng.':filter==='saved'?'Nhấn “Ghim bài” trong bài học để lưu vào đây.':'Chưa có bài phù hợp.')+' <button class="soft" id="reset">Xem tất cả</button></p>';
  if($('reset'))$('reset').onclick=()=>{search='';group=0;filter='all';book()};
}
function shuffle(items){
  const a=[...items];
  for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
  return a;
}
function lesson(n){
  const [title,pattern,rule,example,vi,first,second,tip]=units[n-1];
  const questions=[first,second];
  const sample=example.replace(/[\[\]]/g,'');
  const pinText=()=>part(n).saved?'★ Đã ghim':'☆ Ghim bài';
  document.title='Bài '+pad(n)+' · '+title;
  state.last=n;
  update(n,{started:true});
  app.innerHTML='<div class="between">'+navLink('#essential','← Mục lục','back')+'<button id="pin" class="soft">'+pinText()+'</button></div>'+
    heroTitle('Bài '+pad(n)+' / 115 · '+topic(n)[1],title)+
    '<section class="card explain"><h2>'+pattern+'</h2>'+
    (/\bV(?:[123]|-ing)?\b/.test(pattern)?'<small>V, V1 = động từ nguyên mẫu · V2 = quá khứ · V3 = phân từ quá khứ</small>':'')+
    '<p>'+rule+'</p>'+
    '<div class="example"><b lang="en">'+example.replace('[','<mark>').replace(']','</mark>')+'</b><div>'+vi+'</div></div>'+
    '<p class="tip"><strong>Nhớ thêm</strong> '+tip+'</p>'+
    '<div class="row">'+sourceBtn(pageFor(n),'Lý thuyết gốc')+sourceBtn(pageFor(n)+1,'Bài tập trong sách')+sourceBtn(answerFor(n),'Tra đáp án')+'</div></section>'+
    '<section class="card" id="practice"><div class="between"><h2>Thử sức</h2><strong id="points"></strong></div>'+
    '<div id="task"></div><div id="feedback" role="status"></div><div id="controls" class="row"></div></section>'+
    '<details><summary>Ghi chú của mình</summary><textarea id="notes" aria-label="Ghi chú" placeholder="Thử viết một câu về chính bạn…" rows="4"></textarea></details>'+
    '<div class="between pager">'+navLink(n>1?unitLink(n-1):'#essential',n>1?'← Bài '+pad(n-1):'← Mục lục','back')+
    navLink(n<115?unitLink(n+1):'#essential',n<115?'Bài '+pad(n+1)+' →':'Mục lục →','pill')+'</div>';
  $('pin').onclick=()=>{update(n,{saved:!part(n).saved});$('pin').textContent=pinText()};
  $('notes').value=part(n).note||'';
  $('notes').oninput=e=>update(n,{note:e.target.value});
  let step=part(n).step||0, missed=!!part(n).missed;
  const task=$('task'),feedback=$('feedback'),controls=$('controls');
  const button=(label,action,cls='pill')=>{
    const b=document.createElement('button');
    b.type='button';b.textContent=label;b.className=cls;b.onclick=action;
    return b;
  };
  function finish(){
    $('points').textContent='3 / 3';
    task.innerHTML='<p>'+ (part(n).review?'Đã xong bài. Mình đã lưu bài này vào <b>Cần ôn</b>. Thử làm lại đúng cả ba câu để bỏ đánh dấu.':'<b>Bạn đã hoàn thành bài '+pad(n)+'!</b> Hãy thử dùng mẫu câu này khi nói về mình.')+'</p>';
    controls.innerHTML=navLink(n===115?'#essential':unitLink(n+1),n===115?'Về mục lục':'Học bài '+pad(n+1)+' →','primary');
    controls.append(button('Làm lại',()=>{step=0;missed=false;update(n,{step,missed});draw()}));
  }
  function grade(ok,why){
    feedback.className=ok?'ok':'wrong';
    feedback.textContent=(ok?'Chính xác! ':'Thử lại nhé. ')+why;
    if(!ok){
      missed=true;
      update(n,{missed:true,review:true});
      return;
    }
    task.querySelectorAll('button').forEach(b=>b.disabled=true);
    controls.replaceChildren();
    step++;
    update(n,step===3?{step,done:true,missed,review:missed}:{step,missed});
    $('points').textContent=step+' / 3';
    controls.append(button(step===3?'Xem kết quả':'Câu tiếp →',draw,'primary'));
  }
  function draw(){
    controls.replaceChildren();
    feedback.textContent='';feedback.className='';
    $('points').textContent=step+' / 3';
    if(step===3)return finish();
    if(step<2){
      const [q,why]=questions[step], [slot,correct,other]=q.match(/\[([^/]+)\/([^\]]+)\]/);
      task.innerHTML='<p>Chọn phần còn thiếu.</p><h3 lang="en">'+q.replace(slot,'<mark> ___ </mark>')+'</h3><div class="row"></div>';
      for(const word of shuffle([correct,other])){
        const b=button(word,()=>{
          const ok=word===correct;
          b.classList.add(ok?'right':'bad');
          if(ok)task.querySelector('mark').textContent=correct;
          grade(ok,why);
        });
        task.querySelector('.row').append(b);
      }
    }else{
      const words=sample.split(' ');
      const pool=shuffle(words);
      if(pool.join(' ')===sample)pool.push(pool.shift());
      const selected=[];
      task.innerHTML='<p>Xếp lại câu mẫu theo nghĩa tiếng Việt. Chạm một từ đã chọn để trả lại.</p><h3>'+vi+'</h3><div id="built" class="row"></div><div id="pool" class="row"></div>';
      function arrange(){
        $('built').replaceChildren();
        $('pool').replaceChildren();
        selected.forEach((j,i)=>$('built').append(button(pool[j],()=>{selected.splice(i,1);arrange()},'soft')));
        pool.forEach((w,i)=>{if(!selected.includes(i))$('pool').append(button(w,()=>{selected.push(i);arrange()}))});
        controls.replaceChildren();
        if(selected.length===words.length){
          controls.append(button('Kiểm tra',()=>{
            const ok=selected.map(i=>pool[i]).join(' ')===sample;
            grade(ok,ok?sample:'Câu mẫu là “'+sample+'”');
          },'primary'));
          controls.append(button('Xếp lại',()=>{selected.length=0;arrange()}));
        }
      }
      arrange();
    }
  }
  draw();
}
function render(){
  const path=location.hash.slice(1);
  const n=Number(path.split('/')[1]);
  if(path.startsWith('essential/')&&Number.isInteger(n)&&units[n-1])lesson(n);
  else if(path==='essential')book();
  else library();
  window.scrollTo(0,0);
}
if(location.protocol==='file:')$('home').href='../index.html';
window.addEventListener('hashchange',render);
window.addEventListener('storage',e=>{if(e.key===key)state=readState()});
addEventListener('pageshow',e=>{if(e.persisted){state=readState();render()}});
render();