const sentences = [
  ["The north wind and the sun wanted to know who was stronger.","Gió Bấc và Mặt Trời muốn biết ai mạnh hơn."],
  ["A man in a coat was walking along the road.","Một người mặc áo khoác đang đi trên đường."],
  ["They agreed to see who could make him take it off.","Cả hai đồng ý thi xem ai có thể khiến người ấy cởi áo."],
  ["The wind blew as hard as he could.","Gió thổi mạnh hết sức."],
  ["The harder he blew, the tighter the man held his coat.","Gió càng thổi mạnh, người kia càng giữ chặt áo."],
  ["Then the sun came out from behind a cloud.","Rồi Mặt Trời ló ra từ sau đám mây."],
  ["Soon the man felt warm and took off his coat.","Chẳng mấy chốc người ấy thấy nóng và cởi áo ra."],
  ["The sun won without a single word.","Mặt Trời thắng mà chẳng cần nói một lời."]
];
const focusWords = 'north know stronger take harder held cloud'.split(' ');
const grammar = [["Khả năng trong quá khứ","could + động từ nguyên mẫu","Sau “could”, động từ giữ nguyên dạng, không thêm “to” hay đuôi -s.",2],["Diễn tả sự thiếu vắng","without + danh từ hoặc V-ing","“Without” mang nghĩa không có hoặc không làm việc gì. Nếu theo sau là động từ, hãy dùng dạng -ing.",7]];
const questions = [
  ["Who made the man take off his coat?",["The wind","A king","The sun"],2,6],
  ["Trong truyện, “north” có nghĩa gì?",["mạnh hơn","phía bắc","mạnh hơn"],1,0],
  ["Điền từ còn thiếu: The north wind and the sun wanted to ___ who was stronger.",["know","take","stronger"],0,0]
];
