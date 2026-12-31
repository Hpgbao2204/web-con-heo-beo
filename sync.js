// One private GitHub file, shared by the study sections on this origin.
(()=>{
'use strict';
const panel=document.querySelector('#heoSync');
if(location.protocol!=='https:' && location.hostname!=='localhost'){
  if(panel)panel.innerHTML='<summary>Đồng bộ tiến độ</summary><p>Để đồng bộ, hãy mở <a href="https://hpgbao2204.github.io/web-con-heo-beo/#heoSync">trang GitHub Pages</a> bằng trình duyệt đã dùng để học.</p>';
  return;
}
const session='heo.sync.v1', backup='heo.backup.v1', last='heo.resume';
const root=new URL('.',document.currentScript.src);
const route=()=>location.pathname.slice(root.pathname.length)+location.search+location.hash;
const validRoute=r=>typeof r==='string' && /^(grammar\/|hsk[12]\/|hoc-ielts\/|tu-vung\/(?:\?truyen=\d+)?|cotic\/[a-z0-9-]+\/)(?:#[^<>]*)?$/.test(r);
const allowed=k=>k==='heo.grammar.essential'||k==='vivu.hsk1.v2'||k==='vivu.hsk2.3'||k==='heo-ielts-ch1'||k===last||/^heo\.(cotic|tuvung)\.[a-z0-9.-]+$/i.test(k);
const json=JSON.stringify;
const object=x=>x!==null && typeof x==='object' && !Array.isArray(x);
function snapshot(){
  return Object.fromEntries(Object.keys(localStorage).filter(allowed).sort().map(k=>[k,JSON.parse(localStorage[k])]));
}
function restore(data){
  for(const k of Object.keys(data))localStorage.setItem(k,json(data[k]));
  for(const k of Object.keys(localStorage))if(allowed(k)&&!Object.hasOwn(data,k))localStorage.removeItem(k);
}
// Only apply edits made since this browser's last successful sync. Preserve
// remote additions and deletions even when an offline device comes back.
function merge(base,local,remote,path=''){
  if(json(base)===json(local))return remote;
  if(object(local)&&object(remote)&&(!base||object(base))){
    const result={...remote};
    for(const key of new Set([...Object.keys(base||{}),...Object.keys(local)])){
      if(['__proto__','prototype','constructor'].includes(key))continue;
      const value=merge(base?.[key],local[key],remote[key],path+'/'+key);
      if(value===undefined)delete result[key];else result[key]=value;
    }
    return result;
  }
  if(path.startsWith('/heo-ielts-ch1/score/')&&typeof remote==='number'&&typeof local==='number')
    return Math.max(remote,local);
  return local;
}
function encode(data){
  const bytes=new TextEncoder().encode(json({version:1,data}));
  if(bytes.length>700000)throw Error('Tiến độ quá lớn. Bản trên máy vẫn được giữ.');
  return btoa(Array.from(bytes,b=>String.fromCharCode(b)).join(''));
}
function decode(content){
  const text=new TextDecoder().decode(Uint8Array.from(atob(content),c=>c.charCodeAt(0)));
  const file=JSON.parse(text,(k,v)=>{
    if(['__proto__','prototype','constructor'].includes(k)||/[<>"&]/.test(k))throw Error('Tệp không hợp lệ.');
    return v;
  });
  if(file.version!==1||!object(file.data)||!Object.keys(file.data).every(allowed))
    throw Error('Tệp tiến độ không đúng định dạng.');
  return file.data;
}
const api='https://api.github.com/repos/vybella2202-hue/heo-tien-do';
const file='/contents/progress.json';
async function request(token,path='',body){
  const response=await fetch(api+path,{
    method:body?'PUT':'GET',cache:'no-store',redirect:'error',credentials:'omit',
    signal:AbortSignal.timeout(15000),
    headers:{Authorization:'Bearer '+token,Accept:'application/vnd.github+json'},
    body:body?json(body):undefined
  });
  if(response.status===404&&path===file&&!body)return null;
  if(!response.ok){
    const error=Error(response.status===409||response.status===422?'Có máy khác vừa lưu. Hãy đồng bộ lại.':
      response.status===429?'GitHub đang giới hạn lượt lưu. Thử lại sau.':
      'GitHub '+response.status+'. Kiểm tra hạn khóa, repo heo-tien-do và quyền Contents đọc, ghi.');
    error.status=response.status;
    throw error;
  }
  return response.json();
}
async function verify(token){
  const repo=await request(token);
  if(repo.id!==1519263122||repo.private!==true)throw Error('Đã dừng vì không xác nhận được repo riêng tư.');
}
function upload(token,data,sha){
  return request(token,file,{message:'Save study progress',content:encode(data),sha});
}
const connected=()=>JSON.parse(localStorage.getItem(session)||'null');
let busy=false, timer, paused=false, again=false;
function notice(text,problem=false){
  if(panel){
    panel.querySelector('output').textContent=text;
    panel.querySelector('summary').textContent=problem?'Kiểm tra đồng bộ':connected()?'Đồng bộ · '+text:'Đồng bộ tiến độ';
  }else if(problem){
    let a=document.getElementById('heoIssue');
    if(!a){
      a=document.createElement('a');a.id='heoIssue';a.href=root.href+'#heoSync';
      a.style.cssText='display:block;padding:10px;text-align:center;background:#fff0f5;color:#a2124c';
      document.body.prepend(a);
    }
    a.textContent='Chưa đồng bộ · Về trang chủ kiểm tra';
  }else document.getElementById('heoIssue')?.remove();
}
function resume(){
  if(!panel)return;
  const link=document.querySelector('#heoContinue'), r=snapshot()[last]?.route;
  link.hidden=!validRoute(r);
  if(!link.hidden)link.href=new URL(r,root).href;
}
function saveSession(token,data){
  localStorage.setItem(session,json({token,base:data}));
}
async function sync(mode='auto',token){
  if(busy){again=true;return}
  const old=connected(),setup=mode==='seed'||mode==='join';
  if(!setup&&!old)return;
  if(!setup&&mode!=='renew')token=old.token;
  busy=true;
  panel?.querySelectorAll('button').forEach(b=>b.disabled=true);
  try{
    notice('Đang kiểm tra…');
    await verify(token);
    for(let attempt=0;attempt<3;attempt++){
      const remote=await request(token,file);
      if(mode==='seed'&&remote)throw Error('Đã có bản laptop. Chọn “Nhận bản đã lưu” để tránh ghi đè.');
      if(mode!=='seed'&&!remote)throw Error('Chưa có bản laptop hoặc khóa thiếu quyền đọc. Mở trên laptop trước.');
      const local=snapshot();
      const cloud=remote?decode(remote.content):{};
      if(mode==='seed'&&!Object.keys(local).some(k=>k!==last))
        throw Error('Chưa thấy tiến độ. Mở đúng trình duyệt laptop đã dùng để học.');
      const data=mode==='seed'?local:mode==='join'?cloud:merge(old.base,local,cloud);
      if(!remote||json(data)!==json(cloud)){
        try{await upload(token,data,remote?.sha)}
        catch(e){if(e.status===409&&attempt<2)continue;throw e}
      }
      if(!setup&&localStorage.getItem(session)!==json(old))return;
      const now=snapshot();
      if(setup&&Object.keys(now).length&&!localStorage.getItem(backup))localStorage.setItem(backup,json(now));
      const updated=merge(local,now,data);
      if(json(now)!==json(updated))restore(updated);
      saveSession(token,data);
      paused=false;
      if(setup||mode==='renew'){location.reload();return}
      notice('Đã lưu '+new Date().toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'}));
      resume();
      if(!panel&&Object.keys({...now,...updated}).some(k=>k!==last&&json(now[k])!==json(updated[k])))location.reload();
      if(json(updated)!==json(data))schedule();
      return;
    }
  }catch(e){
    paused=[401,403,429].includes(e.status);
    notice(e instanceof TypeError?'Chưa kết nối được GitHub. Tiến độ vẫn ở máy này.':e.message,true);
  }finally{
    busy=false;
    if(again){again=false;schedule()}
    panel?.querySelectorAll('button').forEach(b=>b.disabled=false);
  }
}
function schedule(){
  clearTimeout(timer);
  if(!paused&&localStorage.getItem(session))timer=setTimeout(()=>sync(),2500);
}
function remember(){
  if(!panel&&validRoute(route())){
    localStorage.setItem(last,json({route:route()}));
    schedule();
  }
}
try{
  if(panel){
    const account=connected();
    const local=snapshot();
    panel.querySelector('p').textContent='Máy này có '+Object.keys(local['heo-ielts-ch1']?.done||{}).length+
      ' bài IELTS hoàn thành, '+Object.keys(local).filter(k=>k.startsWith('heo.cotic.')&&local[k].total).length+
      ' truyện đã đọc và '+Object.keys(local).filter(k=>k.startsWith('heo.tuvung.lesson.')).length+' bài từ vựng. HSK1 đã xong '+
      Object.values(local['vivu.hsk1.v2']?.steps||{}).filter(Boolean).length+'/75 phần. HSK2 đã xong '+
      Object.values(local['vivu.hsk2.3']?.steps||{}).filter(Boolean).length+'/75 phần. Ngữ pháp đã xong '+
      Object.values(local['heo.grammar.essential']?.lessons||{}).filter(x=>x.done).length+'/115 bài.';
    panel.querySelector('form').hidden=!!account;
    panel.querySelector('#renew').onclick=()=>{
      panel.querySelector('form').hidden=false;
      panel.querySelector('[value=seed]').hidden=true;
      panel.querySelector('[value=join]').textContent='Thay khóa và đồng bộ';
    };
    panel.querySelector('.linked').hidden=!account;
    panel.querySelector('form').onsubmit=e=>{
      e.preventDefault();
      const field=panel.querySelector('input');
      const mode=e.submitter?.value;
      if(!mode)return;
      if(account){
        sync('renew',field.value.trim());
        return;
      }
      if(mode==='join'&&Object.keys(snapshot()).length&&!confirm('Thay tiến độ trên máy này bằng bản đã lưu? Bản cũ được sao lưu cục bộ lần đầu.'))return;
      sync(mode,field.value.trim());
    };
    panel.querySelector('#syncNow').onclick=()=>sync();
    panel.querySelector('#detach').onclick=()=>{
      if(confirm('Gỡ khóa trên máy này và giữ lại tiến độ cục bộ?')){
        localStorage.removeItem(session);location.reload();
      }
    };
    if(location.hash==='#heoSync')panel.open=true;
    resume();
  }
  remember();
  addEventListener('hashchange',remember);
  if(!localStorage.getItem(session))return;
  const set=Storage.prototype.setItem;
  // The packaged IELTS reader and both story readers use setItem.
  Storage.prototype.setItem=function(k,v){
    const changed=this===localStorage&&allowed(k)&&this.getItem(k)!==v;
    set.call(this,k,v);
    if(changed)schedule();
  };
  addEventListener('online',()=>sync());
  addEventListener('pageshow',e=>{if(e.persisted)sync()});
  document.addEventListener('visibilitychange',()=>{
    if(!paused&&(!document.hidden||json(snapshot())!==json(connected()?.base)))sync();
  });
  sync();
}catch(e){if(panel)panel.querySelector('output').textContent='Không đọc được tiến độ. Kiểm tra quyền lưu dữ liệu trong trình duyệt.'}
})();