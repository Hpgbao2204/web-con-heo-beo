'use strict';
// Mỗi dòng gồm ba dạng động từ và nghĩa dùng trong bảng.
const verbs = `be was/were been là, ở
beat beat beaten đánh bại
become became become trở thành
begin began begun bắt đầu
bite bit bitten cắn
blow blew blown thổi
break broke broken làm vỡ
bring brought brought mang đến
build built built xây
buy bought bought mua
catch caught caught bắt, đón
choose chose chosen chọn
come came come đến
cost cost cost có giá
cut cut cut cắt
do did done làm
draw drew drawn vẽ
drink drank drunk uống
drive drove driven lái xe
eat ate eaten ăn
fall fell fallen ngã
feel felt felt cảm thấy
fight fought fought chiến đấu
find found found tìm thấy
fly flew flown bay
forget forgot forgotten quên
get got got nhận được
give gave given cho
go went gone đi
grow grew grown lớn lên
hang hung hung treo
have had had có
hear heard heard nghe thấy
hide hid hidden trốn, giấu
hit hit hit đánh, va
hold held held cầm, giữ
hurt hurt hurt làm đau
keep kept kept giữ
know knew known biết
leave left left rời đi
lend lent lent cho mượn
let let let cho phép
lie lay lain nằm
light lit lit thắp sáng
lose lost lost mất
make made made làm, tạo ra
mean meant meant có nghĩa
meet met met gặp
pay paid paid trả tiền
put put put đặt
read read read đọc
ride rode ridden cưỡi, đi xe
ring rang rung reo
rise rose risen tăng, mọc
run ran run chạy
say said said nói
see saw seen nhìn thấy
sell sold sold bán
send sent sent gửi
shine shone shone tỏa sáng
shoot shot shot bắn
show showed shown cho xem
shut shut shut đóng
sing sang sung hát
sit sat sat ngồi
sleep slept slept ngủ
speak spoke spoken nói
spend spent spent tiêu, dành
stand stood stood đứng
steal stole stolen lấy trộm
swim swam swum bơi
take took taken lấy, mang đi
teach taught taught dạy
tear tore torn xé
tell told told kể, bảo
think thought thought nghĩ
throw threw thrown ném
understand understood understood hiểu
wake woke woken thức giấc
wear wore worn mặc, đeo
win won won thắng
write wrote written viết
burn burnt/burned burnt/burned đốt, cháy
dream dreamt/dreamed dreamt/dreamed mơ
learn learnt/learned learnt/learned học
smell smelt/smelled smelt/smelled ngửi, có mùi`.split('\n').map(line=>{
  const [v,p,pp,...vi]=line.split(' ');
  return [v,p,pp,vi.join(' ')];
});
const patterns=[
  ['Giữ nguyên cả ba cột','cost cut hit hurt let put read shut'],
  ['Đuôi d đổi thành t','build lend send spend'],
  ['Hai cột cuối thường có t hoặc âm ngắn','burn dream feel get keep learn leave light lose mean meet shoot sit sleep smell'],
  ['Âm cuối giống nhau, viết -ought hoặc -aught','bring buy catch fight teach think'],
  ['Cùng dạng V2 và V3, đổi âm hoặc đổi chữ','find hang have hear hold make pay say sell shine stand tell understand win'],
  ['V2 có o, V3 thường tận cùng -en','break choose speak steal wake'],
  ['V2 có o, V3 quay lại i','drive ride rise write'],
  ['Thêm đuôi -en sau khi giữ hoặc đổi nguyên âm','beat bite hide eat fall forget give see take'],
  ['Nhìn đuôi -ew và -n','blow grow know throw fly draw show'],
  ['Đổi i → a → u','begin drink ring sing swim'],
  ['Dạng cuối trở về dạng đầu','become come run'],
  ['Nhớ riêng từng bộ','be do go lie tear wear']
];
const passives=[
 ['Hiện tại đơn','am/is/are + V3','They lock the gate at nine.','The gate [is locked] at nine.'],
 ['Quá khứ đơn','was/were + V3','Did they repair both lifts?','[Were] both lifts [repaired]?'],
 ['Hiện tại tiếp diễn','am/is/are being + V3','They are checking our bags.','Our bags [are being checked].'],
 ['Quá khứ tiếp diễn','was/were being + V3','They were repairing the road.','The road [was being repaired].'],
 ['Hiện tại hoàn thành','have/has been + V3','Someone has moved my desk.','My desk [has been moved].'],
 ['Quá khứ hoàn thành','had been + V3','They had sold all the seats before noon.','All the seats [had been sold] before noon.'],
 ['Tương lai','will be + V3','They will publish the results.','The results [will be published].'],
 ['Khả năng','can/cannot be + V3','We cannot open this file.','This file [cannot be opened].'],
 ['Bắt buộc','must be + V3','You must wear a helmet.','A helmet [must be worn].'],
 ['Lời khuyên','should be + V3','You should keep the milk cold.','The milk [should be kept] cold.'],
 ['Dự định','am/is/are going to be + V3','They are going to close the bridge.','The bridge [is going to be closed].'],
 ['Yêu cầu hiện tại','have/has to be + V3','We have to sign both copies.','Both copies [have to be signed].'],
 ['Yêu cầu trước đây','had to be + V3','We had to cancel the trip.','The trip [had to be cancelled/had to be canceled].']
];
const shortForms=[
 ['I am → I’m · he/she/it is → he’s/she’s/it’s · we/you/they are → we’re/you’re/they’re','Rút gọn khi nói và khi viết thân mật. Dùng dấu nháy thay các chữ bị lược đi. Trong câu trả lời ngắn khẳng định, giữ nguyên từ cuối. Are you ready? — Yes, I am.'],
 ['I’ve, you’ve, we’ve, they’ve · he’s, she’s, it’s','Have thành ’ve, has thành ’s. Khi ’s đứng trước V-ing thường là is. Với She’s just arrived, đó là has. Trong It’s made of wood, đó là is vì câu bị động.'],
 ['I’d, you’d, he’d, she’d, we’d, they’d','Trước động từ nguyên mẫu, ’d thường là would như I’d go. Trước phân từ quá khứ, ’d thường là had như I’d gone.'],
 ['I’ll, you’ll, he’ll, she’ll, it’ll, we’ll, they’ll','Will thành ’ll. Có thể rút gọn sau từ hỏi và danh từ, nhất là ’s trong Who’s there?, Where’s An? và Lan’s sleeping.'],
 ['isn’t, aren’t, wasn’t, weren’t · hasn’t, haven’t, hadn’t','Rút gọn not thành n’t. Có thể nói she isn’t hoặc she’s not. Với I am not dùng I’m not.'],
 ['don’t, doesn’t, didn’t · can’t, couldn’t · won’t, wouldn’t · shouldn’t, mustn’t, needn’t, shan’t','Nhớ riêng cannot → can’t, will not → won’t và shall not → shan’t. Dạng phủ định rút gọn được đứng cuối câu như No, I didn’t.'],
 ['Lan’s hat · Lan’s happy · Lan’s got a hat · Let’s go','Lần lượt là sở hữu của Lan, Lan is, Lan has và let us. Its không có dấu nháy là tính từ sở hữu, khác với it’s.']
];
const spelling=[
 ['book → books · he reads · watch → watches · box → boxes','Đa số danh từ số nhiều và động từ hiện tại với he/she/it thêm -s. Sau âm gió viết bằng s, sh, ch, x thường thêm -es.'],
 ['tomatoes, potatoes, goes, does · photos · shelves, knives · roofs','Chữ o và f/fe có nhiều ngoại lệ. Nhớ riêng nhóm thêm -es và nhóm đổi f/fe thành -ves.'],
 ['city → cities · try → tries, tried, trying','Sau phụ âm, đổi y thành i trước -es và -ed. Giữ y trước -ing.'],
 ['happy → happier, happiest, happily · easy → easily','Với tính từ tận cùng bằng phụ âm + y, đổi y thành i trước -er, -est và -ly.'],
 ['key → keys · stay → stayed · enjoy → enjoys · say → said · pay → paid','Sau nguyên âm a, e, i, o, u thường giữ y. Nhớ hai động từ bất quy tắc say và pay.'],
 ['drive → driving · see → seeing · tie → tying · die → dying','Bỏ e câm trước -ing. Giữ ee. Nếu tận cùng là ie, đổi thành y rồi mới thêm -ing.'],
 ['run → running · stop → stopped · big → bigger · hot → hottest','Từ một âm tiết kết thúc bằng một chữ nguyên âm mang âm ngắn và một phụ âm thường gấp đôi phụ âm trước -ing, -ed, -er, -est.'],
 ['work → worked · wait → waiting · snow → snowed · fix → fixed · play → playing','Không gấp đôi khi cuối từ có hai phụ âm, hai nguyên âm trước phụ âm cuối, hoặc khi chữ cuối là w, x, y.'],
 ['beGIN → beginning · preFER → preferred · VIsit → visited · HAPpen → happening','Với từ nhiều âm tiết, kiểm tra thêm trọng âm. Gấp đôi khi thỏa điều kiện trên và âm cuối được nhấn. Tiếng Anh Anh còn có travel → travelling.']
];
const phrases=[
 [
 ['carry on','tiếp tục','Carry [on] with your story.','Kể tiếp câu chuyện của bạn đi.'],
 ['go on','tiếp diễn','The show went [on] until ten.','Buổi diễn kéo dài đến mười giờ.'],
 ['walk on','đi bộ tiếp','We walked [on] in silence.','Chúng mình lặng lẽ đi tiếp.'],
 ['drive on','lái tiếp','Drive [on] to the next village.','Lái tiếp đến làng kế bên.'],
 ['come on','nhanh lên, cố lên','Come [on]! The bus is here.','Nhanh nào! Xe đến rồi.'],
 ['get on','làm ăn, xoay xở ra sao','How did you get [on] at school?','Ở trường con học hành thế nào?'],
 ['hold on','đợi một chút','Hold [on] while I find a pen.','Chờ mình tìm cây bút nhé.'],
 ['take off','cất cánh','Our flight took [off] at dawn.','Chuyến bay cất cánh lúc bình minh.'],
 ['go off','reo hoặc phát nổ','The alarm went [off] at six.','Đồng hồ báo thức reo lúc sáu giờ.'],
 ['give up','bỏ cuộc','We lost twice but never gave [up].','Chúng mình thua hai lần nhưng chưa từng bỏ cuộc.'],
 ['grow up','lớn lên','My dad grew [up] in Hue.','Bố mình lớn lên ở Huế.'],
 ['hurry up','nhanh lên','Hurry [up] or we’ll miss the train.','Nhanh lên kẻo lỡ tàu.'],
 ['speak up','nói lớn hơn','Please speak [up] a little.','Xin nói lớn hơn chút nhé.'],
 ['wake up','tỉnh giấc','I woke [up] before sunrise.','Mình thức trước khi mặt trời mọc.'],
 ['wash up','rửa bát','I cooked and Jo washed [up].','Mình nấu còn Jo rửa bát.'],
 ['slow down','chậm lại','Slow [down] near the school.','Đi chậm lại gần trường học.'],
 ['break down','hỏng máy','Our van broke [down] again.','Xe tải nhỏ của mình lại hỏng.'],
 ['fall over','vấp ngã','The toddler fell [over] on the grass.','Em bé mới biết đi bị ngã trên cỏ.']
 ],[
 ['fill in / fill out','điền mẫu','Please fill this form [in/out].','Vui lòng điền phiếu này.'],
 ['put out','dập tắt','They put the fire [out].','Họ đã dập lửa.'],
 ['cross out','gạch bỏ','Cross the extra word [out].','Gạch bỏ từ thừa.'],
 ['try on','mặc thử','Can I try these shoes [on]?','Mình thử đôi giày này được không?'],
 ['give up','từ bỏ','I gave [up] coffee last year.','Mình bỏ cà phê năm ngoái.'],
 ['look up','tra cứu','I looked it [up] in my dictionary.','Mình đã tra nó trong từ điển.'],
 ['turn up','tăng âm lượng hoặc nhiệt','Turn the heating [up], please.','Vặn máy sưởi ấm hơn giúp mình.'],
 ['wake up','đánh thức','Please wake me [up] at seven.','Gọi mình dậy lúc bảy giờ nhé.'],
 ['knock down','phá dỡ','They knocked [down] the old wall.','Họ phá bức tường cũ.'],
 ['turn down','giảm âm lượng hoặc nhiệt','The TV is too loud. Turn it [down].','TV ồn quá. Vặn nhỏ đi.'],
 ['knock over','làm đổ','The cat knocked my cup [over].','Con mèo làm đổ cốc của mình.'],
 ['knock over / down','đâm ngã','A bike knocked him [over/down].','Một chiếc xe đạp đâm anh ấy ngã.'],
 ['throw away','vứt đi','Don’t throw those boxes [away/out].','Đừng vứt những chiếc hộp đó.'],
 ['put away','cất vào chỗ cũ','Put your toys [away].','Cất đồ chơi đi con.'],
 ['pay back','trả tiền đã vay','I’ll pay you [back] on Friday.','Thứ Sáu mình trả bạn tiền.'],
 ['show round / around','dẫn đi tham quan','Our host showed us [round/around].','Chủ nhà dẫn bọn mình đi tham quan.']
 ]
];
const appendixTitles=['Chủ động và bị động','Động từ bất quy tắc','Nhóm biến đổi động từ','Dạng rút gọn','Quy tắc chính tả','Cụm động từ không có tân ngữ','Cụm động từ có tân ngữ'];
function appendixDrills(n){
  if(n===1)return [['Chuyển sang bị động','Giữ nguyên thì và nội dung, điền cả cụm động từ.',...passives.map(([, ,a,b])=>a+'~'+b)]];
  if(n===2){
    const drills=verbs.map(([v,p,pp,vi])=>{
      if(v==='get')pp+='/gotten';
      if(v==='light'){p+='/lighted';pp+='/lighted'}
      return vi+'~'+v+' → ['+p+'] → ['+pp+']';
    });
    drills[0]='là, ở · điền cả hai dạng quá khứ~be → [was] / [were] → [been]';
    return Array.from({length:Math.ceil(drills.length/10)},(_,i)=>['Nhớ ba dạng · '+(i*10+1)+'–'+Math.min(i*10+10,drills.length),'Điền V2 rồi V3. Nếu có hai biến thể, chỉ cần viết một.',...drills.slice(i*10,i*10+10)]);
  }
  if(n===3)return [['Chọn dạng theo ngữ cảnh','Chú ý từ chỉ thời gian và trợ động từ.',
    'Yesterday these tickets (cost) [cost] £5.','We have (build) [built] a shed.','She (sleep) [slept] well last night.',
    'He has (teach) [taught] us a lot.','I (sell) [sold] it yesterday.','Who has (break) [broken] this cup?',
    'She (ride) [rode] home last night.','Have you (eat) [eaten]?','They have (fly) [flown] before.',
    'We (swim) [swam] yesterday.','He has (become) [become] a pilot.','My bag is (tear) [torn].']];
  if(n===4)return [['Giải mã dấu nháy','Viết dạng đầy đủ của phần trong ngoặc, giữ nguyên chủ ngữ.',
    "(I'm) [I am] free.","(We're) [We are] ready.","(She's) [She is] working.","(She's) [She has] just left.","(I've) [I have] lost my key.",
    "(I'd) [I would] like some tea.","(I'd) [I had] left before ten that day.","(He'll) [He will] call.",
    "(Let's) [Let us] eat.","I (won't) [will not] go.","He (can't) [cannot] swim.","They (didn't) [did not] see me."]];
  if(n===5)return [['Thêm đuôi','Gõ toàn bộ từ đã biến đổi.',
    'box + s → [boxes]','knife + s → [knives]','go + s → [goes]','city + s → [cities]','marry + ed → [married]',
    'heavy + er → [heavier]','happy + ly → [happily]','stay + ed → [stayed]','dance + ing → [dancing]','lie + ing → [lying]',
    'run + ing → [running]','thin + est → [thinnest]','wait + ed → [waited]','prefer + ed → [preferred]','visit + ing → [visiting]']];
  return [['Nhớ tiểu từ','Dựa vào nghĩa tiếng Việt để hoàn thành cụm động từ.',...phrases[n-6].map(([, ,en,vi])=>vi+'~'+en)]];
}
function appendixBody(n){
  const lines=rows=>'<div class="lines">'+rows.map(([title,desc])=>'<div><b>'+title+'</b><div>'+desc+'</div></div>').join('')+'</div>';
  if(n===1)return '<p>Đưa tân ngữ lên làm chủ ngữ, đổi be theo thì và số của chủ ngữ mới rồi thêm V3. Nếu cần nêu người thực hiện, thêm by + người. Với câu hỏi, đưa trợ động từ đầu tiên lên trước chủ ngữ mới. Với phủ định, đặt not sau trợ động từ đầu tiên.</p>'+
    lines(passives.map(([title,pattern,a,b])=>[title+' · '+pattern,a+' → '+marked(b)]));
  if(n===2)return '<p>V2 dùng cho quá khứ đơn khẳng định. V3 đứng sau have trong thì hoàn thành và sau be trong câu bị động. Read đọc là /riːd/ ở cột đầu và /red/ ở hai cột sau. Lie ở đây là nằm. Khi mang nghĩa nói dối, dùng lied ở cả hai cột. Bảng theo tiếng Anh Anh. Bài tập cũng chấp nhận gotten ở V3 của get và lighted thay cho lit.</p><input id="verbQuery" type="search" placeholder="Tìm lost, written, lấy…" aria-label="Tra cả ba dạng hoặc nghĩa"><p id="matches" role="status"></p><div id="verbTable"></div>';
  if(n===3)return '<p>Thử đọc V1 rồi đoán V2 và V3 theo nhóm. Năm nhóm đầu chỉ cần nhớ một dạng sau nguyên mẫu. Chú ý read đổi âm dù không đổi chữ.</p>'+
    patterns.map(([title,group])=>'<h3>'+title+'</h3>'+verbRows(group.split(' ').map(v=>verbs.find(row=>row[0]===v)))).join('');
  if(n===4||n===5)return lines(n===4?shortForms:spelling);
  return '<p>'+(n===6?'Các câu dưới đây không cần thêm vật hay người chịu tác động. Chia động từ trước, giữ nguyên tiểu từ. Thử so sánh I woke up với I woke her up ở phụ lục 7.':'Các cụm dưới đây có thể tách. Nói turn down the music hoặc turn the music down, nhưng phải nói turn it down khi dùng đại từ.')+'</p>'+
    lines(phrases[n-6].map(([v,meaning,en,vi])=>[v+' · '+meaning,'<div lang="en">'+marked(en)+'</div><small>'+vi+'</small>']));
}
function verbRows(rows){
  return '<table class="verbs"><thead><tr><th>V1</th><th>V2</th><th>V3</th><th>Nghĩa</th></tr></thead><tbody>'+
    rows.map(row=>'<tr>'+row.map(s=>'<td>'+s.replaceAll('/',' / ')+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
}
function reference(n){
  if(!Number.isInteger(n)||n<1||n>7)n=state.lastAppendix||1;
  const title=appendixTitles[n-1];
  document.title=title+' · Phụ lục';
  app.innerHTML=navLink('#essential','← Mục lục','back')+heroTitle('7 phụ lục · Essential Grammar in Use','Tra cứu và luyện tập')+
    '<div id="reference"><select id="reviewTopic" aria-label="Chọn phụ lục"></select>'+
    '<div class="row">'+navLink(unitLink([21,24,24,40,23,114,115][n-1]),'Về bài liên quan','pill')+'<button class="primary" id="resume"></button></div>'+
    '<section class="card explain"><h2>'+n+'. '+title+'</h2>'+appendixBody(n)+'</section><section class="card" id="practice"></section></div>';
  appendixTitles.forEach((name,i)=>$('reviewTopic').add(new Option((i+1)+' · '+name,i+1)));
  $('reviewTopic').value=n;
  $('reviewTopic').onchange=e=>location.hash='reference/'+e.target.value;
  if(n===2){
    $('verbQuery').oninput=()=>{
      const q=normalize($('verbQuery').value);
      const rows=verbs.filter(row=>normalize(row.join(' ')).includes(q));
      $('matches').textContent=rows.length+' / '+verbs.length+' động từ · Bốn từ cuối bảng có cả dạng -t và -ed.';
      $('verbTable').innerHTML=verbRows(rows);
    };
    $('verbQuery').oninput();
  }
  $('resume').onclick=()=>$('practice').scrollIntoView();
  mountExercises($('practice'),appendixDrills(n),state.appendix?.[n],({work})=>{
    state.appendix??={};state.appendix[n]=work;state.lastAppendix=n;save();
  },'appendix'+n);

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
