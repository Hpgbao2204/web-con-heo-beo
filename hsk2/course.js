const $=s=>document.getElementById(s),D=courseData,L=D.lessons,pig=$('pig').innerHTML,art=$('art').innerHTML,key='vivu.hsk2.3';
let S={lesson:0,tab:0,steps:{},cards:{},note:{},responses:{},wb:{},py:true,vi:true,rate:0.85,exam:[],submitted:false},local=true;
try{Object.assign(S,JSON.parse(localStorage.getItem(key)||'{}'))}catch{local=false}
let wi=0,gi=0,practiceRole='',imgSet=[],imageIdx=0;
let mode=['lesson','review','ref','exam'].includes(S.mode)?S.mode:'lesson',l,deck=[],card=0,flip=false,filter='all',timer,quiz=[],qi=0,ans=[],built=[],tiles=[],book,pg,scale,playRole='AB',dialogIndex=0,search='',face='vi';
const tabs=D.sections,num=i=>String(i).padStart(2,'0'),esc=t=>String(t??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),cn=t=>'<span class="cn" lang="zh">'+esc(t)+'</span>',mix=t=>esc(t).replace(/[〇㐀-鿿]+/g,s=>'<span lang="zh" style="font-size:1.27em">'+s+'</span>'),btn=(a,t,c='')=>'<button class="'+c+'" onclick="'+a.replaceAll('"','&quot;')+'">'+t+'</button>',draw=(id,h)=>preparePages($(id),h),save=()=>{try{localStorage.setItem(key,JSON.stringify(S))}catch{local=false}},topScroll=()=>window.scrollTo(0,0),shuffle=a=>{a=a.slice();for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},all=L.flatMap(x=>x.words.map(v=>({...v,n:x.id}))).concat(D.supplement),cid=v=>v.zh+'-'+v.vi;
function toast(t){clearTimeout(timer);$('msg').textContent=t;$('msg').style.display='block';timer=setTimeout(()=>$('msg').style.display='none',4500)}
function say(t,speed=S.rate){t=t.replace(/8230415[56]/g,n=>[...n].map(v=>'零幺二三四五六七八九'[v]).join(' ')).replaceAll('2011年','二零一一年');if(!window.speechSynthesis)return toast('Trình duyệt chưa hỗ trợ đọc. Hãy mở phần lời để tự luyện.');speechSynthesis.cancel();let a=new SpeechSynthesisUtterance(t),voices=speechSynthesis.getVoices().sort((a,b)=>Number(b.localService)-Number(a.localService)),v=voices.find(v=>/^(zh[-_]CN|cmn[-_]CN)/i.test(v.lang))||voices.find(v=>/^(zh|cmn)/i.test(v.lang)&&!/HK|yue/i.test(v.lang));a.lang='zh-CN';if(v)a.voice=v;a.rate=Number(speed);a.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))toast('Máy chưa đọc được tiếng Trung. Hãy cài giọng Phổ thông hoặc mở lời thoại.')};speechSynthesis.speak(a)}
window.speechSynthesis?.getVoices();
function audio(z){return '<button class="speak" aria-label="Nghe tiếng Trung" title="Nghe giọng tổng hợp" data-t="'+esc(z)+'" onclick="say(this.dataset.t)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 5q7 7 0 14"/></svg></button>'}
const section=(t,body,extra='')=>'<div class="panel '+extra+'">'+(t?'<h2>'+t+'</h2>':'')+body+'</div>',label=t=>'<span class="label">'+t+'</span>',muted=t=>'<div class="muted">'+t+'</div>',row=t=>'<div class="row">'+t+'</div>',btw=t=>'<div class="between">'+t+'</div>',box=(t,c='')=>'<div class="box '+c+'">'+t+'</div>',h3=t=>'<h3>'+t+'</h3>',pr=(n,d)=>'<progress value="'+n+'" max="'+(d||1)+'"></progress>',qline=v=>'<div>'+cn(v.zh)+' '+audio(v.zh)+'</div>'+(S.py?'<div class="py">'+v.py+'</div>':'')+(v.vi&&S.vi?'<div>'+v.vi+'</div>':''),go=(i,t=0)=>{S.lesson=i;S.tab=t;mode='lesson';dialogIndex=0;wi=gi=0;practiceRole='';quiz=[];resetDeck();render();topScroll()},change=m=>{mode=m;wi=gi=0;practiceRole='';quiz=[];filter=m==='review'&&all.some(due)?'due':'all';resetDeck();render();topScroll()},count=i=>tabs.filter((_,j)=>S.steps[i+'-'+j]).length;
function next(){S.steps[S.lesson+'-'+S.tab]=true;if(S.tab<4)go(S.lesson,S.tab+1);else if(S.lesson<14)go(S.lesson+1);else change('exam')}
function render(persist=true){
 window.speechSynthesis?.cancel();l=L[S.lesson];S.mode=mode;if(persist)save();
 let total=L.reduce((s,d,i)=>s+count(i),0),learned=all.filter(v=>S.cards[cid(v)]?.level).length;
 draw('bar','<div class="between top"><a class="brand" aria-label="Về trang chủ" href="'+(location.protocol==='file:'?'../index.html':'../')+'">'+pig+' Tiếng Trung HSK2 3.0</a><div class="nav">'+['Bài học','Ôn thẻ','Tra cứu','Đề ôn'].map((t,i)=>{let m=['lesson','review','ref','exam'][i];return btn("change('"+m+"')",t,m===mode?'active':'flat')}).join('')+btn('library()','Sách gốc')+'</div></div>');
 draw('side',btw('<b>Lộ trình học</b><span class="status">'+Math.round(total/75*100)+'%</span>')+pr(total,75)+muted(total+'/75 phần · '+learned+' từ đã nhớ')+L.map((d,i)=>({0:'01 · Những chuyến đi',3:'02 · Cùng gia đình',6:'03 · Lúc rảnh rỗi',9:'04 · Học và sống',12:'05 · Đón năm mới'}[i]?'<div class="group">'+{0:'01 · Những chuyến đi',3:'02 · Cùng gia đình',6:'03 · Lúc rảnh rỗi',9:'04 · Học và sống',12:'05 · Đón năm mới'}[i]+'</div>':'')+btn('go('+i+')','<span class="num '+(count(i)===5?'done':'')+'">'+(count(i)===5?'✓':num(i+1))+'</span>'+d.title,'lesson '+(i===S.lesson&&mode==='lesson'?'active':''))).join(''));
 let mobile='<select aria-label="Chọn bài học" id="mobile" onchange="go(+this.value)">'+L.map((x,i)=>'<option value="'+i+'" '+(i===S.lesson?'selected':'')+'>'+num(i+1)+' · '+x.title+' ('+count(i)+'/5)</option>').join('')+'</select>';
 let content=mode==='lesson'?lesson():mode==='ref'?ref():mode==='review'?review():examPage();
 draw('main',mobile+content+'<div class="foot">'+btw(muted(local?(localStorage.getItem('heo.sync.v1')?'Đã kết nối đồng bộ tiến độ.':'Tiến độ lưu trên trình duyệt này.'):'Trình duyệt chặn lưu tiến độ. Hãy tải bản sao.')+row(btn('backup()','Sao lưu','flat')+btn("$('file').click()",'Khôi phục','flat')+btn('info()','Trợ giúp','flat')))+'<input hidden id="file" type="file" accept=".json" onchange="restore(this)"></div>');
 if($('deck'))deckView();if($('q'))showQ();if($('wordlist'))findWords();if($('paper'))paper();if($('gbox'))showGram();if($('textpanel'))story()
}
function lesson(){
 let i=S.lesson,t=S.tab;
 return '<div class="hero"><div>'+label('Bài '+num(l.id)+' / 15　·　'+count(i)+'/5 phần')+'<h1>'+l.title+'</h1>'+cn(l.zh)+muted(l.py)+'</div>'+art+'</div><div class="tabs">'+tabs.map((s,j)=>btn('go('+i+','+j+')',(S.steps[i+'-'+j]?'✓ ':'')+s,j===t?'active':'')).join('')+'</div>'+[intro,words,dialogues,grammar,work][t]()+
 '<div class="between end">'+btn('mark()',(S.steps[i+'-'+t]?'✓ Đã học · Bỏ dấu':'Đánh dấu đã học'),'flat')+btn('next()',t===4?(i===14?'Sang đề ôn →':'Sang bài '+num(i+2)+' →'):'Xong · '+tabs[t+1]+' →','primary')+'</div>'
}
function mark(){let k=S.lesson+'-'+S.tab;S.steps[k]=!S.steps[k];render()}
function resetDeck(){card=0;flip=false;deck=[]}
function due(v){const x=S.cards[cid(v)];return x&&x.due<=Date.now()}
function fillDeck(){let list=mode==='review'?all:l.words;deck=list.filter(v=>filter==='all'||(filter==='core'&&v.group==='Cốt lõi')||(filter==='due'&&due(v))||(filter==='new'&&!S.cards[cid(v)]));card=0;flip=false}
function words(){filter='all';return '<div id="deck" class="panel"></div>'+section('Sổ từ bài '+num(l.id),l.words.map(item).join(''))}
function review(){return '<h1>Ôn thẻ</h1><p>Thẻ vừa nhớ sẽ hẹn lại sau 1, 3, 7, 14 rồi 30 ngày. Thẻ cần học lại sẽ quay về hàng chờ ngay.</p><div id="deck" class="panel"></div>'+section('Ôn chéo theo chặng',row([0,5,10].map(i=>btn('mixReview('+i+')','Bài '+(i+1)+'–'+(i+5))).join(''))+'<div id="cross"></div>')}
function mixReview(i){quiz=shuffle(L.slice(i,i+5).flatMap(d=>d.quiz)).slice(0,12);qi=0;ans=[];draw('cross','<div class="end" id="q"></div>');showQ()}
function item(v){return '<div class="word">'+cn(v.zh)+'<span class="py">'+v.py+'</span><div class="meaning">'+v.vi+'<small>'+(v.n?'Bài '+v.n+' · ':'')+v.group+'</small></div>'+row(audio(v.zh)+(v.n?btn('go('+(v.n-1)+',1)','→','soft') :''))+'</div>'}
function deckView(){
 if(!deck.length)fillDeck();
 let v=deck[card],numknown=deck.filter(x=>S.cards[cid(x)]?.level).length,list=mode==='review'?all:l.words;
 draw('deck',btw(h3('Thẻ ghi nhớ')+muted(numknown+' / '+deck.length+' đã nhớ'))+pr(numknown,deck.length)+row(Object.entries({all:'Tất cả',core:'Cốt lõi',new:'Chưa học',due:'Cần ôn ('+list.filter(due).length+')'}).map(([k,v])=>btn("filter='"+k+"';fillDeck();deckView()",v,'soft '+(filter===k?'active':''))).join(''))+(!v?box('Không có thẻ trong nhóm này. Hãy chọn nhóm khác.','mint'):
 '<button class="flash" onclick="flip=!flip;deckView()"><small>'+ (card+1)+' / '+deck.length+'　·　'+v.group+'</small>'+(flip?cn(v.zh)+'<span class="py">'+v.py+'</span>'+v.vi:face==='vi'?v.vi:cn(v.zh)) +(flip?'<span class="example">'+cn(v.example.zh)+'<span class="py">'+v.example.py+'</span><span>'+v.example.vi+'</span></span>':'')+'<small>Chạm để lật thẻ</small></button>'+btw(row(btn('move(-1)','←')+audio(v.zh)+(flip?btn('say(deck[card].example.zh)','Nghe câu','soft'):'')+btn('move(1)','→'))+row(btn('rateCard(false)','Ôn lại')+btn('rateCard(true)','Đã nhớ ✓','primary')))+'<div class="end">'+btw(btn("face=face==='vi'?'zh':'vi';flip=false;deckView()",face==='vi'?'Mặt trước • Việt':'Mặt trước • Hán','soft')+btn('deck=shuffle(deck);card=0;flip=false;deckView()','⇄ Xáo trộn','soft'))+'</div>'))
}
function move(i){card=(card+i+deck.length)%deck.length;flip=false;deckView()}
function rateCard(ok){if(!deck.length)return;let id=cid(deck[card]),level=ok?Math.min((S.cards[id]?.level||0)+1,5):0;S.cards[id]={level,due:Date.now()+[0,1,3,7,14,30][level]*86400000};save();if(filter==='due'||filter==='new'){fillDeck();deckView()}else move(1);toast(ok?'Đã nhớ • Hẹn ôn sau '+[0,1,3,7,14,30][level]+' ngày':'Đã đưa vào nhóm cần ôn.')}
function note(k){return '<textarea class="end" placeholder="Gõ câu trả lời hoặc ghi chú của bạn…" oninput="S.note[\''+k+'\']=this.value;save()">'+esc(S.note[k])+'</textarea>'}
function showQ(){
 let test=mode==='exam',x=quiz[qi],res=ans[qi],total=quiz.length,done=ans.filter(Boolean).length;
 if(!x){
 let wrong=quiz.filter((x,i)=>x.answer!==ans[i]);
 if(!test&&mode==='lesson'&&quiz===l.quiz){S.responses[l.id]=[total-wrong.length,total];save()}
 let result='<h2>Đúng '+(total-wrong.length)+' / '+total+' câu</h2>'+row(btn('retry(false)','Làm lại','primary')+(!test&&wrong.length?btn('retry(true)','Ôn câu sai'):''));
 draw('q',result+quiz.map((y,i)=>y.answer===ans[i]?'':'<div class="line end"><b>Câu '+(i+1)+'</b>　'+mix(y.prompt)+' '+'<p>Bạn chọn '+mix(ans[i]||'bỏ trống')+' · Đáp án '+mix(y.answer)+'</p>'+mix(y.reason)+'</div>').join(''));return
 }
 let reveal=!test&&res,correct=x.answer===res;
 let instruct=test?['Đối chiếu hình với từ','Đọc câu và chọn hình','Chọn lời đáp','Điền từ'][Math.floor(qi/5)]:x.kind;
 draw('q',btw(label(instruct)+muted((qi+1)+' / '+total))+pr(done,total)+'<h3 class="end wrap" style="font-size:21px">'+mix(x.prompt)+'</h3>'+row(x.options.map((o,i)=>'<button '+(reveal?'disabled':'')+' onclick="pick('+i+')" class="quizopt '+(reveal?(o===x.answer?'success':res===o?'fail':''):res===o?'active':'')+'"><span class="key">'+String.fromCharCode(i+65)+'</span><span style="font-size:'+(o.length<4?26:16)+'px">'+mix(o)+'</span></button>').join(''))+'<div class="end">'+(reveal?box('<b>'+(correct?'Đúng rồi!':'Đáp án đúng • '+mix(x.answer))+'</b><div>'+mix(x.reason)+'</div>',correct?'mint':'peach'):'')+btw((qi?btn('qi--;showQ()','← Trước'):'<span></span>')+(res?btn('advance()',qi+1<total?'Tiếp theo →':test?'Nộp bài':'Xem kết quả','primary'):muted('Chọn một đáp án')))+ '</div>')
}
function pick(i){ans[qi]=quiz[qi].options[i];showQ()}
function advance(){qi++;showQ()}
function retry(missed){{quiz=missed?quiz.filter((x,i)=>x.answer!==ans[i]):mode==='lesson'?l.quiz:quiz;ans=[]}qi=0;showQ()}
function backup(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({key,state:S})],{type:'application/json'}));a.download='Tien-do-HSK2-3.0.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
async function restore(f){try{let x=JSON.parse(await f.files[0].text()),s=x.state;if(x.key!==key||!Number.isInteger(s.lesson)||!L[s.lesson]||!Number.isInteger(s.tab)||!tabs[s.tab]||![.85,.65].includes(s.rate)||!Array.isArray(s.exam)||s.exam.length>20||!s.steps||!s.cards||!s.wb||!s.note||!s.responses||!Object.values(s.responses).every(v=>Array.isArray(v)&&v.length===2&&v.every(Number.isInteger)))throw Error();if(confirm('Khôi phục tiến độ HSK2 từ bản sao? Thay đổi sẽ đồng bộ nếu đã kết nối.')){S=s;change('lesson')}}catch{toast('Tệp chưa đúng định dạng sao lưu.')}}
function docpage(k){let p=parseInt(k.slice(1));return (k[0]==='t'?'Textbook · tr. '+(p-14):k[0]==='w'?'Workbook · tr. '+(p-7):'Ngữ pháp bổ sung')+' · PDF '+p}
function openSet(a,i=0){imgSet=a;imageIdx=i;scale=100;let dlg=$('modal');if(!dlg.open)dlg.showModal();drawScan()}
function drawScan(){
 const k=imgSet[imageIdx]
 draw('modal','<div class="tools between"><b>'+docpage(k)+'</b>'+row((imageIdx?btn('imageIdx--;drawScan()','←'):'')+muted((imageIdx+1)+' / '+imgSet.length)+(imageIdx<imgSet.length-1?btn('imageIdx++;drawScan()','→'):'')+btn('zoom(-25)','−')+btn('zoom(25)','+')+btn("$('modal').close()","Đóng","primary"))+'</div><div id="scrolls"><img id="scan" alt="'+docpage(k)+'" data-page="'+k+'"></div>')
 zoom(0);$('modal').scrollTop=0
}
function zoom(d){scale=Math.min(350,Math.max(75,scale+d));$('scan').style.width=scale+'%'}
function view(a,title='Xem bản in'){return btn('openSet('+esc(JSON.stringify(a))+')',title+' ↗','soft')}
function pages(a,t,show=false,id=''){
 return '<details class="sources" '+(show?'open':'')+'><summary>'+t+'</summary><div class="paperbody">'+a.map((k,i)=>'<div class="refline">'+muted(docpage(k))+view([k],'Phóng to')+'</div><img class="repro" alt="'+docpage(k)+'" loading="lazy" onclick="openSet([\''+k+'\'])" data-page="'+k+'">').join('')+'</div></details>'
}
const gAll=Array.from({length:44},(_,i)=>'g'+(i+1))
function library(){
 const a=[...l.warm,...l.dialogs.flatMap((x,i)=>[...x.source,...(l.grammar[i]?.source||[])]),...l.practice]
 draw('modal','<div class="tools between"><h2>Tủ sách · Bài '+num(l.id)+'</h2>'+btn("$('modal').close()",'Đóng')+'</div>'+section('Giáo trình',row(view(a,'Toàn bài đã lọc')+view(l.warm,'Khởi động')+view(l.practice,'Luyện tập'))+l.dialogs.map((d,n)=>'<div class="line">'+row(view(d.source,n<3?'Hội thoại '+(n+1):'Bài đọc')+(l.grammar[n]?view(l.grammar[n].source,'Ngữ pháp '+(n+1)):''))+'</div>').join(''))+section('Học liệu khác',row(view(l.extension.concat(l.workbook.map(x=>x.page)),'Workbook')+view(['t155','t156','t157','t158','t159'],'Bảng từ cuối sách')+view(gAll,'78 mục bổ sung'))))
 $('modal').showModal()
}
function intro(){
 return section('',label('Thử thách giao tiếp')+'<h2>'+l.goal+'</h2>'+row([l.words.length+' thẻ từ','3 hội thoại · 1 bài đọc','3 điểm ngữ pháp','17 câu Workbook'].map((s,i)=>btn('go('+S.lesson+','+(i+1)+')',s+' →','soft')).join('')))+
 section('Hôm nay học gì?',l.grammar.map((x,i)=>'<button class="jump" onclick="go('+S.lesson+',3);gi='+i+';showGram()"><b>'+num(i+1)+'</b><span>'+mix(x.title)+'</span><span>→</span></button>').join(''))+
 pages(l.warm,'Khởi động theo tranh · xem trang sách',true)+section('Ghi chú đầu bài',note('start'+l.id))
}
function dialogues(){return '<div id="textpanel"></div>'}
// Track the selected section within a lesson, including when returning from another device.
function rememberPart(part,index){
 if(S.part?.name===part&&S.part.index===index&&S.part.lesson===S.lesson)return;
 S.part={name:part,index,lesson:S.lesson};
 save();
}
function story(){
 rememberPart('dialog',dialogIndex);
 let d=l.dialogs[dialogIndex],act=dialogIndex<3
 let names=[...new Set(d.lines.map(a=>a.who).filter(Boolean))]
 draw('textpanel',section('',row(l.dialogs.map((x,i)=>btn('dialogIndex='+i+';practiceRole=\'\';story()',i===3?'04 · Bài đọc':'Hội thoại '+(i+1),i===dialogIndex?'active':'')).join(''))+
 '<div class="scene">'+label(act?'Bối cảnh · '+d.lines.filter(x=>x.who).length+' lượt lời':'Bối cảnh · Bài đọc')+cn(d.scene)+'</div>'+
 row(btn('S.py=!S.py;save();story()',S.py?'Ẩn pinyin':'Hiện pinyin','soft')+btn('S.vi=!S.vi;save();story()',S.vi?'Ẩn nghĩa Việt':'Hiện nghĩa Việt','soft')+view(d.source,'Bản in')+(act?'<select aria-label="Chọn vai" onchange="practiceRole=this.value;story()"><option value="">Đọc tất cả vai</option>'+names.map(x=>'<option value="'+x+'" '+(practiceRole===x?'selected':'')+'>Đóng vai '+x+'</option>').join('')+'</select>':''))+
 '<div class="chats">'+d.lines.map((x,i)=>{let hidden=!!practiceRole&&practiceRole===x.who
 return '<div class="chat '+(act&&names.indexOf(x.who)%2===1?'alt':'')+'">'+(x.who?'<b lang="zh">'+x.who+'</b>':'')+'<div class="bubble">'+(hidden?'<details><summary>Đến lượt bạn · mở lời gốc</summary>':'') +cn(x.zh)+(x.zh==='……'?'':audio(x.zh))+(S.py&&x.zh!=='……'?'<div class="py">'+esc(x.py)+'</div>':'')+(hidden?'</details>':'')+(S.vi?'<div class="trans">'+mix(x.vi)+'</div>':'<details><summary>Xem nghĩa</summary>'+mix(x.vi)+'</details>')+'</div></div>'}).join('')+'</div>'+
 btw(muted('Nghĩa Việt diễn giải theo từng lượt.')+(act?btn('dialogIndex++;practiceRole=\'\';story();anchor("textpanel")',dialogIndex===2?'Sang bài đọc →':'Hội thoại tiếp →','primary'):btn('go('+S.lesson+',3)','Sang ngữ pháp →','primary'))))+
 (!act?section('Tự kiểm tra',h3(l.question)+'<details><summary>Gợi ý trả lời</summary>'+mix(l.response)+'</details>'):'')+
 pages(d.source,'Bản in · pinyin, bản dịch và câu hỏi đọc hiểu')+section('Trả lời câu hỏi trong sách',note('dialog'+l.id+'_'+dialogIndex)))
}
function anchor(id){$(id)?.scrollIntoView({block:'start'})}
function grammar(){return '<div id="gbox"></div>'}
function showGram(){
 rememberPart('grammar',gi);
 let g=l.grammar[gi],q=g.check
 draw('gbox',section('',label('Ngữ pháp · '+num(g.id)+' / 45')+row(l.grammar.map((x,i)=>btn('gi='+i+';showGram()',(i+1)+' · '+mix(x.title),gi===i?'active':'')).join(''))+'<div class="end"><h2>'+mix(g.title)+'</h2></div><div class="formula">'+mix(g.formula)+'</div><p>'+mix(g.explain)+'</p>'+view(g.source,'Giải thích và ví dụ trong sách'))+
 section('Điền vào chỗ trống',muted(q.prompt.split('　')[0])+'<p class="testline">'+cn(q.prompt.split('　')[1])+'</p>'+row(q.options.map((x,i)=>btn('answerGram('+i+')',cn(x),'gopt')).join(''))+'<div id="solution"></div>')+
 pages(g.source,'Bài giảng gốc · ví dụ và bài tập hoàn thành hội thoại',true)+
 section('Học sâu hơn',muted('Mục liên quan trong tài liệu ngữ pháp bổ sung')+g.related.map(refbtn).join('')+note('grammar'+g.id))+
 btw(btn('go('+S.lesson+',2);dialogIndex='+gi+';story()','← Xem trong hội thoại')+(gi<2?btn('gi++;showGram();anchor("gbox")','Chủ điểm tiếp →','primary'):btn('go('+S.lesson+',4)','Làm bài tập →','primary'))))
}
function answerGram(i){
 const g=l.grammar[gi],q=g.check,ok=q.options[i]===q.answer
 document.querySelectorAll('.gopt').forEach((b,n)=>b.className='gopt '+(n===i?ok?'success':'fail':''))
 draw('solution','<div class="end">'+box(label(ok?'Chính xác':'Cùng xem lại')+cn(g.zh)+muted(g.py)+'<p>'+g.vi+'</p>'+mix(g.why),ok?'mint':'peach')+'</div>')
}
function refbtn(n){let x=D.reference[n-1];return '<button class="jump" onclick="openSet(gAll,'+(x.page-1)+')"><b>'+num(x.id)+'</b><span>'+mix(x.topic)+'</span><small>tr. '+x.page+' ↗</small></button>'}
function work(){
 quiz=l.quiz;qi=0;ans=[]
 return '<div id="paper"></div>'+section('Ôn từ và ngữ pháp',muted('Câu hỏi do web biên soạn · có giải thích')+'<div id="q" class="end"></div>')+
 pages(l.practice,'Textbook · luyện tổng hợp, đóng vai và mở rộng')+(l.extension.length?pages(l.extension,'Workbook · mở rộng từ và cụm từ'):'')+section('Ghi chú và câu trả lời mở',note('ex'+l.id))
}
function examPage(){return '<h1>Đề ôn cuối khóa</h1><p>25 câu đọc hiểu và 5 câu chọn chữ theo pinyin. Giữ số câu trong đề gốc để dễ đối chiếu.</p><div id="paper"></div>'}
function cur(){return mode==='exam'?D.exam:l.workbook}
function record(p){return S.wb[p.page]??={ans:[],done:false}}
function selectWB(j,v){let z=record(cur()[wi]);if(z.done)return;z.ans[j]=v;save();sheet()}
function gradeWB(){let p=cur()[wi],z=record(p);if(z.done){z.ans=[];z.done=false}else if(p.keys.every((_,i)=>z.ans[i]))z.done=true;else return toast('Bạn còn câu chưa chọn.');save();sheet()}
function paper(){
 rememberPart(mode==='exam'?'exam':'work',wi);
 const a=cur(),p=a[wi]
 draw('paper',section(mode==='exam'?'Làm đề theo nhóm câu':'Workbook · Bài '+num(l.id),'<div id="score"></div>'+row(a.map((x,i)=>btn('wi='+i+';paper()',x.start+'–'+(x.start+x.keys.length-1)+' · '+x.title,i===wi?'active':'soft')).join(''))+
 '<div class="spread"><div>'+btw(muted(docpage(p.page))+view([p.page],'Phóng to'))+'<img alt="'+docpage(p.page)+'" class="repro" data-page="'+p.page+'" onclick="openSet([cur()[wi].page])"></div><div id="sheet"></div></div>'+muted('Đáp án tham khảo do web tự giải từ đề. Đối chiếu câu hỏi trên bản in.')))
 sheet()
}
function sheet(){
 const a=cur(),p=a[wi],z=record(p),letters=p.keys[0].match(/[A-F]/),total=a.reduce((n,x)=>n+x.keys.length,0),done=a.reduce((n,x)=>n+(record(x).done?x.keys.length:0),0),score=a.reduce((n,x)=>n+(record(x).done?x.keys.filter((k,j)=>record(x).ans[j]===k).length:0),0)
 draw('score',btw(label('Đã chấm '+done+' / '+total)+muted('Đúng '+score+' câu'))+pr(done,total))
 draw('sheet',label(p.title)+(letters?'':muted('Chọn chữ khớp với pinyin trong ô trống.'))+p.keys.map((k,j)=>'<div class="answerRow"><b>'+(j+p.start)+'</b>'+p.options.map((op,v)=>btn('selectWB('+j+',cur()[wi].options['+v+'])',letters?op:cn(op),z.done?(op===k?'success':z.ans[j]===op?'fail':''):(z.ans[j]===op?'chosen':''))).join('')+'</div>').join('')+(z.done?box('Đúng '+p.keys.filter((k,j)=>k===z.ans[j]).length+' / '+p.keys.length+' · '+mix(p.keys.join(' · ')),'mint'):'')+row(btn('gradeWB()',z.done?'Làm lại':'Chấm nhóm này',z.done?'soft':'primary')+(wi+1<a.length?btn('wi++;paper();anchor("paper")','Nhóm tiếp →'):''))
 )
}
function ref(){
 return '<h1>Tra cứu</h1>'+section('Từ điển',muted('214 lượt từ và tên riêng theo bài. Sáu mục của danh sách 200 từ không có mục riêng trong bảng từ cuối sách. Chúng nằm ở nhóm bổ sung.') +row(btn("findWords(true)",'Xem đủ 200 mục theo thứ tự PDF','soft')+btn("search='';$('inputWord').value='';findWords()",'Nhóm bổ sung','soft'))+'<input class="lookup" id="inputWord" placeholder="Hán tự, pinyin hoặc nghĩa Việt" value="'+esc(search)+'" oninput="search=this.value;findWords()"><div id="wordlist"></div>')+
 section('Tra nhanh 45 điểm ngữ pháp',L.map((d,i)=>'<details><summary>Bài '+num(i+1)+' · '+d.title+'</summary>'+d.grammar.map((g,j)=>'<button class="jump" onclick="go('+i+',3);gi='+j+';showGram()"><b>'+num(g.id)+'</b><span>'+mix(g.title)+'</span><span>→</span></button>').join('')+'</details>').join(''))+
 section('78 chủ điểm bổ sung',muted('Số thứ tự theo tài liệu ngữ pháp riêng. Mở một mục rồi chuyển trang nếu phần giải thích còn tiếp. Khi khác cách trình bày, ưu tiên giáo trình theo bài.')+'<input class="lookup" placeholder="Tìm theo số, tiếng Việt hoặc chữ Hán" oninput="findRefs(this.value)"><div id="refs">'+D.reference.map(x=>refbtn(x.id)).join('')+'</div>')
}
const norm=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f ’']/g,'').replaceAll('đ','d')
function findRefs(t){draw('refs',D.reference.filter(x=>norm(num(x.id)+x.topic).includes(norm(t))).map(x=>refbtn(x.id)).join('')||muted('Chưa có kết quả.'))}
function findWords(catalog=false){
 let a=all.filter(v=>search?norm(v.zh+v.vi+v.py+(v.id||'')).includes(norm(search)):!v.n)
 if(catalog){a=Array.from(new Map(all.filter(x=>x.id).map(x=>[x.id,x])).values()).sort((a,b)=>a.id-b.id)}
 draw('wordlist',muted(catalog?'200 mục · 301 – 500 · nghĩa và ví dụ đã biên tập theo ngữ cảnh':search?a.length+' kết quả':'Từ bổ sung · tìm kiếm để xem mọi bài')+a.map(x=>'<div class="entry">'+item(x)+'<details><summary>Ví dụ'+(x.id?' · mục '+x.id:'')+'</summary>'+cn(x.example.zh)+muted(x.example.py)+mix(x.example.vi)+'</details></div>').join(''))
}
function info(){draw('modal','<div class="tools between"><h2>Học cùng Heo</h2>'+btn("$('modal').close()",'Đóng')+'</div>'+section('Một vòng học','<p>Xem tranh khởi động, lật thẻ, đọc ba hội thoại và một bài đọc. Đổi vai để tự nhớ câu. Mỗi hội thoại đi cùng một mục ngữ pháp.</p><p>Nhấn vào ảnh để phóng to. Bản in giữ pinyin và nghĩa trong sách. Nghĩa từng lượt trên web do người biên soạn diễn giải. Bài tập trên bản in làm ở ô ghi chú. Dùng nút chấm cho các nhóm câu có lựa chọn.</p><p>Chữ Hán dùng KaiTi nếu thiết bị có cài. Phông dự phòng là LXGW WenKai. Ảnh sách giữ nguyên chữ in. Nút loa trên thẻ dùng giọng tổng hợp của máy, có thể đọc sai từ đa âm.</p><p>Kết nối đồng bộ trên trang chủ để lưu tiến độ và mở ảnh sách riêng. Bạn cũng có thể chọn file Vi-vu-HSK2-3.0.html để xem ảnh trên máy.</p>'));$('modal').showModal()}
$('modal').onclose=()=>draw('modal','')
if(S.part?.lesson===S.lesson&&Number.isInteger(S.part.index)&&S.part.index>=0){
 const {name,index}=S.part;
 if(name==='dialog'&&L[S.lesson].dialogs[index])dialogIndex=index;
 if(name==='grammar'&&L[S.lesson].grammar[index])gi=index;
 if(name==='work'&&mode==='lesson'&&L[S.lesson].workbook[index])wi=index;
 if(name==='exam'&&mode==='exam'&&D.exam[index])wi=index;
}
render(false);
