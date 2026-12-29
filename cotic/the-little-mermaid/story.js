const sentences = [
  ["From her garden under the sea, a young mermaid watched the ships above.","Từ khu vườn dưới biển, một nàng tiên cá trẻ ngắm những con tàu phía trên."],
  ["During a storm she pulled a prince from the water and carried him to land.","Trong cơn bão, nàng cứu một hoàng tử khỏi dòng nước và đưa chàng vào bờ."],
  ["She wanted to walk beside him, so she gave a sea witch her voice in return for legs.","Muốn sánh bước bên chàng, nàng đổi giọng nói của mình cho phù thủy biển để lấy đôi chân."],
  ["Every step hurt, but she danced for the prince.","Mỗi bước đi đều đau đớn, nhưng nàng vẫn nhảy múa cho hoàng tử."],
  ["He believed another girl had saved him and decided to marry her.","Chàng tin một cô gái khác đã cứu mình nên quyết định cưới cô ấy."],
  ["Her sisters brought a knife that could break the spell if she killed the prince.","Các chị mang đến con dao có thể phá phép nếu nàng giết hoàng tử."],
  ["She threw it into the sea instead.","Nàng chọn ném dao xuống biển."],
  ["At sunrise she turned to foam, then rose into the air as a spirit.","Khi bình minh ló rạng, nàng tan thành bọt biển rồi bay lên không trung thành một linh hồn."]
];
const focusWords = 'mermaid ships walk witch voice return legs'.split(' ');
const grammar = [["Khả năng trong quá khứ","could + động từ nguyên mẫu","Sau “could”, động từ giữ nguyên dạng, không thêm “to” hay đuôi -s.",5],["Động từ nguyên mẫu có to","động từ + to + V","Hành động ở phía sau “to” giữ nguyên dạng. Hãy đọc lại cả cụm thay vì tách từng từ.",2]];
const questions = [
  ["What did the mermaid give up for legs?",["Her boat","Her hair","Her voice"],2,2],
  ["Trong truyện, “mermaid” có nghĩa gì?",["giọng nói","nàng tiên cá","đi bộ"],1,0],
  ["Điền từ còn thiếu: From her garden under the sea, a young mermaid watched the ___ above.",["ships","witch","walk"],0,0]
];
