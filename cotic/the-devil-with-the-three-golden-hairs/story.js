const sentences = [
  ["A king sent a young man to bring back three golden hairs from the devil.","Một nhà vua sai chàng trai đi lấy ba sợi tóc vàng của quỷ."],
  ["On the way the young man passed a dry well and a tree without fruit.","Trên đường chàng đi qua một giếng cạn và một cây không ra quả."],
  ["A boatman took him across a river and asked how he could ever leave his boat.","Người lái đò đưa chàng qua sông và hỏi làm sao ông có thể rời chiếc đò."],
  ["The grandmother of the devil hid the young man under a chair.","Bà của quỷ giấu chàng dưới gầm ghế."],
  ["As the devil slept, she pulled out three hairs and asked him three questions.","Khi quỷ ngủ, bà nhổ ba sợi tóc và hỏi nó ba câu."],
  ["The young man learned that a toad blocked the well and a mouse ate the roots.","Chàng biết một con cóc bịt giếng còn một con chuột ăn rễ cây."],
  ["He told the boatman to give his oar to the next person who came.","Chàng bảo người lái đò hãy trao mái chèo cho người tiếp theo."],
  ["The king heard about the gold and went to find more himself.","Nhà vua nghe chuyện vàng liền tự đi tìm thêm."],
  ["He is still on the river, waiting for someone to take the oar.","Ông vẫn ở trên sông chờ người nhận mái chèo."]
];
const focusWords = 'hairs devil passed boatman leave questions blocked'.split(' ');
const grammar = [["Diễn tả sự thiếu vắng","without + danh từ hoặc V-ing","“Without” mang nghĩa không có hoặc không làm việc gì. Nếu theo sau là động từ, hãy dùng dạng -ing.",1],["Bổ sung thông tin về người","danh từ chỉ người + who + động từ","“Who” thay cho người vừa được nhắc đến và mở đầu phần mô tả người đó.",6]];
const questions = [
  ["What did the boatman need to give away?",["His gold","His oar","His hat"],1,6],
  ["Trong truyện, “hairs” có nghĩa gì?",["những sợi tóc","đã đi qua","rời đi, để lại"],0,0],
  ["Điền từ còn thiếu: A king sent a young man to bring back three golden hairs from the ___.",["boatman","passed","devil"],2,0]
];
