const sentences = [
  ["The youngest of three brothers got only a cat when their father died.","Khi cha qua đời, người em út trong ba anh em chỉ được thừa kế một con mèo."],
  ["The cat asked for a bag and a pair of boots.","Mèo xin một chiếc túi và một đôi hia."],
  ["In his new boots he carried a gift to the king every week.","Đi đôi hia mới, tuần nào mèo cũng mang quà tới cho vua."],
  ["He said the gifts came from his rich master.","Mèo nói đó là quà của ông chủ giàu có của mình."],
  ["But his master had no land, so the cat went to see a giant.","Nhưng chủ mèo chẳng có đất đai nên mèo đi gặp một gã khổng lồ."],
  ["“I know you can become a lion, but can you become a mouse?” he asked.","Mèo hỏi, “Tôi biết ông biến được thành sư tử, nhưng thành chuột thì sao?”"],
  ["The proud giant turned into a mouse and the cat ate him.","Gã khổng lồ kiêu ngạo biến thành chuột và bị mèo ăn mất."],
  ["That night the cat welcomed the king to the castle of his master.","Tối đó mèo đón nhà vua vào lâu đài của chủ mình."]
];
const focusWords = 'youngest died boots gift gifts rich master'.split(' ');
const grammar = [["Nối hai sự việc","when + chủ ngữ + động từ","Mệnh đề với “when” cho biết sự việc còn lại xảy ra vào lúc nào.",0],["Xác định nơi chốn","giới từ + cụm danh từ","Tìm cụm chỉ địa điểm và thử trả lời câu hỏi “Where?” bằng cụm đó.",2]];
const questions = [
  ["What did the giant become at the end?",["A mouse","A lion","A cat"],0,6],
  ["Trong truyện, “youngest” có nghĩa gì?",["đôi ủng, đôi hia","các món quà","trẻ nhất, út"],2,0],
  ["Điền từ còn thiếu: The youngest of three brothers got only a cat when their father ___.",["boots","died","gift"],1,0]
];
