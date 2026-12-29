const sentences = [
  ["A girl dropped her spindle into a well and jumped in after it.","Một cô gái đánh rơi con quay kéo sợi xuống giếng rồi nhảy theo."],
  ["She found a field where bread in an oven called for help.","Cô đến một cánh đồng nơi những ổ bánh mì trong lò đang kêu cứu."],
  ["She took out the bread and shook ripe apples from a tree.","Cô lấy bánh ra và rung cây cho táo chín rụng xuống."],
  ["An old woman asked her to shake the blankets every morning.","Một bà lão nhờ cô giũ chăn mỗi sáng."],
  ["Each time she did, snow fell on the world below.","Mỗi lần cô làm thế, tuyết lại rơi xuống thế giới bên dưới."],
  ["When she went home, gold fell on her like rain.","Khi cô về nhà, vàng rơi xuống người cô như mưa."],
  ["Her sister wanted gold too, but she left the bread and apples where they were.","Chị cô cũng muốn vàng nhưng lại bỏ mặc bánh và táo."],
  ["She came home covered in black tar.","Cô chị trở về với người đầy nhựa đen."]
];
const focusWords = 'field oven apples shake blankets below covered'.split(' ');
const grammar = [["Nối hai sự việc","when + chủ ngữ + động từ","Mệnh đề với “when” cho biết sự việc còn lại xảy ra vào lúc nào.",5],["Xác định nơi chốn","giới từ + cụm danh từ","Tìm cụm chỉ địa điểm và thử trả lời câu hỏi “Where?” bằng cụm đó.",1]];
const questions = [
  ["What happened when the blankets were shaken?",["The sun rose.","Apples fell.","Snow fell."],2,4],
  ["Trong truyện, “field” có nghĩa gì?",["những tấm chăn","cánh đồng","những quả táo"],1,1],
  ["Điền từ còn thiếu: She found a field where bread in an ___ called for help.",["oven","shake","apples"],0,1]
];
