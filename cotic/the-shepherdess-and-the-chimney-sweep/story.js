const sentences = [
  ["Two tiny figures stood on a table, a shepherdess and a chimney sweep.","Hai bức tượng nhỏ đứng trên bàn, một cô chăn cừu và một chú bé quét ống khói."],
  ["The girl had been told to marry a strange man made of wood.","Cô gái bị yêu cầu kết hôn với một người đàn ông kỳ lạ bằng gỗ."],
  ["Instead she took the hand of the sweep and asked him to help her leave.","Cô nắm tay chú bé quét ống khói và nhờ cậu giúp mình rời đi."],
  ["Together they climbed the dark chimney until they reached the roof.","Cả hai leo qua ống khói tối đen cho tới khi lên mái nhà."],
  ["Below them were hundreds of houses, and above them were all the stars.","Bên dưới là hàng trăm ngôi nhà, bên trên là muôn vì sao."],
  ["The world was much bigger than she had ever dreamed.","Thế giới rộng lớn hơn cô từng mơ tưởng rất nhiều."],
  ["She wanted to go home, and the sweep led her safely down.","Cô muốn trở về và chú bé dẫn cô xuống an toàn."],
  ["Back on the table they stood together, still holding hands.","Trở về trên bàn, hai người đứng bên nhau, tay vẫn nắm tay."]
];
const focusWords = 'figures shepherdess chimney sweep climbed reached roof'.split(' ');
const grammar = [["Mốc kết thúc","until + mốc thời gian hoặc mệnh đề","“Until” đánh dấu thời điểm hành động hoặc trạng thái kéo dài đến.",3],["Động từ nguyên mẫu có to","động từ + to + V","Hành động ở phía sau “to” giữ nguyên dạng. Hãy đọc lại cả cụm thay vì tách từng từ.",6]];
const questions = [
  ["How did they reach the roof?",["They climbed the chimney.","They flew.","They used a ladder."],0,3],
  ["Trong truyện, “figures” có nghĩa gì?",["ống khói","đã leo","những bức tượng, hình người"],2,0],
  ["Điền từ còn thiếu: Two tiny figures stood on a table, a ___ and a chimney sweep.",["chimney","shepherdess","sweep"],1,0]
];
