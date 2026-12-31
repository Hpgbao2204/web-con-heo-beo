'use strict';
const params=new URLSearchParams(location.search);
const lesson=catalog.find(b=>b.no===params.get('truyen'));
const main=$('main');
const libraryUrl=location.protocol==='file:'?'index.html':'./';
const keyFor=b=>'heo.tuvung.lesson.'+b.no;
const normal=s=>s.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d');
const shuffle=a=>{
  const result=[...a];
  for(let i=result.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [result[i],result[j]]=[result[j],result[i]];
  }
  return result;
};
function go(id){
  const target=$(id);
  target.focus({preventScroll:true});
  target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
function library(){
  document.body.classList.add('library');
  const topics=[...new Set(catalog.flatMap(b=>b.terms.map(t=>t.topic)))].sort((a,b)=>a.localeCompare(b,'vi'));
  main.innerHTML=`<div class="shelfHead"><div><div class="origin">Tiếng Anh qua truyện</div><h1>Heo học từ vựng</h1></div>
    <button data-remind class="chip">${icon('clock')} Nhắc ôn từ</button></div>
    <div class="tools"><div class="pickers">
    <select id="topic" aria-label="Chủ đề"><option value="">Tất cả chủ đề</option>${topics.map(t=>'<option>'+t+'</option>').join('')}</select>
    <select id="state" aria-label="Tiến độ"><option value="">Mọi tiến độ</option><option value="new">Chưa đọc</option><option value="read">Đã đọc</option><option value="quiz">Đã nối xong</option><option value="done">Đã luyện chép</option></select></div>
    <label class="search">${icon('text')}<input aria-label="Tìm truyện hoặc từ" type="search" placeholder="Tìm tên truyện hoặc từ vựng"></label></div>
    <div class="order"><strong role="status" id="result"></strong><button id="clear">Xóa bộ lọc</button></div><div id="books"></div>`;
  const search=$('.search input'),topic=$('#topic'),state=$('#state');
  search.value=params.get('q')||'';
  topic.value=params.get('topic')||'';
  state.value=params.get('state')||'';
  function render(){
    const q=normal(search.value);
    let n=0;
    $('#books').innerHTML=catalog.map(b=>{
      const p=read(keyFor(b));
      const filtered=b.terms.filter(t=>!topic.value||t.topic===topic.value);
      if(!filtered.length||!normal([b.no,b.title,...filtered.flatMap(t=>[t.word,t.meaning])].join(' ')).includes(q))return '';
      if(state.value && (state.value==='new'?p.read:!p[state.value]))return '';
      n++;
      const status=p.done?'Đã luyện chép':p.quiz?'Đã nối xong':p.read?'Đã đọc':'';
      return `<section class="bookCard"><a href="${b.href}"><span class="art"><img loading="${n<=8?'eager':'lazy'}" alt="" width="360" height="360" src="${b.art}"><b>${b.no}</b></span>
        <div class="label"><small>${b.terms.length} từ${status?' · '+status:''}</small><h2>${b.title}</h2></div></a>
        <div class="links"><a href="${b.href}">Đọc truyện →</a><a href="${b.href}#chep">Luyện chép</a></div></section>`;
    }).join('')||'<p class="empty">Chưa có truyện phù hợp. Hãy thử từ khóa hoặc chủ đề khác.</p>';
    $('#result').textContent=n===catalog.length?n+' truyện':n+' / '+catalog.length+' truyện';
    $('#clear').hidden=!q&&!topic.value&&!state.value;
  }
  function update(){
    const url=new URL(location.href);
    for(const [k,v] of Object.entries({q:search.value,topic:topic.value,state:state.value})){
      if(v)url.searchParams.set(k,v);else url.searchParams.delete(k);
    }
    if(location.protocol!=='file:')history.replaceState(null,'',url);
    render();
  }
  $('#clear').onclick=()=>{search.value=topic.value=state.value='';update()};
  search.oninput=topic.onchange=state.onchange=update;
  render();
  addEventListener('pageshow',e=>{if(e.persisted)render()});
  if(location.hash==='#on-tu')notebook();
}
function showLesson(b){
  document.title=b.title+' · Heo học từ vựng';
  const progress=read(keyFor(b));
  function checkpoint(key,value){
    if(value===undefined)delete progress[key];else progress[key]=value;
    write(keyFor(b),progress);
  }
  const mark=k=>checkpoint(k,true);
  mark('read');
  const {terms}=b;
  const next=catalog[Number(b.no)];
  const pattern=new RegExp('(?<![\\p{L}])('+terms.map(t=>t.word).sort((a,b)=>b.length-a.length).join('|')+')(?![\\p{L}])','giu');
  const prose=b.paragraphs.map(p=>'<p>'+p.replace(pattern,w=>{
    const term=terms.find(t=>t.word.toLowerCase()===w.toLowerCase());
    return '<button class="target" lang="en" data-term="'+term.key+'">'+w+'</button>';
  })+'</p>').join('');
  main.classList.add('lesson');
  main.innerHTML=`<div class="row"><a class="back" href="${libraryUrl}">← Thư viện</a><a class="back" href="#chep">Luyện chép ↓</a></div>
  <div class="hero"><img src="${b.art}" width="150" height="150" alt="">
    <div><div class="origin">Truyện ${b.no} · ${terms.length} từ</div><h1>${b.title}</h1>
    <div class="jumps"><a href="#quiz">Mini Quiz</a><a href="#notebook">Vocabulary Notebook</a></div></div></div>
  <section id="story">${prose}</section>
  ${b.note?'<p class="hint">'+b.note+'</p>':''}
  <section class="sheet" id="quiz" tabindex="-1"></section>
  <section class="sheet" id="notebook" tabindex="-1"><div class="row"><h2>Vocabulary Notebook</h2><span class="total">${terms.length} từ</span></div>
    <button class="chip" id="openNotes">Xem từ vựng</button>
    <div id="entries" hidden><p class="hint">Bấm loa để nghe lại, hoặc lưu từ vào sổ để ôn sau.</p>
    ${terms.map(t=>`<div class="term"><div class="row"><h3 lang="en">${t.word}</h3>${soundButton(t.key)}${saveButton(t.key)}</div>
      <div class="phonetics">${t.ipa} <small>${t.part}</small></div><p>${t.meaning}</p>
      <p class="example" lang="en">${dictionary[t.key][3].replace(new RegExp(t.word,'i'),'<b>$&</b>')}</p></div>`).join('')}
    <button class="primary" id="practice">Luyện chép ↓</button></div></section>
  <section class="sheet" id="chep" tabindex="-1"><h2>Luyện chép</h2><p class="accent">Nhìn tiếng Việt, gõ lại tiếng Anh</p>
  <div class="choices"><label>Lấy từ<select id="source"><option value="story">Truyện ${b.no} · ${b.title}</option><option value="saved">Từ đã lưu trong truyện</option></select></label>
  <label>Loại<select id="kind"><option value="">Tất cả từ loại</option>${[...new Set(terms.map(t=>t.part))].map(t=>'<option>'+t+'</option>').join('')}</select></label>
  <label>Số từ<select id="amount"><option value="0">Tất cả</option><option>5</option>${terms.length>10?'<option>10</option>':''}</select></label></div>
  <div id="deck"></div></section>
  <div class="row"><a class="back" href="${libraryUrl}">← Thư viện</a>${next?'<a class="back" href="'+next.href+'">Truyện tiếp →</a>':''}</div>`;
  $$('.target').forEach(btn=>btn.onclick=()=>quickLookup(btn,btn.dataset.term));
  $('#size').hidden=false;
  const sizes=[19,21,23,17];
  let font=Number(read('heo.tuvung.size').i)||0;
  const resize=()=>main.style.setProperty('--story-size',sizes[font]+'px');
  $('#size').onclick=()=>{font=(font+1)%sizes.length;resize();write('heo.tuvung.size',{i:font})};
  resize();
  function openNotes(){
    $('#entries').hidden=false;
    $('#openNotes').hidden=true;
  }
  if(progress.quiz||location.hash==='#notebook')openNotes();
  $('#openNotes').onclick=openNotes;
  $('.jumps a[href="#notebook"]').onclick=openNotes;
  matching(terms,()=>{mark('quiz');openNotes()},progress.pairs,pairs=>checkpoint('pairs',pairs));
  typing(terms,()=>mark('done'),progress.practice,state=>checkpoint('practice',state));
  $('#practice').onclick=()=>go('#chep');
  if(['#quiz','#notebook','#chep'].includes(location.hash))requestAnimationFrame(()=>$(location.hash).scrollIntoView());
}

// Short rounds keep both columns in reach on a phone.
function matching(terms,onComplete,saved,save){
  const quiz=$('#quiz');
  const groups=Math.ceil(terms.length/5);
  const size=Math.ceil(terms.length/groups);
  const matched=new Set(terms.filter(t=>saved?.includes(t.key)).map(t=>t.key));
  let count=matched.size,wrong=0;
  const colors=['#cc326e','#287863','#6652b2','#ab5816','#276aa3'];
  function round(){
    const offset=count-count%size;
    const left=terms.slice(offset,offset+size);
    const right=shuffle(left);
    if(left.every((t,i)=>t===right[i]))right.push(right.shift());
    const option=(t,side,i)=>`<button data-key="${t.key}" data-side="${side}" aria-pressed="false"><span>${side==='word'?offset+i+1:String.fromCharCode(65+i)}</span>${side==='word'?t.word:t.definition}</button>`;
    quiz.innerHTML=`<div class="row"><h2>Mini Quiz</h2><span class="total"></span></div>
      <p class="hint">Lượt ${Math.floor(offset/size)+1}/${groups} · Chạm một từ rồi chạm định nghĩa đúng để nối.</p>
      <div class="board" lang="en"><div>${left.map((t,i)=>option(t,'word',i)).join('')}</div>
      <svg aria-hidden="true"></svg><div>${right.map((t,i)=>option(t,'meaning',i)).join('')}</div></div>
      <p class="feedback" role="status"></p>`;
    const board=$('.board'),feedback=$('#quiz .feedback'),pairs=[];
    const progress=()=>$('#quiz .total').textContent=count+' / '+terms.length+' cặp';
    progress();
    function draw(){
      const rect=board.getBoundingClientRect();
      $('.board svg').innerHTML=pairs.map(([a,b,color])=>{
        const r=a.getBoundingClientRect(),s=b.getBoundingClientRect();
        return `<line x1="${r.right-rect.left}" y1="${r.top+r.height/2-rect.top}" x2="${s.left-rect.left}" y2="${s.top+s.height/2-rect.top}" stroke="${color}" stroke-width="2.5"/>`;
      }).join('');
    }
    const watcher=new ResizeObserver(draw);
    watcher.observe(board);
    function connect(a,b){
      const color=colors[pairs.length];
      for(const el of [a,b]){
        el.disabled=true;
        el.style.setProperty('--pair',color);
      }
      pairs.push([a,b,color]);
    }
    left.forEach((t,i)=>{
      if(matched.has(t.key))connect(board.children[0].children[i],board.children[2].children[right.indexOf(t)]);
    });
    draw();
    let first=null;
    board.onclick=e=>{
      const btn=e.target.closest('button');
      if(!btn||btn.disabled)return;
      feedback.textContent='';
      if(first)first.setAttribute('aria-pressed','false');
      if(first===btn){first=null;return}
      if(!first||first.dataset.side===btn.dataset.side){
        first=btn;first.setAttribute('aria-pressed','true');return;
      }
      const [a,b]=first.dataset.side==='word'?[first,btn]:[btn,first];
      first=null;
      if(a.dataset.key!==b.dataset.key){
        wrong++;
        feedback.textContent='Chưa khớp, thử nối lại nhé.';
        for(const el of [a,b])el.animate([{background:'#ffd8df'},{background:'#fff'}],450);
        return;
      }
      connect(a,b);
      matched.add(a.dataset.key);
      save(matched.size===terms.length?undefined:[...matched]);
      draw();count++;progress();
      if(pairs.length<left.length)return;
      const final=count===terms.length;
      feedback.textContent=final?'Đã nối đúng tất cả các cặp!':'Đúng hết rồi! Sang lượt tiếp theo…';
      if(final)onComplete();
      setTimeout(()=>{
        watcher.disconnect();
        if(!final){round();go('#quiz');return}
        quiz.innerHTML=`<h2>Mini Quiz</h2><p class="accent" role="status">Đã nối đúng ${count}/${count} cặp · ${wrong?'Thử lại '+wrong+' lần':'Đúng ngay lần đầu!'}</p><button class="chip">Nối lại</button>`;
        $('#quiz button').onclick=()=>{count=wrong=0;matched.clear();round()};
        if(!popup.open)go('#notebook');
      },650);
    };
  }
  round();
}
function typing(terms,onComplete,saved,save){
  const source=$('#source'),kind=$('#kind'),amount=$('#amount'),deck=$('#deck');
  const normalizeAnswer=s=>s.toLowerCase().trim().replace(/\s+/g,' ').replace(/[–—‑]/g,'-');
  function start(resume=false){
    if(resume===true){
      source.value=saved.source;kind.value=saved.kind;amount.value=saved.amount;
    }else if(saved){save(undefined);saved=null}
    const pool=terms.filter(t=>(source.value==='story'||notebookData[t.key])&&(!kind.value||t.part===kind.value));
    if(!pool.length){
      deck.innerHTML='<p class="hint">Chưa có từ phù hợp trong truyện này.</p><button class="chip">Chép tất cả từ</button>';
      $('#deck button').onclick=()=>{source.value='story';kind.value='';amount.value='0';start()};
      return;
    }
    const find=key=>pool.find(t=>t.key===key);
    const pending=saved?.queue?.map(find).filter(Boolean);
    const queue=pending?.length?pending:shuffle(pool).slice(0,+amount.value||pool.length);
    const total=pending?.length?saved.total:queue.length,missed=new Set(saved?.missed.map(find).filter(Boolean));
    function rememberDeck(){
      saved=queue.length?{source:source.value,kind:kind.value,amount:amount.value,total,
        queue:queue.map(t=>t.key),missed:[...missed].map(t=>t.key)}:undefined;
      save(saved);
      if(!queue.length&&total===terms.length)onComplete();
    }
    function next(){
      if(!queue.length){

        deck.innerHTML=`<div class="practice"><h3>Đã chép xong ${total} từ!</h3><p>Đúng ngay lần đầu ${total-missed.size}/${total} từ.</p>
        ${missed.size?'<p class="hint">Từ đã luyện lại · '+[...missed].map(t=>t.word).join(', ')+'</p>':''}<button class="primary">Chép lượt nữa</button></div>`;
        $('#deck button').onclick=start;return;
      }
      const item=queue[0],answer=item.word;
      deck.innerHTML=`<p class="accent">Đã chép ${total-queue.length}/${total} từ</p>
      <form class="practice"><small>${item.part}</small><h3>${item.meaning}</h3>
      <p lang="en" id="mask"></p><input id="answer" type="text" aria-label="Gõ tiếng Anh vào đây" placeholder="Gõ tiếng Anh vào đây" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" lang="en">
      <p role="status" class="feedback"></p><div class="buttons">
      <button class="primary" type="submit">Kiểm tra</button>
      <button class="chip" type="button" id="hint">Gợi ý</button><button class="chip" type="button" id="reveal">Xem từ</button></div></form>`;
      const field=$('#answer'),submit=$('#deck .primary'),mask=$('#mask'),info=$('#deck .feedback');
      let hints=0,copy=false,ok=false;
      function hint(){
        let i=0;
        mask.textContent=answer.replace(/[a-z]/gi,c=>i++<hints?c:'_');
      }
      hint();
      function reveal(){
        copy=true;missed.add(item);
        mask.textContent=answer;info.textContent='Nhìn từ và chép lại nhé.';
        $('#hint').hidden=$('#reveal').hidden=true;
        field.value='';field.focus();speakWord(item.key);
      }
      $('#hint').onclick=()=>{
        if(++hints>=answer.replace(/[^a-z]/gi,'').length)return reveal();
        hint();field.focus();
      };
      $('#reveal').onclick=reveal;
      $('.practice').onsubmit=e=>{
        e.preventDefault();
        if(ok){next();$('#answer')?.focus();return}
        if(!field.value.trim()){field.focus();return}
        if(normalizeAnswer(field.value)!==normalizeAnswer(answer)){
          if(!copy)return reveal();
          info.textContent='Chưa khớp, thử lại nhé.';field.select();return;
        }
        ok=true;field.readOnly=true;queue.shift();
        if(copy)queue.splice(Math.min(3,queue.length),0,item);
        rememberDeck();
        $('#deck .accent').textContent='Đã chép '+(total-queue.length)+'/'+total+' từ';
        mask.textContent=answer;
        $('#hint').hidden=$('#reveal').hidden=true;
        submit.textContent=queue.length?'Từ tiếp':'Xem kết quả';
        info.textContent=copy?'Đúng rồi! Từ này sẽ quay lại.':'Đúng rồi!';
        info.classList.add('good');submit.focus({preventScroll:true});speakWord(item.key);
      };
    }
    next();
  }
  $('.choices').onchange=start;
  document.addEventListener('click',e=>{
    if(source.value==='saved'&&e.target.closest('[data-save],[data-remove]'))start();
  });
  start(!!saved);
}
if(lesson)showLesson(lesson);else library();
