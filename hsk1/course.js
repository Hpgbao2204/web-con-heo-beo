const $=s=>document.getElementById(s),D=courseData,L=D.lessons,pig=$('pig').innerHTML,art=$('art').innerHTML.replace('PIG',pig),key='vivu.hsk1.v2',oldKey='vivu.hsk1.v1';
let S={lesson:0,tab:0,steps:{},cards:{},note:{},responses:{},wb:{},py:true,vi:true,rate:0.85,exam:[],submitted:false},local=true;
function migrate(old){
 const steps={};for(let i=0;i<15;i++)for(let j=0;j<5;j++)if(old.steps?.[i+'-'+(j===4?5:j)])steps[i+'-'+j]=true;
 return {...old,steps,tab:[0,1,2,3,3,4][old.tab]??0,responses:{},exam:(old.exam||[]).slice(20,40),submitted:!!old.submitted&&old.exam?.length===40}
}
try{const current=localStorage.getItem(key),old=localStorage.getItem(oldKey);Object.assign(S,current?JSON.parse(current):old?migrate(JSON.parse(old)):{})}catch{local=false}
let mode=['lesson','ref','review','exam'].includes(S.mode)?S.mode:'lesson',l,deck=[],card=0,flip=false,filter='all',timer,quiz=[],qi=0,ans=[],built=[],tiles=[],book,pg,scale,playRole='AB',dialogIndex=0,search='',face='vi';
const tabs=D.sections,num=i=>String(i).padStart(2,'0'),esc=t=>String(t??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),cn=t=>'<span class="cn" lang="zh">'+esc(t)+'</span>',mix=t=>esc(t).replace(/[〇㐀-鿿]+/g,s=>'<span lang="zh" style="font-size:1.27em">'+s+'</span>'),btn=(a,t,c='')=>'<button class="'+c+'" onclick="'+a+'">'+t+'</button>',draw=(id,h)=>$(id).innerHTML=h,save=()=>{try{localStorage.setItem(key,JSON.stringify(S))}catch{local=false}},topScroll=()=>window.scrollTo(0,0),shuffle=a=>{a=a.slice();for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},all=L.flatMap(x=>x.words.map(v=>({...v,n:x.id}))),cid=v=>v.zh+'-'+v.vi;
function toast(t){clearTimeout(timer);$('msg').textContent=t;$('msg').style.display='block';timer=setTimeout(()=>$('msg').style.display='none',4500)}
function say(t,speed=S.rate){t=t.replace(/8230415[56]/g,n=>[...n].map(v=>'零幺二三四五六七八九'[v]).join(' ')).replaceAll('2011年','二零一一年');if(!window.speechSynthesis)return toast('Trình duyệt chưa hỗ trợ đọc. Hãy mở phần lời để tự luyện.');speechSynthesis.cancel();let a=new SpeechSynthesisUtterance(t),voices=speechSynthesis.getVoices(),v=voices.find(v=>/^(zh[-_]CN|cmn[-_]CN)/i.test(v.lang))||voices.find(v=>/^(zh|cmn)/i.test(v.lang)&&!/HK|yue/i.test(v.lang));a.lang='zh-CN';if(v)a.voice=v;a.rate=Number(speed);a.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))toast('Máy chưa đọc được tiếng Trung. Hãy cài giọng Phổ thông hoặc mở lời thoại.')};speechSynthesis.speak(a)}
window.speechSynthesis?.getVoices();
function audio(z){return '<button class="speak" aria-label="Nghe tiếng Trung" title="Nghe giọng tổng hợp" data-t="'+esc(z)+'" onclick="say(this.dataset.t)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 5q7 7 0 14"/></svg></button>'}
const section=(t,body,extra='')=>'<div class="panel '+extra+'">'+(t?'<h2>'+t+'</h2>':'')+body+'</div>',label=t=>'<span class="label">'+t+'</span>',muted=t=>'<div class="muted">'+t+'</div>',row=t=>'<div class="row">'+t+'</div>',btw=t=>'<div class="between">'+t+'</div>',box=(t,c='')=>'<div class="box '+c+'">'+t+'</div>',h3=t=>'<h3>'+t+'</h3>',pr=(n,d)=>'<progress value="'+n+'" max="'+(d||1)+'"></progress>',qline=v=>'<div>'+cn(v.zh)+' '+audio(v.zh)+'</div>'+(S.py?'<div class="py">'+v.py+'</div>':'')+(v.vi&&S.vi?'<div>'+v.vi+'</div>':''),go=(i,t=0)=>{S.lesson=i;S.tab=t;mode='lesson';dialogIndex=S.chatIndex?.[i+1]||0;playRole='AB';quiz=[];resetDeck();render();topScroll()},change=m=>{mode=m;quiz=[];filter=m==='review'&&all.some(due)?'due':'all';resetDeck();render();topScroll()},count=i=>tabs.filter((_,j)=>S.steps[i+'-'+j]).length;
function next(){S.steps[S.lesson+'-'+S.tab]=true;if(S.tab<4)go(S.lesson,S.tab+1);else if(S.lesson<14)go(S.lesson+1);else change('exam')}
function render(persist=true){
 window.speechSynthesis?.cancel();l=L[S.lesson];S.mode=mode;if(persist)save();
 let total=L.reduce((s,d,i)=>s+count(i),0),learned=all.filter(v=>S.cards[cid(v)]?.level).length;
 draw('bar','<div class="between top"><a class="brand" aria-label="Về trang chủ" href="'+(location.protocol==='file:'?'../index.html':'../')+'">'+pig+' Tiếng Trung HSK1 2.0</a><div class="nav">'+['Bài học','Ôn thẻ','Tra cứu','Thi thử'].map((t,i)=>{let m=['lesson','review','ref','exam'][i];return btn("change('"+m+"')",t,m===mode?'active':'flat')}).join('')+btn("openBook('t',l.textbook[0])",'Sách gốc')+'</div></div>');
 draw('side',btw('<b>Lộ trình học</b><span class="status">'+Math.round(total/75*100)+'%</span>')+pr(total,75)+muted(total+'/75 phần · '+learned+' từ đã nhớ')+L.map((d,i)=>({0:'01 · Chào hỏi',2:'02 · Làm quen',5:'03 · Đời sống',10:'04 · Kể chuyện'}[i]?'<div class="group">'+{0:'01 · Chào hỏi',2:'02 · Làm quen',5:'03 · Đời sống',10:'04 · Kể chuyện'}[i]+'</div>':'')+btn('go('+i+')','<span class="num '+(count(i)===5?'done':'')+'">'+(count(i)===5?'✓':num(i+1))+'</span>'+d.title,'lesson '+(i===S.lesson&&mode==='lesson'?'active':''))).join(''));
 let mobile='<select aria-label="Chọn bài học" id="mobile" onchange="go(+this.value)">'+L.map((x,i)=>'<option value="'+i+'" '+(i===S.lesson?'selected':'')+'>'+num(i+1)+' · '+x.title+' ('+count(i)+'/5)</option>').join('')+'</select>';
 let content=mode==='lesson'?lesson():mode==='ref'?ref():mode==='review'?review():examPage();
 draw('main',mobile+content+'<div class="foot">'+btw(muted(local?(localStorage.getItem('heo.sync.v1')?'Đã kết nối đồng bộ tiến độ.':'Tiến độ lưu trên trình duyệt này.'):'Trình duyệt chặn lưu tiến độ. Hãy tải bản sao.')+row(btn('backup()','Sao lưu','flat')+btn("$('file').click()",'Khôi phục','flat')+btn('info()','Trợ giúp','flat')))+'<input hidden id="file" type="file" accept=".json" onchange="restore(this)"></div>');
 if($('deck'))deckView();if($('q')){if(mode==='lesson'&&quiz===l.quiz){ans=S.quick?.[l.id]?.ans||[];qi=S.quick?.[l.id]?.qi||0}showQ()}if($('wordlist'))findWords();if($('arr'))orderStart()
}
function lesson(){
 let i=S.lesson,t=S.tab;
 return '<div class="hero"><div>'+label('Bài '+num(l.id)+' / 15　·　'+count(i)+'/5 phần')+'<h1>'+l.title+'</h1>'+cn(l.zh)+muted(l.py)+'</div>'+art+'</div><div class="tabs">'+tabs.map((s,j)=>btn('go('+i+','+j+')',(S.steps[i+'-'+j]?'✓ ':'')+s,j===t?'active':'')).join('')+'</div>'+[intro,words,dialogues,grammar,work][t]()+
 '<div class="between end">'+btn('mark()',(S.steps[i+'-'+t]?'✓ Đã học · Bỏ dấu':'Đánh dấu đã học'),'flat')+btn('next()',t===4?(i===14?'Sang thi thử →':'Sang bài '+num(i+2)+' →'):'Xong · '+tabs[t+1]+' →','primary')+'</div>'
}
function mark(){let k=S.lesson+'-'+S.tab;S.steps[k]=!S.steps[k];render()}
function orig(b,p,t){return btn("openBook('"+b+"',"+p+")",t+' →','bookbutton')}
function intro(){
 let p=l.phonetics;
 return section('',btw(label('Tình huống hôm nay')+orig('t',l.textbook[0],'Textbook · '+l.textbook[0]))+'<p class="intro">'+mix(l.hook)+'</p>'+box('<b>Thử nói trước</b><p>'+mix(l.task)+'</p>'+btn('go(S.lesson,2)','Nghe hội thoại →','soft'),'mint')+btw(muted(l.words.length+' thẻ từ　·　3 hội thoại　·　'+l.grammar.length+' mục ngữ pháp')+btn('go(S.lesson,1)','Học từ vựng →','primary')))+section('Làm nóng giọng',label('Pinyin · '+p.title)+'<p>'+mix(p.guide)+'</p><div class="grid">'+p.examples.map(x=>box(qline(x))).join('')+'</div>'+muted('Nghe một lần, đọc nhại hai lần rồi tự đọc khi che Pinyin. Giọng máy có thể đọc khác khi từ đứng riêng.'))+(p.chart.length?section('Bảng âm · Phần '+l.id,h3('Thanh mẫu')+box(p.chart[0])+h3('Vận mẫu')+box(p.chart[1])+muted('Ghép âm đầu với vần rồi thêm thanh điệu. Ví dụ, m + a → mā (mẹ), m + a → mǎ (ngựa). Với iu và ui, đặt dấu trên nguyên âm đứng sau như liù, shuǐ.')+'<details class="end"><summary>5 câu thường nghe trong lớp</summary>'+l.classroom.map(x=>'<div class="quote">'+qline(x)+'</div>').join('')+'</details>'):'')+Study.warm()+(l.culture?section('Góc văn hóa','<p>'+mix(l.culture)+'</p>'+orig('t',l.textbook[1],'Đọc trang văn hóa')):'')
}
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
function toggles(){return row(btn('S.py=!S.py;render()',S.py?'✓ Pinyin':'Pinyin',S.py?'active':'')+btn('S.vi=!S.vi;render()',S.vi?'✓ Nghĩa Việt':'Nghĩa Việt',S.vi?'active':'')+btn('S.rate=S.rate===0.85?0.65:0.85;render()',S.rate===0.85?'Tốc độ thường':'Đọc chậm'))}
function dialogues(){
 S.chatIndex??={};S.chatIndex[l.id]=dialogIndex;save();let d=l.dialogs[dialogIndex];return section('Nghe và nhập vai',toggles()+'<div class="end">'+row(l.dialogs.map((a,i)=>btn('dialogIndex='+i+';render()',(i+1)+'. '+a.place,i===dialogIndex?'active':'')).join(''))+'</div><div class="end">'+btw(row(['AB','A','B'].map((x,i)=>btn("playRole='"+x+"';render()",['Xem cả hai','Mình là A','Mình là B'][i],playRole===x?'active soft':'soft')).join(''))+btn('playD()','▷ Nghe cả đoạn'))+'</div><div class="srcbar">'+btw('<div>'+label('Textbook · '+d.track+' · '+d.lines.length+' lượt thoại')+(d.sceneZh?cn(d.sceneZh)+' ':'')+'<small>'+d.place+'</small></div>'+orig('t',d.pdfPage,'Trang '+d.printedPage+' · PDF '+d.pdfPage))+'</div>'+d.lines.map((v,i)=>{let r=v.speaker;return '<div class="chat '+(i%2?'b':'')+'"><span class="round">'+r+'</span>'+(playRole===r?'<details><summary>Đến lượt bạn · Xem lời</summary>'+qline(v)+'</details>':box(qline(v)))+'</div>'}).join('')+muted('Chọn vai A hoặc B để che lời của mình. Giọng đọc do thiết bị tổng hợp.'))+Study.dialogue(dialogIndex)+section('Đổi một chi tiết',mix(l.task)+'<details class="end"><summary>Xem câu gợi ý</summary>'+qline(l.model)+'</details>')
}
function playD(){say(l.dialogs[dialogIndex].lines.map(v=>v.zh).join(' '))}
function grammar(){
 const group=activities.grammar[S.lesson];
 const g=l.grammar.map((x,i)=>{
   const r=group.items[i];
   const practice=Study.drill('grammar'+l.id+'_'+i,{title:'Điền vào câu',bank:[...new Set([...group.bank,'的','不','吗'])].sort(),items:[{...r,why:x.note}]});
   return section('',label(x.supplement?'Bổ sung · '+(i+1):'Ngữ pháp · '+num(x.id)+' / 45')+h3(x.title)+'<div class="formula">'+mix(x.formula)+'</div><p>'+mix(x.note)+'</p><div class="quote">'+qline(x.example)+'</div>'+practice)
 }).join('');
 return '<div class="toolbar">'+btw(h3('Ngữ pháp · Bài '+num(l.id))+toggles())+'</div>'+(l.id<3?box('Hai bài đầu tập trung vào phát âm. Các giải thích dưới đây được bổ sung từ lời thoại để bạn dễ dùng trong giao tiếp.','mint'):'')+g+section('Xếp lại câu','<p>Chạm từng cụm theo đúng trật tự. Chạm vào cụm đã chọn để trả lại.</p><div id="arr"></div>')
}
function orderStart(reset=false){const old=S.orders?.[l.id];if(!reset&&old){built=old.built;tiles=old.tiles;return order()}built=[];tiles=shuffle(l.order);if(tiles.join('')===l.order.join(''))tiles.reverse();order()}
function order(){S.orders??={};S.orders[l.id]={built,tiles};save();let complete=built.length===l.order.length,ok=built.join('')===l.order.join('');draw('arr','<div class="answer row">'+built.map((x,i)=>btn('tiles.push(...built.splice('+i+',1));order()',cn(x),'soft')).join('')+'</div>'+row(tiles.map((x,i)=>btn('built.push(...tiles.splice('+i+',1));order()',cn(x),'soft')).join(''))+(complete?box((ok?'Đúng rồi! ':'Thử lại theo mẫu ')+cn(l.order.join(''))+audio(l.order.join('')),ok?'mint':'peach'):'')+btn('orderStart(true)','Xếp lại','end soft'))}
function work(){
 if(!quiz.length){quiz=l.quiz;qi=0;ans=[]}
 return Study.books()+Study.extension()+section('Luyện nhanh · '+l.quiz.length+' câu',(S.responses[l.id]?muted('Lần gần nhất • '+esc(S.responses[l.id].join('/'))+' câu đúng'):'')+'<div id="q"></div>')+section('Tự đặt câu',mix(l.task)+note('task'+l.id)+'<details class="end"><summary>So với câu mẫu</summary>'+cn(l.model.zh)+'<div class="py">'+l.model.py+'</div>'+l.model.vi+'</details>')
}
function note(k){return '<textarea class="end" placeholder="Gõ câu trả lời hoặc ghi chú của bạn…" oninput="S.note[\''+k+'\']=this.value;save()">'+esc(S.note[k])+'</textarea>'}
function examPage(){
 quiz=D.exam;ans=S.exam;qi=S.submitted?quiz.length:Math.min(ans.length,quiz.length-1);
 return '<h1>Thi thử đọc hiểu</h1>'+section('20 câu · 4 nhóm',muted('Đề luyện do người biên soạn tạo. Bạn có thể xem lại trước khi nộp. Kết quả tính theo số câu đúng.')+'<div class="end" id="q"></div>')+Study.books(true)
}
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
function storeQuick(){if(mode==='lesson'&&quiz===l.quiz){S.quick??={};S.quick[l.id]={ans,qi};save()}}
function pick(i){ans[qi]=quiz[qi].options[i];if(mode==='exam'){S.exam=ans;save()}storeQuick();showQ()}
function advance(){if(mode==='exam'&&qi===quiz.length-1){S.submitted=true;save()}qi++;storeQuick();showQ()}
function retry(missed){if(mode==='exam'){S.submitted=false;S.exam=[];ans=S.exam;save()}else{quiz=missed?quiz.filter((x,i)=>x.answer!==ans[i]):mode==='lesson'?l.quiz:quiz;ans=[]}qi=0;storeQuick();showQ()}
function ref(){return '<h1>Tra cứu</h1>'+section('Từ điển của Heo','<input style="width:100%" placeholder="Tìm bằng chữ Hán, Pinyin hoặc tiếng Việt…" oninput="search=this.value;findWords()" value="'+esc(search)+'"><div id="wordlist" class="end"></div>')+section('Ngữ pháp · 45 mục và 4 ghi chú bổ sung',L.map(d=>'<div class="line">'+btn('go('+(d.id-1)+',3)','Bài '+d.id,'soft')+' '+d.grammar.map(g=>mix(g.formula)).join('　·　')+'</div>').join(''))+section('Phụ lục từ ghép',D.extra.map(item).join(''))}
function findWords(){let norm=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f ’']/g,'').replaceAll('đ','d');let a=all.filter(v=>norm(v.zh+v.vi+v.py).includes(norm(search)));draw('wordlist',muted(a.length+' kết quả · 150 từ cốt lõi, 10 từ mở rộng, 21 mục ghép và cách dùng, 6 tên riêng.')+a.map(item).join(''))}
const sheets=L.flatMap(x=>x.reading).concat(D.originalExam);
function openBook(b,p){book=b;pg=p;scale=100;let dialog=$('modal');if(!dialog.open)dialog.showModal();bookView()}
function bookView(){
 const pages=book==='t'?Array.from({length:142},(_,i)=>i+1):D.workbookPages;
 if(!pages.includes(pg))pg=pages[0];
 let idx=pages.indexOf(pg),path=book+pg,s=book==='w'?sheets.find(x=>x.page===pg):null;
 let picker='<select aria-label="Trang PDF" onchange="pg=Number(this.value);bookView()">'+pages.map(p=>'<option value="'+p+'" '+(p===pg?'selected':'')+'>PDF '+p+'</option>').join('')+'</select>';
 draw('modal','<div class="tools between">'+row(btn("openBook('t',l.textbook[0])",'Textbook',book==='t'?'active':'')+btn("openBook('w',l.workbookPages[0])",'Workbook',book==='w'?'active':''))+row(btn("pg="+pages[Math.max(idx-1,0)]+";bookView()",'←')+picker+btn("pg="+pages[Math.min(pages.length-1,idx+1)]+";bookView()",'→')+btn("zoom(-25)",'−')+btn('zoom(25)','+')+btn("$('modal').close()",'Đóng ×','primary'))+'</div><div class="spread"><div class="paper"><div id="pageStatus" role="status">Đang mở trang…</div><img id="scan" alt="Trang '+pg+'" style="width:'+scale+'%" hidden></div><div class="rail">'+(s?section('Phiếu trả lời','<div id="sheet"></div>'):'')+section('Ghi chú trang '+pg,muted('Số trang tính theo PDF, có cả bìa.')+note(path))+section('Đến nhanh',row(orig('t',9,'Mục lục')+orig('t',133,'Bảng từ')+orig('w',7,'Bài tập')+orig('w',127,'Đề đọc')))+ '</div></div>');
 loadPage(path,$('scan'),$('pageStatus'));
 if(s)sheet();$('modal').scrollTop=0
}
function zoom(v){scale=Math.max(75,Math.min(300,scale+v));$('scan').style.width=scale+'%'}
function sheet(){
 let s=sheets.find(x=>x.page===pg),a=S.wb[pg]??={ans:[],done:false};
 draw('sheet',muted('Đáp án tham khảo tự giải theo đề. '+(pg===52?'Câu 29 dùng cùng một từ ở hai chỗ.':''))+[...s.keys].map((c,i)=>row('<b style="width:23px">'+(s.first+i)+'</b>'+[...s.choices[i]].map(k=>btn("tick("+i+",'"+k+"')",k,a.done?(c===k?'success':k===a.ans[i]?'fail':''):a.ans[i]===k?'active':'')).join(''))).join('')+(a.done?'<b>Đúng '+[...s.keys].filter((k,i)=>k===a.ans[i]).length+'/'+s.keys.length+'</b> '+btn("delete S.wb[pg];sheet();save()",'Làm lại'):btn('S.wb[pg].done=true;save();sheet()','Chấm trang','primary')))}
function tick(i,k){if(S.wb[pg].done)return;S.wb[pg].ans[i]=k;save();sheet()}
function info(){draw('modal','<div class="tools between"><b>Hướng dẫn học</b>'+btn("$('modal').close()",'Đóng ×')+'</div>'+section('Bắt đầu trong 15 phút','<p>3 phút nghe và nhại, 5 phút lật thẻ, 4 phút tự ghép câu và 3 phút trả lời nhanh. Điền trực tiếp hoặc chạm vào từ gợi ý. Mở Sách gốc nếu muốn đối chiếu bản in.</p><p>Nhấn “Xong” để ghi nhận từng phần. Đổi bài bằng danh sách bên trái hoặc hộp chọn trên điện thoại. Dấu đã học do bạn tự đánh giá. Nên sao lưu trước khi đổi trình duyệt.</p><p>Âm thanh dùng giọng Quan thoại của thiết bị. Một số máy cần cài giọng Trung Quốc hoặc kết nối mạng. Mở Sách gốc để tra Textbook hoặc xem các bài đọc đã chọn trong Workbook.</p><p>Chữ tương tác ưu tiên KaiTi. Máy thiếu font sẽ dùng LXGW WenKai. Ảnh sách giữ nguyên kiểu chữ nguồn.</p>')+section('Nguồn học liệu',D.sources.join('<br>')+'<p>'+D.editorial+'</p><p>Ảnh sách ở kho riêng. Kết nối đồng bộ trên trang chủ hoặc chọn file HTML gốc khi mở sách.</p><details><summary>Thông tin font</summary><pre style="white-space:pre-wrap">'+esc($('licenses').textContent)+'</pre></details>'));$('modal').showModal()}
function backup(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({key,state:S})],{type:'application/json'}));a.download='Tien-do-HSK1.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
async function restore(f){try{let x=JSON.parse(await f.files[0].text()),s=x.key===oldKey?migrate(x.state):x.state;if(![key,oldKey].includes(x.key)||!Number.isInteger(s.lesson)||!L[s.lesson]||!Number.isInteger(s.tab)||!tabs[s.tab]||![.85,.65].includes(s.rate)||!Array.isArray(s.exam)||s.exam.length>20||!s.steps||!s.cards||!s.wb||!s.note||!s.responses||!Object.values(s.responses).every(v=>Array.isArray(v)&&v.length===2&&v.every(Number.isInteger)))throw Error();if(confirm('Khôi phục tiến độ HSK1 từ bản sao? Thay đổi cũng sẽ đồng bộ nếu đã kết nối.')){S=s;change('lesson')}}catch{toast('Tệp chưa đúng định dạng sao lưu.')}}
$('modal').onclose=()=>{draw('modal','')};
dialogIndex=S.chatIndex?.[S.lesson+1]||0;
render(false);
