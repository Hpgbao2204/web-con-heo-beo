const sentences = [
  ["A princess laughed at every prince who wanted to marry her.","Một công chúa chế giễu mọi hoàng tử đến cầu hôn."],
  ["She said one king had a beard like the beak of a bird.","Nàng nói một vị vua có bộ râu giống mỏ chim."],
  ["Her father made her marry the next poor singer who came to the door.","Vua cha buộc nàng lấy người hát rong nghèo tiếp theo đến cửa."],
  ["She had to cook, sell pots and work in a palace kitchen.","Nàng phải nấu ăn, bán nồi và làm việc trong bếp hoàng cung."],
  ["One evening she watched a royal dance from behind the door.","Một tối nàng đứng sau cửa ngắm buổi khiêu vũ hoàng gia."],
  ["The king with the strange beard took her hand.","Vị vua có bộ râu kỳ lạ nắm tay nàng."],
  ["She knew his voice before she saw his face.","Nàng nhận ra giọng nói trước khi nhìn thấy khuôn mặt."],
  ["The poor singer and the king were the same man.","Người hát rong nghèo và nhà vua là cùng một người."]
];
const focusWords = 'singer pots royal princess laughed wanted said'.split(' ');
const grammar = [["Động từ nguyên mẫu có to","động từ + to + V","Hành động ở phía sau “to” giữ nguyên dạng. Hãy đọc lại cả cụm thay vì tách từng từ.",0],["Bổ sung thông tin về người","danh từ chỉ người + who + động từ","“Who” thay cho người vừa được nhắc đến và mở đầu phần mô tả người đó.",2]];
const questions = [
  ["Who was the poor singer?",["A cook","A soldier","The king"],2,7],
  ["Trong truyện, “singer” có nghĩa gì?",["đã cười","ca sĩ, người hát","thuộc hoàng gia"],1,2],
  ["Điền từ còn thiếu: She had to cook, sell ___ and work in a palace kitchen.",["pots","princess","royal"],0,3]
];
