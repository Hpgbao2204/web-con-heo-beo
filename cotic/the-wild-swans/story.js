const sentences = [
  ["A queen turned eleven brothers into wild swans.","Một hoàng hậu biến mười một anh em trai thành thiên nga hoang dã."],
  ["Only at sunset could they become men again.","Chỉ lúc mặt trời lặn họ mới có thể trở lại làm người."],
  ["Their sister learned that she could save them by making eleven shirts from nettles.","Em gái họ biết rằng nàng có thể cứu các anh bằng cách dệt mười một chiếc áo từ cây tầm ma."],
  ["She had to work without speaking until the last shirt was ready.","Nàng phải làm việc trong im lặng cho đến khi chiếc áo cuối hoàn thành."],
  ["Her hands hurt, and people began to call her a witch.","Tay nàng đau rát và người ta bắt đầu gọi nàng là phù thủy."],
  ["Even when they took her away, she kept working.","Ngay cả khi bị bắt đi, nàng vẫn tiếp tục dệt."],
  ["The swans flew down and she threw the shirts over them.","Đàn thiên nga sà xuống và nàng tung áo lên mình chúng."],
  ["All eleven became men, but the youngest still had one white wing.","Cả mười một người trở lại hình người, nhưng người em út vẫn còn một cánh trắng."],
  ["She had never finished the last sleeve.","Nàng đã không kịp làm xong tay áo cuối cùng."]
];
const focusWords = 'eleven wild become sister learned save shirts'.split(' ');
const grammar = [["Khả năng trong quá khứ","could + động từ nguyên mẫu","Sau “could”, động từ giữ nguyên dạng, không thêm “to” hay đuôi -s.",1],["Nối hai sự việc","when + chủ ngữ + động từ","Mệnh đề với “when” cho biết sự việc còn lại xảy ra vào lúc nào.",5]];
const questions = [
  ["What did the sister make from nettles?",["Blankets","Shoes","Shirts"],2,2],
  ["Trong truyện, “eleven” có nghĩa gì?",["đã học, biết được","mười một","trở thành"],1,0],
  ["Điền từ còn thiếu: A queen turned eleven brothers into ___ swans.",["wild","sister","become"],0,0]
];
