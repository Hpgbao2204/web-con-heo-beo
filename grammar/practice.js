'use strict';
const plain=sentence=>sentence.replace(/\[([^\]]+)\]/g,(_,answers)=>answers.split('/')[0]);
const marked=sentence=>sentence.replace(/\[([^\]]+)\]/g,(_,answers)=>'<mark>'+answers.split('/')[0]+'</mark>');
const cleanAnswer=value=>value.normalize('NFC').trim().toLowerCase()
  .replace(/[’‘ʼ＇\x60]/g,"'").replace(/\s+/g,' ').replace(/\s+([,?!:.])/g,'$1').replace(/[.?!]+$/,'').trim();
// A short form is mandatory in 1.1. Elsewhere allow equivalent common contractions.
const expandAnswer=value=>value
  .replace(/\bwon't\b/g,'will not').replace(/\bcan't\b/g,'cannot')
  .replace(/\b(are|is|was|were|have|has|had|do|does|did|would|could|should|might|must|need)n't\b/g,'$1 not')
  .replace(/\bi'm\b/g,'i am').replace(/\b(you|we|they)'re\b/g,'$1 are')
  .replace(/\b(i|you|we|they)'ve\b/g,'$1 have')
  .replace(/\b(i|you|we|they|she|he|it|there)'ll\b/g,'$1 will');
function wordOrder(s){
  const tokens=plain(s).replace(/[,.?!]/g,'').split(' ');
  return tokens.filter((_,i)=>i%2).reverse().concat(tokens.filter((_,i)=>!(i%2))).join(' / ');
}
function worksheets(n) {
  if(n===1)return beSets;
  const [a,b,instructions,...prompts]=workbook[n];
  const [,,,sample,vi,first,second]=units[n-1];
  const complete=s=>{
    const [sentence,translation]=s.split('~');
    return translation.split('. ')[0]+'~'+sentence;
  };
  return [
    ['Luyện theo mẫu',instructions,...prompts],
    ['Chọn theo ngữ cảnh','Chọn một đáp án cho mỗi câu. Khi chấm bài, đọc giải thích dưới từng câu.',first,second],
    ['Tự viết lại','Dựa vào nghĩa tiếng Việt, điền cụm còn thiếu. Ở câu cuối, dùng tất cả từ gợi ý để viết lại câu mẫu.',complete(a),complete(b),
      vi+' · '+wordOrder(sample)+'~['+plain(sample)+']']
  ];
}
function theory(n){
  if(n===1)return beIntro;
  const [,pattern,rule,sample,vi,,,tip]=units[n-1];
  const pair=workbook[n].slice(0,2).map(s=>{
    const [en,meaning]=s.split('~');
    return '<div><b lang="en">'+marked(en)+'</b><small>'+meaning+'</small></div>';
  }).join('');
  return '<h2>'+pattern+'</h2>'+
    (/\bV(?:[123]|-ing)?\b/.test(pattern)?'<small>V, V1 = động từ nguyên mẫu · V2 = quá khứ · V3 = phân từ quá khứ</small>':'')+
    '<p>'+rule+'</p><div class="example"><b lang="en">'+marked(sample)+'</b><div>'+vi+'</div></div>'+
    '<h3>So sánh hai cách dùng</h3><div class="pairs">'+pair+'</div>'+
    '<p class="tip"><strong>Nhớ thêm</strong> '+tip+'</p>';
}
function parsePrompt(raw){
  const choice=Array.isArray(raw);
  const [text,why]=choice?raw:[raw,''];
  const [label,sentence]=text.includes('~')?text.split('~'):['',text];
  const fields=[];
  const html=sentence.replace(/\[([^\]]+)\]|\{([^}]+)\}/g,(_,key,example)=>{
    const answers=key?key.split('/'):[];
    const size=example?15:Math.min(39,Math.max(6,...answers.map(x=>x.length+2)));
    fields.push({answers,example});
    return choice?'<select lang="en"><option value="">Chọn…</option>'+shuffle(answers).map(a=>'<option>'+a+'</option>').join('')+'</select>':
      '<input lang="en" type="text" size="'+size+'" maxlength="160" autocapitalize="off" autocorrect="off" spellcheck="false" autocomplete="off"'+
      (example?' class="free" placeholder="Ví dụ: '+example+'"':'')+'>';
  });
  return {label,html,why,choice,fields};
}
function mountExercises(host,sets,initial,saveProgress,n){
  const total=sets.reduce((sum,items)=>sum+items.length-2,0);
  const work={...initial};
  let current=work.page||0;
  const status=i=>sets[i].slice(2).filter((_,j)=>work[i+'.'+j]?.result==='ok').length;
  const score=()=>sets.reduce((sum,_,i)=>sum+status(i),0);
  const counts=()=>score()+' / '+total+' câu đúng';
  host.innerHTML='<div class="between"><h2>Bài tập</h2><strong id="points"></strong></div>'+
    '<progress id="bar" max="'+total+'"></progress><div class="row" id="groups"></div>'+
    '<form id="sheet" novalidate></form><div id="complete" role="status"></div>';
  const sheet=$('sheet');
  const tabs=sets.map(([name],i)=>{
    const button=document.createElement('button');
    button.type='button';button.className='pill';button.title=name;
    button.onclick=()=>show(i,true);
    $('groups').append(button);
    return button;
  });
  function meter(){
    const points=score();
    $('points').textContent=counts();
    $('bar').value=points;
    tabs.forEach((button,i)=>{
      button.textContent=(n?n+'.':'Bộ ')+(i+1)+(status(i)===sets[i].length-2?' ✓':'');
      button.setAttribute('aria-pressed',i===current);
      button.setAttribute('aria-label',button.textContent+' · '+sets[i][0]);
    });
    $('complete').textContent=points===total?'Hoàn thành! Bạn đã làm đúng cả '+total+' câu.':'';
    if($('resume'))$('resume').textContent=(Object.keys(work).length?'Làm tiếp':'Làm bài tập')+' · '+counts()+' ↓';
  }
  function commit(){
    work.page=current;
    const correct=score();
    saveProgress({work,correct,total,done:correct===total,review:Object.values(work).some(r=>r?.retry)});
    meter();
  }
  function show(i,scroll){
    current=i;
    const [title,instructions,...prompts]=sets[i];
    $('groups').hidden=sets.length===1;
    sheet.innerHTML='<h3>'+title+'</h3><p class="directions">'+instructions+'</p><div id="items"></div>'+
      '<p id="feedback" role="status"></p><div class="row"><button type="submit" class="primary">Kiểm tra đáp án</button>'+
      '<button type="button" id="resetSet" class="soft">Làm lại nhóm</button>'+
      (sets.length>1?'<button type="button" id="nextSet" class="pill"></button>':'')+'</div>';
    const tasks=prompts.map((raw,j)=>{
      const id=i+'.'+j;
      const {label,html,why,fields,choice}=parsePrompt(raw);
      const row=document.createElement('div');
      row.className='question';
      row.innerHTML='<b>'+(j+1)+'.</b><div>'+(label?'<div class="'+(n===1&&i===4?'scene':'cue')+'">'+label+'</div>':'')+
        '<div class="phrase" lang="en">'+html+'</div><div class="comment"></div></div>';
      $('items').append(row);
      const controls=[...row.querySelectorAll('input,select')];
      const comment=row.querySelector('.comment');
      const answers=fields.map(f=>f.example||f.answers[0]);
      const matches=(value,k)=>{
        const text=cleanAnswer(value);
        if(fields[k].example)return /[\p{L}\d]/u.test(text)&&(fields[k].example!=='22'||/^(?:\d{1,2}|1[01]\d|12\d|[a-z]+(?:[ -][a-z]+)*)$/.test(text));
        if(choice)return cleanAnswer(answers[k])===text;
        return fields[k].answers.some(a=>{
          const expected=cleanAnswer(a);
          if(n===1&&i===0)return expected===text;
          return expandAnswer(expected)===expandAnswer(text);
        });
      };
      function paint(){
        const result=work[id]?.result;
        comment.replaceChildren();
        row.dataset.result=result||'';
        controls.forEach((field,k)=>{
          field.removeAttribute('aria-invalid');
          if(result&&field.value.trim())field.setAttribute('aria-invalid',!matches(field.value,k));
        });
        if(!result)return;
        if(result==='empty')comment.textContent='Còn ô trống. ';
        const personal=fields.some(f=>f.example);
        if(result==='ok'){
          comment.textContent=(personal?'✓ Đúng phần ngữ pháp. Tự đối chiếu thông tin với mẫu.':'✓ Đúng. ')+why;
        }else if(result==='bad'){
          const tips=[
            'Rút gọn bằng dấu nháy và giữ nguyên nghĩa khẳng định hoặc phủ định.',
            'Tìm chủ ngữ gần mỗi chỗ trống. I dùng am, số ít dùng is, you và số nhiều dùng are.',
            'Điền cả chủ ngữ và động từ. Chú ý người đang nói và người được nhắc tới.',
            'My name và my favourite colour đi với is. I đi với am.',
            'Viết đủ chủ ngữ + be + tính từ theo hình.',
            'Kiểm tra chủ ngữ, dạng của be và nghĩa khẳng định hay phủ định.'
          ];
          const hint=why||(n===1?tips[i]:n&&i===2?'Đọc lại câu mẫu và kiểm tra thứ tự từ.':'');
          comment.textContent='Thử lại ô được đánh dấu. '+hint+' ';
        }
        if(result!=='ok'||personal){
          const reveal=document.createElement('button');
          reveal.type='button';reveal.className='reveal';reveal.textContent=personal?'Câu mẫu':'Xem đáp án';
          reveal.onclick=()=>{
            const model=row.querySelector('.phrase').cloneNode(true);
            model.querySelectorAll('select,input').forEach((f,k)=>f.replaceWith(answers[k]));
            reveal.replaceWith(' '+model.textContent);
          };
          comment.append(reveal);
        }
      }
      const values=()=>controls.map(f=>f.value.trim());
      controls.forEach((field,k)=>{
        field.value=work[id]?.values?.[k]||'';
        field.setAttribute('aria-label','Câu '+(j+1)+', ô '+(k+1)+(fields[k].example?' · thông tin tự chọn':''));
        field.oninput=()=>{
          work[id]={values:controls.map(f=>f.value),retry:!!work[id]?.retry};
          $('feedback').textContent='';
          paint();commit();
        };
      });
      paint();
      return {id,controls,paint,check(){
        const vals=values();
        const result=vals.some(v=>!v)?'empty':vals.every(matches)?'ok':'bad';
        work[id]={values:vals,result,retry:result==='bad'||(result==='empty'&&!!work[id]?.retry)};
        paint();
        return result;
      }};
    });
    sheet.onsubmit=e=>{
      e.preventDefault();
      const results=tasks.map(t=>t.check());
      commit();
      const empty=results.filter(r=>r==='empty').length;
      const wrong=results.filter(r=>r==='bad').length;
      $('feedback').textContent='Đúng '+status(i)+'/'+tasks.length+' câu. '+(wrong?wrong+' câu cần sửa. ':'')+(empty?empty+' câu chưa điền đủ.':'');
      const first=results.findIndex(r=>r!=='ok');
      if(first!==-1)tasks[first].controls.find(f=>!f.value.trim()||f.getAttribute('aria-invalid')==='true')?.scrollIntoView({block:'center'});
    };
    $('resetSet').onclick=()=>{
      if(tasks.some(t=>t.controls.some(f=>f.value))&&!confirm('Xoá câu trả lời trong nhóm này để làm lại?'))return;
      for(const task of tasks)delete work[task.id];
      show(i,true);
    };
    if($('nextSet')){
      $('nextSet').textContent=i===sets.length-1?'Về nhóm đầu':'Nhóm tiếp →';
      $('nextSet').onclick=()=>show((i+1)%sets.length,true);
    }
    if(scroll){commit();host.scrollIntoView({block:'start'})}
    else meter();
  }
  show(sets[current]?current:0,false);
}

function reference(){
  document.title='Bảng tra nhanh · Essential Grammar in Use';
  const irregular=`be was/were been
become became become
begin began begun
bite bit bitten
blow blew blown
break broke broken
bring brought brought
build built built
buy bought bought
catch caught caught
choose chose chosen
come came come
cost cost cost
cut cut cut
do did done
draw drew drawn
drink drank drunk
drive drove driven
eat ate eaten
fall fell fallen
feel felt felt
fight fought fought
find found found
fly flew flown
forget forgot forgotten
get got got
give gave given
go went gone
grow grew grown
have had had
hear heard heard
hit hit hit
hold held held
hurt hurt hurt
keep kept kept
know knew known
leave left left
lend lent lent
let let let
lie lay lain
lose lost lost
make made made
meet met met
pay paid paid
put put put
read read read
ride rode ridden
ring rang rung
rise rose risen
run ran run
say said said
see saw seen
sell sold sold
send sent sent
sing sang sung
sit sat sat
sleep slept slept
speak spoke spoken
spend spent spent
stand stood stood
swim swam swum
take took taken
teach taught taught
tell told told
think thought thought
throw threw thrown
understand understood understood
wake woke woken
wear wore worn
win won won
write wrote written`.split('\n');
  const tables=[
    ['Chủ động và bị động',21,'Đưa người hoặc vật nhận hành động lên đầu. Chia be theo thì, sau đó dùng V3.','They make tea. → Tea is made.','They made tea. → Tea was made.','They are making tea. → Tea is being made.','They have made tea. → Tea has been made.'],
    ['Động từ bất quy tắc',24,'Đọc bảng theo thứ tự nguyên mẫu, quá khứ đơn, phân từ quá khứ. Lie trong bảng nghĩa là nằm. Read ở hai cột sau phát âm là /red/.',...irregular.map(s=>s.split(' ').join(' → '))],
    ['Nhớ theo nhóm biến đổi',24,'Thử che hai dạng cuối rồi tự đọc thành tiếng.','Ba dạng giống nhau · put, cut, cost, hit','Hai dạng cuối giống nhau · buy → bought → bought','Dạng đầu và cuối giống nhau · come → came → come','Đổi i → a → u · sing → sang → sung, swim → swam → swum'],
    ['Dạng rút gọn',1,'Nhìn từ theo sau để đoán dạng đầy đủ của từ rút gọn.',"I'm = I am · we're = we are · I've = I have","She's watching = She is watching · She's eaten = She has eaten","I'd go = I would go · I'd seen = I had seen","can't = cannot · won't = will not · shan't = shall not"],
    ['Quy tắc chính tả',23,'Chú ý âm và chữ cuối của từ.','Sau s, sh, ch, x thường thêm es · watch → watches, box → boxes','Phụ âm + y · study → studies → studied. Nguyên âm + y · play → plays → played','Bỏ e câm trước ing · write → writing. Giữ ee · see → seeing','Đổi ie thành y trước ing · lie → lying','Gấp đôi phụ âm cuối trong stop → stopped và begin → beginning. Visit không nhấn âm cuối nên viết visiting.'],
    ['Cụm động từ không có tân ngữ',114,'Học cả cụm theo ngữ cảnh.','The car broke down. → Xe bị hỏng.','The plane took off. → Máy bay cất cánh.','Come back soon. → Sớm quay lại nhé.'],
    ['Cụm động từ có tân ngữ',115,'Thử thay danh từ bằng đại từ để phân biệt hai nhóm.','Tách được · turn off the light → turn the light off → turn it off','Không tách · look after the baby → look after her']
  ];
  app.innerHTML=navLink('#essential','← Mục lục','back')+heroTitle('Phụ lục','Bảng tra nhanh')+
    '<div id="reference">'+tables.map(([title,n,desc,...rows])=>'<details><summary>'+title+'</summary><p>'+desc+'</p><div class="lines">'+rows.map(r=>'<div>'+r+'</div>').join('')+'</div>'+navLink(unitLink(n),'Luyện ở bài '+pad(n)+' →','back')+'</details>').join('')+'</div>';

  // Retain notes that were attached to a page in the earlier reader.
  const saved=Object.entries(state.pages||{}).filter(([key,note])=>key.startsWith('page')&&note);
  if(saved.length){
    const block=document.createElement('details');
    block.innerHTML='<summary>Ghi chú trước đây</summary>';
    for(const [id,note] of saved){
      const field=document.createElement('textarea');
      const label=document.createElement('label');
      label.textContent='Trang '+id.slice(4);
      field.value=note;
      field.oninput=()=>{state.pages[id]=field.value;save()};
      label.append(field);block.append(label);
    }
    $('reference').append(block);
  }
}
