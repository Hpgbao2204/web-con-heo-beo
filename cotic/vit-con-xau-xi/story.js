const sentences = [
  ["One egg in the nest was bigger than the others.","Trong tổ có một quả trứng to hơn những quả còn lại."],
  ["A grey duckling came out of it.","Một chú vịt con màu xám chui ra từ quả trứng ấy."],
  ["The yellow ducklings laughed at his long neck.","Những chú vịt con màu vàng cười nhạo cái cổ dài của chú."],
  ["“Why do I look different?” he asked.","Chú hỏi, “Sao trông mình lại khác thế?”"],
  ["He left the farm and found a quiet lake.","Chú rời nông trại và tìm thấy một hồ nước tĩnh lặng."],
  ["One evening, three white swans flew over the water.","Một buổi tối, ba con thiên nga trắng bay qua mặt hồ."],
  ["He wanted to fly with them, but his wings were still small.","Chú muốn bay cùng chúng nhưng đôi cánh vẫn còn nhỏ."],
  ["Winter came, and the lake turned to ice.","Mùa đông tới, mặt hồ đóng băng."],
  ["A farmer kept him warm until spring.","Một người nông dân giữ ấm cho chú đến tận mùa xuân."],
  ["Back at the lake, he saw a white bird in the water.","Khi trở lại hồ, chú thấy một con chim trắng dưới nước."],
  ["He moved his head and the bird did the same.","Chú nghiêng đầu và con chim cũng làm y như vậy."],
  ["It was his own reflection!","Đó chính là hình bóng của chú!"],
  ["The little grey duckling had grown into a beautiful swan.","Chú vịt con xám xịt ngày nào đã lớn thành một chú thiên nga xinh đẹp."]
];
const focusWords = 'nest duckling neck lake wings spring reflection swan'.split(' ');
const grammar = [["So sánh hơn","tính từ ngắn + er + than","“Bigger than” nghĩa là “to hơn”. Khi thêm đuôi -er vào “big”, ta viết gấp đôi chữ g.",0]];
const questions = [
  ["What color was the duckling at first?",["White","Yellow","Grey"],2,1],
  ["Who helped him in winter?",["A farmer","A king","A sailor"],0,8],
  ["What did he see in the lake?",["A fish","His own reflection","A boat"],1,11]
];
