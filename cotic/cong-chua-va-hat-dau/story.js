const sentences = [
  ["A prince wanted to meet a real princess.","Một hoàng tử muốn gặp một nàng công chúa đích thực."],
  ["One night, a storm shook the palace windows.","Một đêm nọ, một cơn bão làm rung các cửa sổ cung điện."],
  ["A young woman stood outside in the rain.","Một cô gái trẻ đứng ngoài trời mưa."],
  ["“I am a princess,” she said, with water in her shoes.","“Tôi là công chúa,” cô nói, nước vẫn ngập trong giày."],
  ["The queen decided to test her.","Hoàng hậu quyết định thử cô gái."],
  ["She put one tiny pea on a bed.","Bà đặt một hạt đậu nhỏ xíu lên giường."],
  ["Then she put twenty soft mattresses on top of it.","Sau đó bà xếp hai mươi chiếc đệm mềm lên trên hạt đậu."],
  ["In the morning, the queen asked about her night.","Sáng hôm sau, hoàng hậu hỏi tối qua cô ngủ thế nào."],
  ["“I could hardly sleep,” said the girl.","“Tôi gần như không ngủ được,” cô gái đáp."],
  ["“There was something hard under my back.”","“Có thứ gì đó cứng ở dưới lưng tôi.”"],
  ["The queen smiled and showed her the pea.","Hoàng hậu mỉm cười và cho cô xem hạt đậu."],
  ["Only a real princess could feel it through all those mattresses!","Chỉ một nàng công chúa đích thực mới có thể cảm nhận hạt đậu qua từng ấy lớp đệm!"]
];
const focusWords = 'princess storm queen tiny pea mattresses hardly feel'.split(' ');
const grammar = [["Gần như không thể","could hardly + động từ nguyên mẫu","“Hardly” mang nghĩa gần như không. Cô gái vẫn ngủ được một chút nhưng ngủ rất ít.",8]];
const questions = [
  ["What shook the palace windows?",["A crowd","A storm","A giant"],1,1],
  ["How many mattresses were on the bed?",["Twenty","Two","Ten"],0,6],
  ["What was under the mattresses?",["A shoe","A stone","A pea"],2,5]
];
