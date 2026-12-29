const sentences = [
  ["A poor father chose Death to be the godfather of his son.","Một người cha nghèo chọn Thần Chết làm cha đỡ đầu cho con trai."],
  ["He believed Death treated the rich and the poor alike.","Ông tin Thần Chết đối xử với người giàu và người nghèo như nhau."],
  ["The boy grew up to be a doctor with a strange gift.","Cậu bé lớn thành một thầy thuốc có khả năng kỳ lạ."],
  ["If Death stood by the head of a sick person, the doctor could save them.","Nếu Thần Chết đứng phía đầu người bệnh, thầy thuốc có thể cứu họ."],
  ["If Death stood at their feet, he had to let them die.","Nếu Thần Chết đứng phía chân, anh phải để họ ra đi."],
  ["When the king fell ill, the doctor turned the bed around to save him.","Khi nhà vua lâm bệnh, thầy thuốc xoay giường để cứu vua."],
  ["Death warned him never to play that trick again.","Thần Chết cảnh báo anh đừng bao giờ giở trò đó nữa."],
  ["But he did the same for the princess he loved.","Nhưng anh lại làm vậy để cứu công chúa mình yêu."],
  ["That night Death showed him a candle that was almost out.","Đêm ấy Thần Chết cho anh xem một ngọn nến sắp tắt."],
  ["It was his own life.","Đó chính là sinh mệnh của anh."]
];
const focusWords = 'chose death godfather treated alike doctor person'.split(' ');
const grammar = [["Khả năng trong quá khứ","could + động từ nguyên mẫu","Sau “could”, động từ giữ nguyên dạng, không thêm “to” hay đuôi -s.",3],["Nối hai sự việc","when + chủ ngữ + động từ","Mệnh đề với “when” cho biết sự việc còn lại xảy ra vào lúc nào.",5]];
const questions = [
  ["How did the doctor save the king?",["He turned the bed around.","He opened a window.","He gave him water."],0,5],
  ["Trong truyện, “chose” có nghĩa gì?",["cha đỡ đầu","như nhau","đã chọn"],2,0],
  ["Điền từ còn thiếu: A poor father chose ___ to be the godfather of his son.",["godfather","death","treated"],1,0]
];
