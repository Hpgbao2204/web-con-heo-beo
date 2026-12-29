const sentences = [
  ["One day, the North Wind and the Sun were arguing about who was stronger.","Một hôm, Gió Bấc và Mặt Trời tranh cãi xem ai mạnh hơn."],
  ["\"I am much stronger than you,\" said the North Wind. \"I can break trees and push big ships across the sea.\"","\"Ta mạnh hơn ngươi nhiều,\" Gió Bấc nói. \"Ta có thể làm gãy cây và đẩy những con tàu lớn băng qua biển.\""],
  ["\"Maybe,\" said the Sun calmly, \"but strength is not only about power.\"","\"Có thể lắm,\" Mặt Trời bình thản nói, \"nhưng sức mạnh không chỉ là ở lực.\""],
  ["Just then, they saw a traveller walking along the road below.","Ngay lúc đó, họ nhìn thấy một người lữ khách đang đi trên con đường phía dưới."],
  ["He was wearing a long, warm cloak.","Ông mặc một chiếc áo choàng dài và ấm."],
  ["\"Let's have a contest,\" said the Sun. \"Whoever can make that man take off his cloak is the stronger one.\"","\"Chúng ta thi đi,\" Mặt Trời nói. \"Ai làm cho người kia cởi áo choàng ra thì người đó mạnh hơn.\""],
  ["\"That's easy!\" laughed the North Wind. \"I will go first.\"","\"Dễ thôi!\" Gió Bấc cười lớn. \"Ta sẽ thử trước.\""],
  ["The North Wind took a deep breath and began to blow.","Gió Bấc hít một hơi thật sâu và bắt đầu thổi."],
  ["He blew so hard that the trees bent and the leaves flew through the air.","Gió thổi mạnh đến mức cây cối cong rạp và lá bay tán loạn trong không trung."],
  ["But the harder he blew, the more tightly the traveller held his cloak.","Nhưng gió càng thổi mạnh, người lữ khách càng giữ chặt áo choàng hơn."],
  ["\"What a terrible wind!\" said the man, and he pulled the cloak around his body.","\"Gió gì mà khủng khiếp thế!\" người đàn ông nói, rồi kéo áo choàng quấn quanh người."],
  ["The North Wind blew and blew until he was tired, but the cloak stayed on.","Gió Bấc thổi mãi thổi mãi cho đến khi mệt lả, nhưng chiếc áo choàng vẫn ở nguyên trên người."],
  ["At last, he gave up.","Cuối cùng, Gió Bấc đành bỏ cuộc."],
  ["Then it was the Sun's turn.","Rồi đến lượt Mặt Trời."],
  ["The Sun came out from behind the clouds and shone gently on the traveller.","Mặt Trời ló ra từ sau những đám mây và dịu dàng chiếu nắng xuống người lữ khách."],
  ["Soon the man began to feel warm, and he opened his cloak.","Chẳng mấy chốc người đàn ông bắt đầu thấy ấm, và ông mở áo choàng ra."],
  ["The Sun shone a little more warmly.","Mặt Trời chiếu nắng ấm hơn một chút nữa."],
  ["\"It's so hot today!\" said the traveller, and he took off his cloak.","\"Hôm nay nóng quá!\" người lữ khách nói, rồi cởi áo choàng ra."],
  ["Then he sat down to rest in the shade of a tree.","Rồi ông ngồi nghỉ dưới bóng mát của một cái cây."],
  ["The North Wind had to agree that the Sun had won.","Gió Bấc đành phải thừa nhận rằng Mặt Trời đã thắng."],
  ["\"How did you do it?\" he asked.","\"Làm sao ngươi làm được vậy?\" Gió Bấc hỏi."],
  ["\"You tried to force him,\" said the Sun. \"I was gentle and kind, so he did what I wanted.\"","\"Ngươi cố ép buộc ông ấy,\" Mặt Trời nói. \"Còn ta thì dịu dàng và tử tế, nên ông ấy làm điều ta muốn.\""],
  ["Kindness often works better than force.","Sự tử tế thường hiệu quả hơn vũ lực."]
];
const focusWords = ["traveller","stronger","blew","north","cloak","force","wind","arguing","contest","shade"];
const grammar = [
  ["Động từ khuyết thiếu","can / could / would / should / must / may / might + động từ nguyên mẫu","Sau động từ khuyết thiếu, động từ chính giữ nguyên dạng. Hãy tìm hành động mà nhân vật có thể, nên hoặc phải làm.",5],
  ["Quá khứ tiếp diễn","was / were + động từ đuôi -ing","Cấu trúc này miêu tả một hành động đang diễn ra tại một thời điểm trong quá khứ.",4]
];
const questions = [
  ["What were the North Wind and the Sun arguing about?",["Who was older","Who was faster","Who was stronger"],2,0],
  ["“traveller” có nghĩa là gì?",["lữ khách","mạnh hơn","đã thổi"],0,3],
  ["Điền từ theo đúng lời truyện. He was wearing a long, warm ___.",["traveller","cloak","stronger"],1,4],
  ["Sự việc nào xảy ra trước trong truyện?",["Just then, they saw a traveller walking along the road below.","But the harder he blew, the more tightly the traveller held his cloak.","Soon the man began to feel warm, and he opened his cloak."],0,3]
];
