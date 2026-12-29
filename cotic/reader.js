'use strict';
const storeKey=progressKey(book);
let prefs=read(storeKey);
function remember(){write(storeKey,prefs)}
const words=[];
const lines=sentences.map(([en,translation])=>{
 const first=words.length;
 const html=en.replace(/([“"']?)([a-z]+(?:'[a-z]+)?)([.,!?:;”"']*)/gi,(_,before,word,after)=>{
  const i=words.push(word.toLowerCase())-1;
  return '<span class="unit">'+before+'<button class="token" data-word="'+i+'">'+word+'</button>'+after+'</span>';
 });
 return {en,translation,html,first,start:Math.max(0,cues[first]-.09)};
});
$('main').outerHTML=`<main class="wrap">
 <a class="back" href="${base}index.html">← Thư viện</a>
 <section class="bookHead">
 <span class="art" style="${cover(book)}"></span>
 <div><div class="origin">${book.origin} · ${book.level}</div>
 <h1 lang="en">${book.title}</h1>
 <div class="stats"><span data-icon="clock">${time(Math.round(duration))}</span><span data-icon="text">${words.length} từ</span>
 <span id="partProgress"></span></div>
 <div class="meter"><div></div></div>
 </div></section>
<nav aria-label="Nội dung"><button data-icon="book">Đọc truyện</button><button data-icon="stack">Từ vựng</button><button data-icon="school">Ngữ pháp</button><button data-icon="quiz">Ôn tập</button></nav>
<div id="content"></div>
</main>
<footer><div class="wrap player">
<div class="now"><span class="cover art" style="${cover(book)}"></span><div><strong>${book.title}</strong><small>Microsoft Zira · US</small></div></div>
<div class="transport"><button id="prev" data-icon="prev" aria-label="Câu trước"></button><button id="play" aria-label="Phát"></button><button id="next" data-icon="next" aria-label="Câu tiếp"></button></div>
<div class="timeline"><time id="at">0:00</time><input type="range" id="seek" min="0" max="${duration}" step="0.01" value="0" aria-label="Tua truyện"><time id="end">${time(Math.round(duration))}</time></div>
<div class="row options"><button id="rate" title="Tốc độ đọc" aria-label="Tốc độ đọc">1×</button><button id="loop" data-icon="repeat" aria-label="Lặp câu" aria-pressed="false" title="Lặp câu"></button></div>
</div></footer>
<audio id="voice" preload="auto" src="${book.audio||'story.wav'}"></audio>
`;
icons();
const voice=$('#voice'),content=$('#content');
let current=lines[prefs.current]?prefs.current:0;
let mode=0,loop=false,single=false,example=-1,frame=0,active=-1;
const rates=[.65,.8,1,1.15,1.3];
let rate=rates.includes(prefs.rate)?prefs.rate:1;
let size=prefs.size||0;
function typography(){
 document.documentElement.style.setProperty('--fs',[22,25,28,19][size]+'px');
}
function rateLabel(){
 $('#rate').textContent=rate+'×';
 voice.playbackRate=rate;
}
function time(t){return Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')}
function progress(t){
 $('#seek').value=t;
 $('#seek').style.setProperty('--p',t/Number($('#seek').max)*100+'%');
 $('#at').textContent=time(t);
}
function updatePlay(){
 const playing=!voice.paused&&example===-1;
 $('#play').innerHTML=icon(playing?'pause':'play',24);
 $('#play').setAttribute('aria-label',playing?'Tạm dừng':'Phát');
 $$('.lineTools .listen').forEach(b=>b.classList.toggle('playing',playing&&Number(b.dataset.line)===current));
 $('#prev').disabled=current===0;
 $('#next').disabled=current===lines.length-1;
}
function focusLine(scroll){
 $$('.line').forEach(el=>el.classList.toggle('current',+el.dataset.n===current));
 $('#partProgress').textContent='Đoạn '+(current+1)+'/'+lines.length;
 $('[data-resume]').hidden=current===0;
 $('.meter div').style.width=((current+1)*100/lines.length)+'%';
 const row=$('.line.current');
 if(scroll&&row){
  const r=row.getBoundingClientRect();
  if(r.top<0||r.bottom>$('footer').getBoundingClientRect().top-8)
   row.scrollIntoView({block:'center',behavior:'smooth'});
 }
 updatePlay();
}

function reader(){
 content.innerHTML='<article><div class="row help"><small>Chạm vào từ để tra · Bấm '+icon('translate',17)+' để dịch câu</small><button class="chip" data-resume>Đọc tiếp</button></div>'+
 lines.map((l,i)=>'<div class="line" data-n="'+i+'"><div><p class="en" lang="en">'+l.html+'</p><p class="translation" hidden>'+l.translation+'</p></div><div class="lineTools">'+
 '<button class="listen" title="Nghe câu này" aria-label="Nghe câu '+(i+1)+'" data-line="'+i+'">'+icon('sound')+'</button>'+
 '<button class="translate" title="Dịch câu" aria-label="Dịch câu '+(i+1)+'" aria-expanded="false">'+icon('translate')+'</button></div></div>').join('')+
 '<div class="pager"><button class="chip" data-restart>Đọc lại từ đầu</button><button class="primary" data-tab="3">Ôn tập →</button></div></article>';
 focusLine(false);
}
function setCurrent(i,scroll=true){
 current=i;
 prefs.current=i;
 prefs.total=lines.length;
 remember();
 if(mode===0)focusLine(scroll);
}
function highlight(i){
 if(i===active)return;
 $('.token.active')?.classList.remove('active');
 active=i;
 $('[data-word="'+i+'"]')?.classList.add('active');
}
function stop(){
 cancelAnimationFrame(frame);
 sounds.pause();
 voice.pause();
 example=-1;
 single=false;
 highlight(-1);
 updatePlay();
}
function playAudio(audio){
 audio.play().catch(err=>{
  if(err.name!=='AbortError'){stop();message('Không phát được âm thanh. Kiểm tra thư mục audio.')}
 });
 frame=requestAnimationFrame(tick);
}

pauseStory=stop;
function start(i,sentence=false,demo=false){
 stop();
 if(demo) example=i;
 else{
  if(mode!==0) showTab(0);
  setCurrent(i);
 }
 single=sentence;
 voice.currentTime=lines[i].start;
 voice.playbackRate=rate;
 playAudio(voice);
}
function finish(){
 const isDemo=example>=0, wasSingle=single;
 stop();
 if(!isDemo&&loop){start(current,wasSingle);return}
 voice.currentTime=lines[current].start;
 progress(voice.currentTime);
 if(!isDemo&&!wasSingle&&current===lines.length-1) message('Đọc xong rồi! Thử làm bài ôn tập nhé.');
}
function tick(){
 cancelAnimationFrame(frame);
 if(!voice.paused){
  const t=voice.currentTime;
  if(example>=0){
   if(t>=(lines[example+1]?.start??voice.duration)-.035){finish();return}
  }else{
   const i=Math.max(0,lines.findLastIndex(l=>l.start<=t));
   if((single||loop)&&t>=(lines[current+1]?.start??voice.duration)-.025){finish();return}
   if(i!==current){
    setCurrent(i);
   }
   progress(t);
   highlight(cues.findLastIndex(c=>c<=t+.025));
  }
 }else return;
 frame=requestAnimationFrame(tick);
}
// The browser suspends animation frames when the tab is in the background.
voice.addEventListener('timeupdate',()=>{
 if(document.hidden&&!voice.paused)tick();
});
document.addEventListener('visibilitychange',()=>{
 if(document.hidden&&(!sounds.paused||single||loop||example>=0))stop();
});
voice.onplay=updatePlay;
voice.onpause=updatePlay;
voice.onended=finish;
voice.onloadedmetadata=()=>{$('#seek').max=voice.duration;$('#end').textContent=time(Math.round(voice.duration))};
$('#play').onclick=()=>{
 if(!voice.paused&&example<0){voice.pause();cancelAnimationFrame(frame);return}
 if(mode!==0||example>=0){start(current);return}
 sounds.pause();
 cancelAnimationFrame(frame);
 if(voice.currentTime<lines[current].start||voice.currentTime>=(lines[current+1]?.start??voice.duration))voice.currentTime=lines[current].start;
 playAudio(voice);
 focusLine(true);
};
$('#next').onclick=()=>start(current+1);
$('#prev').onclick=()=>start(current-1);
$('#loop').onclick=()=>{
 loop=!loop;
 $('#loop').setAttribute('aria-pressed',loop);
 message(loop?'Đang lặp câu hiện tại':'Đã tắt lặp câu');
};
$('#rate').onclick=()=>{prefs.rate=rate=rates[(rates.indexOf(rate)+1)%rates.length];rateLabel();remember()};
$('#size').onclick=()=>{prefs.size=size=(size+1)%4;typography();remember();message('Cỡ chữ '+[22,25,28,19][size])};
$('#seek').oninput=e=>{
 const t=+e.target.value;
 if(mode!==0)showTab(0);
 sounds.pause();
 single=false;
 voice.currentTime=t;
 progress(t);
 setCurrent(Math.max(0,lines.findLastIndex(l=>l.start<=t)));
 highlight(cues.findLastIndex(c=>c<=t));
};

function study(){
 content.innerHTML='<div class="study"><h2>Từ vựng</h2><p class="hint">Bấm vào từ để xem nghĩa và câu ví dụ.</p><div class="wordList">'+
 focusWords.map(w=>'<div class="wordCard"><div class="row"><button data-word="'+words.indexOf(w)+'"><strong>'+w+'</strong></button>'+soundButton(w)+'</div><small>/'+dictionary[w][0]+'/</small>'+saveButton(w)+'</div>').join('')+'</div></div>';
}
function patterns(){
 content.innerHTML='<div class="study"><h2>Ngữ pháp</h2>'+grammar.map(([title,rule,ex,n])=>'<section class="rule"><h3>'+title+'</h3><strong>'+rule+'</strong><p class="example" lang="en">'+lines[n].en+'</p><button class="chip" data-demo="'+n+'">'+icon('sound')+'Nghe câu</button> <button class="chip explain" aria-expanded="false">Giải thích</button><p hidden>'+ex+'</p></section>').join('')+'</div>';
}
let q=0,score=0,choice=-1;
function quiz(){
 if(q===questions.length){
  prefs.result=score+' / '+q;remember();
  content.innerHTML='<div class="study"><h2>Bạn làm đúng '+score+' / '+q+' câu</h2><p class="hint">Bạn có thể nghe lại truyện hoặc thử sức thêm lần nữa.</p><button class="primary" data-reset>Làm lại</button> <button class="chip" data-tab="0">Đọc truyện</button></div>';
  return;
 }
 const [question,opts,ans,n]=questions[q];
 content.innerHTML='<div class="study"><div class="row"><h2>Ôn tập</h2><b>Câu '+(q+1)+' / '+questions.length+'</b></div><div class="question"><h3>'+question+'</h3>'+
 opts.map((o,i)=>'<button class="answer '+(choice<0?'':i===ans?'correct':i===choice?'wrong':'')+'" data-answer="'+i+'" '+(choice>=0?'disabled':'')+'>'+o+'</button>').join('')+
 (choice<0?'':'<b>'+(choice===ans?'Đúng rồi!':'Đáp án đúng là “'+opts[ans]+'”.')+'</b><p class="example">'+lines[n].en+'</p><div class="row"><button class="chip" data-demo="'+n+'">'+icon('sound')+'Nghe lại</button><button class="primary" data-more>'+(q===questions.length-1?'Xem kết quả':'Câu tiếp →')+'</button></div>')+'</div></div>';
}
function showTab(i){
 stop();
 mode=i;
 $$('nav button').forEach((b,j)=>b.setAttribute('aria-current',i===j));
 [reader,study,patterns,quiz][i]();
 if($('nav').getBoundingClientRect().top<0)$('nav').scrollIntoView();
}
$$('nav button').forEach((b,i)=>b.onclick=()=>showTab(i));
document.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(!b)return;
 const d=b.dataset;
 if(b.matches('.translate,.explain')){
  const p=b.matches('.translate')?b.closest('.line').querySelector('.translation'):b.nextElementSibling;
  p.hidden=!p.hidden;
  b.setAttribute('aria-expanded',!p.hidden);
  if(!p.hidden&&p.getBoundingClientRect().bottom>$('footer').getBoundingClientRect().top){
   p.scrollIntoView({block:'center',behavior:'smooth'});
  }
 }else if('line' in d)start(+d.line,true);

 else if('word' in d)quickLookup(b,words[+d.word]);
 else if('resume' in d) $('.line.current').scrollIntoView({block:'center'});
 else if('restart' in d){
  stop();setCurrent(0);voice.currentTime=0;progress(0);
 }
 else if('demo' in d)start(+d.demo,true,true);
 else if('tab' in d)showTab(+d.tab);
 else if('answer' in d&&choice<0){
  choice=+d.answer;
  if(choice===questions[q][2])score++;
  quiz();
 }else if('more' in d){stop();q++;choice=-1;quiz()}
 else if('reset' in d){q=score=0;choice=-1;quiz()}
});
typography();rateLabel();remember();showTab(location.hash==='#on-tap'?3:0);
progress(lines[current].start);
if(mode===3)$('nav').scrollIntoView();
