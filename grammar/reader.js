'use strict';
(()=>{
  const dialog=$('reader'), scan=$('scan'), picker=$('jump');
  const cache=new Map();
  let current=0, localPdf, request;
  const index=[[1,'Bìa sách'],[4,'Mục lục'],[8,'Hướng dẫn học'],
    ...topics.map(([n,t])=>[pageFor(n),t]),...resources];
  for(const [p,title] of index)picker.add(new Option(title,p));

  function localLink(){
    $('openPdf').href=localPdf+'#page='+current;
    $('openPdf').textContent='Mở trang PDF '+current+' trên máy ↗';
    $('openPdf').hidden=false;
  }
  $('pick').onchange=e=>{
    const file=e.target.files[0];
    if(!file)return;
    if(localPdf)URL.revokeObjectURL(localPdf);
    localPdf=URL.createObjectURL(file);
    localLink();
  };
  async function load(page){
    request?.abort();
    request=new AbortController();
    const signal=request.signal;
    const status=$('loading');
    status.textContent='Đang mở trang '+page+'…';
    scan.hidden=true;
    $('connection').hidden=true;
    try{
      if(!cache.has(page)){
        const token=JSON.parse(localStorage.getItem('heo.sync.v1')||'null')?.token;
        if(!token)throw Error('Ảnh sách được lưu riêng. Kết nối đồng bộ hoặc chọn bản PDF trên máy bên dưới.');
        const response=await fetch('https://api.github.com/repos/vybella2202-hue/heo-tien-do/contents/grammar/essential/'+page+'.jpg',{
          headers:{Authorization:'Bearer '+token,Accept:'application/vnd.github+json'},
          cache:'no-store',redirect:'error',credentials:'omit',signal
        });
        if(!response.ok)throw Error('Không mở được trang sách. Kiểm tra quyền đọc kho heo-tien-do hoặc chọn PDF trên máy.');
        const data=await response.json();
        if(signal.aborted)return;
        if(!data.content||data.encoding!=='base64')throw Error('Chưa tải được ảnh trang này.');
        if(cache.size>=7)cache.delete(cache.keys().next().value);
        cache.set(page,'data:image/jpeg;base64,'+data.content);
      }
      scan.alt='Essential Grammar in Use · Trang PDF '+page;
      scan.src=cache.get(page);
      await scan.decode();
      if(signal.aborted)return;
      scan.hidden=false;
      status.textContent='';
    }catch(err){
      if(signal.aborted)return;
      status.textContent=err instanceof TypeError?'Không kết nối được GitHub. Kiểm tra mạng hoặc chọn bản PDF trên máy.':err.message;
      $('connection').hidden=false;
      if(localPdf)localLink();
    }
  }
  const hints=[
    [242,'Chọn thì ở bên trái rồi so hai cột. Khi chuyển sang bị động, chia be theo thì và giữ động từ chính ở dạng V3.'],
    [243,'Tra theo động từ nguyên mẫu. Cột hai dùng cho quá khứ đơn, cột ba dùng sau have trong thì hoàn thành và sau be trong câu bị động.'],
    [244,'Học theo nhóm có cùng cách biến đổi. Che hai cột bên phải rồi đọc lại từng bộ ba dạng.'],
    [245,"Nhìn từ theo sau để hiểu dạng rút gọn. He's eating là he is, còn he's eaten là he has. I'd like là I would like, I'd seen là I had seen."],
    [246,"Ghi nhớ ba cặp đặc biệt. Cannot → can't, will not → won't, shall not → shan't."],
    [247,'So sánh play → plays với study → studies. Trước y là nguyên âm thì giữ y, trước y là phụ âm thì đổi thành ies khi thêm s.'],
    [248,'Để ý chữ e cuối và phụ âm được gấp đôi. Viết make → making, stop → stopping, visit → visiting.'],
    [249,'Đọc cả cụm rồi che ví dụ. Thử dùng mỗi cụm trong một câu về sinh hoạt hằng ngày.'],
    [250,'Thử thay tân ngữ bằng it hoặc them. Với cụm tách được, đại từ phải nằm giữa như turn it on.'],
    [251,'Chọn nhóm theo cột Units. Số ở danh sách là số bài tập bổ sung. Hãy ghi cả số bài lẫn số câu trước khi đối chiếu.'],
    [270,'Chọn tất cả phương án đúng, có câu có nhiều đáp án. Nếu chưa chắc, học lại bài ghi ở cột bên phải.'],
    [281,'Tìm số bài và số câu, ví dụ 15.2. Nếu chưa thấy đủ các câu, hãy lật sang trang kế tiếp.'],
    [308,'Đối chiếu theo số bài bổ sung từ 1 đến 35. Với câu mở, đáp án trong sách là câu mẫu.'],
    [311,'Đối chiếu từng câu. Quay lại phần tự đánh giá để tìm bài cần học ở cột bên phải.'],
    [313,'Tra từ theo thứ tự chữ cái. Số cạnh mỗi mục chỉ số bài, không phải số trang PDF.'],
    [318,'Bạn đã đến trang cuối của tệp PDF.']
  ];
  function open(page){
    if(!Number.isInteger(page)||page<1||page>318){$('number').value=current;return}
    if(!dialog.open)dialog.showModal();
    current=page;
    $('number').value=page;
    $('prev').disabled=page===1;
    $('next').disabled=page===318;
    picker.value=index.filter(([n])=>n<=page).at(-1)[0];
    const unit=page>=11&&page<=240?Math.floor((page-9)/2):null;
    const inKey=page>=281&&page<=307;
    const n=unit||(inKey&&location.hash.startsWith('#essential/')?last():null);
    const hint=hints.filter(([p])=>p<=page).at(-1);
    $('guide').textContent=hint?hint[1]:'Số trang tính theo PDF, có cả bìa. Chạm vào ảnh để phóng to.';
    const id=n?'unit'+n:'page'+page;
    $('pageLabel').textContent=n?'Ghi chú bài '+pad(n):'Trang PDF '+page;
    $('answers').value=state.pages?.[id]||'';
    $('answers').oninput=e=>{state.pages??={};state.pages[id]=e.target.value;save()};
    $('switchPage').innerHTML=n?sourceBtn(pageFor(n),'Lý thuyết')+sourceBtn(pageFor(n)+1,'Bài tập')+sourceBtn(answerFor(n),'Đáp án'):
      page>=251&&page<=269?sourceBtn(308,'Đáp án bổ sung'):page>=270&&page<=280?sourceBtn(311,'Đáp án tự đánh giá'):'';
    $('paper').scrollTo(0,0);
    dialog.scrollTo(0,0);
    scan.classList.remove('large');
    $('zoom').textContent='Phóng to';
    load(page);
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-page]');
    if(b)open(+b.dataset.page);
  });
  $('zoom').onclick=scan.onclick=()=>{$('zoom').textContent=scan.classList.toggle('large')?'Thu nhỏ':'Phóng to'};
  $('prev').onclick=()=>open(current-1);
  $('next').onclick=()=>open(current+1);
  $('number').onchange=e=>open(+e.target.value);
  picker.onchange=e=>open(+e.target.value);
  $('close').onclick=()=>dialog.close();
  dialog.onclose=()=>request?.abort();
  dialog.onkeydown=e=>{
    if(e.target.matches('input,textarea,select'))return;
    if(e.key==='ArrowLeft')open(current-1);
    if(e.key==='ArrowRight')open(current+1);
  };
  addEventListener('hashchange',()=>dialog.close());
})();