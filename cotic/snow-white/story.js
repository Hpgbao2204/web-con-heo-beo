const sentences = [
  ["The queen had a mirror that could talk.","Hoàng hậu có một chiếc gương biết nói."],
  ["Each morning she asked who was the most beautiful woman in the land.","Mỗi sáng bà lại hỏi ai là người phụ nữ đẹp nhất xứ."],
  ["One day the mirror named Snow White, and the angry queen sent her away.","Một hôm gương gọi tên Bạch Tuyết, hoàng hậu tức giận đuổi nàng đi."],
  ["In the woods, Snow White found a house with seven little beds.","Trong rừng, Bạch Tuyết tìm thấy một căn nhà có bảy chiếc giường nhỏ."],
  ["Seven miners shared their home with her.","Bảy người thợ mỏ đã cho nàng ở cùng."],
  ["But the queen found her and offered her a poisoned apple.","Nhưng hoàng hậu tìm ra nàng và đưa nàng một quả táo tẩm độc."],
  ["After one bite, Snow White fell into a deep sleep.","Chỉ sau một miếng cắn, Bạch Tuyết chìm vào giấc ngủ sâu."],
  ["As the miners carried her, one of them slipped and the apple fell from her mouth.","Khi những người thợ khiêng nàng đi, một người trượt chân và miếng táo rơi khỏi miệng nàng."],
  ["Snow White opened her eyes and saw seven happy faces.","Bạch Tuyết mở mắt và thấy bảy gương mặt rạng rỡ."]
];
const focusWords = 'mirror talk most named snow angry seven'.split(' ');
const grammar = [["Khả năng trong quá khứ","could + động từ nguyên mẫu","Sau “could”, động từ giữ nguyên dạng, không thêm “to” hay đuôi -s.",0],["Xác định nơi chốn","giới từ + cụm danh từ","Tìm cụm chỉ địa điểm và thử trả lời câu hỏi “Where?” bằng cụm đó.",1]];
const questions = [
  ["What did the queen offer Snow White?",["A ring","An apple","A rose"],1,5],
  ["Trong truyện, “mirror” có nghĩa gì?",["gương","nhất","tuyết, tên riêng trong Snow White"],0,0],
  ["Điền từ còn thiếu: The queen had a mirror that could ___.",["named","most","talk"],2,0]
];
