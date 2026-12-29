const sentences = [
  ["An old man lived with his son and his little grandson.","Một ông lão sống cùng con trai và cháu nội nhỏ."],
  ["His hands shook, and one day he broke a bowl.","Tay ông run và một ngày nọ ông làm vỡ bát."],
  ["His son gave him a bowl made of wood.","Con trai đưa cho ông chiếc bát bằng gỗ."],
  ["Now he ate alone by the fire.","Từ đó ông ăn một mình bên bếp lửa."],
  ["One day the little boy began to make a bowl too.","Một hôm cậu bé cũng bắt đầu làm một chiếc bát."],
  ["“It is for you when you are old,” he told his father.","Cậu nói với cha, “Để dành cho cha khi cha già.”"],
  ["His father pulled a chair up to the table for the old man.","Người cha kéo ghế tới bàn cho ông lão."],
  ["After that they all ate together.","Từ đó cả nhà lại ăn cùng nhau."]
];
const focusWords = 'grandson wood little hands shook broke bowl'.split(' ');
const grammar = [["Nối hai sự việc","when + chủ ngữ + động từ","Mệnh đề với “when” cho biết sự việc còn lại xảy ra vào lúc nào.",5],["Động từ nguyên mẫu có to","động từ + to + V","Hành động ở phía sau “to” giữ nguyên dạng. Hãy đọc lại cả cụm thay vì tách từng từ.",4]];
const questions = [
  ["What did the boy make for his father?",["A hat","A bowl","A table"],1,4],
  ["Trong truyện, “grandson” có nghĩa gì?",["cháu trai","nhỏ, ít","đã rung, lắc"],0,0],
  ["Điền từ còn thiếu: His son gave him a bowl made of ___.",["hands","little","wood"],2,2]
];
