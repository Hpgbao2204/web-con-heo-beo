const sentences = [
  ["Two friends grew roses together between their windows.","Hai người bạn cùng trồng hoa hồng giữa hai ô cửa sổ."],
  ["A piece of magic glass fell into the eye of the boy and another into his heart.","Một mảnh kính phép thuật rơi vào mắt cậu bé và một mảnh khác rơi vào tim cậu."],
  ["Even the roses looked ugly to him now.","Giờ đây ngay cả hoa hồng cũng trở nên xấu xí trong mắt cậu."],
  ["The Snow Queen took him away to a palace of ice.","Bà Chúa Tuyết đưa cậu tới cung điện băng."],
  ["His friend followed the river and crossed a forest in search of him.","Bạn cậu đi dọc theo dòng sông và băng qua rừng tìm cậu."],
  ["A reindeer carried her across the snow to the palace.","Một con tuần lộc đưa cô bé vượt qua tuyết đến cung điện."],
  ["She found the boy alone, trying to make a word from pieces of ice.","Cô thấy cậu bé đang một mình cố ghép các mảnh băng thành một từ."],
  ["Her warm tears fell on his heart and broke the spell.","Nước mắt ấm áp của cô rơi xuống tim cậu và phá tan phép thuật."],
  ["They returned home just as the roses opened again.","Hai bạn trở về nhà đúng lúc hoa hồng lại nở."]
];
const focusWords = 'friends roses together glass heart ugly followed'.split(' ');
const grammar = [["Số nhiều","số lượng + danh từ số nhiều","Sau số đếm lớn hơn một, danh từ đếm được ở số nhiều. Một số từ đổi hẳn dạng, như “mouse” thành “mice”.",0],["Xác định nơi chốn","giới từ + cụm danh từ","Tìm cụm chỉ địa điểm và thử trả lời câu hỏi “Where?” bằng cụm đó.",7]];
const questions = [
  ["What carried the girl across the snow?",["A horse","A boat","A reindeer"],2,5],
  ["Trong truyện, “friends” có nghĩa gì?",["trái tim","bạn bè","cùng nhau"],1,0],
  ["Điền từ còn thiếu: Two friends grew ___ together between their windows.",["roses","glass","together"],0,0]
];
