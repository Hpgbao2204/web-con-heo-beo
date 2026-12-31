// The public site contains no textbook scans. Load a single page with the
// existing private sync connection, or read it from the original HTML locally.
const loadPage=(()=>{
  const cache=new Map();
  let original;
  const url=path=>'https://api.github.com/repos/vybella2202-hue/heo-tien-do/contents/hsk1/pages/'+path+'.webp';
  function fromFile(path){
    const tag='<script type="text/plain" id="page'+path+'">';
    const start=original.indexOf(tag);
    if(start<0)throw Error('Không có trang này trong file đã chọn.');
    return original.slice(start+tag.length,original.indexOf('</script>',start));
  }
  async function page(path){
    if(original)return fromFile(path);
    if(cache.has(path))return cache.get(path);
    const token=JSON.parse(localStorage.getItem('heo.sync.v1')||'null')?.token;
    if(!token)throw Error('Để xem ảnh sách, hãy kết nối đồng bộ ở trang chủ hoặc chọn file Vi-vu-HSK1-v2.html.');
    const response=await fetch(url(path),{
      headers:{Authorization:'Bearer '+token,Accept:'application/vnd.github+json'},
      credentials:'omit',redirect:'error',cache:'no-store',signal:AbortSignal.timeout(15000)
    });
    if(!response.ok)throw Error('Chưa mở được trang sách. Kiểm tra kết nối đồng bộ hoặc chọn file gốc.');
    const result=await response.json();
    if(result.encoding!=='base64'||!result.content)throw Error('Trang sách chưa có dữ liệu.');
    if(cache.size>=10)cache.delete(cache.keys().next().value);
    cache.set(path,result.content);
    return result.content;
  }
  return async function show(path,img,status){
    if(!/^[tw]\d+$/.test(path))return;
    try{
      const bytes=await page(path);
      if(!img.isConnected)return;
      img.src='data:image/webp;base64,'+bytes;
      await img.decode();
      img.hidden=false;
      status.hidden=true;
    }catch(e){
      if(!img.isConnected)return;
      status.innerHTML='<p></p><a href="../#heoSync">Đồng bộ tiến độ</a> <button type="button">Thử lại</button><label>Chọn file gốc trên máy<input type="file" accept=".html,text/html"></label>';
      status.querySelector('p').textContent=e instanceof TypeError?'Chưa kết nối được GitHub. Bạn có thể chọn file gốc trên máy.':e.message;
      status.querySelector('button').onclick=()=>show(path,img,status);
      status.querySelector('input').onchange=async event=>{
        const file=event.target.files[0];
        if(!file)return;
        const text=await file.text();
        // Never inject markup or run scripts from a selected file.
        if(!text.includes('id="paget1">UklG')){
          status.querySelector('p').textContent='Hãy chọn đúng file Vi-vu-HSK1-v2.html.';
          return;
        }
        original=text;
        show(path,img,status);
      };
    }
  };
})();