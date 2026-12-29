const sentences = [
  ["A king had a baby girl.","Một nhà vua có một bé gái."],
  ["He invited the fairies to a party but forgot one.","Ông mời các bà tiên đến dự tiệc nhưng quên mất một người."],
  ["The angry fairy put a spell on the girl.","Bà tiên tức giận yểm bùa lên cô bé."],
  ["One day the princess touched a spindle and fell asleep.","Một hôm công chúa chạm vào trục quay sợi và ngủ thiếp đi."],
  ["Everyone in the palace slept too.","Mọi người trong cung điện cũng ngủ theo."],
  ["Roses grew over the walls for a hundred years.","Hoa hồng mọc phủ kín tường suốt một trăm năm."],
  ["Then a prince came and the roses opened a path.","Rồi một hoàng tử đến và những khóm hồng mở ra một lối đi."],
  ["The princess woke up and heard the birds again.","Công chúa thức giấc và lại nghe thấy tiếng chim hót."]
];
const focusWords = 'baby fairies party fairy touched spindle asleep'.split(' ');
const grammar = [["Xác định nơi chốn","giới từ + cụm danh từ","Tìm cụm chỉ địa điểm và thử trả lời câu hỏi “Where?” bằng cụm đó.",2],["Hai ý trái ngược","ý thứ nhất + but + ý thứ hai","Từ “but” báo hiệu điều xảy ra khác với dự đoán ở phần trước.",1]];
const questions = [
  ["What grew over the walls?",["Grass","Roses","Apples"],1,5],
  ["Trong truyện, “baby” có nghĩa gì?",["em bé","bữa tiệc","đã chạm"],0,0],
  ["Điền từ còn thiếu: He invited the ___ to a party but forgot one.",["fairy","party","fairies"],2,1]
];
