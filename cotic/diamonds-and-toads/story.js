const sentences = [
  ["A girl went to the well for water.","Một cô gái ra giếng lấy nước."],
  ["An old woman asked her for a drink.","Một bà lão xin cô chút nước uống."],
  ["The girl held the pitcher for her with both hands.","Cô gái dùng cả hai tay nâng bình cho bà uống."],
  ["The woman was a fairy and gave her a gift.","Bà lão là một bà tiên và ban cho cô một món quà."],
  ["Each time the girl spoke, flowers and diamonds fell from her mouth.","Mỗi lần cô nói, hoa và kim cương lại rơi ra từ miệng cô."],
  ["Her sister ran to the well to get the same gift.","Chị cô chạy đến giếng để nhận món quà tương tự."],
  ["This time the fairy came as a queen, and the sister refused to help.","Lần này bà tiên hóa thành hoàng hậu và người chị từ chối giúp đỡ."],
  ["When the sister opened her mouth, two toads jumped out.","Khi cô chị mở miệng, hai con cóc nhảy ra."]
];
const focusWords = 'spoke diamonds mouth refused toads well water'.split(' ');
const grammar = [["Nối hai sự việc","when + chủ ngữ + động từ","Mệnh đề với “when” cho biết sự việc còn lại xảy ra vào lúc nào.",7],["Quá khứ đơn bất quy tắc","chủ ngữ + V2","Những động từ như “give – gave”, “see – saw” và “go – went” biến đổi khi kể chuyện quá khứ. Tra động từ trong câu để xem nghĩa.",0]];
const questions = [
  ["What came out of the second sister’s mouth?",["Two toads","Diamonds","Flowers"],0,7],
  ["Trong truyện, “spoke” có nghĩa gì?",["miệng","những con cóc","đã nói"],2,4],
  ["Điền từ còn thiếu: Each time the girl spoke, flowers and ___ fell from her mouth.",["mouth","diamonds","refused"],1,4]
];
