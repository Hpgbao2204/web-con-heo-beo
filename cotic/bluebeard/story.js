const sentences = [
  ["A rich man with a blue beard gave his wife a ring of keys.","Một người giàu có với bộ râu xanh đưa vợ một chùm chìa khóa."],
  ["She could open every door in the house except one.","Nàng được mở mọi cánh cửa trong nhà trừ một cánh."],
  ["While he was away, she tried the smallest key in that door.","Khi ông ta đi vắng, nàng thử chiếc chìa nhỏ nhất vào cánh cửa ấy."],
  ["Inside she found the bodies of the women he had married before her.","Bên trong là thi thể những người vợ trước của ông ta."],
  ["She dropped the key, and a red mark appeared on it.","Nàng đánh rơi chìa khóa và một vết đỏ hiện lên trên đó."],
  ["No matter how hard she tried, the mark would not come off.","Dù cố đến đâu, nàng cũng không thể xóa vết đỏ."],
  ["When her husband returned, he saw the mark and threatened to kill her.","Chồng nàng về, thấy vết đỏ và dọa giết nàng."],
  ["Her sister called from the tower just as their brothers arrived.","Chị nàng gọi từ trên tháp đúng lúc các anh trai tới."],
  ["They saved the two sisters and put an end to his crimes.","Họ cứu hai chị em và chấm dứt tội ác của ông ta."]
];
const focusWords = 'blue beard ring keys smallest bodies women'.split(' ');
const grammar = [["Khả năng trong quá khứ","could + động từ nguyên mẫu","Sau “could”, động từ giữ nguyên dạng, không thêm “to” hay đuôi -s.",1],["Nối hai sự việc","when + chủ ngữ + động từ","Mệnh đề với “when” cho biết sự việc còn lại xảy ra vào lúc nào.",6]];
const questions = [
  ["What gave away the secret visit?",["A broken mirror","A wet coat","A mark on the key"],2,4],
  ["Trong truyện, “blue” có nghĩa gì?",["nhỏ nhất","màu xanh dương","chiếc nhẫn, vòng"],1,0],
  ["Điền từ còn thiếu: A rich man with a blue ___ gave his wife a ring of keys.",["beard","keys","ring"],0,0]
];
