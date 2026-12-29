const sentences = [
  ["A witch sent a soldier down a tree to find an old tinderbox.","Một phù thủy sai người lính đi xuống hốc cây tìm hộp đánh lửa cũ."],
  ["Inside he saw three dogs with very big eyes.","Bên trong anh thấy ba con chó có đôi mắt rất to."],
  ["Each dog sat on a box of money.","Mỗi con ngồi trên một hòm tiền."],
  ["The soldier took some gold and kept the tinderbox.","Người lính lấy ít vàng và giữ hộp đánh lửa."],
  ["He spent all his money in town.","Anh tiêu hết tiền trong thành phố."],
  ["One night he used the box to light a fire.","Một đêm anh dùng chiếc hộp để nhóm lửa."],
  ["One of the dogs appeared and asked what he wanted.","Một con chó xuất hiện và hỏi anh muốn gì."],
  ["The soldier asked for dinner, and the dog brought him a bag of gold.","Người lính xin bữa tối và chú chó mang cho anh một túi vàng."]
];
const focusWords = 'tinderbox dogs money spent used appeared sent'.split(' ');
const grammar = [["Số nhiều","số lượng + danh từ số nhiều","Sau số đếm lớn hơn một, danh từ đếm được ở số nhiều. Một số từ đổi hẳn dạng, như “mouse” thành “mice”.",1],["Xác định nơi chốn","giới từ + cụm danh từ","Tìm cụm chỉ địa điểm và thử trả lời câu hỏi “Where?” bằng cụm đó.",2]];
const questions = [
  ["What appeared when the soldier lit a fire?",["A cat","A dog","A witch"],1,6],
  ["Trong truyện, “tinderbox” có nghĩa gì?",["hộp đánh lửa","tiền","đã dùng, từng (used to)"],0,0],
  ["Điền từ còn thiếu: Inside he saw three ___ with very big eyes.",["spent","money","dogs"],2,1]
];
