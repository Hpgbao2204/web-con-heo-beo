const sentences = [
  ["A poor shoemaker had just enough leather for one pair of shoes.","Một người thợ giày nghèo chỉ còn đủ da cho một đôi giày."],
  ["He cut the leather and went to bed.","Ông cắt da rồi đi ngủ."],
  ["In the morning two new shoes stood on the table.","Sáng ra đã có hai chiếc giày mới trên bàn."],
  ["He sold them and bought more leather.","Ông bán chúng rồi mua thêm da."],
  ["That night he and his wife watched from the door.","Đêm đó ông và vợ đứng nhìn từ cửa."],
  ["Two little elves came in and made the shoes.","Hai chú tí hon bước vào và đóng giày."],
  ["The couple made warm clothes for the elves.","Hai vợ chồng may quần áo ấm cho hai chú."],
  ["The happy elves put them on and danced away.","Hai chú vui vẻ mặc đồ vào và nhảy múa rời đi."]
];
const focusWords = 'poor shoemaker leather sold bought wife elves'.split(' ');
const grammar = [["Xác định nơi chốn","giới từ + cụm danh từ","Tìm cụm chỉ địa điểm và thử trả lời câu hỏi “Where?” bằng cụm đó.",2],["Quá khứ đơn bất quy tắc","chủ ngữ + V2","Những động từ như “give – gave”, “see – saw” và “go – went” biến đổi khi kể chuyện quá khứ. Tra động từ trong câu để xem nghĩa.",1]];
const questions = [
  ["Who made the shoes at night?",["A farmer","Three birds","Two elves"],2,5],
  ["Trong truyện, “poor” có nghĩa gì?",["đã mua","nghèo","da thuộc"],1,0],
  ["Điền từ còn thiếu: A poor ___ had just enough leather for one pair of shoes.",["shoemaker","sold","leather"],0,0]
];
