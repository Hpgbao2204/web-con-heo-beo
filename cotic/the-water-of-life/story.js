const sentences = [
  ["Three princes went in search of water that could save their sick father.","Ba hoàng tử lên đường tìm thứ nước có thể cứu vua cha lâm bệnh."],
  ["The two older brothers were too proud to speak to a little man on the road.","Hai người anh quá kiêu ngạo nên không chịu nói chuyện với người tí hon bên đường."],
  ["The youngest stopped and told him why he was in a hurry.","Người em út dừng lại kể vì sao mình vội vã."],
  ["The man gave him two pieces of bread and a stick to open a magic gate.","Ông tặng chàng hai mẩu bánh mì cùng một cây gậy để mở cổng thần."],
  ["Beyond the gate he gave the bread to two lions and filled a bottle at the spring.","Qua cổng, chàng cho hai con sư tử ăn bánh rồi hứng nước suối đầy chai."],
  ["On the way home his brothers put sea water in his bottle and took the real water.","Trên đường về hai người anh đánh tráo nước trong chai bằng nước biển."],
  ["The king drank the salt water and thought his youngest son wanted to hurt him.","Vua uống nước mặn và tưởng con út muốn hại mình."],
  ["Only later did a princess from the castle tell him who had really found the spring.","Mãi sau một công chúa từ lâu đài mới kể cho ông người thực sự tìm ra suối nước."],
  ["The king asked his son to come home and forgive him.","Nhà vua xin con trai về nhà và tha thứ cho mình."]
];
const focusWords = 'princes proud pieces gate lions bottle drank'.split(' ');
const grammar = [["Khả năng trong quá khứ","could + động từ nguyên mẫu","Sau “could”, động từ giữ nguyên dạng, không thêm “to” hay đuôi -s.",0],["Động từ nguyên mẫu có to","động từ + to + V","Hành động ở phía sau “to” giữ nguyên dạng. Hãy đọc lại cả cụm thay vì tách từng từ.",6]];
const questions = [
  ["What did the brothers put in the bottle?",["Rainwater","Sea water","Milk"],1,5],
  ["Trong truyện, “princes” có nghĩa gì?",["những hoàng tử","các mảnh, miếng","những con sư tử"],0,0],
  ["Điền từ còn thiếu: The two older brothers were too ___ to speak to a little man on the road.",["gate","pieces","proud"],2,1]
];
