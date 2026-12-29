const sentences = [
  ["There was once a very old man. His eyes were weak, his ears couldn't hear well, and his knees shook.","Ngày xưa có một ông cụ rất già. Mắt ông đã kém, tai nghe không rõ, và đầu gối run run."],
  ["He lived with his son, his son's wife and their little boy.","Ông sống cùng con trai, con dâu và đứa cháu nhỏ."],
  ["When he sat at the table, he could hardly hold his spoon.","Khi ngồi vào bàn, ông gần như không cầm nổi chiếc thìa."],
  ["He spilled soup on the tablecloth, and sometimes food fell out of his mouth.","Ông làm đổ súp lên khăn trải bàn, và đôi khi thức ăn rơi ra khỏi miệng ông."],
  ["His son and his son's wife didn't like it.","Con trai và con dâu ông không thích điều đó."],
  ["So they made the old grandfather sit in the corner behind the stove.","Thế là họ bắt ông nội già ngồi ở góc phía sau lò sưởi."],
  ["They gave him his food in a cheap clay bowl, and not even enough of it.","Họ đưa thức ăn cho ông trong một cái bát đất nung rẻ tiền, mà cũng chẳng đủ no."],
  ["He looked sadly at the table, and his eyes were full of tears.","Ông buồn bã nhìn về phía bàn ăn, đôi mắt đầy nước mắt."],
  ["One day his hands shook so much that he dropped the bowl, and it broke.","Một hôm tay ông run đến mức ông đánh rơi cái bát, và nó vỡ."],
  ["The young wife was angry, but the old man said nothing. He only sighed.","Người con dâu nổi giận, nhưng ông cụ chẳng nói gì. Ông chỉ thở dài."],
  ["Then they bought him a wooden bowl for a few pennies, and he had to eat from it.","Rồi họ mua cho ông một cái bát gỗ vài xu, và ông phải ăn bằng cái bát ấy."],
  ["One evening, the little grandson was sitting on the floor with some small pieces of wood.","Một buổi tối, đứa cháu nhỏ đang ngồi trên sàn với mấy mẩu gỗ nhỏ."],
  ["\"What are you making?\" asked his father.","\"Con đang làm gì thế?\" cha cậu hỏi."],
  ["\"I am making a little wooden bowl,\" said the boy.","\"Con đang làm một cái bát gỗ nhỏ,\" cậu bé nói."],
  ["\"When I am big, you and Mother can eat from it.\"","\"Khi con lớn, bố và mẹ có thể ăn bằng cái bát này.\""],
  ["The man and his wife looked at each other for a while, and then they began to cry.","Hai vợ chồng nhìn nhau một lúc, rồi họ bắt đầu khóc."],
  ["They brought the old grandfather back to the table at once.","Họ lập tức đưa ông nội già trở lại bàn ăn."],
  ["From then on he always ate with the family.","Từ đó trở đi ông luôn ăn cùng cả nhà."],
  ["And when he spilled a little soup, they didn't say a word.","Và khi ông làm đổ chút súp, họ chẳng nói một lời nào."]
];
const focusWords = ["bowl","making","spilled","grandfather","soup","shook","wooden","table","wife","tablecloth"];
const grammar = [
  ["Động từ khuyết thiếu","can / could / would / should / must / may / might + động từ nguyên mẫu","Sau động từ khuyết thiếu, động từ chính giữ nguyên dạng. Hãy tìm hành động mà nhân vật có thể, nên hoặc phải làm.",14],
  ["Phủ định ở quá khứ","did not / didn’t + động từ nguyên mẫu","Did đã mang nghĩa quá khứ nên động từ chính không chia thêm lần nữa.",4]
];
const questions = [
  ["What was the boy making?",["A wooden bowl","A clay plate","A silver cup"],0,13],
  ["“bowl” có nghĩa là gì?",["đang làm, gây ra","cái bát","làm đổ"],1,6],
  ["Điền từ theo đúng lời truyện. \"What are you ___?\" asked his father.",["bowl","spilled","making"],2,12],
  ["Sự việc nào xảy ra trước trong truyện?",["He looked sadly at the table, and his eyes were full of tears.","He lived with his son, his son's wife and their little boy.","They brought the old grandfather back to the table at once."],1,1]
];
