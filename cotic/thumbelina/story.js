const sentences = [
  ["A flower opened and a girl no bigger than a thumb sat inside.","Một bông hoa nở ra, bên trong có cô bé không lớn hơn ngón tay cái."],
  ["Her mother made a bed for her in a shell.","Mẹ làm cho cô một chiếc giường trong vỏ hạt."],
  ["A toad took her to a river, but some fish helped her get away.","Một con cóc bắt cô tới bờ sông nhưng đàn cá đã giúp cô trốn thoát."],
  ["She spent the winter with a field mouse.","Cô trú đông cùng một chú chuột đồng."],
  ["Under the ground she found a swallow with a broken wing.","Dưới lòng đất cô tìm thấy một con chim én bị gãy cánh."],
  ["She kept him warm and brought him water.","Cô giữ ấm và mang nước cho chim."],
  ["When spring came, the swallow offered her a ride.","Khi xuân tới, chim én ngỏ ý chở cô đi."],
  ["They flew to a land where tiny people lived in flowers just like hers.","Họ bay đến vùng đất nơi những người tí hon sống trong những bông hoa như của cô."]
];
const focusWords = 'flower thumb shell toad river fish helped'.split(' ');
const grammar = [["Nối hai sự việc","when + chủ ngữ + động từ","Mệnh đề với “when” cho biết sự việc còn lại xảy ra vào lúc nào.",6],["Xác định nơi chốn","giới từ + cụm danh từ","Tìm cụm chỉ địa điểm và thử trả lời câu hỏi “Where?” bằng cụm đó.",1]];
const questions = [
  ["Which bird did the girl help?",["A swallow","An owl","A crow"],0,4],
  ["Trong truyện, “flower” có nghĩa gì?",["vỏ cứng, vỏ hạt","sông","bông hoa"],2,0],
  ["Điền từ còn thiếu: A flower opened and a girl no bigger than a ___ sat inside.",["shell","thumb","toad"],1,0]
];
