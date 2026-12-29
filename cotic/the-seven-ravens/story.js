const sentences = [
  ["A man had seven sons, but no daughter, although he wished for one very much.","Một người đàn ông có bảy người con trai, nhưng không có con gái, dù ông rất mong có một đứa."],
  ["At last his wife had a baby girl. They were very happy, but the baby was small and weak.","Cuối cùng vợ ông sinh được một bé gái. Họ rất vui, nhưng đứa bé nhỏ xíu và yếu ớt."],
  ["The father sent one of the boys to the well to get water for her christening.","Người cha sai một cậu con trai ra giếng lấy nước để làm lễ rửa tội cho em bé."],
  ["The other six ran with him, and each one wanted to be the first to fill the jug.","Sáu cậu kia chạy theo, và cậu nào cũng muốn là người đầu tiên múc đầy bình."],
  ["Then the jug fell into the well. They stood there and didn't dare to go home.","Rồi chiếc bình rơi xuống giếng. Chúng đứng đó và không dám về nhà."],
  ["The father became impatient. \"Those bad boys must be playing a game,\" he said.","Người cha bắt đầu sốt ruột. \"Lũ quỷ nhỏ ấy chắc đang mải chơi,\" ông nói."],
  ["He was afraid that the girl would die, and in his anger he cried, \"I wish they would all turn into ravens!\"","Ông sợ con gái sẽ chết, và trong cơn giận ông thốt lên: \"Ước gì tất cả chúng biến thành quạ!\""],
  ["As soon as he said it, he heard a sound of wings above his head, and seven black ravens flew away.","Vừa dứt lời, ông nghe thấy tiếng vỗ cánh trên đầu, và bảy con quạ đen bay đi mất."],
  ["The parents could not change the curse, but their daughter grew strong and beautiful.","Cha mẹ không thể hóa giải lời nguyền, nhưng con gái họ lớn lên khỏe mạnh và xinh đẹp."],
  ["For a long time she didn't know that she had brothers, because her parents never spoke about them.","Rất lâu cô không biết mình có các anh trai, vì cha mẹ chẳng bao giờ nhắc đến họ."],
  ["One day she heard people say that her brothers had become ravens because of her.","Một hôm cô nghe người ta nói rằng các anh cô đã hóa thành quạ là tại cô."],
  ["She felt very sad, and she decided to find her brothers and free them.","Cô rất buồn, và cô quyết định đi tìm các anh để giải thoát cho họ."],
  ["She took only a little ring from her parents, some bread, a jug of water and a little chair.","Cô chỉ mang theo một chiếc nhẫn nhỏ của cha mẹ, ít bánh mì, một bình nước và một chiếc ghế nhỏ."],
  ["She walked to the end of the world. She came to the sun, but it was too hot and terrible.","Cô đi đến tận cùng thế giới. Cô đến chỗ mặt trời, nhưng nó quá nóng và đáng sợ."],
  ["Then she went to the moon, but it was cold and unkind. \"I smell human flesh,\" it said.","Rồi cô đến chỗ mặt trăng, nhưng nó lạnh lùng và độc ác. \"Ta ngửi thấy mùi thịt người,\" nó nói."],
  ["She ran quickly to the stars, who were kind and friendly, each sitting on its own little chair.","Cô vội chạy đến chỗ các vì sao, chúng tốt bụng và thân thiện, mỗi ngôi sao ngồi trên một chiếc ghế nhỏ riêng."],
  ["The morning star gave her a little chicken bone. \"Your brothers are in the glass mountain. This bone will open it.\"","Sao mai đưa cho cô một khúc xương gà nhỏ. \"Các anh cô ở trong ngọn núi thủy tinh. Khúc xương này sẽ mở được nó.\""],
  ["The girl wrapped the bone in a cloth and walked until she came to the glass mountain.","Cô gái gói khúc xương trong một tấm vải và đi mãi cho đến khi tới ngọn núi thủy tinh."],
  ["The door was locked. She opened the cloth, but it was empty — she had lost the star's present!","Cánh cửa bị khóa. Cô mở tấm vải ra, nhưng nó trống không — cô đã đánh mất món quà của ngôi sao!"],
  ["She wanted to save her brothers so much that she took a knife and cut off her little finger.","Cô muốn cứu các anh đến mức cô cầm dao lên và chặt đứt ngón tay út của mình."],
  ["She put it in the door, and the door opened.","Cô đặt nó vào cánh cửa, và cánh cửa mở ra."],
  ["A little dwarf came to meet her. \"What are you looking for, my child?\"","Một chú lùn nhỏ ra đón cô. \"Cháu đang tìm gì thế, cô bé?\""],
  ["\"I am looking for my brothers, the seven ravens.\"","\"Cháu đang tìm các anh cháu, bảy con quạ.\""],
  ["\"The ravens are not at home, but they will come back soon. Please come in and wait.\"","\"Các chú quạ không có nhà, nhưng họ sẽ về sớm thôi. Mời cháu vào trong chờ.\""],
  ["The dwarf put the ravens' dinner on the table, on seven little plates and in seven little cups.","Chú lùn dọn bữa tối của bầy quạ lên bàn, trong bảy chiếc đĩa nhỏ và bảy chiếc cốc nhỏ."],
  ["The girl ate a little from each plate and drank a little from each cup.","Cô gái ăn một chút ở mỗi đĩa và uống một chút ở mỗi cốc."],
  ["Into the last cup she dropped the ring that she had brought with her.","Vào chiếc cốc cuối cùng, cô thả chiếc nhẫn mà cô mang theo."],
  ["Suddenly she heard wings in the air. \"The ravens are coming home,\" said the dwarf.","Bỗng cô nghe thấy tiếng vỗ cánh. \"Bầy quạ về rồi,\" chú lùn nói."],
  ["They came in and wanted to eat and drink. \"Who has eaten from my plate? Who has drunk from my cup?\"","Chúng bay vào và định ăn uống. \"Ai đã ăn đĩa của ta? Ai đã uống cốc của ta?\""],
  ["\"It was a human mouth,\" they said.","\"Đó là miệng của con người,\" chúng nói."],
  ["When the seventh raven drank from his cup, the ring rolled against his beak.","Khi con quạ thứ bảy uống cốc của mình, chiếc nhẫn lăn chạm vào mỏ nó."],
  ["He looked at it and saw that it was a ring of his father and mother.","Nó nhìn kỹ và thấy đó là chiếc nhẫn của cha mẹ mình."],
  ["\"If only our sister were here!\" he said. \"Then we would be free.\"","\"Giá mà em gái chúng ta ở đây!\" nó nói. \"Thế thì chúng ta sẽ được tự do.\""],
  ["The girl, who was hiding behind the door, heard this, and she came out.","Cô gái đang nấp sau cánh cửa nghe thấy vậy, và cô bước ra."],
  ["At that moment all the ravens became men again.","Ngay lúc đó tất cả bầy quạ trở lại thành người."],
  ["They hugged and kissed each other, and then they all went home together, full of joy.","Họ ôm hôn nhau, rồi tất cả cùng nhau trở về nhà, lòng tràn đầy niềm vui."]
];
const focusWords = ["bone","ravens","ring","parents","brothers","wings","plate","dwarf","baby","chair"];
const grammar = [
  ["Động từ khuyết thiếu","can / could / would / should / must / may / might + động từ nguyên mẫu","Sau động từ khuyết thiếu, động từ chính giữ nguyên dạng. Hãy tìm hành động mà nhân vật có thể, nên hoặc phải làm.",32],
  ["Phủ định ở quá khứ","did not / didn’t + động từ nguyên mẫu","Did đã mang nghĩa quá khứ nên động từ chính không chia thêm lần nữa.",4]
];
const questions = [
  ["Whose ring did the raven recognise?",["The king’s","A stranger’s","His parents’"],2,31],
  ["“bone” có nghĩa là gì?",["xương","những con quạ lớn","chiếc nhẫn, vòng"],0,16],
  ["Điền từ theo đúng lời truyện. At that moment all the ___ became men again.",["bone","ravens","ring"],1,34],
  ["Sự việc nào xảy ra trước trong truyện?",["She felt very sad, and she decided to find her brothers and free them.","A little dwarf came to meet her. \"What are you looking for, my child?\"","\"If only our sister were here!\" he said. \"Then we would be free.\""],0,11]
];
