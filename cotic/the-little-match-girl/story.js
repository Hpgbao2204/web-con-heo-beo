const sentences = [
  ["A little girl tried to sell matches on a cold winter night.","Một cô bé cố bán diêm trong đêm đông lạnh giá."],
  ["Nobody stopped to buy a box.","Không ai dừng lại mua một hộp nào."],
  ["She sat by a wall and lit a match to warm her hands.","Cô ngồi cạnh bức tường và quẹt một que diêm để sưởi ấm đôi tay."],
  ["In the light she saw a warm fire.","Trong ánh sáng ấy cô nhìn thấy một bếp lửa ấm áp."],
  ["Another match showed her a table full of food.","Một que diêm khác cho cô thấy một bàn đầy thức ăn."],
  ["Then she saw her grandmother and quickly lit all the matches.","Rồi cô nhìn thấy bà và vội thắp hết số diêm còn lại."],
  ["In her last dream they flew together above the snow.","Trong giấc mơ cuối cùng hai bà cháu cùng bay trên tuyết."],
  ["The next morning the people found that the little girl had died in the cold.","Sáng hôm sau mọi người thấy cô bé đã qua đời trong giá lạnh."]
];
const focusWords = 'matches cold wall match light table full'.split(' ');
const grammar = [["Động từ nguyên mẫu có to","động từ + to + V","Hành động ở phía sau “to” giữ nguyên dạng. Hãy đọc lại cả cụm thay vì tách từng từ.",0],["Xác định nơi chốn","giới từ + cụm danh từ","Tìm cụm chỉ địa điểm và thử trả lời câu hỏi “Where?” bằng cụm đó.",3]];
const questions = [
  ["Who appeared in the light of the matches?",["A soldier","Her grandmother","Her brother"],1,5],
  ["Trong truyện, “matches” có nghĩa gì?",["những que diêm","bức tường","ánh sáng, thắp"],0,0],
  ["Điền từ còn thiếu: A little girl tried to sell matches on a ___ winter night.",["match","wall","cold"],2,0]
];
