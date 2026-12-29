const sentences = [
  ["A hungry girl met an old woman in the woods.","Một cô bé đói bụng gặp một bà lão trong rừng."],
  ["The woman gave her a magic pot.","Bà tặng cô một chiếc nồi thần."],
  ["“Cook, little pot!” said the girl.","Cô bé nói, “Nấu đi, nồi nhỏ!”"],
  ["The pot made sweet porridge until she said the word to stop it.","Nồi nấu cháo ngọt cho tới khi cô nói từ làm nó dừng lại."],
  ["One day her mother used the pot but forgot that word.","Một hôm mẹ cô dùng nồi nhưng quên mất từ ấy."],
  ["The porridge filled the house and ran down the road.","Cháo tràn đầy nhà rồi chảy xuống đường."],
  ["The girl ran home and called out, “Stop!”","Cô bé chạy về và hô, “Dừng lại!”"],
  ["The people had to eat their way home.","Mọi người phải ăn cháo để mở đường về nhà."]
];
const focusWords = 'hungry porridge word stop woman woods magic'.split(' ');
const grammar = [["Mốc kết thúc","until + mốc thời gian hoặc mệnh đề","“Until” đánh dấu thời điểm hành động hoặc trạng thái kéo dài đến.",3],["Việc buộc phải làm","had to + động từ nguyên mẫu","Dùng “had to” để nói về điều cần làm trong quá khứ.",7]];
const questions = [
  ["What word stopped the pot?",["Sleep","Cook","Stop"],2,6],
  ["Trong truyện, “hungry” có nghĩa gì?",["phụ nữ","đói","từ, lời nói"],1,0],
  ["Điền từ còn thiếu: The pot made sweet ___ until she said the word to stop it.",["porridge","stop","word"],0,3]
];
