const sentences = [
  ["Two young people lost their way near a castle in the woods.","Hai người trẻ tuổi lạc đường gần một lâu đài trong rừng."],
  ["A witch turned the girl into a nightingale and carried her away.","Một phù thủy biến cô gái thành chim họa mi rồi mang đi."],
  ["The young man could hear her song but could not move.","Chàng trai nghe được tiếng hát của nàng nhưng không thể cử động."],
  ["After the spell ended, he spent days looking for a way into the castle.","Sau khi phép thuật hết hiệu lực, chàng mất nhiều ngày tìm đường vào lâu đài."],
  ["One night he dreamed of a red flower with a drop of water inside.","Một đêm chàng mơ thấy bông hoa đỏ có giọt nước bên trong."],
  ["He found the flower and touched the castle door with it.","Chàng tìm được bông hoa và chạm nó vào cửa lâu đài."],
  ["Inside were hundreds of birds, but he knew her song at once.","Bên trong có hàng trăm con chim nhưng chàng nhận ra tiếng hát của nàng ngay."],
  ["One touch of the flower freed her, and together they freed all the others.","Một lần chạm hoa giải thoát nàng, rồi cả hai cùng giải thoát tất cả những người còn lại."]
];
const focusWords = 'move dreamed drop hundreds touch turned away'.split(' ');
const grammar = [["Khả năng trong quá khứ","could + động từ nguyên mẫu","Sau “could”, động từ giữ nguyên dạng, không thêm “to” hay đuôi -s.",2],["Xác định nơi chốn","giới từ + cụm danh từ","Tìm cụm chỉ địa điểm và thử trả lời câu hỏi “Where?” bằng cụm đó.",0]];
const questions = [
  ["What opened the castle door?",["A key","A song","A flower"],2,5],
  ["Trong truyện, “move” có nghĩa gì?",["cái chạm","di chuyển","giọt"],1,2],
  ["Điền từ còn thiếu: One night he ___ of a red flower with a drop of water inside.",["dreamed","hundreds","drop"],0,4]
];
