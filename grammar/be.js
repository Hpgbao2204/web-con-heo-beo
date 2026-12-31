'use strict';
// Each [...] is one input. Separate acceptable spellings with /.
const beIntro = `
<h2>Chọn am, is hay are?</h2>
<p>Hãy thử giới thiệu một người bạn. Trong tiếng Việt, mình nói “Lan 22 tuổi”, “Lan ở Huế” hay “Lan vui” mà không cần thêm động từ. Tiếng Anh cần một từ nối giữa chủ ngữ và phần giới thiệu. Đó là <b>be</b>.</p>
<div class="portrait">
  <div class="face" aria-hidden="true">👩🏻‍🎨</div>
  <div><b lang="en">My name <mark>is</mark> Lan. <mark>I'm</mark> 22. <mark>I'm</mark> from Huế.</b>
  <p>Mình tên Lan. Mình 22 tuổi. Mình đến từ Huế.</p>
  <b lang="en">My parents <mark>are</mark> teachers. <mark>I'm not</mark> a teacher. <mark>I'm</mark> an artist.</b>
  <p>Bố mẹ mình là giáo viên. Mình không phải giáo viên. Mình là hoạ sĩ.</p></div>
</div>
<h3>1. Nhìn vào chủ ngữ</h3>
<p>Ba dạng <b>am, is, are</b> đều là <b>be</b> ở hiện tại. Để phủ định, đặt <b>not</b> ngay sau động từ. Mỗi ô dưới đây cho thấy cách viết đầy đủ và cách nói gọn.</p>
<table class="forms">
<thead><tr><th>Chủ ngữ</th><th>Khẳng định</th><th>Phủ định</th></tr></thead>
<tbody>${['I','He','She','It','We','You','They'].map((s,i)=>{
  const v=i===0?'am':i<4?'is':'are', short=s+"'"+v.slice(1);
  return '<tr><th scope="row">'+s+'</th><td>'+s+' <b>'+v+'</b><small>'+short+'</small></td><td>'+s+' <b>'+v+' not</b><small>'+short+' not'+(i?' · '+s+' '+v+"n’t":'')+'</small></td></tr>';
}).join('')}</tbody></table>
<p><b>You</b> luôn đi với <b>are</b> dù đang nói với một hay nhiều người. Với tên hoặc danh từ, thử thay bằng đại từ tương ứng.</p>
<div class="pairs">
<div>My bag <mark>is</mark> heavy.<small>Một chiếc túi → it. Túi của mình nặng.</small></div>
<div>My bags <mark>are</mark> heavy.<small>Nhiều chiếc túi → they. Các túi của mình nặng.</small></div>
<div>Minh and I <mark>are</mark> friends.<small>Minh và mình → we. Bọn mình là bạn.</small></div>
<div>The water <mark>is</mark> cold.<small>Water không đếm được → it. Nước lạnh.</small></div>
</div>
<h3>2. Sau be có thể là gì?</h3>
<div class="pairs">
<div><small>Nghề nghiệp · a/an + nghề số ít</small>She's <b>a nurse</b>.<small>Cô ấy là y tá.</small></div>
<div><small>Tuổi · dùng be, tránh dùng have</small>He's <b>thirty years old</b>.<small>Anh ấy 30 tuổi.</small></div>
<div><small>Cảm giác · be + tính từ</small>I'm <b>cold</b>, but I'm not <b>tired</b>.<small>Mình lạnh, nhưng không mệt.</small></div>
<div><small>Vị trí · be + cụm chỉ nơi chốn</small>Your keys are <b>on the table</b>.<small>Chìa khoá của bạn ở trên bàn.</small></div>
<div><small>Thời tiết, giờ giấc · dùng it</small>It's <b>seven</b>. It isn't <b>sunny</b> yet.<small>Bảy giờ rồi. Trời vẫn chưa nắng.</small></div>
<div><small>Sở thích · be interested in</small>We're <b>interested in art</b>.<small>Chúng mình thích nghệ thuật.</small></div>
</div>
<p class="tip"><strong>Thử sửa</strong> “She not tired” thiếu động từ. Có thể viết <b>She is not tired</b>, <b>She isn't tired</b> hoặc <b>She's not tired</b>. Với I, chỉ rút gọn thành <b>I'm not</b>.</p>
<h3>3. Ba cách nói gọn thường gặp</h3>
<div class="lines">
<div><b>That's</b> my sister.<small>That is → Đó là chị mình.</small></div>
<div>Look! <b>There's</b> Nam.<small>There is → Nhìn kìa, Nam ở đằng kia.</small></div>
<div><b>Here's</b> your ticket.<small>Here is → Vé của bạn đây. Dùng khi đưa đồ cho ai đó.</small></div>
</div>`;

