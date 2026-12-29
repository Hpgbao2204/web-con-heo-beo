const sentences = [
  ["Seven flies landed on the bread of a little tailor.","Bảy con ruồi đậu lên bánh mì của một anh thợ may nhỏ bé."],
  ["He killed all seven with one blow.","Anh đập chết cả bảy chỉ bằng một cú."],
  ["He wrote “Seven at one blow” on his belt.","Anh viết lên thắt lưng dòng chữ “Một đòn hạ bảy”."],
  ["A giant saw the words and thought they meant seven men.","Một gã khổng lồ đọc dòng chữ và tưởng đó là bảy người đàn ông."],
  ["To test him, the giant squeezed water from a stone.","Để thử anh, gã khổng lồ bóp một hòn đá ra nước."],
  ["The tailor squeezed a piece of soft cheese instead.","Anh thợ may lén bóp một miếng phô mai mềm thay cho đá."],
  ["Then the giant threw a stone high into the sky.","Rồi gã khổng lồ ném một viên đá lên trời cao."],
  ["The tailor let a bird go, and his stone never came down.","Anh thợ may thả một con chim và viên đá của anh chẳng bao giờ rơi xuống."],
  ["The giant decided to leave the little man alone.","Gã khổng lồ quyết định để anh chàng nhỏ bé được yên."]
];
const focusWords = 'flies landed tailor killed blow belt words'.split(' ');
const grammar = [["Động từ nguyên mẫu có to","động từ + to + V","Hành động ở phía sau “to” giữ nguyên dạng. Hãy đọc lại cả cụm thay vì tách từng từ.",8],["Số nhiều","số lượng + danh từ số nhiều","Sau số đếm lớn hơn một, danh từ đếm được ở số nhiều. Một số từ đổi hẳn dạng, như “mouse” thành “mice”.",3]];
const questions = [
  ["What did the tailor squeeze?",["A stone","Cheese","A lemon"],1,5],
  ["Trong truyện, “flies” có nghĩa gì?",["những con ruồi","thợ may","cú đánh"],0,0],
  ["Điền từ còn thiếu: Seven flies ___ on the bread of a little tailor.",["killed","tailor","landed"],2,0]
];
