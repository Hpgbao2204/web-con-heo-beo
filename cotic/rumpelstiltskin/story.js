const sentences = [
  ["A father told the king that his daughter could turn straw into gold.","Một người cha nói với vua rằng con gái ông có thể biến rơm thành vàng."],
  ["The king put her in a room full of straw.","Vua nhốt cô trong căn phòng đầy rơm."],
  ["A little man came and did the work for her.","Một người tí hon đến và làm thay cô."],
  ["In return she promised him her first child.","Đổi lại cô hứa cho ông ta đứa con đầu lòng."],
  ["Years later he came back for the baby.","Nhiều năm sau ông ta trở lại đòi đứa bé."],
  ["“If you can guess my name in three days, you can keep your child.”","“Nếu trong ba ngày cô đoán được tên ta, cô có thể giữ con lại.”"],
  ["A friend heard him singing his name by a fire.","Một người bạn nghe thấy ông ta hát tên mình bên đống lửa."],
  ["“Is your name Rumpelstiltskin?” she asked on the third day.","“Ông tên là Rumpelstiltskin phải không?” cô hỏi vào ngày thứ ba."],
  ["The little man ran away, and the baby stayed with her.","Người tí hon bỏ chạy và em bé ở lại với mẹ."]
];
const focusWords = 'daughter turn straw years guess keep stayed'.split(' ');
const grammar = [["Khả năng trong quá khứ","could + động từ nguyên mẫu","Sau “could”, động từ giữ nguyên dạng, không thêm “to” hay đuôi -s.",0],["Số nhiều","số lượng + danh từ số nhiều","Sau số đếm lớn hơn một, danh từ đếm được ở số nhiều. Một số từ đổi hẳn dạng, như “mouse” thành “mice”.",5]];
const questions = [
  ["What did the mother have to guess?",["A name","A number","A color"],0,5],
  ["Trong truyện, “daughter” có nghĩa gì?",["rơm","đoán","con gái"],2,0],
  ["Điền từ còn thiếu: A father told the king that his daughter could ___ straw into gold.",["straw","turn","years"],1,0]
];
