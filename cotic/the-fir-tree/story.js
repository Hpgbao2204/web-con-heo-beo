const sentences = [
  ["A little fir tree wanted to grow as tall as the trees around it.","Một cây thông nhỏ muốn cao bằng những cây xung quanh."],
  ["The birds told it to enjoy the sun, but it was always in a hurry.","Chim bảo cây hãy tận hưởng ánh nắng nhưng cây luôn nóng vội."],
  ["One winter a family cut it down and carried it home.","Một mùa đông nọ một gia đình đốn cây và mang về nhà."],
  ["They put candles on its branches and a golden star on top.","Họ đặt nến lên cành và gắn ngôi sao vàng trên ngọn."],
  ["The tree thought every night would be like this.","Cây tưởng đêm nào cũng sẽ như thế."],
  ["The next morning they put it away in a dark room.","Sáng hôm sau họ cất cây vào căn phòng tối."],
  ["Two mice came to hear stories about the forest.","Hai chú chuột tới nghe chuyện về khu rừng."],
  ["Only then did the tree understand how happy it had been in the sun.","Đến lúc đó cây mới hiểu mình đã hạnh phúc biết bao dưới nắng."]
];
const focusWords = 'trees enjoy hurry candles branches thought dark'.split(' ');
const grammar = [["Động từ nguyên mẫu có to","động từ + to + V","Hành động ở phía sau “to” giữ nguyên dạng. Hãy đọc lại cả cụm thay vì tách từng từ.",0],["Số nhiều","số lượng + danh từ số nhiều","Sau số đếm lớn hơn một, danh từ đếm được ở số nhiều. Một số từ đổi hẳn dạng, như “mouse” thành “mice”.",6]];
const questions = [
  ["Who listened to the tree in the dark room?",["Two mice","Three children","A dog"],0,6],
  ["Trong truyện, “trees” có nghĩa gì?",["sự vội vã","các cành cây","những cây cối"],2,0],
  ["Điền từ còn thiếu: The birds told it to ___ the sun, but it was always in a hurry.",["hurry","enjoy","candles"],1,1]
];
