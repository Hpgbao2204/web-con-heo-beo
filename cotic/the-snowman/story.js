const sentences = [
  ["A new snowman stood in the garden with two black eyes.","Một người tuyết mới đắp đứng trong vườn với đôi mắt đen."],
  ["He asked the old dog about the red light in the kitchen.","Chú hỏi con chó già về ánh sáng đỏ trong bếp."],
  ["“That is the stove where I used to sleep,” said the dog.","Chó đáp, “Đó là bếp lò nơi ta từng nằm ngủ.”"],
  ["The snowman wanted to stand beside it.","Người tuyết muốn đứng cạnh bếp lò."],
  ["The dog warned him that the heat would turn him into water.","Chó cảnh báo rằng hơi nóng sẽ biến chú thành nước."],
  ["Still, the snowman watched the light every night.","Dù vậy đêm nào người tuyết cũng ngắm ánh lửa."],
  ["When spring came, only a long iron stick was left inside him.","Khi xuân tới, chỉ còn lại một thanh sắt dài từng nằm trong thân chú."],
  ["The dog knew it at once.","Chó nhận ra ngay."],
  ["It was the stick from the stove.","Đó là que cời lửa của bếp lò."]
];
const focusWords = 'snowman stove stand warned heat iron stick'.split(' ');
const grammar = [["Nối hai sự việc","when + chủ ngữ + động từ","Mệnh đề với “when” cho biết sự việc còn lại xảy ra vào lúc nào.",6],["Động từ nguyên mẫu có to","động từ + to + V","Hành động ở phía sau “to” giữ nguyên dạng. Hãy đọc lại cả cụm thay vì tách từng từ.",3]];
const questions = [
  ["What made the red light?",["A star","A candle","A stove"],2,2],
  ["Trong truyện, “snowman” có nghĩa gì?",["sức nóng","người tuyết","đứng"],1,0],
  ["Điền từ còn thiếu: “That is the ___ where I used to sleep,” said the dog.",["stove","warned","stand"],0,2]
];
