const sentences = [
  ["A country mouse gave his friend from town some seeds for dinner.","Chuột đồng mời người bạn từ thành phố ăn hạt vào bữa tối."],
  ["“Come to my house for some real food,” said the town mouse.","Chuột thành phố nói, “Đến nhà tôi ăn món ngon thực sự đi.”"],
  ["In town they found a table full of bread and cheese.","Ở thành phố, chúng thấy một bàn đầy bánh mì và phô mai."],
  ["Before they could eat, a cat jumped onto the table.","Chưa kịp ăn thì một con mèo nhảy lên bàn."],
  ["The two mice hid under a chair.","Hai chú chuột trốn dưới ghế."],
  ["When they came out, a dog chased them away.","Khi chúng ra ngoài, một con chó lại đuổi theo."],
  ["The country mouse went home to his seeds.","Chuột đồng trở về với những hạt giống của mình."],
  ["A quiet dinner was the best dinner of all.","Một bữa tối yên bình mới là bữa tối ngon nhất."]
];
const focusWords = 'country cheese mice chair best mouse gave'.split(' ');
const grammar = [["Khả năng trong quá khứ","could + động từ nguyên mẫu","Sau “could”, động từ giữ nguyên dạng, không thêm “to” hay đuôi -s.",3],["Nối hai sự việc","when + chủ ngữ + động từ","Mệnh đề với “when” cho biết sự việc còn lại xảy ra vào lúc nào.",5]];
const questions = [
  ["Where did the mice hide?",["In a box","Behind a tree","Under a chair"],2,4],
  ["Trong truyện, “country” có nghĩa gì?",["tốt nhất","vùng quê, đất nước","những con chuột"],1,0],
  ["Điền từ còn thiếu: In town they found a table full of bread and ___.",["cheese","chair","mice"],0,2]
];
