const sentences = [
  ["There was once a little girl. Her father and mother were dead.","Ngày xưa có một cô bé. Cha mẹ cô đều đã mất."],
  ["She was very poor. She had no house and no bed.","Cô rất nghèo. Cô không có nhà cũng chẳng có giường."],
  ["She had only the clothes she was wearing and a little piece of bread.","Cô chỉ có bộ quần áo đang mặc và một mẩu bánh mì nhỏ."],
  ["But she was good and kind.","Nhưng cô rất ngoan và tốt bụng."],
  ["She went out into the world alone.","Cô một mình bước ra thế gian."],
  ["On the road she met a poor old man. \"Please give me something to eat. I am so hungry.\"","Trên đường cô gặp một ông lão nghèo. \"Làm ơn cho tôi chút gì ăn. Tôi đói quá.\""],
  ["She gave him her piece of bread and walked on.","Cô đưa cho ông mẩu bánh mì của mình và đi tiếp."],
  ["Then a child came. \"My head is so cold. Please give me something for my head.\"","Rồi một đứa trẻ đến. \"Đầu em lạnh quá. Chị cho em cái gì đội đầu với.\""],
  ["The girl took off her cap and gave it to the child.","Cô bé cởi chiếc mũ của mình và đưa cho đứa trẻ."],
  ["Then she met another child. It had no coat, and it was cold.","Rồi cô gặp một đứa trẻ khác. Nó không có áo khoác, và nó lạnh cóng."],
  ["She gave it her little coat.","Cô đưa cho nó chiếc áo khoác nhỏ của mình."],
  ["A third child asked for her dress, and she gave her dress too.","Đứa trẻ thứ ba xin chiếc váy, và cô cũng đưa nốt chiếc váy."],
  ["At last she came to a forest, and it was dark.","Cuối cùng cô đến một khu rừng, và trời đã tối."],
  ["Another child came and asked for her shirt.","Một đứa trẻ khác đến và xin chiếc áo của cô."],
  ["The good girl thought, \"It is a dark night. Nobody can see me.\"","Cô bé tốt bụng nghĩ: \"Đêm tối thế này. Chẳng ai nhìn thấy mình đâu.\""],
  ["\"I can give my shirt away too.\"","\"Mình cũng có thể cho đi chiếc áo.\""],
  ["So she gave the child her shirt.","Thế là cô đưa chiếc áo cho đứa trẻ."],
  ["Now she had nothing at all.","Giờ cô chẳng còn gì cả."],
  ["She stood in the forest and looked up at the sky.","Cô đứng giữa rừng và ngước nhìn bầu trời."],
  ["Suddenly the stars began to fall from the sky.","Bỗng những vì sao bắt đầu rơi xuống từ bầu trời."],
  ["They fell down to her, and they were shining gold coins!","Chúng rơi xuống chỗ cô, và chúng là những đồng tiền vàng lấp lánh!"],
  ["And she was wearing a new dress made of the finest cloth.","Và cô đang mặc một chiếc váy mới làm bằng loại vải tốt nhất."],
  ["She picked up all the gold coins.","Cô nhặt hết những đồng tiền vàng."],
  ["She was rich for the rest of her life.","Cô giàu có suốt quãng đời còn lại."]
];
const focusWords = ["shirt","child","dress","coins","wearing","gave","coat","give","bread","piece"];
const grammar = [
  ["Động từ khuyết thiếu","can / could / would / should / must / may / might + động từ nguyên mẫu","Sau động từ khuyết thiếu, động từ chính giữ nguyên dạng. Hãy tìm hành động mà nhân vật có thể, nên hoặc phải làm.",15],
  ["Quá khứ tiếp diễn","was / were + động từ đuôi -ing","Cấu trúc này miêu tả một hành động đang diễn ra tại một thời điểm trong quá khứ.",20]
];
const questions = [
  ["What was the girl wearing near the end of the story?",["An old coat","A new dress","A silk scarf"],1,21],
  ["“shirt” có nghĩa là gì?",["đứa trẻ","chiếc váy","áo sơ mi"],2,13],
  ["Điền từ theo đúng lời truyện. She gave it her little ___.",["coat","shirt","child"],0,10],
  ["Sự việc nào xảy ra trước trong truyện?",["A third child asked for her dress, and she gave her dress too.","And she was wearing a new dress made of the finest cloth.","There was once a little girl. Her father and mother were dead."],2,0]
];
