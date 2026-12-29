const sentences = [
  ["A girl who hated to spin had a mother who said she loved it.","Một cô gái ghét kéo sợi nhưng mẹ cô lại nói cô rất thích việc ấy."],
  ["The queen gave her three rooms full of work.","Hoàng hậu giao cho cô ba phòng đầy nguyên liệu cần kéo sợi."],
  ["Three women came to her window and offered to help.","Ba người phụ nữ đến bên cửa sổ và đề nghị giúp cô."],
  ["All they wanted was a place at her wedding table.","Họ chỉ muốn có chỗ ngồi trong tiệc cưới của cô."],
  ["One had a large foot, one a long lip and one a wide thumb.","Một người có bàn chân to, một người có môi dài và một người có ngón cái bè rộng."],
  ["They finished the work, and the girl married the prince.","Họ hoàn thành công việc và cô gái kết hôn với hoàng tử."],
  ["At dinner the women told the prince how years of spinning had changed them.","Trong bữa tiệc họ kể với hoàng tử việc kéo sợi nhiều năm đã khiến họ thay đổi thế nào."],
  ["The prince asked his wife never to spin again.","Hoàng tử bảo vợ đừng bao giờ kéo sợi nữa."]
];
const focusWords = 'hated spin rooms wedding wide finished married'.split(' ');
const grammar = [["Động từ nguyên mẫu có to","động từ + to + V","Hành động ở phía sau “to” giữ nguyên dạng. Hãy đọc lại cả cụm thay vì tách từng từ.",2],["Bổ sung thông tin về người","danh từ chỉ người + who + động từ","“Who” thay cho người vừa được nhắc đến và mở đầu phần mô tả người đó.",0]];
const questions = [
  ["What did the women ask for?",["New clothes","Seats at the wedding","Gold"],1,3],
  ["Trong truyện, “hated” có nghĩa gì?",["đã ghét","những căn phòng","rộng"],0,0],
  ["Điền từ còn thiếu: A girl who hated to ___ had a mother who said she loved it.",["wedding","rooms","spin"],2,0]
];
