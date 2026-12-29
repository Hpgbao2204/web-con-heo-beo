const sentences = [
  ["A poor girl had a piece of bread and some warm clothes.","Một cô bé nghèo có một mẩu bánh mì và vài bộ quần áo ấm."],
  ["She met a man who had no food.","Cô gặp một người đàn ông không có thức ăn."],
  ["She gave him her bread.","Cô cho ông bánh mì của mình."],
  ["A little boy was cold, so she gave him her hat.","Một cậu bé bị lạnh nên cô cho cậu chiếc mũ."],
  ["She gave her coat to another child.","Cô cho một đứa trẻ khác áo khoác của mình."],
  ["That night the stars fell from the sky.","Đêm đó những vì sao rơi xuống từ bầu trời."],
  ["Each star became a silver coin in her hands.","Mỗi ngôi sao hóa thành một đồng bạc trong tay cô."]
];
const focusWords = 'stars star silver coin bread warm clothes'.split(' ');
const grammar = [["Bổ sung thông tin về người","danh từ chỉ người + who + động từ","“Who” thay cho người vừa được nhắc đến và mở đầu phần mô tả người đó.",1],["Xác định nơi chốn","giới từ + cụm danh từ","Tìm cụm chỉ địa điểm và thử trả lời câu hỏi “Where?” bằng cụm đó.",6]];
const questions = [
  ["What did each star become?",["A silver coin","A gold ring","A flower"],0,6],
  ["Trong truyện, “stars” có nghĩa gì?",["bằng bạc, màu bạc","bánh mì","những ngôi sao"],2,5],
  ["Điền từ còn thiếu: Each ___ became a silver coin in her hands.",["silver","star","coin"],1,6]
];
