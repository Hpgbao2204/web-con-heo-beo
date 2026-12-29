const sentences = [
  ["Seven brothers went to a well to get water for their baby sister.","Bảy anh em trai tới giếng lấy nước cho em gái mới sinh."],
  ["They dropped the pitcher and were afraid to go home.","Họ đánh rơi bình và sợ không dám về."],
  ["Their angry father wished they were ravens, and at once they flew away.","Người cha giận dữ ước họ hóa thành quạ và họ lập tức bay đi."],
  ["Years later the girl learned about her brothers and went to find them.","Nhiều năm sau cô bé biết chuyện các anh và lên đường đi tìm."],
  ["The stars showed her the way to a mountain of glass.","Những vì sao chỉ cô đường đến ngọn núi thủy tinh."],
  ["Inside she found seven little cups and put a family ring in the last one.","Bên trong cô tìm thấy bảy chiếc cốc nhỏ và bỏ chiếc nhẫn gia đình vào chiếc cuối."],
  ["The youngest raven saw the ring and called for his sister.","Con quạ út thấy chiếc nhẫn và gọi em gái."],
  ["When she came out, the seven birds became her brothers again.","Khi cô bước ra, bảy con chim lại hóa thành các anh của cô."]
];
const focusWords = 'wished ravens mountain cups raven dropped pitcher'.split(' ');
const grammar = [["Nối hai sự việc","when + chủ ngữ + động từ","Mệnh đề với “when” cho biết sự việc còn lại xảy ra vào lúc nào.",7],["Số nhiều","số lượng + danh từ số nhiều","Sau số đếm lớn hơn một, danh từ đếm được ở số nhiều. Một số từ đổi hẳn dạng, như “mouse” thành “mice”.",0]];
const questions = [
  ["What was in the last cup?",["A stone","A seed","A ring"],2,5],
  ["Trong truyện, “wished” có nghĩa gì?",["quạ lớn","đã ước","ngọn núi"],1,2],
  ["Điền từ còn thiếu: Their angry father wished they were ___, and at once they flew away.",["ravens","cups","mountain"],0,2]
];
