const sentences = [
  ["A mother goat went out to get food.","Dê mẹ ra ngoài tìm thức ăn."],
  ["“Keep the door locked,” she told her seven children.","“Nhớ khóa cửa nhé,” dê mẹ dặn bảy đứa con."],
  ["A wolf came to the door and showed a black paw.","Một con sói đến cửa và chìa ra một bàn chân đen."],
  ["“Our mother has white feet!” the children cried.","Đàn dê con kêu lên, “Chân mẹ chúng tôi màu trắng!”"],
  ["The wolf put flour on his paw and tried again.","Sói phủ bột lên chân rồi thử lại."],
  ["The children opened the door and he ate six of them.","Dê con mở cửa và sói nuốt chửng sáu đứa."],
  ["The last one hid in a clock and told his mother everything.","Đứa cuối cùng trốn trong đồng hồ rồi kể hết cho mẹ."],
  ["She found the wolf asleep and cut his belly open.","Dê mẹ tìm thấy sói đang ngủ và rạch bụng nó."],
  ["Six little goats jumped out and ran to her.","Sáu chú dê con nhảy ra và chạy đến bên mẹ."]
];
const focusWords = 'goat flour clock belly goats mother went'.split(' ');
const grammar = [["Số nhiều","số lượng + danh từ số nhiều","Sau số đếm lớn hơn một, danh từ đếm được ở số nhiều. Một số từ đổi hẳn dạng, như “mouse” thành “mice”.",1],["Xác định nơi chốn","giới từ + cụm danh từ","Tìm cụm chỉ địa điểm và thử trả lời câu hỏi “Where?” bằng cụm đó.",4]];
const questions = [
  ["How did the wolf hide his black paw?",["With a bag","With flour","With a shoe"],1,4],
  ["Trong truyện, “goat” có nghĩa gì?",["con dê","đồng hồ","đàn dê"],0,0],
  ["Điền từ còn thiếu: The wolf put ___ on his paw and tried again.",["belly","clock","flour"],2,4]
];
