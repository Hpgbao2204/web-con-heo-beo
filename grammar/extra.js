'use strict';
// Short, independent sets in the order of the book's additional exercises.
const extraSets = [
  ["Am, is, are","Điền be, dùng phủ định cho gợi ý có chữ không.","Hai cửa sổ đang mở~The windows [are] open.","Cô ấy không vui~She [isn't/is not] happy.","Mình không đói~I [am not] hungry.","Bọn trẻ đã ngủ~The children [are] asleep."],
  ["Hỏi với be","Đặt câu hỏi theo câu trả lời.","[Are] you cold? — No, I'm fine.","[Where is/Where's] the key? — On the desk.","[How old is] Linh? — She's ten.","[Is] this your seat? — Yes, it is."],
  ["Hiện tại tiếp diễn","Chia động từ ở hiện tại tiếp diễn.","My phone (ring) [is ringing].","I (not / joke) [am not joking].","Why (you / smile) [are you smiling]?","The boys (lie) [are lying] on the floor."],
  ["Hiện tại đơn","Điền hiện tại đơn, gồm cả câu hỏi và phủ định.","My mother (teach) [teaches] art.","What (he / do) [does he do] on Fridays?","We (not / own) [don't own/do not own] a car.","The library (close) [closes] at noon."],
  ["Be hay do?","Điền am, is, are, do hoặc does.","[Are] you a musician?","[Do] you play the guitar?","[Is] Minh from here?","Where [does] he live?"],
  ["Sở hữu","Hoàn thành với have, has, got, do hoặc does.","My cousins [have] got a dog.","[Does] she have a phone?","Has he [got] a ticket?","[Do] your neighbours have children?"],
  ["Giới thiệu gia đình","Dùng be, have hoặc động từ được gợi ý ở hiện tại đơn.","My sisters [are] students.","My sister [has] got a bike.","She (ride) [rides] it daily.","My parents (walk) [walk] to work."],
  ["Hiện tại đơn và tiếp diễn","Nhìn dấu hiệu chỉ tần suất và việc đang diễn ra.","I normally (cycle) [cycle] to work.","Look! It (snow) [is snowing].","Water (freeze) [freezes] at zero degrees Celsius.","Please wait. We (eat) [are eating]."],
  ["Hành động và trạng thái","Dùng hiện tại đơn hoặc tiếp diễn.","I (believe) [believe] you.","Look! Lan (run) [is running].","This coat (belong) [belongs] to me.","What (you / watch) [are you watching] right now?"],
  ["Was và were","Điền be ở quá khứ.","Where [were] they last night?","My desk [was] clean.","You [were] very kind.","[Was] it expensive?"],
  ["Quá khứ đơn","Kể chuyện hôm qua với quá khứ đơn.","I (wake) [woke] up late.","I (miss) [missed] the bus.","I (take) [took] a taxi.","I (arrive) [arrived] at nine."],
  ["Phủ định quá khứ","Viết dạng phủ định quá khứ của từ trong ngoặc.","They (be) [weren't/were not] here.","She (go) [didn't go/did not go] home.","I (be) [wasn't/was not] tired.","We (buy) [didn't buy/did not buy] anything."],
  ["Hỏi về hôm qua","Hoàn thành câu hỏi quá khứ với từ gợi ý.","Where (you / be) [were you]?","What (you / see) [did you see]?","(it / be) [Was it] fun?","When (she / leave) [did she leave]?"],
  ["Việc đang làm và việc xen vào","Dùng quá khứ đơn hoặc tiếp diễn.","We (eat) [were eating] when he knocked.","While I was reading, I (hear) [heard] a noise.","It (rain) [was raining] when I got out.","We were waiting when the bus (come) [came]."],
  ["Hiện tại và quá khứ","Chia động từ theo từng mốc thời gian.","Yesterday I (work) [worked] at home.","I usually (work) [work] in town.","Right now I (work) [am working] outdoors.","At six yesterday I (work) [was working] when it got dark."],
  ["Kết quả hiện tại","Viết hiện tại hoàn thành với have hoặc has.","I (break) [have broken] my watch.","We (finish) [have finished] lunch.","She (lose) [has lost] her purse.","He (not / arrive) [hasn't arrived/has not arrived] yet."],
  ["Trải nghiệm","Điền phân từ quá khứ.","Have you ever (ride) [ridden] a horse?","I've never (swim) [swum] here.","She's (write) [written] two novels.","We've (see) [seen] that film."],
  ["For và since","Chọn giới từ phù hợp.","[since] last Tuesday","[for] ten days","[since] I was five","[for] a long time"],
  ["Mốc đã qua hay đến nay?","Chia động từ với yesterday và since.","We (meet) [met] yesterday.","I (know) [have known] her since May.","They (phone) [phoned] yesterday.","She (be) [has been] here since noon."],
  ["Hỏi mốc và khoảng thời gian","Hoàn thành câu hỏi theo câu trả lời.","When (you / arrive) [did you arrive]? — Last week.","How long (you / be) [have you been] here? — Since May.","When (she / move) [did she move]? — In 2018.","How long (he / know) [has he known] you? — For years."],
  ["For, since và ago","Điền từ chỉ thời gian.","I moved here three years [ago].","I've lived here [since] then.","I waited [for] an hour.","We spoke a minute [ago]."],
  ["Kể một chuyến đi","Chia động từ trong ngoặc.","I (visit) [visited] Rome in 2022.","I (not / return) [haven't returned/have not returned] since then.","We (fly) [flew] there last May.","(you / ever / be) [Have you ever been] there?"],
  ["Ôn ba thì","Phân biệt hiện tại đơn, quá khứ đơn và hiện tại hoàn thành.","He usually (go) [goes] by train.","Last month he (drive) [drove].","He (not / drive) [hasn't driven/has not driven] since then.","He (prefer) [prefers] trains now."],
  ["Bị động hiện tại","Chia động từ ở bị động hiện tại đơn.","Tea (grow) [is grown] here.","Tickets (sell) [are sold] online.","Rice (serve) [is served] daily.","The rooms (clean) [are cleaned] every morning."],
  ["Bị động quá khứ","Chia động từ ở bị động quá khứ đơn.","The school (build) [was built] in 2002.","My bags (check) [were checked] yesterday.","He (invite) [was invited] last night.","The books (write) [were written] in 1990."],
  ["Bị động tiếp diễn","Dùng is hoặc are + being + V3.","The flat (paint) [is being painted].","The cars (wash) [are being washed].","Dinner (prepare) [is being prepared].","The roads (repair) [are being repaired]."],
  ["Bị động hoàn thành","Dùng have hoặc has + been + V3.","The food (eat) [has been eaten].","The doors (lock) [have been locked].","The test (cancel) [has been cancelled/has been canceled].","The letters (post) [have been posted]."],
  ["Tương lai","Làm theo gợi ý của từng câu.","lịch tàu~The train (leave) [leaves] at six.","hẹn trước, dùng tiếp diễn~I (meet) [am meeting] Hoa tomorrow.","dự định, going to~We (move) [are going to move] soon.","đề xuất cùng làm~[Shall we] go for a walk?"],
  ["Ba mốc thời gian","Chia động từ theo yêu cầu.","quá khứ~I (swim) [swam] yesterday.","thói quen~He (swim) [swims] every day.","ngay bây giờ~We (swim) [are swimming] now.","dự đoán với will~He (win) [will win] tomorrow."],
  ["Mệnh đề thời gian","Điền dạng đúng sau when, while, before và after.","I'll call when I (land) [land].","I fell while I (run) [was running].","Wash your hands before (eat) [eating].","After (pay) [paying], I left."],
  ["Chuyến đi của Mai","Điền dạng phù hợp trong từng câu.","Mai decided (fly) [to fly] to Paris.","Her ticket (buy) [was bought] yesterday. (bị động)","She went out (get) [to get] a bag.","She'll text when she (arrive) [arrives]."],
  ["To V và V-ing","Hoàn thành các cụm động từ.","He wants (travel) [to travel].","We enjoy (read) [reading].","She's good at (draw) [drawing].","They went (ski) [skiing] yesterday."],
  ["A, an và the","Chọn mạo từ theo âm và ngữ cảnh.","I saw [a] cat and [an] owl.","[The] cat I saw was white.","He's [an] actor.","They live in [the] same street."],
  ["Tên riêng và mạo từ","Viết lại cụm, thêm the nếu cần.","Asia → [Asia]","United States → [the United States]","River Thames → [the River Thames]","Oxford Street → [Oxford Street]"],
  ["Giới từ tổng hợp","Điền giới từ chỉ thời gian, nơi chốn hoặc phương tiện.","[at] six o'clock","[on] Sunday","arrive [in] Italy","travel [by] train"],
];
const extraTopics=[
  [2,1,2],[3,3,4],[4,5,7],[7,1,2,5,7,9,9],[9,3,8],[13,10,12],
  [14,11,14],[15,3,14],[18,15,19],[22,18,20],[23,3,20],[27,21,22],
  [28,25,28],[29,3,20,25,28],[31,3,22,25,28,52,52,54,54,98,98,105,105],
  [32,51,55,105,105,112,112],[34,65,65,69,73],[35,103,108,111,111]
];
function extra(num,quick=false){
  const data=quick?extraSets:additional;
  const bucket=quick?'extra':'additional';
  const recent=quick?'recentExtra':'lastAdditional';
  const start=Number.isInteger(num)&&data[num-1]?num-1:state[recent]||0;
  const route=i=>(quick?'#quick/':'#extra/')+(i+1);
  const done=i=>data[i].slice(2).every((_,j)=>state[bucket]?.[i]?.['0.'+j]?.result==='ok');
  const label=i=>pad(i+1)+' · '+data[i][0]+(done(i)?' ✓':'');
  document.title=label(start)+' · Bài tập bổ sung';
  app.innerHTML=navLink('#essential','← Mục lục','back')+heroTitle('Additional exercises · 35 bài','Bài tập bổ sung')+
    '<div class="row">'+navLink('#extra','Luyện theo sách',quick?'pill':'primary')+navLink('#quick','Ôn nhanh',quick?'primary':'pill')+
    '<small id="extraDone"></small></div><select id="reviewTopic" aria-label="Chọn bộ bài tập"></select>'+
    '<div class="row" id="units"></div><section class="card" id="practice"></section><div class="between pager" id="adjacent"></div>';
  const select=$('reviewTopic');
  data.forEach((_,i)=>select.add(new Option(label(i),i)));
  select.value=start;
  select.onchange=()=>location.hash=route(+select.value);
  if(!quick){
    const [, ...ranges]=extraTopics.find(([end])=>start<end);
    const links=[];
    for(let j=0;j<ranges.length;j+=2){
      const a=ranges[j],b=ranges[j+1];
      links.push(navLink(unitLink(a),'Bài '+a+(a===b?'':'–'+b),'soft'));
    }
    $('units').innerHTML='<small>Ôn kiến thức</small>'+links.join('');
  }
  const meter=()=>{$('extraDone').textContent=data.filter((_,i)=>done(i)).length+' / 35 bài đã xong'};
  meter();
  mountExercises($('practice'),[data[start]],state[bucket]?.[start],({work})=>{
    state[bucket]??={};
    state[bucket][start]=work;
    state[recent]=start;
    select.options[start].textContent=label(start);
    meter();save();
  });
  $('adjacent').innerHTML=(start?navLink(route(start-1),'← Bài '+pad(start),'back'):'')+
    (start<34?navLink(route(start+1),'Bài '+pad(start+2)+' →') : navLink('#essential','Về mục lục'));
}
