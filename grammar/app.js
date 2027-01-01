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
  try{localStorage.setItem(key,JSON.stringify(state));return true}
  catch{toast('Không lưu được. Kiểm tra dung lượng và quyền lưu trên máy.')}
}
function update(n,values){
  state.lessons??={};
  state.lessons[n]={...part(n),...values};
  return save();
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
const unitLink=n=>'#essential/'+n;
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
    '<p>Từ cách giới thiệu bản thân đến cách kể chuyện, mỗi bài tập trung vào một điểm ngữ pháp. Đọc ví dụ, gõ câu trả lời và xem kết quả ngay dưới mỗi câu.</p>'+
    progress()+'<div class="row actions">'+navLink('#essential','Mở sách →','primary')+
    navLink(unitLink(nextStudy()),state.last?'Học tiếp bài '+pad(nextStudy()):'Học bài đầu tiên')+'</div></div></article>';
}
let search='',filter='all',group=0;
const filters={all:'Tất cả',started:'Đang học',review:'Cần ôn',saved:'Đã ghim',done:'Đã xong'};
function book(){
  document.title='Essential Grammar in Use · Mục lục';
  app.innerHTML=navLink('#','← Tủ sách','back')+
    '<div class="between heading"><div>'+heroTitle('Raymond Murphy · 115 bài','Essential Grammar in Use')+'</div>'+
    navLink(unitLink(nextStudy()),(state.last?'Học tiếp bài ':'Bắt đầu bài ')+pad(nextStudy())+' →','primary')+'</div>'+
    '<div class="meter">'+progress()+'</div>'+
    '<div class="row">'+navLink('#review','Ôn theo chủ điểm →','soft')+navLink('#extra','35 bài bổ sung','pill')+navLink('#reference','7 phụ lục','pill')+'</div>'+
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
    if(i===0)title='Am, is, are · Giới thiệu với be';
    const n=i+1,s=part(n),[id,section,en]=topic(n);
    if(group&&group!==id)return;
    if(filter==='started'&&(!s.started||s.done))return;
    if(!['all','started'].includes(filter)&&!s[filter])return;
    if(term&&(/^\d+$/.test(term)?Number(term)!==n:!normalize([title,pattern,explanation,units[i][3],units[i][7],section,en,guide[n]?.flat().join(' '),'bài '+n,'unit '+n].join(' ')).includes(term)))return;
    if(id!==heading){
      if(heading)html+='</div>';
      html+='<h2>'+section+'</h2><div class="unitList">';
      heading=id;
    }
    html+='<a class="unit" href="'+unitLink(n)+'"><b class="num">'+pad(n)+'</b><div><strong>'+title+'</strong><small>'+pattern+'</small></div>'+
      '<span class="flags">'+(s.saved?'★ ':'')+(s.review?'Cần ôn':s.done?'✓':s.total?s.correct+'/'+s.total:s.started?'Tiếp':'→')+'</span></a>';
  });
  $('list').innerHTML=html?html+'</div>':'<p class="empty">'+(filter==='review'?'Bài làm sai sẽ xuất hiện ở đây cho đến khi bạn làm lại đúng.':filter==='saved'?'Nhấn “Ghim bài” trong bài học để lưu vào đây.':'Chưa có bài phù hợp.')+' <button class="soft" id="reset">Xem tất cả</button></p>';
  if($('reset'))$('reset').onclick=()=>{search='';group=0;filter='all';book()};
}
function shuffle(items){
  const a=[...items];
  for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
  return a;
}
function relatedReferences(n){
  const ids=n===114?[6,7]:n===115?[7,6]:[21,22].includes(n)?[1,2]:[5,11,23,66,86,87,90].includes(n)?[5,2]:
    (n>=10&&n<=24)?[2,3]:n<51||n===64?[4]:[];
  return ids.length?'<div class="row resources">'+ids.map(i=>navLink('#reference/'+i,'Tra · '+appendixTitles[i-1],'soft')).join('')+'</div>':'';
}
function lesson(n){
  const title=n===1?'Am, is, are · Giới thiệu với be':units[n-1][0];
  const pinText=()=>part(n).saved?'★ Đã ghim':'☆ Ghim bài';
  document.title='Bài '+pad(n)+' · '+title;
  state.last=n;
  update(n,{started:true});
  app.innerHTML='<div class="between">'+navLink('#essential','← Mục lục','back')+'<button id="pin" class="soft">'+pinText()+'</button></div>'+
    heroTitle('Bài '+pad(n)+' / 115 · '+topic(n)[1],title)+
    '<div class="row jump"><button class="primary" id="resume"></button><small id="savedStatus"></small></div>'+
    '<section class="card explain">'+theory(n)+relatedReferences(n)+'</section>'+
    '<section class="card" id="practice"></section>'+
    '<details><summary>Ghi chú của mình</summary><textarea id="notes" aria-label="Ghi chú" placeholder="Thử viết một câu về chính bạn…" rows="4"></textarea></details>'+
    '<div class="between pager">'+navLink(n>1?unitLink(n-1):'#essential',n>1?'← Bài '+pad(n-1):'← Mục lục','back')+
    navLink(n<115?unitLink(n+1):'#essential',n<115?'Bài '+pad(n+1)+' →':'Mục lục →','pill')+'</div>';
  $('pin').onclick=()=>{update(n,{saved:!part(n).saved});$('pin').textContent=pinText()};
  $('notes').value=part(n).note??state.pages?.['unit'+n]??'';
  $('notes').oninput=e=>update(n,{note:e.target.value});
  if(part(n).note&&state.pages?.['unit'+n]){
    const old=document.createElement('p');
    old.textContent='Ghi chú cũ · '+state.pages['unit'+n];
    $('notes').after(old);
  }
  $('resume').onclick=()=>$('practice').scrollIntoView({block:'start'});
  mountExercises($('practice'),worksheets(n),part(n).work,change=>{
    const ok=update(n,change);
    $('savedStatus').textContent=ok?'Đã lưu trên máy':'Chưa lưu được';
  },n);
}
function review(){
  document.title='Ôn tập · Essential Grammar in Use';
  app.innerHTML=navLink('#essential','← Mục lục','back')+heroTitle('Essential Grammar in Use','Ôn theo chủ điểm')+
    '<p>Chọn một chủ điểm. Mỗi câu có gợi ý số bài để bạn có thể quay lại học nếu cần.</p>'+
    '<select id="reviewTopic" aria-label="Chọn chủ điểm"></select><section class="card" id="practice"></section><div id="related" class="row"></div>';
  const select=$('reviewTopic');
  for(const [n,label] of topics)select.add(new Option(label,n));
  select.value=state.recentReview||1;
  select.onchange=()=>{
    const start=Number(select.value);
    const group=topics.findIndex(([n])=>n===start);
    const end=topics[group+1]?.[0]||116;
    const questions=[],links=[];
    for(let n=start;n<end;n++){
      const cue='Bài '+pad(n);
      for(const [prompt,why] of units[n-1].slice(5,7))questions.push([cue+'~'+prompt,why]);
      links.push(navLink(unitLink(n),cue,'pill'));
    }
    $('related').innerHTML=links.join('');
    mountExercises($('practice'),[[topics[group][1],'Chọn phương án đúng, rồi xem giải thích sau khi chấm.',...questions]],state.tests?.[start],({work})=>{
      state.tests??={};state.tests[start]=work;state.recentReview=start;save();
    });
  };
  select.onchange();
}
function render(){
  const path=location.hash.slice(1);
  const n=Number(path.split('/')[1]);
  if(path.startsWith('essential/')&&Number.isInteger(n)&&units[n-1])lesson(n);
  else if(path==='essential')book();
  else if(path==='review')review();
  else if(['extra','quick'].includes(path.split('/')[0]))extra(n,path.split('/')[0]==='quick');
  else if(path.split('/')[0]==='reference')reference(n);
  else library();
  window.scrollTo(0,0);
}
if(location.protocol==='file:')$('home').href='../index.html';
window.addEventListener('hashchange',render);
window.addEventListener('storage',e=>{if(e.key===key)state=readState()});
addEventListener('pageshow',e=>{if(e.persisted){state=readState();render()}});
render();