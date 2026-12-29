const sentences = [
  ["An old donkey left the farm to play music in Bremen.","Một chú lừa già rời trang trại để tới Bremen chơi nhạc."],
  ["A dog, a cat and a rooster joined him.","Một chú chó, một con mèo và một chú gà trống đi cùng."],
  ["At night they saw some men eating in a house in the woods.","Đêm đến chúng thấy mấy người đàn ông đang ăn trong một căn nhà giữa rừng."],
  ["The dog stood on the donkey and the cat stood on the dog.","Chó đứng trên lưng lừa còn mèo đứng trên lưng chó."],
  ["The rooster flew to the top and they all began to sing.","Gà trống bay lên trên cùng và cả bọn bắt đầu hát."],
  ["The men heard a terrible sound and ran away.","Mấy người đàn ông nghe âm thanh kinh khủng và bỏ chạy."],
  ["The four friends shared the food and stayed in the house.","Bốn người bạn chia nhau đồ ăn rồi ở lại căn nhà ấy."],
  ["They never went to Bremen.","Chúng chẳng bao giờ tới Bremen."]
];
const focusWords = 'donkey rooster joined eating terrible sound four'.split(' ');
const grammar = [["Động từ nguyên mẫu có to","động từ + to + V","Hành động ở phía sau “to” giữ nguyên dạng. Hãy đọc lại cả cụm thay vì tách từng từ.",4],["Số nhiều","số lượng + danh từ số nhiều","Sau số đếm lớn hơn một, danh từ đếm được ở số nhiều. Một số từ đổi hẳn dạng, như “mouse” thành “mice”.",2]];
const questions = [
  ["Where did the four friends stay?",["On a boat","In a house in the woods","In Bremen"],1,6],
  ["Trong truyện, “donkey” có nghĩa gì?",["con lừa","đã gia nhập, đi cùng","khủng khiếp"],0,0],
  ["Điền từ còn thiếu: A dog, a cat and a ___ joined him.",["eating","joined","rooster"],2,1]
];
