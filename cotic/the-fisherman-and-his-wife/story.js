const sentences = [
  ["A fisherman caught a fish that could speak.","Một người đánh cá bắt được con cá biết nói."],
  ["He let it go without asking for anything.","Ông thả nó đi mà chẳng đòi hỏi gì."],
  ["His wife sent him back to ask for a better house.","Vợ ông bảo ông quay lại xin một ngôi nhà tốt hơn."],
  ["The fish gave them a house, then a castle.","Cá cho họ một căn nhà, rồi một tòa lâu đài."],
  ["Soon his wife wanted to be queen.","Chẳng bao lâu vợ ông lại muốn làm nữ hoàng."],
  ["Each time he returned, the sea was darker than before.","Mỗi lần ông trở lại, biển lại tối hơn trước."],
  ["At last she wanted the sun to rise only when she told it to.","Cuối cùng bà muốn mặt trời chỉ mọc khi bà ra lệnh."],
  ["The fish told him to go home.","Cá bảo ông về nhà."],
  ["There sat his wife in their little old house by the sea.","Vợ ông đang ngồi trong căn nhà nhỏ cũ kỹ bên bờ biển."]
];
const focusWords = 'fisherman speak asking castle darker rise caught'.split(' ');
const grammar = [["Khả năng trong quá khứ","could + động từ nguyên mẫu","Sau “could”, động từ giữ nguyên dạng, không thêm “to” hay đuôi -s.",0],["Nối hai sự việc","when + chủ ngữ + động từ","Mệnh đề với “when” cho biết sự việc còn lại xảy ra vào lúc nào.",6]];
const questions = [
  ["What did the fisherman find at the end?",["A golden castle","A new ship","Their old house"],2,8],
  ["Trong truyện, “fisherman” có nghĩa gì?",["tối hơn","người đánh cá","đang hỏi, xin"],1,0],
  ["Điền từ còn thiếu: A fisherman caught a fish that could ___.",["speak","castle","asking"],0,0]
];
