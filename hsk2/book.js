// Keep scans out of the public site. Only fetch visible pages using the
// existing private connection. A selected HTML file is read strictly as data.
const preparePages=(()=>{
  const endpoint='https://api.github.com/repos/vybella2202-hue/heo-tien-do/contents/hsk2/pages/';
  const pending=new Map(), cache=new Map();
  let original;
  function fromFile(key){
    const tag='<script type="text/plain" id="page'+key+'">';
    const start=original.indexOf(tag);
    if(start<0)throw Error('File đã chọn không có trang này.');
    return original.slice(start+tag.length,original.indexOf('</script>',start)).trim();
  }
  async function getPage(key){
    if(original)return fromFile(key);
    if(cache.has(key))return cache.get(key);
    if(pending.has(key))return pending.get(key);
    const token=JSON.parse(localStorage.getItem('heo.sync.v1')||'null')?.token;
    if(!token)throw Error('Kết nối đồng bộ trên trang chủ để mở ảnh sách hoặc chọn file Vi-vu-HSK2-3.0.html.');
    const download=fetch(endpoint+key+'.webp',{
      headers:{Authorization:'Bearer '+token,Accept:'application/vnd.github+json'},
      credentials:'omit',redirect:'error',cache:'no-store',signal:AbortSignal.timeout(15000)
    }).then(async response=>{
      if(!response.ok)throw Error('Chưa mở được ảnh sách. Kiểm tra kết nối đồng bộ hoặc chọn file gốc.');
      const result=await response.json();
      if(result.encoding!=='base64'||!result.content)throw Error('Trang sách chưa có dữ liệu.');
      if(cache.size>=24)cache.delete(cache.keys().next().value);
      cache.set(key,result.content);
      return result.content;
    }).finally(()=>pending.delete(key));
    pending.set(key,download);
    return download;
  }

  async function show(img){
    if(!img.isConnected||img.dataset.busy)return;
    const key=img.dataset.page;
    if(!/^[twg]\d+(?:x\d+x\d+)?$/.test(key))return;
    img.dataset.busy='1';
    const status=img.previousElementSibling;
    status.textContent='Đang mở trang…';
    try{
      const bytes=await getPage(key);
      if(!img.isConnected)return;
      img.src='data:image/webp;base64,'+bytes;
      img.loading='eager';
      await img.decode();
      img.hidden=false;
      status.hidden=true;
    }catch(e){
      if(!img.isConnected)return;
      delete img.dataset.busy;
      status.innerHTML='<p></p><a href="../#heoSync">Đồng bộ tiến độ</a> <button type="button">Thử lại</button><label>Chọn file HTML gốc<input type="file" accept=".html,text/html"></label>';
      status.querySelector('p').textContent=e instanceof TypeError?'Chưa kết nối được GitHub. Bạn có thể chọn file gốc trên máy.':e.message;
      status.querySelector('button').onclick=()=>show(img);
      status.querySelector('input').onchange=async event=>{
        const file=event.target.files[0];
        if(!file)return;
        const text=await file.text();
        if(!text.includes('id="pageg1">UklG')||!text.includes('vivu.hsk2.3')){
          status.querySelector('p').textContent='Hãy chọn đúng file Vi-vu-HSK2-3.0.html.';
          return;
        }
        original=text;
        document.querySelectorAll('img[data-page][hidden]').forEach(image=>{
          if(image.previousElementSibling.querySelector('input'))show(image);
        });
      };
    }
  }

  const loader=new IntersectionObserver(entries=>{
    for(const entry of entries)if(entry.isIntersecting){
      loader.unobserve(entry.target);
      show(entry.target.nextElementSibling);
    }
  },{rootMargin:'240px'});
  return function prepare(root,html){
    root.querySelectorAll('.pageStatus').forEach(el=>loader.unobserve(el));
    root.innerHTML=html;
    for(const img of root.querySelectorAll('img[data-page]')){
      img.hidden=true;
      const status=document.createElement('div');
      status.className='pageStatus';
      status.setAttribute('role','status');
      status.textContent='Đang mở trang…';
      img.before(status);
      loader.observe(status);
    }
  };
})();