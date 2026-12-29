const sentences = [
  ["Five green peas lived together in a pod.","Năm hạt đậu xanh sống cùng nhau trong một quả đậu."],
  ["A boy opened it and sent the peas flying into the air.","Một cậu bé tách quả ra và bắn những hạt đậu lên không."],
  ["One pea landed in some earth beside a window.","Một hạt rơi vào chút đất bên cửa sổ."],
  ["A sick girl in the room saw a little green leaf.","Cô bé bị ốm trong phòng nhìn thấy chiếc lá xanh nhỏ."],
  ["Every morning she sat up to see how much it had grown.","Mỗi sáng cô ngồi dậy xem cây đã lớn thêm bao nhiêu."],
  ["Her mother gave the plant a stick to climb.","Mẹ cô cắm một cây que để dây đậu leo."],
  ["When the first flower opened, the girl could walk to the window.","Khi bông hoa đầu tiên nở, cô bé đã có thể đi tới cửa sổ."],
  ["She touched the little flower and smiled.","Cô chạm vào bông hoa nhỏ và mỉm cười."]
];
const focusWords = 'five peas flying earth leaf plant green'.split(' ');
const grammar = [["Khả năng trong quá khứ","could + động từ nguyên mẫu","Sau “could”, động từ giữ nguyên dạng, không thêm “to” hay đuôi -s.",6],["Xác định nơi chốn","giới từ + cụm danh từ","Tìm cụm chỉ địa điểm và thử trả lời câu hỏi “Where?” bằng cụm đó.",0]];
const questions = [
  ["What did the mother give the plant?",["A stick","A pot","A cup"],0,5],
  ["Trong truyện, “five” có nghĩa gì?",["đang bay","lá cây","năm"],2,0],
  ["Điền từ còn thiếu: Five green ___ lived together in a pod.",["flying","peas","earth"],1,0]
];
