// Shared by both levels. Drafts live in the existing course state for backup and sync.
const Study=(()=>{
  const sets=new Map();
  const clean=v=>String(v??'').normalize('NFKC').replace(/[\s。！？，,.!?]/g,'').toLowerCase();
  const same=(v,a)=>clean(v)===clean(a);
  const data=id=>S.practice?.[id]||{};
  const result=(id,i)=>data(id)[i]||{};
  const score=(id,items)=>items.filter((r,i)=>result(id,i).ok).length;
  function persist(id,i,value,flush=true){
    S.practice??={};
    S.practice[id]??={};
    S.practice[id][i]=value;
    if(flush)save();
    if(!local)toast('Chưa lưu được. Kiểm tra quyền lưu của trình duyệt.');
  }
  function choices(item,pool,i,answer){
    return '<div class="choices">'+pool.map((option,j)=>
      '<button type="button" data-choose="'+j+'" aria-pressed="'+same(answer,option)+'">'+mix(option)+'</button>'
    ).join('')+'</div>';
  }
  function solution(r,status){
    if(!status.checked)return '';
    if(!status.value)return '<span>Chưa trả lời</span>';
    const full=r.q.split('~').pop().replace(/\[\]/g,r.a);
    const spoken=r.q.includes('[]')?full.replace(/\([a-züā-ǜ]+\)/gi,''):r.a;
    return '<strong>'+(status.ok?'✓ Đúng':'Cần sửa')+'</strong> '+(status.ok?'':mix(r.a))+
      (r.py?'<div class="py">'+esc(r.py)+'</div>':'')+(r.why?'<div>'+mix(r.why)+'</div>':'')+
      (/[一-鿿]/.test(spoken)?audio(spoken):'');
  }
  function question(id,r,i,group){
    const status=result(id,i),value=status.value??'';
    const parts=r.q.split('~'),text=parts.pop();
    const typed=text.includes('[]');
    const label='Câu '+((group.start||1)+i);
    const input='<input type="text" lang="zh" aria-label="'+label+'" value="'+esc(value)+'" maxlength="48" autocomplete="off" autocapitalize="off" spellcheck="false">';
    const prompt=mix(text).replace('[]',input).replace('[]','<span class="repeat">'+(value?esc(value):'__')+'</span>');
    const spoken=text.replace(/\[\]/g,'，');
    return '<div class="studyItem" data-row="'+i+'"><div class="stepId">'+((group.start||1)+i)+'</div><div>'+
      (parts.length?muted(mix(parts[0])):'')+'<div class="stem">'+prompt+
      (!typed&&/[一-鿿]/.test(spoken)&&!group.silent?audio(spoken):'')+'</div>'+
      (typed&&group.bank?.length>1?'<details class="pickWords"><summary>Chọn từ gợi ý</summary>'+choices(r,group.bank,i,value)+'</details>':
      typed?'':choices(r,r.options,i,value))+
      '<div aria-live="polite" class="studyComment '+(status.ok?'right':'again')+'">'+solution(r,status)+'</div></div></div>';
  }
  function drill(id,group){
    sets.set(id,group);
    const total=group.items.length, points=score(id,group.items);
    return '<div class="study" data-study="'+id+'">'+btw(label(group.title)+'<b class="studyScore">'+points+' / '+total+' đúng</b>')+
      (group.hint?muted(mix(group.hint)):group.bank?.length?muted('Gõ chữ Hán hoặc mở gợi ý để chọn từ.'):muted('Chọn đáp án cho từng câu rồi kiểm tra.'))+
      group.items.map((r,i)=>question(id,r,i,group)).join('')+
      '<div class="row studyActions"><button type="button" class="primary" data-grade>Kiểm tra đáp án</button>'+
      '<button type="button" data-again>Làm lại</button><small role="status"></small></div></div>';
  }
  function refresh(el,id,group){
    const points=score(id,group.items);
    el.querySelector('.studyScore').textContent=points+' / '+group.items.length+' đúng';
    const parent=el.closest('[data-books]');
    if(parent){
      const list=parent.dataset.books==='exam'?activities.exam:activities.books[S.lesson];
      parent.querySelector('.booktotal').textContent=total(parent.dataset.books,list);
      const tab=parent.querySelector('[aria-current="step"]');
      tab.textContent=group.title+(points===group.items.length?' ✓':'');
    }
  }
  function edit(el,row,option){
    const i=+row.dataset.row,id=el.dataset.study,group=sets.get(id);
    const field=row.querySelector('input');
    const value=option??field.value;
    if(field&&option!=null){field.value=value;row.querySelector('details').open=false}
    const echo=row.querySelector('.repeat');
    if(echo)echo.textContent=value||'__';
    row.querySelectorAll('[data-choose]').forEach((button,j)=>button.setAttribute('aria-pressed',same(value,(group.items[i].options||group.bank)[j])));
    row.querySelector('.studyComment').replaceChildren();
    persist(id,i,{value});
    el.querySelector('small[role]').textContent=local?'Đã lưu':'Chưa lưu';
    refresh(el,id,group);
  }
  document.addEventListener('input',e=>{
    if(e.target.matches('[data-study] input'))edit(e.target.closest('[data-study]'),e.target.closest('[data-row]'));
  });
  document.addEventListener('click',e=>{
    const button=e.target.closest('button'),el=button?.closest('[data-study]');
    if(!el)return;
    const id=el.dataset.study,group=sets.get(id);
    if(button.hasAttribute('data-choose')){
      const row=button.closest('[data-row]'),r=group.items[+row.dataset.row];
      edit(el,row,(r.options||group.bank)[+button.dataset.choose]);
    }else if(button.hasAttribute('data-grade')){
      let empty=0,wrong=0;
      el.querySelectorAll('[data-row]').forEach((row,i)=>{
        const r=group.items[i],value=(row.querySelector('input')?.value??result(id,i).value??'').trim();
        const ok=same(value,r.a);
        if(!value)empty++;else if(!ok)wrong++;
        const checked={value,checked:true,ok};
        persist(id,i,checked,i===group.items.length-1);
        const comment=row.querySelector('.studyComment');
        comment.className='studyComment '+(ok?'right':'again');
        comment.innerHTML=solution(r,checked);
      });
      refresh(el,id,group);
      el.querySelector('small[role]').textContent=empty||wrong?wrong+' câu cần sửa · '+empty+' câu trống':'Đúng hết rồi!';
      const first=el.querySelector('.again');
      if(first)first.closest('[data-row]').scrollIntoView({block:'center'});
    }else if(button.hasAttribute('data-again')){
      if(Object.keys(data(id)).length&&!confirm('Làm lại nhóm này và xoá câu trả lời trong nhóm?'))return;
      if(S.practice)delete S.practice[id];
      save();refresh(el,id,group);
      el.scrollIntoView({block:'start'});
      el.outerHTML=drill(id,group);
    }
  });
  const total=(id,list)=>list.reduce((s,g,i)=>s+score(id+'_'+i,g.items),0)+' / '+list.reduce((s,g)=>s+g.items.length,0)+' câu đúng';
  function books(exam=false,index){
    const list=exam?activities.exam:activities.books[S.lesson],id=exam?'exam':'lesson'+l.id;
    const k=index??S.openSet?.[id]??0;
    const i=list[k]?k:0, group=list[i];
    const tabs=list.map((g,j)=>'<button type="button" onclick="Study.open('+exam+','+j+')" '+(i===j?'class="active" aria-current="step"':'')+'>'+g.title+(score(id+'_'+j,g.items)===g.items.length?' ✓':'')+'</button>').join('');
    return '<div id="onlineBook" data-books="'+id+'">'+section(exam?'Luyện đề theo nhóm':'Bài tập · Bài '+num(l.id),
      '<div class="booktotal">'+total(id,list)+'</div>'+row(tabs)+drill(id+'_'+i,group)+
      (i<list.length-1?btn('Study.open('+exam+','+(i+1)+')','Nhóm tiếp →','soft end'):'')
    )+'</div>';
  }
  function open(exam,i){
    S.openSet??={};S.openSet[exam?'exam':'lesson'+l.id]=i;save();
    $('onlineBook').outerHTML=books(exam,i);
    $('onlineBook').scrollIntoView({block:'start'});
  }
  function warm(){
    const options=shuffle(l.words.slice(0,4).map(v=>v.zh));
    const items=l.words.slice(0,4).map(x=>({q:x.vi,a:x.zh,options,py:x.py,why:x.example.vi}));
    return section('Khởi động',drill('warm'+l.id,{title:'Ghép nghĩa với từ',items}));
  }
  function dialogue(i){
    const d=l.dialogs[i],lines=d.lines.filter(r=>r.zh!=='……'&&r.vi);
    const r=lines.find(x=>x.zh.includes('？'))||lines[0];
    const answers=[...new Set([r.vi,...lines.map(x=>x.vi),...l.dialogs.flatMap(x=>x.lines.map(y=>y.vi)).filter(Boolean)])].slice(0,3);
    answers.push(...answers.splice(0,(l.id+i)%answers.length));
    const test=i===3&&activities.read?activities.read[S.lesson]:{q:r.zh,a:r.vi,options:answers,py:r.py};
    return section('Đọc hiểu',drill('chat'+l.id+'_'+i,{title:i===3?'Theo nội dung vừa đọc':'Chọn nghĩa đúng của lời thoại',items:[test]}));
  }
  function usage(x){
    return '<div class="quote">'+cn(x.zh)+audio(x.zh)+'<div class="py">'+esc(x.py)+'</div>'+mix(x.vi)+'</div>';
  }
  function reference(n){
    const x=activities.refs[n-1],r=D.reference[n-1];
    return '<details class="topicCard"><summary>'+num(n)+' · '+mix(r.topic)+'</summary><p>'+mix(x.note)+'</p>'+usage(x)+
      drill('ref'+n,{title:'Thử điền',bank:[x.a,'的','在','了'].filter((v,i,a)=>a.indexOf(v)===i).sort(),items:[{...x,why:x.vi}],hint:'Điền chữ còn thiếu trong câu mẫu.'})+
      view([gAll[r.page-1]],'Đối chiếu bản in')+'</details>';
  }
  function grammar2(g){
    const x=activities.grammar[g.id-1],q=g.check;
    const words=[...new Set([...q.options,x.a])].sort();
    return usage(g)+usage(x)+drill('grammar'+g.id,{title:'Hoàn thành câu',bank:words,items:[
      {q:q.prompt.replace('　','~').replace(/_+/,'[]'),a:q.answer,why:g.why,py:g.py},
      {q:x.vi+'~'+x.q,a:x.a,why:x.vi,py:x.py}
    ]});
  }
  function extension(){
    const picked=l.words.filter(w=>w.zh&&w.example?.zh?.includes(w.zh)).slice(0,5);
    const items=picked.map(w=>({q:w.example.vi+'~'+w.example.zh.replace(w.zh,'[]'),a:w.zh,py:w.example.py,why:w.vi}));
    return items.length?section('Dùng từ trong câu',drill('more'+l.id,{title:'Điền theo nghĩa tiếng Việt',bank:items.map(x=>x.a).sort(),items})):'';
  }
  return {books,open,drill,dialogue,usage,reference,grammar2,warm,extension};
})();