const beSets=[
  ['Viết dạng rút gọn',"Giữ nguyên chủ ngữ và nghĩa. Ví dụ, we are not → we aren't hoặc we're not.",
    "she is → [she's]","they are → [they're]","it is not → [it isn't/it's not]","that is → [that's]","I am not → [I'm not]","you are not → [you aren't/you're not]"],
  ['Điền am, is hoặc are','Xác định chủ ngữ của từng chỗ trống. Có câu cần điền hai ô.',
    'The weather [is] nice today.','I [am] not rich.','This bag [is] heavy.','These bags [are] heavy.','Look! There [is] Helen.','My brother and I [are] good tennis players.','Emily [is] at home. Her children [are] at school.','I [am] a taxi driver. My sister [is] a nurse.'],
  ['Hoàn thành câu','Điền cả chủ ngữ và dạng đúng của be. Dùng dạng đầy đủ hoặc rút gọn.',
    "Steve is ill. [He's/He is] in bed.","I'm not hungry, but [I'm/I am] thirsty.","Mr Thomas is a very old man. [He's/He is] 98.",
    "These chairs aren't beautiful, but [they're/they are] comfortable.","The weather is nice today. [It's/It is] warm and sunny.",
    "‘[You're/You are] late.’ ‘No, I'm not. I'm early.’","Catherine isn't at home. [She's/She is] at work.","‘[Here's/Here is] your coat.’ ‘Oh, thank you very much.’"],
  ['Tự giới thiệu','Điền am hoặc is vào ô hồng và thông tin tuỳ ý vào ô xanh. Web chấm động từ be, bạn tự đối chiếu phần cá nhân với câu mẫu. Có thể dùng nhân vật tưởng tượng.',
    'Tên~My name [is] {Lan}.','Tuổi~I [am] {22} years old.','Quê quán~I [am] from {Huế}.','Nghề nghiệp~I [am] {a student}.','Màu yêu thích~My favourite colour [is] {blue}.','Sở thích~I [am] interested in {music}.'],
  ['Nhìn hình, viết cả câu','Dùng mỗi tính từ một lần. angry · cold · hot · hungry · scared · thirsty',
    "👧🏻 💭 🥤~She → [She's thirsty/She is thirsty]","👫 🥶 ❄️~They → [They're cold/They are cold]","🏃🏻‍♂️ 🥵 ☀️~He → [He's hot/He is hot]",
    "🧍🏻‍♂️ 😨 🐍~He → [He's scared/He is scared]","👨‍👩‍👧 💭 🍕~They → [They're hungry/They are hungry]","👩🏻 😡 💢~She → [She's angry/She is angry]"],
  ['Viết câu đúng với thực tế',"Dùng be ở thể khẳng định hoặc phủ định. Với thời tiết và bản thân, cả hai đều được nếu đúng cấu trúc. Dùng đúng từ gợi ý.",
    "it / hot today~[It's hot today/It is hot today/It's not hot today/It isn't hot today/It is not hot today]",
    "it / windy today~[It's windy today/It is windy today/It's not windy today/It isn't windy today/It is not windy today]",
    "my hands / cold~[My hands are cold/My hands aren't cold/My hands are not cold]",
    "Brazil / a very big country~[Brazil is a very big country/Brazil's a very big country]",
    "diamonds / cheap~[Diamonds aren't cheap/Diamonds are not cheap]",
    "Toronto / in the US~[Toronto isn't in the US/Toronto is not in the US/Toronto's not in the US/Toronto isn't in the USA/Toronto is not in the USA]",
    ...['tired','hungry','a good swimmer','interested in football'].map(x=> 'I / '+x+'~['+["I'm ","I am ","I'm not ","I am not "].map(s=>s+x).join('/')+']')]
];
