const sentences = [
  ["An emperor loved clothes so much that he changed his coat every hour.","Một vị hoàng đế mê quần áo đến mức cứ mỗi giờ lại thay áo khoác."],
  ["Two strangers offered to make him a suit of magic cloth.","Hai người lạ đề nghị may cho ông một bộ đồ bằng vải thần kỳ."],
  ["“Only clever people can see this cloth,” they promised.","Họ quả quyết, “Chỉ những người thông minh mới nhìn thấy loại vải này.”"],
  ["The emperor gave them gold and a room to work in.","Hoàng đế cho họ vàng và một căn phòng để làm việc."],
  ["A week later, he sent a minister to check the cloth.","Một tuần sau, ông cử một vị quan đến kiểm tra vải."],
  ["The room was empty, but the minister was afraid to look foolish.","Căn phòng trống trơn nhưng vị quan sợ mình bị coi là ngốc."],
  ["“What beautiful colors!” he said.","Ông nói, “Màu sắc đẹp quá!”"],
  ["Even the emperor pretended to see the suit.","Ngay cả hoàng đế cũng giả vờ nhìn thấy bộ đồ."],
  ["He proudly walked through the town in his new clothes.","Ông kiêu hãnh đi khắp thị trấn trong bộ quần áo mới."],
  ["A child in the crowd looked up at him.","Một đứa trẻ trong đám đông ngước nhìn ông."],
  ["“Why is the emperor wearing nothing?” the child asked.","Đứa trẻ hỏi, “Sao hoàng đế chẳng mặc gì vậy?”"],
  ["One by one, the people began to laugh.","Từng người một bắt đầu bật cười."],
  ["The emperor finally understood, but he kept walking with his head high.","Cuối cùng hoàng đế cũng hiểu ra, nhưng ông vẫn ngẩng cao đầu bước tiếp."]
];
const focusWords = 'emperor strangers cloth clever minister foolish pretended crowd'.split(' ');
const grammar = [["Giả vờ làm gì","pretend + to + động từ nguyên mẫu","“Pretended” là dạng quá khứ của “pretend”. “To see” cho biết hoàng đế giả vờ làm gì.",7]];
const questions = [
  ["Who offered to make the suit?",["Two strangers","A child","A minister"],0,1],
  ["Why did the minister praise the colors?",["He loved blue.","He was afraid to look foolish.","He wanted a coat."],1,5],
  ["Who spoke honestly about the clothes?",["The emperor","The minister","A child"],2,10]
];
