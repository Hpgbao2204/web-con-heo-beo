const sentences = [
  ["A princess rode to another country to marry a prince.","Một công chúa cưỡi ngựa sang nước khác để kết hôn với hoàng tử."],
  ["On the way her servant made her change clothes and promise to tell nobody.","Dọc đường người hầu bắt nàng đổi quần áo và hứa không nói cho ai biết."],
  ["The servant entered the palace as a princess.","Người hầu vào cung với tư cách công chúa."],
  ["The real princess went out every morning to watch the geese.","Công chúa thật sáng nào cũng đi chăn ngỗng."],
  ["One day the old king saw the wind move at her word.","Một hôm lão vương thấy gió chuyển động theo lời nàng."],
  ["He asked about her past, but she could not break her promise.","Ông hỏi về quá khứ nhưng nàng không thể thất hứa."],
  ["“Then tell the empty oven,” he said.","Ông bảo, “Vậy hãy kể cho cái lò trống kia nghe.”"],
  ["He listened from outside and learned the truth.","Ông đứng ngoài lắng nghe và biết được sự thật."],
  ["That evening the girl sat beside the prince in her own clothes.","Tối ấy nàng ngồi bên hoàng tử trong chính bộ quần áo của mình."]
];
const focusWords = 'rode marry servant change tell entered watch'.split(' ');
const grammar = [["Xác định nơi chốn","giới từ + cụm danh từ","Tìm cụm chỉ địa điểm và thử trả lời câu hỏi “Where?” bằng cụm đó.",1],["Hai ý trái ngược","ý thứ nhất + but + ý thứ hai","Từ “but” báo hiệu điều xảy ra khác với dự đoán ở phần trước.",5]];
const questions = [
  ["Where did the princess tell her story?",["By an oven","By a well","On a boat"],0,6],
  ["Trong truyện, “rode” có nghĩa gì?",["người hầu","kể, nói","đã cưỡi"],2,0],
  ["Điền từ còn thiếu: A princess rode to another country to ___ a prince.",["servant","marry","change"],1,0]
];
