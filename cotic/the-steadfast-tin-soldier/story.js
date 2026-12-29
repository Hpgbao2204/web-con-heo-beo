const sentences = [
  ["The last tin soldier had only one leg because there was no more tin.","Chú lính chì cuối cùng chỉ có một chân vì đã hết chì."],
  ["Across the table he saw a paper girl dancing on one foot.","Bên kia bàn, chú thấy cô gái giấy múa trên một chân."],
  ["He wanted to meet her, but a wind blew him out of the window.","Chú muốn làm quen với cô nhưng một cơn gió thổi chú ra khỏi cửa sổ."],
  ["Two boys put him in a paper boat.","Hai cậu bé đặt chú vào thuyền giấy."],
  ["The boat sank and a fish ate him.","Thuyền chìm và một con cá nuốt chú."],
  ["A cook bought the fish and found the soldier inside.","Một người đầu bếp mua cá và tìm thấy chú lính bên trong."],
  ["He was back in the very same room!","Chú đã trở về đúng căn phòng cũ!"],
  ["A boy threw him into the fire and the wind carried the paper girl after him.","Một cậu bé ném chú vào lửa rồi gió cuốn cô gái giấy theo chú."],
  ["In the ashes the cook found a tiny heart of tin.","Trong đống tro, người đầu bếp tìm thấy một trái tim nhỏ bằng chì."]
];
const focusWords = 'paper foot boys sank cook very last'.split(' ');
const grammar = [["Động từ nguyên mẫu có to","động từ + to + V","Hành động ở phía sau “to” giữ nguyên dạng. Hãy đọc lại cả cụm thay vì tách từng từ.",2],["Số nhiều","số lượng + danh từ số nhiều","Sau số đếm lớn hơn một, danh từ đếm được ở số nhiều. Một số từ đổi hẳn dạng, như “mouse” thành “mice”.",3]];
const questions = [
  ["What was left in the ashes?",["A fish","A tin heart","A paper boat"],1,8],
  ["Trong truyện, “paper” có nghĩa gì?",["giấy","các cậu bé","đầu bếp, nấu ăn"],0,1],
  ["Điền từ còn thiếu: Across the table he saw a paper girl dancing on one ___.",["sank","boys","foot"],2,1]
];
