const sentences = [
  ["A writer once asked his shadow to visit the house across the road.","Một nhà văn từng bảo cái bóng của mình sang thăm nhà bên kia đường."],
  ["The shadow slipped through an open window and never came back.","Cái bóng lách qua một cửa sổ đang mở rồi biệt tăm."],
  ["Years later a rich stranger knocked at the door.","Nhiều năm sau một người lạ giàu có gõ cửa."],
  ["He knew every secret the writer had ever told his shadow.","Ông ta biết mọi bí mật nhà văn từng kể cho cái bóng."],
  ["“I was your shadow once, but now I need one of my own.”","“Ta từng là bóng của ông, nhưng giờ ta cần một cái bóng của riêng mình.”"],
  ["The writer agreed to travel with him and soon fell ill.","Nhà văn đồng ý đi cùng ông ta rồi chẳng bao lâu lâm bệnh."],
  ["A princess fell in love with the stranger and believed the writer was his shadow.","Một công chúa yêu người lạ và tin rằng nhà văn là bóng của ông ta."],
  ["When the writer tried to tell the truth, the princess had him locked away.","Khi nhà văn cố nói lên sự thật, công chúa ra lệnh giam ông lại."],
  ["At the wedding nobody asked why the new king had no shadow.","Trong đám cưới chẳng ai hỏi vì sao vị vua mới không có bóng."]
];
const focusWords = 'writer shadow visit stranger secret ever travel'.split(' ');
const grammar = [["Nối hai sự việc","when + chủ ngữ + động từ","Mệnh đề với “when” cho biết sự việc còn lại xảy ra vào lúc nào.",7],["Động từ nguyên mẫu có to","động từ + to + V","Hành động ở phía sau “to” giữ nguyên dạng. Hãy đọc lại cả cụm thay vì tách từng từ.",5]];
const questions = [
  ["Who did the princess marry?",["A doctor","The shadow","The writer"],1,6],
  ["Trong truyện, “writer” có nghĩa gì?",["nhà văn","chuyến thăm, đến thăm","bí mật, kín đáo"],0,0],
  ["Điền từ còn thiếu: A writer once asked his ___ to visit the house across the road.",["stranger","visit","shadow"],2,0]
];
