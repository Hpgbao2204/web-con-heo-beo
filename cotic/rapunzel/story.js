const sentences = [
  ["A witch kept Rapunzel in a tower without a door.","Một phù thủy nhốt Rapunzel trong ngọn tháp không có cửa ra vào."],
  ["The only way up was to climb her long golden hair.","Cách duy nhất để lên là trèo theo mái tóc vàng dài của nàng."],
  ["One evening a prince heard Rapunzel singing and called up to her.","Một tối nọ, một hoàng tử nghe tiếng Rapunzel hát và gọi vọng lên."],
  ["Each time he came, he brought silk to make a ladder.","Mỗi lần đến chàng mang theo lụa để làm thang."],
  ["Before it was ready, the witch cut off her hair and sent her far away.","Trước khi thang hoàn thành, phù thủy cắt tóc nàng và đày nàng đi xa."],
  ["The prince fell from the tower and lost his sight.","Hoàng tử ngã từ tháp xuống và mất thị lực."],
  ["Years later, a familiar song led him to Rapunzel.","Nhiều năm sau, một bài hát quen thuộc đã dẫn chàng đến bên Rapunzel."],
  ["Two tears fell from her eyes onto his, and he could see again.","Hai giọt nước mắt của nàng rơi vào mắt chàng và chàng lại nhìn thấy."]
];
const focusWords = 'tower climb hair ladder ready lost sight'.split(' ');
const grammar = [["Khả năng trong quá khứ","could + động từ nguyên mẫu","Sau “could”, động từ giữ nguyên dạng, không thêm “to” hay đuôi -s.",7],["Diễn tả sự thiếu vắng","without + danh từ hoặc V-ing","“Without” mang nghĩa không có hoặc không làm việc gì. Nếu theo sau là động từ, hãy dùng dạng -ing.",0]];
const questions = [
  ["What did the prince bring to make a ladder?",["Wood","Iron","Silk"],2,3],
  ["Trong truyện, “tower” có nghĩa gì?",["sẵn sàng, xong","tòa tháp","tóc"],1,0],
  ["Điền từ còn thiếu: The only way up was to ___ her long golden hair.",["climb","ladder","hair"],0,1]
];
