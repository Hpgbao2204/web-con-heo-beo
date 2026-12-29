const sentences = [
  ["A young woman went down to get a drink for her family.","Một cô gái xuống hầm lấy nước cho gia đình."],
  ["She saw a heavy tool on the wall above her head.","Cô thấy một dụng cụ nặng treo trên tường phía trên đầu."],
  ["“What if I have a child one day?” she thought.","Cô nghĩ, “Nếu một ngày mình có con thì sao?”"],
  ["“What if it falls on his head when he comes here?”","“Nếu nó rơi vào đầu con khi con xuống đây thì sao?”"],
  ["She sat down and cried.","Cô ngồi xuống khóc."],
  ["One by one, her family came to look for her.","Từng người trong nhà lần lượt đi tìm cô."],
  ["They heard her story and sat down to cry too.","Họ nghe chuyện rồi cũng ngồi xuống khóc."],
  ["Nobody thought to take the tool off the wall.","Chẳng ai nghĩ tới việc lấy dụng cụ đó xuống khỏi tường."]
];
const focusWords = 'tool have falls comes here young drink'.split(' ');
const grammar = [["Nối hai sự việc","when + chủ ngữ + động từ","Mệnh đề với “when” cho biết sự việc còn lại xảy ra vào lúc nào.",3],["Xác định nơi chốn","giới từ + cụm danh từ","Tìm cụm chỉ địa điểm và thử trả lời câu hỏi “Where?” bằng cụm đó.",1]];
const questions = [
  ["What worried the young woman?",["An open window","A sick dog","A heavy tool"],2,1],
  ["Trong truyện, “tool” có nghĩa gì?",["ở đây","công cụ","rơi, ngã"],1,1],
  ["Điền từ còn thiếu: “What if I ___ a child one day?” she thought.",["have","comes","falls"],0,2]
];
