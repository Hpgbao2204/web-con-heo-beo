const sentences = [
  ["An ant carried food home every day in summer.","Một con kiến tha thức ăn về nhà mỗi ngày trong mùa hè."],
  ["A grasshopper sat in the sun and sang.","Một con châu chấu ngồi dưới nắng ca hát."],
  ["“Come and sing with me,” he said.","Nó nói, “Đến hát với tôi đi.”"],
  ["“I need food for winter,” said the ant.","Kiến nói, “Tôi cần thức ăn cho mùa đông.”"],
  ["Soon snow fell and the grasshopper had nothing to eat.","Chẳng bao lâu tuyết rơi và châu chấu không có gì ăn."],
  ["The ant gave him some seeds.","Kiến cho nó vài hạt giống."],
  ["The next summer they worked together and sang on the way home.","Mùa hè sau cả hai cùng làm việc và hát trên đường về."]
];
const focusWords = 'summer grasshopper sing need worked carried food'.split(' ');
const grammar = [["Số nhiều","số lượng + danh từ số nhiều","Sau số đếm lớn hơn một, danh từ đếm được ở số nhiều. Một số từ đổi hẳn dạng, như “mouse” thành “mice”.",5],["Xác định nơi chốn","giới từ + cụm danh từ","Tìm cụm chỉ địa điểm và thử trả lời câu hỏi “Where?” bằng cụm đó.",1]];
const questions = [
  ["What did the ant give the grasshopper?",["A book","Seeds","A coat"],1,5],
  ["Trong truyện, “summer” có nghĩa gì?",["mùa hè","hát","đã làm việc"],0,0],
  ["Điền từ còn thiếu: A ___ sat in the sun and sang.",["need","sing","grasshopper"],2,1]
];
